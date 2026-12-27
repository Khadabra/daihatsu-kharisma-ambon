<?php
/**
 * Reusable Inquiry & Booking Service Form.
 * Accepts $args['mode'] = 'contact' | 'service'.
 *
 * @package Kharisma_Dealer
 */

defined( 'ABSPATH' ) || exit;

$ks_mode       = ( isset( $args['mode'] ) && 'service' === $args['mode'] ) ? 'service' : 'contact';
$ks_status     = isset( $_GET['inquiry_status'] ) ? sanitize_text_field( wp_unslash( $_GET['inquiry_status'] ) ) : '';
$ks_current    = home_url( add_query_arg( array(), isset( $_SERVER['REQUEST_URI'] ) ? sanitize_text_field( wp_unslash( $_SERVER['REQUEST_URI'] ) ) : '/' ) );
$ks_current    = remove_query_arg( array( 'inquiry_status', 'inquiry_id', 'inquiry_code' ), $ks_current );
$ks_form_id    = 'ks-inquiry-form-' . $ks_mode;
$ks_wa_setting = 'service' === $ks_mode
	? kharisma_theme_get_setting( 'whatsapp_service', '' )
	: kharisma_theme_get_setting( 'whatsapp_sales', '' );
if ( '' === $ks_wa_setting ) {
	$ks_wa_setting = kharisma_theme_get_setting( 'whatsapp_sales', '' );
}
$ks_wa_fallback = kharisma_theme_build_wa_url(
	$ks_wa_setting,
	'service' === $ks_mode
		? 'Halo Bengkel Daihatsu Kharisma Sentosa Ambon, saya ingin menjadwalkan booking servis.'
		: 'Halo Daihatsu Kharisma Sentosa Ambon, saya ingin menanyakan promo dan ketersediaan unit.'
);

