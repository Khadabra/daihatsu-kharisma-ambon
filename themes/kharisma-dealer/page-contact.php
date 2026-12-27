<?php
/**
 * Template Name: Hubungi Kami
 * Contact & inquiry page.
 *
 * @package Kharisma_Dealer
 */

defined( 'ABSPATH' ) || exit;

get_header();

$ks_address  = kharisma_theme_get_setting( 'address', '' );
$ks_phone    = kharisma_theme_get_setting( 'phone', '' );
$ks_weekday  = kharisma_theme_get_setting( 'hours_weekday', '' );
$ks_saturday = kharisma_theme_get_setting( 'hours_saturday', '' );
$ks_sales_pg = get_page_by_path( 'tim-sales' );
?>

<section class="ks-page-hero">
	<div class="ks-container">
		<nav class="ks-breadcrumbs" aria-label="Breadcrumb">
			<a href="<?php echo esc_url( home_url( '/' ) ); ?>">Beranda</a>
			<span aria-hidden="true">/</span>
			<span aria-current="page">Hubungi Kami</span>
		</nav>
		<h1 class="ks-page-title"><?php the_title(); ?></h1>
		<p class="ks-page-lead">Kirimkan pertanyaan mengenai harga OTR Ambon, simulasi kredit, jadwal test drive, atau kebutuhan kendaraan usaha Anda.</p>
	</div>
</section>

<section class="ks-section">
	<div class="ks-container">
		<div class="ks-split-grid">
			<div>
				<h2 class="ks-section-title" style="margin-bottom:14px;">Kirim Pesan ke Dealer</h2>
				<?php get_template_part( 'template-parts/inquiry-form', null, array( 'mode' => 'contact' ) ); ?>
			</div>

			<div class="ks-info-card">
				<h2 style="margin-top:0; font-size:1.25rem;">Kontak Resmi Dealer</h2>
				<div class="ks-info-row">
					<span class="ks-info-icon"><?php echo kharisma_theme_icon( 'map-pin' ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?></span>
					<div>
						<strong>Alamat Showroom</strong><br>
						<span style="color:var(--ks-ink-muted);"><?php echo esc_html( $ks_address ); ?></span>
					</div>
				</div>
				<?php if ( $ks_phone ) : ?>
					<div class="ks-info-row">
						<span class="ks-info-icon"><?php echo kharisma_theme_icon( 'phone' ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?></span>
						<div class="ks-tabular">
							<strong>Telepon Kantor</strong><br>
							<a href="<?php echo esc_url( 'tel:' . preg_replace( '/[^0-9+]/', '', $ks_phone ) ); ?>" style="font-weight:700; color:var(--ks-accent);"><?php echo esc_html( $ks_phone ); ?></a>
						</div>
					</div>
				<?php endif; ?>
				<div class="ks-info-row">
					<span class="ks-info-icon"><?php echo kharisma_theme_icon( 'clock' ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?></span>
					<div class="ks-tabular">
						<strong>Jam Layanan</strong><br>
						<span style="color:var(--ks-ink-muted);"><?php echo esc_html( $ks_weekday ); ?><br><?php echo esc_html( $ks_saturday ); ?></span>
					</div>
				</div>
				<?php if ( $ks_sales_pg ) : ?>
					<div style="margin-top:18px;">
						<a class="ks-btn ks-btn-outline ks-btn-sm" href="<?php echo esc_url( get_permalink( $ks_sales_pg ) ); ?>">Pilih Konsultan Sales Langsung</a>
					</div>
				<?php endif; ?>
			</div>
		</div>
	</div>
</section>

<?php
get_footer();
