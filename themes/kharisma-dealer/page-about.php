<?php
/**
 * Template Name: Tentang Kami
 * Dealership profile page.
 *
 * @package Kharisma_Dealer
 */

defined( 'ABSPATH' ) || exit;

get_header();

$ks_dealer_name = kharisma_theme_get_setting( 'dealer_name', 'PT Kharisma Sentosa Daihatsu Ambon' );
?>

<section class="ks-page-hero">
	<div class="ks-container">
		<nav class="ks-breadcrumbs" aria-label="Breadcrumb">
			<a href="<?php echo esc_url( home_url( '/' ) ); ?>">Beranda</a>
			<span aria-hidden="true">/</span>
			<span aria-current="page">Tentang Kami</span>
		</nav>
		<h1 class="ks-page-title"><?php the_title(); ?></h1>
		<p class="ks-page-lead"><?php echo esc_html( $ks_dealer_name ); ?>, showroom dan bengkel resmi Daihatsu di Kota Ambon, Maluku.</p>
	</div>
</section>

<section class="ks-section">
	<div class="ks-container">
		<div class="ks-split-grid">
			<div class="ks-prose">
				<?php
				while ( have_posts() ) :
					the_post();
					the_content();
				endwhile;
				?>
				<h2>Layanan Utama Kami</h2>
				<ul>
					<li><strong>Penjualan Unit Baru (Sales):</strong> Informasi tipe kendaraan, varian, ketersediaan warna, simulasi kredit, serta layanan tukar tambah.</li>
					<li><strong>Bengkel Resmi (Service):</strong> Perawatan berkala dan perbaikan kendaraan Daihatsu di kawasan Passo, Ambon.</li>
					<li><strong>Suku Cadang Asli (Spare Parts):</strong> Pemesanan komponen resmi sesuai tipe dan tahun produksi kendaraan.</li>
				</ul>
			</div>

			<aside class="ks-info-card">
				<h2 style="margin-top:0; font-size:1.2rem;">Informasi Dealer</h2>
				<div class="ks-info-row">
					<span class="ks-info-icon"><?php echo kharisma_theme_icon( 'map-pin' ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?></span>
					<div>
						<strong>Alamat</strong><br>
						<span style="color:var(--ks-ink-muted);"><?php echo esc_html( kharisma_theme_get_setting( 'address', '' ) ); ?></span>
					</div>
				</div>
				<div class="ks-info-row">
					<span class="ks-info-icon"><?php echo kharisma_theme_icon( 'phone' ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?></span>
					<div class="ks-tabular">
						<strong>Telepon</strong><br>
						<span><?php echo esc_html( kharisma_theme_get_setting( 'phone', '' ) ); ?></span>
					</div>
				</div>
				<div style="margin-top:18px; display:flex; flex-wrap:wrap; gap:10px;">
					<a class="ks-btn ks-btn-primary ks-btn-sm" href="<?php echo esc_url( kharisma_theme_catalogue_url() ); ?>">Lihat Katalog Mobil</a>
					<a class="ks-btn ks-btn-outline ks-btn-sm" href="<?php echo esc_url( kharisma_theme_contact_url() ); ?>">Hubungi Kami</a>
				</div>
			</aside>
		</div>
	</div>
</section>

<?php
get_footer();