$ks_vehicles = get_posts(
	array(
		'post_type'      => 'ks_vehicle',
		'post_status'    => 'publish',
		'posts_per_page' => 50,
		'orderby'        => 'menu_order title',
		'order'          => 'ASC',
	)
);
?>
<div class="ks-form-card">
	<?php if ( 'success' === $ks_status ) : ?>
		<div class="ks-alert ks-alert-ok" role="status">
			<strong>Pesan terkirim.</strong> Permintaan Anda telah tersimpan di sistem dealer kami. Tim kami akan menghubungi nomor yang Anda cantumkan.
			<?php if ( $ks_wa_fallback ) : ?>
				<div style="margin-top:10px;">
					<a class="ks-btn ks-btn-wa ks-btn-sm" href="<?php echo esc_url( $ks_wa_fallback ); ?>" target="_blank" rel="noopener noreferrer">
						<?php echo kharisma_theme_icon( 'whatsapp' ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
						<span>Lanjutkan Konfirmasi via WhatsApp</span>
					</a>
				</div>
			<?php endif; ?>
		</div>
	<?php elseif ( 'error' === $ks_status || 'invalid_nonce' === $ks_status ) : ?>
		<div class="ks-alert ks-alert-err" role="alert">
			<strong>Gagal mengirim pesan.</strong> Pastikan nama lengkap dan nomor WhatsApp/telepon sudah terisi dengan benar, lalu coba lagi.
		</div>
	<?php endif; ?>

	<div class="ks-alert ks-alert-ok ks-js-feedback" hidden role="status"></div>
	<div class="ks-alert ks-alert-err ks-js-error" hidden role="alert"></div>

	<form id="<?php echo esc_attr( $ks_form_id ); ?>" class="ks-inquiry-form" method="post" action="<?php echo esc_url( admin_url( 'admin-post.php' ) ); ?>">
		<input type="hidden" name="action" value="kharisma_submit_inquiry">
		<input type="hidden" name="redirect_to" value="<?php echo esc_url( $ks_current ); ?>">
		<?php wp_nonce_field( 'ks_submit_inquiry', 'ks_inquiry_nonce' ); ?>

		<div class="ks-hp-field" aria-hidden="true">
			<label for="<?php echo esc_attr( $ks_form_id ); ?>-website">Jangan diisi</label>
			<input type="text" id="<?php echo esc_attr( $ks_form_id ); ?>-website" name="website_url" tabindex="-1" autocomplete="off">
		</div>

		<div class="ks-form-grid">
			<div class="ks-field">
				<label for="<?php echo esc_attr( $ks_form_id ); ?>-name">Nama Lengkap *</label>
				<input type="text" id="<?php echo esc_attr( $ks_form_id ); ?>-name" name="name" autocomplete="name" required placeholder="Contoh: Budi Santoso">
			</div>

			<div class="ks-field">
				<label for="<?php echo esc_attr( $ks_form_id ); ?>-phone">Nomor WhatsApp / Telepon *</label>
				<input type="tel" id="<?php echo esc_attr( $ks_form_id ); ?>-phone" name="phone" autocomplete="tel" required placeholder="Contoh: 0812xxxxxxxx">
			</div>

			<?php if ( 'service' === $ks_mode ) : ?>
				<input type="hidden" name="inquiry_type" value="Booking Servis">
				<div class="ks-field">
					<label for="<?php echo esc_attr( $ks_form_id ); ?>-subject">Tipe Kendaraan &amp; Layanan</label>
					<input type="text" id="<?php echo esc_attr( $ks_form_id ); ?>-subject" name="subject" placeholder="Contoh: Xenia 2022 - Servis 20.000 km">
				</div>
				<div class="ks-field">
					<label for="<?php echo esc_attr( $ks_form_id ); ?>-date">Rencana Tanggal Servis</label>
					<input type="date" id="<?php echo esc_attr( $ks_form_id ); ?>-date" name="service_date">
				</div>
			<?php else : ?>
				<div class="ks-field">
					<label for="<?php echo esc_attr( $ks_form_id ); ?>-type">Keperluan</label>
					<select id="<?php echo esc_attr( $ks_form_id ); ?>-type" name="inquiry_type">
						<option value="Tanya Harga / Promo">Tanya Harga / Promo</option>
						<option value="Simulasi Kredit">Simulasi Kredit</option>
						<option value="Jadwal Test Drive">Jadwal Test Drive</option>
						<option value="Booking Servis">Booking Servis</option>
						<option value="Pertanyaan Umum">Pertanyaan Umum</option>
					</select>
				</div>
				<div class="ks-field">
					<label for="<?php echo esc_attr( $ks_form_id ); ?>-subject">Unit Mobil (opsional)</label>
					<select id="<?php echo esc_attr( $ks_form_id ); ?>-subject" name="subject">
						<option value="">Belum memilih unit</option>
						<?php foreach ( $ks_vehicles as $v ) : ?>
							<option value="<?php echo esc_attr( $v->post_title ); ?>"><?php echo esc_html( $v->post_title ); ?></option>
						<?php endforeach; ?>
					</select>
				</div>
			<?php endif; ?>

			<div class="ks-field ks-field-full">
				<label for="<?php echo esc_attr( $ks_form_id ); ?>-message">Catatan Tambahan</label>
				<textarea id="<?php echo esc_attr( $ks_form_id ); ?>-message" name="message" placeholder="<?php echo 'service' === $ks_mode ? 'Tuliskan keluhan kendaraan atau kebutuhan suku cadang.' : 'Tuliskan pertanyaan seputar DP, tenor kredit, warna unit, atau jadwal kunjungan.'; ?>"></textarea>
			</div>

			<div class="ks-field ks-field-full" style="flex-direction:row; flex-wrap:wrap; gap:10px; align-items:center;">
				<button type="submit" class="ks-btn ks-btn-primary">
					<?php echo 'service' === $ks_mode ? 'Kirim Jadwal Booking Servis' : 'Kirim Permintaan'; ?>
				</button>
				<?php if ( $ks_wa_fallback ) : ?>
					<a class="ks-btn ks-btn-wa" href="<?php echo esc_url( $ks_wa_fallback ); ?>" target="_blank" rel="noopener noreferrer">
						<?php echo kharisma_theme_icon( 'whatsapp' ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
						<span>Chat Langsung WhatsApp</span>
					</a>
				<?php endif; ?>
			</div>
		</div>
	</form>
</div>
