<?php
/**
 * Vehicle Category taxonomy archive fallback.
 *
 * @package Kharisma_Dealer
 */

defined( 'ABSPATH' ) || exit;

get_header();
$ks_term = get_queried_object();
?>

<section class="ks-page-hero">
	<div class="ks-container">
		<nav class="ks-breadcrumbs" aria-label="Breadcrumb">
			<a href="<?php echo esc_url( home_url( '/' ) ); ?>">Beranda</a>
			<span aria-hidden="true">/</span>
			<a href="<?php echo esc_url( kharisma_theme_catalogue_url() ); ?>">Katalog Mobil</a>
			<span aria-hidden="true">/</span>
			<span aria-current="page"><?php echo esc_html( single_term_title( '', false ) ); ?></span>
		</nav>
		<h1 class="ks-page-title">Kategori: <?php echo esc_html( single_term_title( '', false ) ); ?></h1>
		<?php if ( ! empty( $ks_term->description ) ) : ?>
			<p class="ks-page-lead"><?php echo esc_html( $ks_term->description ); ?></p>
		<?php endif; ?>
	</div>
</section>

<section class="ks-section">
	<div class="ks-container">
		<?php if ( have_posts() ) : ?>
			<div class="ks-vehicle-grid">
				<?php
				while ( have_posts() ) :
					the_post();
					get_template_part( 'template-parts/vehicle-card' );
				endwhile;
				?>
			</div>
		<?php else : ?>
			<div class="ks-empty-state">
				<h3>Belum ada unit di kategori ini</h3>
				<p><a class="ks-text-link" href="<?php echo esc_url( kharisma_theme_catalogue_url() ); ?>">Kembali ke semua unit mobil</a></p>
			</div>
		<?php endif; ?>
	</div>
</section>

<?php
get_footer();
