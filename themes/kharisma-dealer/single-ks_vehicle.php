<?php
/**
 * Single Vehicle Detail template.
 *
 * @package Kharisma_Dealer
 */

defined( 'ABSPATH' ) || exit;

get_header();

while ( have_posts() ) :
	the_post();
	$ks_id         = get_the_ID();
	$ks_title      = get_the_title();
	$ks_price      = (string) get_post_meta( $ks_id, '_ks_price_display', true );
	$ks_tagline    = (string) get_post_meta( $ks_id, '_ks_tagline', true );
	$ks_engine     = (string) get_post_meta( $ks_id, '_ks_engine', true );
	$ks_trans      = (string) get_post_meta( $ks_id, '_ks_transmission', true );
	$ks_fuel       = (string) get_post_meta( $ks_id, '_ks_fuel', true );
	$ks_seats      = (string) get_post_meta( $ks_id, '_ks_seats', true );
	$ks_dimensions = (string) get_post_meta( $ks_id, '_ks_dimensions', true );
	$ks_status     = (string) get_post_meta( $ks_id, '_ks_status_label', true );
	$ks_variants   = get_post_meta( $ks_id, '_ks_variants', true );
	if ( ! is_array( $ks_variants ) ) {
		$ks_variants = array();
	}

	// Build gallery image URLs (featured image + gallery meta IDs).
	$ks_gallery = array();
	if ( has_post_thumbnail( $ks_id ) ) {
		$thumb_id = get_post_thumbnail_id( $ks_id );
		$full_url = wp_get_attachment_image_url( $thumb_id, 'ks-vehicle-hero' );
		$mini_url = wp_get_attachment_image_url( $thumb_id, 'thumbnail' );
		if ( $full_url ) {
			$ks_gallery[] = array(
				'full' => $full_url,
				'mini' => $mini_url ? $mini_url : $full_url,
				'alt'  => $ks_title,
			);
		}
	}
	$raw_ids = (string) get_post_meta( $ks_id, '_ks_gallery_ids', true );
	foreach ( array_filter( array_map( 'absint', explode( ',', $raw_ids ) ) ) as $att_id ) {
		$full_url = wp_get_attachment_image_url( $att_id, 'ks-vehicle-hero' );
		$mini_url = wp_get_attachment_image_url( $att_id, 'thumbnail' );
		if ( $full_url ) {
			$ks_gallery[] = array(
				'full' => $full_url,
				'mini' => $mini_url ? $mini_url : $full_url,
				'alt'  => get_post_meta( $att_id, '_wp_attachment_image_alt', true ) ? get_post_meta( $att_id, '_wp_attachment_image_alt', true ) : $ks_title,
			);
		}
	}

	$ks_wa_phone = preg_replace( '/[^0-9]/', '', (string) kharisma_theme_get_setting( 'whatsapp_sales', '' ) );
	$ks_wa_url   = kharisma_theme_build_wa_url(
		$ks_wa_phone,
		'Halo Daihatsu Kharisma Sentosa Ambon, saya ingin menanyakan harga OTR dan ketersediaan unit ' . $ks_title . '.'
	);

	$ks_terms    = get_the_terms( $ks_id, 'ks_vehicle_category' );
	$ks_cat_name = ( ! is_wp_error( $ks_terms ) && ! empty( $ks_terms ) ) ? $ks_terms[0]->name : 'Daihatsu';

	$ks_related = new WP_Query(
		array(
			'post_type'      => 'ks_vehicle',
			'post_status'    => 'publish',
			'post__not_in'   => array( $ks_id ),
			'posts_per_page' => 3,
			'orderby'        => 'menu_order',
			'order'          => 'ASC',
		)
	);
	?>

	<section class="ks-page-hero">
		<div class="ks-container">
			<nav class="ks-breadcrumbs" aria-label="Breadcrumb">
				<a href="<?php echo esc_url( home_url( '/' ) ); ?>">Beranda</a>
				<span aria-hidden="true">/</span>
				<a href="<?php echo esc_url( kharisma_theme_catalogue_url() ); ?>">Katalog Mobil</a>
				<span aria-hidden="true">/</span>
				<span aria-current="page"><?php echo esc_html( $ks_title ); ?></span>
			</nav>
			<div style="display:flex; flex-wrap:wrap; align-items:center; gap:12px;">
				<h1 class="ks-page-title" style="margin-bottom:4px;"><?php echo esc_html( $ks_title ); ?></h1>
				<?php if ( $ks_status ) : ?>
					<span class="ks-vehicle-tag" style="position:static;"><?php echo esc_html( $ks_status ); ?></span>
				<?php endif; ?>
			</div>
			<?php if ( $ks_tagline ) : ?>
				<p class="ks-page-lead"><?php echo esc_html( $ks_tagline ); ?></p>
			<?php endif; ?>
		</div>
	</section>

	<section class="ks-section">
		<div class="ks-container">
			<div class="ks-detail-grid">
				<div>
					<div class="ks-gallery-main" id="ks-gallery-main">
						<?php if ( ! empty( $ks_gallery ) ) : ?>
							<img id="ks-gallery-hero-img" src="<?php echo esc_url( $ks_gallery[0]['full'] ); ?>" alt="<?php echo esc_attr( $ks_gallery[0]['alt'] ); ?>" fetchpriority="high">
						<?php else : ?>
							<?php echo kharisma_theme_vehicle_placeholder( $ks_title ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
						<?php endif; ?>
					</div>

					<?php if ( count( $ks_gallery ) > 1 ) : ?>
						<div class="ks-gallery-thumbs" role="group" aria-label="Galeri foto unit">
							<?php foreach ( $ks_gallery as $idx => $img ) : ?>
								<button
									type="button"
									class="ks-thumb-btn <?php echo 0 === $idx ? 'is-active' : ''; ?>"
									data-full="<?php echo esc_url( $img['full'] ); ?>"
									data-alt="<?php echo esc_attr( $img['alt'] ); ?>"
									aria-label="Lihat foto <?php echo absint( $idx + 1 ); ?>"
								>
									<img src="<?php echo esc_url( $img['mini'] ); ?>" alt="" loading="lazy">
								</button>
							<?php endforeach; ?>
						</div>
					<?php endif; ?>
				</div>

				<aside class="ks-summary-panel">
					<span class="ks-vehicle-cat"><?php echo esc_html( $ks_cat_name ); ?></span>
					<div style="margin:6px 0 4px;">
						<span class="ks-price-label">Harga OTR Ambon Mulai</span>
						<div class="ks-tabular" style="font-size:1.3rem; font-weight:800;" id="ks-selected-price">
							<?php echo esc_html( $ks_price ? $ks_price : '[Perlu Konfirmasi Harga OTR Ambon]' ); ?>
						</div>
					</div>
					<p id="ks-selected-variant-label" style="font-size:0.86rem; color:var(--ks-ink-muted); margin:0 0 14px;" hidden></p>

					<div class="ks-specs-list">
						<?php if ( $ks_engine ) : ?>
							<div class="ks-spec-item">
								<span class="ks-spec-label">Mesin</span>
								<span class="ks-spec-val"><?php echo esc_html( $ks_engine ); ?></span>
							</div>
						<?php endif; ?>
						<?php if ( $ks_trans ) : ?>
							<div class="ks-spec-item">
								<span class="ks-spec-label">Transmisi</span>
								<span class="ks-spec-val"><?php echo esc_html( $ks_trans ); ?></span>
							</div>
						<?php endif; ?>
						<?php if ( $ks_fuel ) : ?>
							<div class="ks-spec-item">
								<span class="ks-spec-label">Bahan Bakar</span>
								<span class="ks-spec-val"><?php echo esc_html( $ks_fuel ); ?></span>
							</div>
						<?php endif; ?>
						<?php if ( $ks_seats ) : ?>
							<div class="ks-spec-item">
								<span class="ks-spec-label">Kapasitas</span>
								<span class="ks-spec-val"><?php echo esc_html( $ks_seats ); ?></span>
							</div>
						<?php endif; ?>
						<?php if ( $ks_dimensions ) : ?>
							<div class="ks-spec-item" style="grid-column:1 / -1;">
								<span class="ks-spec-label">Dimensi (P x L x T)</span>
								<span class="ks-spec-val ks-tabular"><?php echo esc_html( $ks_dimensions ); ?></span>
							</div>
						<?php endif; ?>
					</div>

					<div style="display:grid; gap:10px;">
						<?php if ( $ks_wa_url ) : ?>
							<a
								class="ks-btn ks-btn-wa"
								id="ks-vehicle-wa-btn"
								data-wa-phone="<?php echo esc_attr( $ks_wa_phone ); ?>"
								data-vehicle-title="<?php echo esc_attr( $ks_title ); ?>"
								href="<?php echo esc_url( $ks_wa_url ); ?>"
								target="_blank"
								rel="noopener noreferrer"
							>
								<?php echo kharisma_theme_icon( 'whatsapp' ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
								<span>Tanya Promo &amp; OTR via WhatsApp</span>
							</a>
						<?php endif; ?>
						<a class="ks-btn ks-btn-outline" href="<?php echo esc_url( kharisma_theme_contact_url() ); ?>">Ajukan Simulasi Kredit / Test Drive</a>
					</div>
				</aside>
			</div>

			<?php if ( ! empty( $ks_variants ) ) : ?>
				<div style="margin-top:44px;">
					<h2 class="ks-section-title" style="margin-bottom:14px;">Daftar Varian &amp; Harga OTR</h2>
					<p style="color:var(--ks-ink-muted); margin-top:0; margin-bottom:16px;">Pilih salah satu varian di bawah untuk menyesuaikan pesan pertanyaan Anda ke WhatsApp sales.</p>
					<div class="ks-variant-table-wrap">
						<table class="ks-variant-table">
							<thead>
								<tr>
									<th>Varian</th>
									<th>Transmisi</th>
									<th>Harga OTR Ambon</th>
									<th>Aksi</th>
								</tr>
							</thead>
							<tbody>
								<?php foreach ( $ks_variants as $idx => $variant ) : ?>
									<?php
									$v_name  = isset( $variant['name'] ) ? $variant['name'] : '';
									$v_trans = isset( $variant['transmission'] ) ? $variant['transmission'] : '-';
									$v_price = isset( $variant['price'] ) ? $variant['price'] : '[Perlu Konfirmasi Harga OTR Ambon]';
									?>
									<tr class="<?php echo 0 === $idx ? 'is-selected' : ''; ?>" data-variant-row>
										<td><strong><?php echo esc_html( $v_name ); ?></strong></td>
										<td><?php echo esc_html( $v_trans ); ?></td>
										<td class="ks-tabular"><?php echo esc_html( $v_price ); ?></td>
										<td>
											<button
												type="button"
												class="ks-btn ks-btn-outline ks-btn-sm ks-select-variant"
												data-variant-name="<?php echo esc_attr( $v_name ); ?>"
												data-variant-price="<?php echo esc_attr( $v_price ); ?>"
											>Pilih Tipe</button>
										</td>
									</tr>
								<?php endforeach; ?>
							</tbody>
						</table>
					</div>
				</div>
			<?php endif; ?>

			<?php if ( get_the_content() ) : ?>
				<div style="margin-top:44px;" class="ks-prose">
					<h2>Deskripsi Unit</h2>
					<?php the_content(); ?>
				</div>
			<?php endif; ?>
		</div>
	</section>

	<?php if ( $ks_related->have_posts() ) : ?>
		<section class="ks-section ks-section-alt">
			<div class="ks-container">
				<div class="ks-section-head">
					<h2 class="ks-section-title">Unit Daihatsu Lainnya</h2>
					<a class="ks-btn ks-btn-outline ks-btn-sm" href="<?php echo esc_url( kharisma_theme_catalogue_url() ); ?>">Semua Unit</a>
				</div>
				<div class="ks-vehicle-grid">
					<?php
					while ( $ks_related->have_posts() ) :
						$ks_related->the_post();
						get_template_part( 'template-parts/vehicle-card' );
					endwhile;
					wp_reset_postdata();
					?>
				</div>
			</div>
		</section>
	<?php endif; ?>
	<?php
endwhile;

get_footer();
