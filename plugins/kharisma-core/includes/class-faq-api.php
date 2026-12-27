<?php
/**
 * Public read-only REST API endpoint for FAQ Chatbot data.
 * Never exposes administrator emails, private settings, or user records.
 *
 * @package Kharisma_Core
 */

defined( 'ABSPATH' ) || exit;

class Kharisma_Core_FAQ_API {

	/**
	 * Hook registrations.
	 */
	public static function init() {
		add_action( 'rest_api_init', array( __CLASS__, 'register_routes' ) );
	}

	/**
	 * Register REST route.
	 */
	public static function register_routes() {
		register_rest_route(
			'kharisma/v1',
			'/faq',
			array(
				'methods'             => 'GET',
				'callback'            => array( __CLASS__, 'get_faq_payload' ),
				'permission_callback' => '__return_true',
			)
		);
	}

	/**
	 * Build sanitized public FAQ payload.
	 *
	 * @return array<string, mixed>
	 */
	public static function build_payload() {
		$query = new WP_Query(
			array(
				'post_type'      => 'ks_faq',
				'post_status'    => 'publish',
				'posts_per_page' => 100,
				'orderby'        => array(
					'menu_order' => 'ASC',
					'title'      => 'ASC',
				),
				'no_found_rows'  => true,
			)
		);

		$faqs = array();
		if ( $query->have_posts() ) {
			foreach ( $query->posts as $post ) {
				$terms    = get_the_terms( $post->ID, 'ks_faq_category' );
				$category = ( ! is_wp_error( $terms ) && ! empty( $terms ) ) ? $terms[0]->name : 'Umum';
				$raw_kw   = (string) get_post_meta( $post->ID, '_ks_faq_keywords', true );
				$kw_list  = array_values(
					array_filter(
						array_map( 'trim', explode( ',', $raw_kw ) )
					)
				);

				$raw_question = html_entity_decode( wp_strip_all_tags( get_the_title( $post ) ), ENT_QUOTES | ENT_HTML5, 'UTF-8' );
				$raw_answer   = html_entity_decode(
					wp_strip_all_tags( apply_filters( 'the_content', $post->post_content ), false ),
					ENT_QUOTES | ENT_HTML5,
					'UTF-8'
				);

				$faqs[] = array(
					'id'        => absint( $post->ID ),
					'question'  => trim( $raw_question ),
					'answer'    => trim( $raw_answer ),
					'keywords'  => $kw_list,
					'category'  => sanitize_text_field( $category ),
					'suggested' => ( '1' === (string) get_post_meta( $post->ID, '_ks_faq_suggested', true ) ),
				);
			}
		}

		$wa_phone = kharisma_get_setting( 'whatsapp_sales', '' );
		$wa_url   = kharisma_build_wa_url(
			$wa_phone,
			'Halo Daihatsu Kharisma Sentosa Ambon, saya memiliki pertanyaan yang belum terjawab di FAQ website.'
		);

		return array(
			'faqs'   => $faqs,
			'dealer' => array(
				'name'         => sanitize_text_field( (string) kharisma_get_setting( 'dealer_short_name', 'Daihatsu Kharisma Sentosa Ambon' ) ),
				'phone'        => sanitize_text_field( (string) kharisma_get_setting( 'phone', '' ) ),
				'whatsapp_url' => esc_url_raw( $wa_url ),
				'greeting'     => sanitize_text_field( (string) kharisma_get_setting( 'chatbot_greeting', '' ) ),
				'contact_url'  => esc_url_raw( home_url( '/hubungi-kami/' ) ),
			),
		);
	}

	/**
	 * REST API callback.
	 *
	 * @return WP_REST_Response
	 */
	public static function get_faq_payload() {
		return new WP_REST_Response( self::build_payload(), 200 );
	}
}
