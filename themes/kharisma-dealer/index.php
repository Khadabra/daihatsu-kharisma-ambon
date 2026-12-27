<?php
/**
 * Fallback index template.
 *
 * @package Kharisma_Dealer
 */

defined( 'ABSPATH' ) || exit;

get_header();
?>

<section class="ks-page-hero">
	<div class="ks-container">
		<h1 class="ks-page-title"><?php echo is_search() ? 'Hasil Pencarian' : esc_html( get_bloginfo( 'name' ) ); ?></h1>
	</div>
</section>

<section class="ks-section">
	<div class="ks-container">
		<?php if ( have_posts() ) : ?>
			<div class="ks-post-grid">
				<?php
				while ( have_posts() ) :
					the_post();
					?>
					<article class="ks-post-card">
						<div class="ks-post-body">
							<h2 class="ks-post-title"><a href="<?php the_permalink(); ?>"><?php the_title(); ?></a></h2>
							<p class="ks-post-excerpt"><?php echo esc_html( wp_trim_words( get_the_excerpt(), 20 ) ); ?></p>
							<a class="ks-text-link" href="<?php the_permalink(); ?>">Baca</a>
						</div>
					</article>
				<?php endwhile; ?>
			</div>
		<?php else : ?>
			<div class="ks-empty-state">
				<h3>Konten belum tersedia</h3>
				<p>Silakan kembali ke <a href="<?php echo esc_url( home_url( '/' ) ); ?>" style="color:var(--ks-accent); font-weight:700;">Beranda</a>.</p>
			</div>
		<?php endif; ?>
	</div>
</section>

<?php
get_footer();
