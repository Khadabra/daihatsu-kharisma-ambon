<?php
/**
 * Vehicle Catalogue archive template (/mobil/).
 *
 * @package Kharisma_Dealer
 */

defined( 'ABSPATH' ) || exit;

get_header();

$ks_terms = taxonomy_exists( 'ks_vehicle_category' )
	? get_terms( array( 'taxonomy' => 'ks_vehicle_category', 'hide_empty' => true ) )
	: array();

$ks_all_vehicles = new WP_Query(
	array(
		'post_type'      => 'ks_vehicle',
		'post_status'    => 'publish',
		'posts_per_page' => 50,
		'orderby'        => array( 'menu_order' => 'ASC', 'title' => 'ASC' ),
	)
);
?>

<section class="ks-page-hero">
	<div class="ks-container">
		<nav class="ks-breadcrumbs" aria-label="Breadcrumb">
			<a href="<?php echo esc_url( home_url( '/' ) ); ?>">Beranda</a>
			<span aria-hidden="true">/</span>
			<span aria-current="page">Katalog Mobil</span>
		</nav>
		<h1 class="ks-page-title">Katalog Mobil Daihatsu Ambon</h1>
		<p class="ks-page-lead">Telusuri seluruh lini unit penumpang dan niaga yang tersedia melalui PT Kharisma Sentosa Daihatsu Ambon. Harga OTR dapat dikonfirmasi langsung ke tim sales.</p>
	</div>
</section>

<section class="ks-section">
	<div class="ks-container">
		<div class="ks-filter-bar" data-catalogue-controls>
			<div class="ks-filter-tabs" role="tablist" aria-label="Filter kategori unit">
				<button type="button" class="ks-tab-btn is-active" data-filter="all" role="tab" aria-selected="true">Semua Unit</button>
				<?php if ( ! is_wp_error( $ks_terms ) && ! empty( $ks_terms ) ) : ?>
					<?php foreach ( $ks_terms as $term ) : ?>
						<button type="button" class="ks-tab-btn" data-filter="<?php echo esc_attr( $term->slug ); ?>" role="tab" aria-selected="false"><?php echo esc_html( $term->name ); ?></button>
					<?php endforeach; ?>
				<?php endif; ?>
			</div>

			<div class="ks-search-inline">
				<label for="ks-catalogue-search" class="ks-sr-only">Cari nama mobil</label>
				<span class="ks-search-icon"><?php echo kharisma_theme_icon( 'search' ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?></span>
				<input type="search" id="ks-catalogue-search" data-catalogue-search placeholder="Cari unit (cth: Xenia, Terios)...">
			</div>
		</div>

		<?php if ( $ks_all_vehicles->have_posts() ) : ?>
			<div class="ks-vehicle-grid" data-catalogue-grid>
				<?php
				while ( $ks_all_vehicles->have_posts() ) :
					$ks_all_vehicles->the_post();
					get_template_part( 'template-parts/vehicle-card' );
				endwhile;
				wp_reset_postdata();
				?>
			</div>
			<div class="ks-empty-state" data-catalogue-empty hidden>
				<h3>Tidak ada unit yang cocok</h3>
				<p>Coba kata kunci lain atau pilih tab <strong>Semua Unit</strong>.</p>
			</div>
		<?php else : ?>
			<div class="ks-empty-state">
				<h3>Belum ada unit mobil</h3>
				<p>Admin dapat menambahkan katalog unit melalui menu <strong>Unit Mobil</strong> di Dashboard WordPress.</p>
			</div>
		<?php endif; ?>
	</div>
</section>

<?php
get_footer();
