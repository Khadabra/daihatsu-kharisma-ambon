<?php
/**
 * Default static page template.
 *
 * @package Kharisma_Dealer
 */

defined( 'ABSPATH' ) || exit;

get_header();

while ( have_posts() ) :
	the_post();
	?>
	<section class="ks-page-hero">
		<div class="ks-container">
			<nav class="ks-breadcrumbs" aria-label="Breadcrumb">
				<a href="<?php echo esc_url( home_url( '/' ) ); ?>">Beranda</a>
				<span aria-hidden="true">/</span>
				<span aria-current="page"><?php the_title(); ?></span>
			</nav>
			<h1 class="ks-page-title"><?php the_title(); ?></h1>
		</div>
	</section>

	<section class="ks-section">
		<div class="ks-container">
			<div class="ks-prose">
				<?php the_content(); ?>
			</div>
		</div>
	</section>
	<?php
endwhile;

get_footer();
