<?php
/**
 * Footer template (Deep architectural showroom footer).
 *
 * @package Kharisma_Dealer
 */

defined( 'ABSPATH' ) || exit;

$ks_dealer_name = kharisma_theme_get_setting( 'dealer_name', 'PT Kharisma Sentosa Daihatsu Ambon' );
$ks_address     = kharisma_theme_get_setting( 'address', 'Jl. Laksdya Leo Wattimena, Kelurahan Passo, Kecamatan Baguala, Kota Ambon, Maluku 97232' );
$ks_phone       = kharisma_theme_get_setting( 'phone', '(0911) 3682299' );
$ks_weekday     = kharisma_theme_get_setting( 'hours_weekday', 'Senin - Jumat: 08.00 - 16.30 WIT' );
$ks_saturday    = kharisma_theme_get_setting( 'hours_saturday', 'Sabtu: 08.00 - 12.00 WIT' );
$ks_sunday      = kharisma_theme_get_setting( 'hours_sunday', 'Minggu & Hari Libur Nasional: Tutup' );
$ks_maps        = kharisma_theme_get_setting( 'maps_url', '' );
$ks_wa_sales    = kharisma_theme_build_wa_url(
	kharisma_theme_get_setting( 'whatsapp_sales', '' ),
	'Halo Daihatsu Kharisma Sentosa Ambon, saya ingin bertanya tentang unit Daihatsu.'
);
?>
</main>

<footer class="ks-footer">
	<div class="ks-container">
		<div class="ks-footer-grid">
			<div class="ks-footer-brand">
				<div class="ks-footer-mark">DAIHATSU</div>
				<h2><?php echo esc_html( $ks_dealer_name ); ?></h2>
				<p><?php echo esc_html( $ks_address ); ?></p>
				<?php if ( $ks_maps ) : ?>
					<a class="ks-footer-map-link" href="<?php echo esc_url( $ks_maps ); ?>" target="_blank" rel="noopener noreferrer">
						Buka Lokasi di Google Maps
					</a>
				<?php endif; ?>
			</div>

			<div>
				<h3>Direktori</h3>
				<ul class="ks-footer-links">
					<li><a href="<?php echo esc_url( home_url( '/' ) ); ?>">Beranda</a></li>
					<li><a href="<?php echo esc_url( kharisma_theme_catalogue_url() ); ?>">Katalog Mobil</a></li>
					<?php
					$footer_pages = array(
						'servis-bengkel' => 'Servis & Bengkel',
						'tim-sales'      => 'Tim Sales',
						'lokasi-dealer'  => 'Lokasi Dealer',
						'berita-promo'   => 'Berita & Promo',
						'tentang-kami'   => 'Tentang Kami',
						'hubungi-kami'   => 'Hubungi Kami',
					);
					foreach ( $footer_pages as $slug => $label ) :
						$p = get_page_by_path( $slug );
						if ( $p ) :
							?>
							<li><a href="<?php echo esc_url( get_permalink( $p ) ); ?>"><?php echo esc_html( $label ); ?></a></li>
						<?php endif; ?>
					<?php endforeach; ?>
				</ul>
			</div>

			<div>
				<h3>Kontak &amp; Jam Operasional</h3>
				<ul class="ks-footer-links ks-tabular">
					<?php if ( $ks_phone ) : ?>
						<li>Telepon: <a class="ks-footer-phone" href="<?php echo esc_url( 'tel:' . preg_replace( '/[^0-9+]/', '', $ks_phone ) ); ?>"><?php echo esc_html( $ks_phone ); ?></a></li>
					<?php endif; ?>
					<li><?php echo esc_html( $ks_weekday ); ?></li>
					<li><?php echo esc_html( $ks_saturday ); ?></li>
					<li><?php echo esc_html( $ks_sunday ); ?></li>
				</ul>
				<?php if ( $ks_wa_sales ) : ?>
					<div class="ks-footer-cta">
						<a class="ks-btn ks-btn-wa ks-btn-sm" href="<?php echo esc_url( $ks_wa_sales ); ?>" target="_blank" rel="noopener noreferrer">
							<?php echo kharisma_theme_icon( 'whatsapp' ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
							<span>WhatsApp Sales</span>
						</a>
					</div>
				<?php endif; ?>
			</div>
		</div>

		<div class="ks-footer-bottom">
			<span>&copy; <?php echo esc_html( gmdate( 'Y' ) ); ?> <?php echo esc_html( $ks_dealer_name ); ?>.</span>
			<span>Harga OTR dan ketersediaan unit mengikuti konfirmasi resmi dealer.</span>
		</div>
	</div>
</footer>

<?php
if ( '1' === (string) kharisma_theme_get_setting( 'chatbot_enabled', '1' ) ) {
	get_template_part( 'template-parts/faq-chatbot' );
}
wp_footer();
?>
</body>
</html>
