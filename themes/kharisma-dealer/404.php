<?php
/**
 * 404 Not Found template.
 *
 * @package Kharisma_Dealer
 */

defined( 'ABSPATH' ) || exit;

get_header();
?>

<section class="ks-section" style="padding: 80px 0;">
	<div class="ks-container" style="max-width: 640px; text-align:center;">
		<span class="ks-hero-kicker">404</span>
		<h1 class="ks-page-title">Halaman tidak ditemukan</h1>
		<p class="ks-section-desc" style="margin-inline:auto; margin-bottom:24px;">Alamat halaman yang Anda buka mungkin telah berubah atau belum tersedia.</p>
		<div style="display:flex; flex-wrap:wrap; justify-content:center; gap:10px;">
			<a class="ks-btn ks-btn-primary" href="<?php echo esc_url( home_url( '/' ) ); ?>">Kembali ke Beranda</a>
			<a class="ks-btn ks-btn-outline" href="<?php echo esc_url( kharisma_theme_catalogue_url() ); ?>">Buka Katalog Mobil</a>
		</div>
	</div>
</section>

<?php
get_footer();
