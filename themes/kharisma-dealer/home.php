<?php
/**
 * Blog / Berita & Promo listing template.
 *
 * @package Kharisma_Dealer
 */

defined( 'ABSPATH' ) || exit;

get_header();
?>

<section class="ks-page-hero">
	<div class="ks-container">
		<nav class="ks-breadcrumbs" aria-label="Breadcrumb">
			<a href="<?php echo esc_url( home_url( '/' ) ); ?>">Beranda</a>
			<span aria-hidden="true">/</span>
			<span aria-current="page">Berita &amp; Promo</span>
		</nav>
		<h1 class="ks-page-title">Berita &amp; Informasi Dealer</h1>
		<p class="ks-page-lead">Artikel layanan bengkel, panduan memilih kendaraan, dan informasi resmi dari Daihatsu Kharisma Sentosa Ambon.</p>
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
						<?php if ( has_post_thumbnail() ) : ?>
							<a class="ks-post-thumb" href="<?php the_permalink(); ?>">
								<?php the_post_thumbnail( 'medium_large', array( 'loading' => 'lazy' ) ); ?>
							</a>
						<?php endif; ?>
						<div class="ks-post-body">
							<div class="ks-post-meta"><?php echo esc_html( get_the_date( 'j F Y' ) ); ?></div>
							<h2 class="ks-post-title"><a href="<?php the_permalink(); ?>"><?php the_title(); ?></a></h2>
							<p class="ks-post-excerpt"><?php echo esc_html( wp_trim_words( get_the_excerpt(), 22 ) ); ?></p>
							<a class="ks-text-link" href="<?php the_permalink(); ?>">
								<span>Baca Selengkapnya</span>
								<?php echo kharisma_theme_icon( 'chevron' ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
							</a>
						</div>
					</article>
				<?php endwhile; ?>
			</div>

			<div class="ks-pagination">
				<?php
				echo wp_kses_post(
					paginate_links(
						array(
							'prev_text' => 'Sebelumnya',
							'next_text' => 'Berikutnya',
						)
					)
				);
				?>
			</div>
		<?php else : ?>
			<div class="ks-empty-state">
				<h3>Belum ada artikel yang diterbitkan</h3>
				<p>Admin dapat menambahkan berita atau informasi promo melalui menu <strong>Pos</strong> di Dashboard WordPress.</p>
			</div>
		<?php endif; ?>
	</div>
</section>

<?php
get_footer();
