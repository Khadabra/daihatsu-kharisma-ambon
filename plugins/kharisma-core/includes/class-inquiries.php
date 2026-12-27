<?php
/**
 * Inquiry & Service Booking submission handler.
 * Saves leads into private ks_inquiry CPT and generates a WhatsApp handoff URL.
 *
 * @package Kharisma_Core
 */

defined( 'ABSPATH' ) || exit;

class Kharisma_Core_Inquiries {

	/**
	 * Hook registrations.
	 */
	public static function init() {
		add_action( 'admin_post_kharisma_submit_inquiry', array( __CLASS__, 'handle_form_post' ) );
		add_action( 'admin_post_nopriv_kharisma_submit_inquiry', array( __CLASS__, 'handle_form_post' ) );
		add_action( 'rest_api_init', array( __CLASS__, 'register_routes' ) );
	}

	/**
	 * Register REST submission route.
	 */
	public static function register_routes() {
		register_rest_route(
			'kharisma/v1',
			'/inquiry',
			array(
				'methods'             => 'POST',
				'callback'            => array( __CLASS__, 'handle_rest_post' ),
				'permission_callback' => '__return_true',
			)
		);
	}

	/**
	 * Process and save inquiry data.
	 *
	 * @param array<string, mixed> $data Raw request data.
	 * @return array<string, mixed>|WP_Error
	 */
	private static function save_inquiry( $data ) {
		// Honeypot check to silently stop automated spam bots.
		if ( ! empty( $data['website_url'] ) ) {
			return new WP_Error( 'spam_detected', 'Permintaan tidak dapat diproses.', array( 'status' => 400 ) );
		}

		$name         = isset( $data['name'] ) ? sanitize_text_field( (string) $data['name'] ) : '';
		$phone        = isset( $data['phone'] ) ? sanitize_text_field( (string) $data['phone'] ) : '';
		$type         = isset( $data['inquiry_type'] ) ? sanitize_text_field( (string) $data['inquiry_type'] ) : 'Pertanyaan Umum';
		$subject      = isset( $data['subject'] ) ? sanitize_text_field( (string) $data['subject'] ) : '';
		$service_date = isset( $data['service_date'] ) ? sanitize_text_field( (string) $data['service_date'] ) : '';
		$message      = isset( $data['message'] ) ? sanitize_textarea_field( (string) $data['message'] ) : '';

		if ( '' === $name || '' === $phone ) {
			return new WP_Error(
				'missing_fields',
				'Nama lengkap dan nomor WhatsApp/telepon wajib diisi.',
				array( 'status' => 422 )
			);
		}

		$allowed_types = array(
			'Tanya Harga / Promo',
			'Simulasi Kredit',
			'Jadwal Test Drive',
			'Booking Servis',
			'Pertanyaan Umum',
		);
		if ( ! in_array( $type, $allowed_types, true ) ) {
			$type = 'Pertanyaan Umum';
		}

		$post_id = wp_insert_post(
			array(
				'post_type'   => 'ks_inquiry',
				'post_status' => 'private',
				'post_title'  => $name . ' (' . $type . ')',
			),
			true
		);

		if ( is_wp_error( $post_id ) ) {
			return new WP_Error(
				'save_failed',
				'Terjadi kendala saat menyimpan pesan. Silakan hubungi kami langsung melalui WhatsApp.',
				array( 'status' => 500 )
			);
		}

		update_post_meta( $post_id, '_ks_inquiry_name', $name );
		update_post_meta( $post_id, '_ks_inquiry_phone', $phone );
		update_post_meta( $post_id, '_ks_inquiry_type', $type );
		update_post_meta( $post_id, '_ks_inquiry_subject', $subject );
		update_post_meta( $post_id, '_ks_inquiry_service_date', $service_date );
		update_post_meta( $post_id, '_ks_inquiry_message', $message );

		$is_service = ( 'Booking Servis' === $type );
		$target_wa  = $is_service
			? kharisma_get_setting( 'whatsapp_service', '' )
			: kharisma_get_setting( 'whatsapp_sales', '' );
		if ( '' === $target_wa ) {
			$target_wa = kharisma_get_setting( 'whatsapp_sales', '' );
		}

		$wa_lines = array(
			'Halo Daihatsu Kharisma Sentosa Ambon,',
			'Nama: ' . $name,
			'No. HP: ' . $phone,
			'Keperluan: ' . $type,
		);
		if ( '' !== $subject ) {
			$wa_lines[] = 'Unit/Layanan: ' . $subject;
		}
		if ( '' !== $service_date ) {
			$wa_lines[] = 'Rencana Tanggal: ' . $service_date;
		}
		if ( '' !== $message ) {
			$wa_lines[] = 'Catatan: ' . $message;
		}

		$wa_url = kharisma_build_wa_url( $target_wa, implode( "\n", $wa_lines ) );

		return array(
			'id'      => $post_id,
			'message' => 'Terima kasih, ' . $name . '. Pesan Anda sudah tercatat di sistem dealer kami.',
			'wa_url'  => $wa_url,
		);
	}

	/**
	 * Handle standard HTML POST via admin-post.php.
	 */
	public static function handle_form_post() {
		$redirect = isset( $_POST['redirect_to'] ) ? wp_validate_redirect( esc_url_raw( wp_unslash( $_POST['redirect_to'] ) ), home_url( '/' ) ) : home_url( '/' );

		if ( ! isset( $_POST['ks_inquiry_nonce'] ) || ! wp_verify_nonce( sanitize_text_field( wp_unslash( $_POST['ks_inquiry_nonce'] ) ), 'ks_submit_inquiry' ) ) {
			wp_safe_redirect( add_query_arg( 'inquiry_status', 'invalid_nonce', $redirect ) );
			exit;
		}

		$raw = wp_unslash( $_POST );
		$res = self::save_inquiry( $raw );

		if ( is_wp_error( $res ) ) {
			wp_safe_redirect(
				add_query_arg(
					array(
						'inquiry_status' => 'error',
						'inquiry_code'   => $res->get_error_code(),
					),
					$redirect
				)
			);
			exit;
		}

		$args = array(
			'inquiry_status' => 'success',
			'inquiry_id'     => absint( $res['id'] ),
		);
		wp_safe_redirect( add_query_arg( $args, $redirect ) );
		exit;
	}

	/**
	 * Handle REST API submission from JS.
	 *
	 * @param WP_REST_Request $request REST request object.
	 * @return WP_REST_Response|WP_Error
	 */
	public static function handle_rest_post( $request ) {
		$params = $request->get_params();
		$nonce  = isset( $params['ks_inquiry_nonce'] ) ? sanitize_text_field( (string) $params['ks_inquiry_nonce'] ) : '';

		if ( ! wp_verify_nonce( $nonce, 'ks_submit_inquiry' ) ) {
			return new WP_Error(
				'invalid_nonce',
				'Sesi formulir telah kedaluwarsa. Muat ulang halaman lalu coba kembali.',
				array( 'status' => 403 )
			);
		}

		$res = self::save_inquiry( $params );
		if ( is_wp_error( $res ) ) {
			return $res;
		}

		return new WP_REST_Response( $res, 201 );
	}
}
