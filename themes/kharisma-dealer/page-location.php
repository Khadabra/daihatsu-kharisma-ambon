<?php
/**
 * Template Name: Lokasi Dealer
 * Dealer address, operating hours (WIT), and Google Maps.
 *
 * @package Kharisma_Dealer
 */

defined( 'ABSPATH' ) || exit;

get_header();

$ks_address  = kharisma_theme_get_setting( 'address', '' );
$ks_phone    = kharisma_theme_get_setting( 'phone', '' );
$ks_weekday  = kharisma_theme_get_setting( 'hours_weekday', '' );
$ks_saturday = kharisma_theme_get_setting( 'hours_saturday', '' );
$ks_sunday   = kharisma_theme_get_setting( 'hours_sunday', '' );
$ks_maps_url = kharisma_theme_get_setting( 'maps_url', '' );
$ks_embed    = kharisma_theme_get_setting( 'maps_embed_src', '' );
?>

<section class="ks-page-hero">
	<div class="ks-container">
		<nav class="ks-breadcrumbs" aria-label="Breadcrumb">
			<a href="<?php echo esc_url( home_url( '/' ) ); ?>">Beranda</a>
			<span aria-hidden="true">/</span>
			<span aria-current="page">Lokasi Dealer</span>
		</nav>
		<h1 class="ks-page-title"><?php the_title(); ?></h1>
		<p class="ks-page-lead">Temukan alamat lengkap, jam operasional waktu setempat (WIT), dan petunjuk arah menuju showroom kami di Ambon.</p>
	</div>
</section>

<section class="ks-section">
	<div class="ks-container">
		<div class="ks-split-grid">
			<div class="ks-info-card">
				<div class="ks-info-row">
					<span class="ks-info-icon"><?php echo kharisma_theme_icon( 'map-pin' ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?></span>
					<div>
						<strong>Alamat Resmi</strong><br>
						<span style="color:var(--ks-ink-muted);"><?php echo esc_html( $ks_address ); ?></span>
					</div>
				</div>

				<div class="ks-info-row">
					<span class="ks-info-icon"><?php echo kharisma_theme_icon( 'clock' ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?></span>
					<div class="ks-tabular">
						<strong>Jam Operasional (WIT)</strong><br>
						<span style="color:var(--ks-ink-muted);">
							<?php echo esc_html( $ks_weekday ); ?><br>
							<?php echo esc_html( $ks_saturday ); ?><br>
							<?php echo esc_html( $ks_sunday ); ?>
						</span>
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

				<?php if ( $ks_maps_url ) : ?>
					<div style="margin-top:20px;">
						<a class="ks-btn ks-btn-dark" href="<?php echo esc_url( $ks_maps_url ); ?>" target="_blank" rel="noopener noreferrer">Buka Petunjuk Arah di Google Maps</a>
					</div>
				<?php endif; ?>
			</div>

			<div class="ks-map-frame">
				<?php if ( $ks_embed && 0 === strpos( $ks_embed, 'https://www.google.com/maps/embed' ) ) : ?>
					<iframe
						src="<?php echo esc_url( $ks_embed ); ?>"
						title="Peta lokasi <?php echo esc_attr( kharisma_theme_get_setting( 'dealer_name', 'Daihatsu Kharisma Sentosa Ambon' ) ); ?>"
						loading="lazy"
						referrerpolicy="no-referrer-when-downgrade"
						allowfullscreen
					></iframe>
				<?php else : ?>
					<div class="ks-map-fallback">
						<p style="margin-top:0; font-weight:700;">Peta interaktif belum tersedia</p>
						<?php if ( current_user_can( 'manage_options' ) ) : ?>
							<p style="color:var(--ks-ink-muted); font-size:0.9rem;">Catatan admin: Tambahkan URL embed Google Maps melalui <strong>Dealer Daihatsu &gt; Pengaturan Dealer</strong>.</p>
						<?php else : ?>
							<p style="color:var(--ks-ink-muted); font-size:0.9rem;">Gunakan tombol di bawah untuk membuka petunjuk arah showroom kami langsung di Google Maps.</p>
						<?php endif; ?>
						<?php if ( $ks_maps_url ) : ?>
							<a class="ks-btn ks-btn-primary ks-btn-sm" href="<?php echo esc_url( $ks_maps_url ); ?>" target="_blank" rel="noopener noreferrer">Lihat Lokasi di Google Maps</a>
						<?php endif; ?>
					</div>
				<?php endif; ?>
			</div>
		</div>
	</div>
</section>

<?php
get_footer();
