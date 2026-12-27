<?php
/**
 * Template Name: Tim Sales
 * Dedicated Sales Team directory page.
 *
 * @package Kharisma_Dealer
 */

defined( 'ABSPATH' ) || exit;

get_header();

$ks_sales = new WP_Query(
	array(
		'post_type'      => 'ks_sales',
		'post_status'    => 'publish',
		'posts_per_page' => 50,
		'meta_query'     => array(
			'relation' => 'OR',
			array( 'key' => '_ks_sales_active', 'value' => '1' ),
			array( 'key' => '_ks_sales_active', 'compare' => 'NOT EXISTS' ),
		),
		'orderby'        => array( 'menu_order' => 'ASC', 'title' => 'ASC' ),
	)
);
?>

<section class="ks-page-hero">
	<div class="ks-container">
		<nav class="ks-breadcrumbs" aria-label="Breadcrumb">
			<a href="<?php echo esc_url( home_url( '/' ) ); ?>">Beranda</a>
			<span aria-hidden="true">/</span>
			<span aria-current="page">Tim Sales</span>
		</nav>
		<h1 class="ks-page-title"><?php the_title(); ?></h1>
		<p class="ks-page-lead">Pilih konsultan sales resmi <?php echo esc_html( kharisma_theme_get_setting( 'dealer_name', 'PT Kharisma Sentosa Daihatsu Ambon' ) ); ?> untuk konsultasi pembelian tunai, kredit, atau tukar tambah.</p>
	</div>
</section>

<section class="ks-section">
	<div class="ks-container">
		<?php if ( have_posts() ) : ?>
			<?php
			while ( have_posts() ) :
				the_post();
				if ( trim( get_the_content() ) ) :
					?>
					<div class="ks-prose" style="margin-bottom:28px;">
						<?php the_content(); ?>
					</div>
					<?php
				endif;
			endwhile;
			?>
		<?php endif; ?>

		<?php if ( $ks_sales->have_posts() ) : ?>
			<div class="ks-sales-grid">
				<?php
				while ( $ks_sales->have_posts() ) :
					$ks_sales->the_post();
					get_template_part( 'template-parts/sales-card', null, array( 'heading_tag' => 'h2' ) );
				endwhile;
				wp_reset_postdata();
				?>
			</div>
		<?php else : ?>
			<div class="ks-empty-state">
				<h3>Data tim sales belum tersedia</h3>
				<p>Silakan hubungi telepon kantor <?php echo esc_html( kharisma_theme_get_setting( 'phone', '(0911) 3682299' ) ); ?> atau kirim pesan melalui halaman Hubungi Kami.</p>
				<p><a class="ks-btn ks-btn-primary ks-btn-sm" href="<?php echo esc_url( kharisma_theme_contact_url() ); ?>">Buka Hubungi Kami</a></p>
			</div>
		<?php endif; ?>
	</div>
</section>

<?php
get_footer();
