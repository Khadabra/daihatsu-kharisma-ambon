<?php
/**
 * Single article detail template.
 *
 * @package Kharisma_Dealer
 */

defined( 'ABSPATH' ) || exit;

get_header();

$ks_blog_page = get_page_by_path( 'berita-promo' );
$ks_blog_url  = $ks_blog_page ? get_permalink( $ks_blog_page ) : home_url( '/' );

while ( have_posts() ) :
	the_post();
	?>
	<section class="ks-page-hero">
		<div class="ks-container">
			<nav class="ks-breadcrumbs" aria-label="Breadcrumb">
				<a href="<?php echo esc_url( home_url( '/' ) ); ?>">Beranda</a>
				<span aria-hidden="true">/</span>
				<a href="<?php echo esc_url( $ks_blog_url ); ?>">Berita &amp; Promo</a>
				<span aria-hidden="true">/</span>
				<span aria-current="page"><?php the_title(); ?></span>
			</nav>
			<div class="ks-post-meta"><?php echo esc_html( get_the_date( 'j F Y' ) ); ?></div>
			<h1 class="ks-page-title"><?php the_title(); ?></h1>
		</div>
	</section>

	<article class="ks-section">
		<div class="ks-container">
			<div class="ks-prose">
				<?php if ( has_post_thumbnail() ) : ?>
					<div style="margin-bottom:24px; border-radius:var(--ks-radius-md); overflow:hidden; border:1px solid var(--ks-border);">
						<?php the_post_thumbnail( 'large', array( 'fetchpriority' => 'high' ) ); ?>
					</div>
				<?php endif; ?>

				<?php the_content(); ?>

				<div style="margin-top:32px; padding-top:20px; border-top:1px solid var(--ks-border); display:flex; flex-wrap:wrap; gap:10px;">
					<a class="ks-btn ks-btn-outline ks-btn-sm" href="<?php echo esc_url( $ks_blog_url ); ?>">Kembali ke Daftar Artikel</a>
					<a class="ks-btn ks-btn-primary ks-btn-sm" href="<?php echo esc_url( kharisma_theme_catalogue_url() ); ?>">Lihat Katalog Mobil</a>
				</div>
			</div>
		</div>
	</article>
	<?php
endwhile;

get_footer();
