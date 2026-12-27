<?php
/**
 * Template Name: Servis & Bengkel
 * Official workshop service info and booking form.
 *
 * @package Kharisma_Dealer
 */

defined( 'ABSPATH' ) || exit;

get_header();

$ks_weekday  = kharisma_theme_get_setting( 'hours_weekday', 'Senin - Jumat: 08.00 - 16.30 WIT' );
$ks_saturday = kharisma_theme_get_setting( 'hours_saturday', 'Sabtu: 08.00 - 12.00 WIT' );
$ks_sunday   = kharisma_theme_get_setting( 'hours_sunday', 'Minggu & Hari Libur Nasional: Tutup' );
$ks_phone    = kharisma_theme_get_setting( 'phone', '(0911) 3682299' );
?>

<section class="ks-page-hero">
	<div class="ks-container">
		<nav class="ks-breadcrumbs" aria-label="Breadcrumb">
			<a href="<?php echo esc_url( home_url( '/' ) ); ?>">Beranda</a>
			<span aria-hidden="true">/</span>
			<span aria-current="page">Servis &amp; Bengkel</span>
		</nav>
		<h1 class="ks-page-title"><?php the_title(); ?></h1>
		<p class="ks-page-lead">Ajukan jadwal perawatan berkala, pemeriksaan kendaraan, atau pertanyaan suku cadang asli di bengkel resmi Passo, Ambon.</p>
	</div>
</section>

<section class="ks-section">
	<div class="ks-container">
		<div class="ks-split-grid">
			<div>
				<?php if ( have_posts() ) : ?>
					<?php
					while ( have_posts() ) :
						the_post();
						if ( trim( get_the_content() ) ) :
							?>
							<div class="ks-prose" style="margin-bottom:24px;">
								<?php the_content(); ?>
							</div>
							<?php
						endif;
					endwhile;
					?>
				<?php endif; ?>

				<div class="ks-info-card">
					<div class="ks-info-row">
						<span class="ks-info-icon"><?php echo kharisma_theme_icon( 'wrench' ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?></span>
						<div>
							<strong>Perawatan Berkala &amp; Perbaikan Umum</strong><br>
							<span style="color:var(--ks-ink-muted);">Servis rutin sesuai interval kilometer, ganti oli, pemeriksaan rem, aki, dan keluhan ringan kendaraan Daihatsu.</span>
						</div>
					</div>
					<div class="ks-info-row">
						<span class="ks-info-icon"><?php echo kharisma_theme_icon( 'shield' ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?></span>
						<div>
							<strong>Suku Cadang Asli</strong><br>
							<span style="color:var(--ks-ink-muted);">Sertakan tipe mobil dan tahun kendaraan saat mengisi formulir untuk mengecek ketersediaan komponen.</span>
						</div>
					</div>
					<div class="ks-info-row">
						<span class="ks-info-icon"><?php echo kharisma_theme_icon( 'clock' ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?></span>
						<div class="ks-tabular">
							<strong>Jam Operasional Bengkel</strong><br>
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
								<strong>Telepon Bengkel / Kantor</strong><br>
								<a href="<?php echo esc_url( 'tel:' . preg_replace( '/[^0-9+]/', '', $ks_phone ) ); ?>" style="font-weight:700; color:var(--ks-accent);"><?php echo esc_html( $ks_phone ); ?></a>
							</div>
						</div>
					<?php endif; ?>
				</div>
			</div>

			<div>
				<h2 class="ks-section-title" style="margin-bottom:14px;">Formulir Booking Servis</h2>
				<?php get_template_part( 'template-parts/inquiry-form', null, array( 'mode' => 'service' ) ); ?>
			</div>
		</div>
	</div>
</section>

<?php
get_footer();
