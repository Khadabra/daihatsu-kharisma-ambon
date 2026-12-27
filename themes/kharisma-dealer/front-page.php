<?php
/**
 * Homepage template (Showroom Jepang Modern & Presisi).
 *
 * @package Kharisma_Dealer
 */

defined( 'ABSPATH' ) || exit;

get_header();

$ks_dealer_name = kharisma_theme_get_setting( 'dealer_name', 'PT Kharisma Sentosa Daihatsu Ambon' );
$ks_address     = kharisma_theme_get_setting( 'address', 'Jl. Laksdya Leo Wattimena, Kelurahan Passo, Kecamatan Baguala, Kota Ambon, Maluku 97232' );
$ks_phone       = kharisma_theme_get_setting( 'phone', '(0911) 3682299' );
$ks_weekday     = kharisma_theme_get_setting( 'hours_weekday', 'Senin - Jumat: 08.00 - 16.30 WIT' );
$ks_saturday    = kharisma_theme_get_setting( 'hours_saturday', 'Sabtu: 08.00 - 12.00 WIT' );
$ks_sunday      = kharisma_theme_get_setting( 'hours_sunday', 'Minggu & Hari Libur Nasional: Tutup' );
$ks_maps        = kharisma_theme_get_setting( 'maps_url', '' );
$ks_wa_sales    = kharisma_theme_build_wa_url(
	kharisma_theme_get_setting( 'whatsapp_sales', '' ),
	'Halo Daihatsu Kharisma Sentosa Ambon, saya ingin konsultasi pembelian mobil baru.'
);

$ks_cat_url    = kharisma_theme_catalogue_url();
$ks_service_pg = get_page_by_path( 'servis-bengkel' );
$ks_sales_pg   = get_page_by_path( 'tim-sales' );
$ks_loc_pg     = get_page_by_path( 'lokasi-dealer' );
$ks_blog_pg    = get_page_by_path( 'berita-promo' );

$ks_vehicles = new WP_Query(
	array(
		'post_type'      => 'ks_vehicle',
		'post_status'    => 'publish',
		'posts_per_page' => 6,
		'orderby'        => array(
			'menu_order' => 'ASC',
			'title'      => 'ASC',
		),
	)
);

$ks_spotlight = null;
if ( $ks_vehicles->have_posts() ) {
	foreach ( $ks_vehicles->posts as $vp ) {
		if ( '1' === (string) get_post_meta( $vp->ID, '_ks_featured', true ) ) {
			$ks_spotlight = $vp;
			break;
		}
	}
	if ( ! $ks_spotlight ) {
		$ks_spotlight = $ks_vehicles->posts[0];
	}
}

$ks_terms = taxonomy_exists( 'ks_vehicle_category' )
	? get_terms( array( 'taxonomy' => 'ks_vehicle_category', 'hide_empty' => true ) )
	: array();

$ks_sales = new WP_Query(
	array(
		'post_type'      => 'ks_sales',
		'post_status'    => 'publish',
		'posts_per_page' => 3,
		'meta_query'     => array(
			'relation' => 'OR',
			array( 'key' => '_ks_sales_active', 'value' => '1' ),
			array( 'key' => '_ks_sales_active', 'compare' => 'NOT EXISTS' ),
		),
		'orderby'        => array( 'menu_order' => 'ASC', 'title' => 'ASC' ),
	)
);

$ks_news = new WP_Query(
	array(
		'post_type'      => 'post',
		'post_status'    => 'publish',
		'posts_per_page' => 4,
	)
);
?>

<section class="ks-hero-dark">
	<div class="ks-container">
		<div class="ks-hero-grid">
			<div class="ks-hero-copy">
				<div class="ks-kicker-dark">
					<span class="ks-kicker-rule" aria-hidden="true"></span>
					<span>Dealer Resmi Daihatsu, Passo Ambon</span>
				</div>
				<h1 class="ks-hero-title">Penjualan Unit, Bengkel Resmi, dan Suku Cadang Asli di Ambon.</h1>
				<p class="ks-hero-lead">
					<?php echo esc_html( $ks_dealer_name ); ?> melayani pembelian tunai dan kredit, perawatan berkala bengkel resmi, serta ketersediaan suku cadang Daihatsu untuk masyarakat Kota Ambon dan Maluku.
				</p>
				<div class="ks-hero-actions">
					<a class="ks-btn ks-btn-primary" href="<?php echo esc_url( $ks_cat_url ); ?>">Lihat Katalog Mobil</a>
					<?php if ( $ks_wa_sales ) : ?>
						<a class="ks-btn ks-btn-wa" href="<?php echo esc_url( $ks_wa_sales ); ?>" target="_blank" rel="noopener noreferrer">
							<?php echo kharisma_theme_icon( 'whatsapp' ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
							<span>Konsultasi via WhatsApp</span>
						</a>
					<?php else : ?>
						<a class="ks-btn ks-btn-ghost-dark" href="<?php echo esc_url( kharisma_theme_contact_url() ); ?>">Hubungi Tim Sales</a>
					<?php endif; ?>
				</div>
			</div>

			<aside class="ks-stage-pedestal" aria-label="Unit unggulan">
				<?php if ( $ks_spotlight ) : ?>
					<?php
					$sp_price = (string) get_post_meta( $ks_spotlight->ID, '_ks_price_display', true );
					$sp_tag   = (string) get_post_meta( $ks_spotlight->ID, '_ks_tagline', true );
					$sp_terms = get_the_terms( $ks_spotlight->ID, 'ks_vehicle_category' );
					$sp_cat   = ( ! is_wp_error( $sp_terms ) && ! empty( $sp_terms ) ) ? $sp_terms[0]->name : 'Daihatsu';
					?>
					<div class="ks-stage-media">
						<?php if ( has_post_thumbnail( $ks_spotlight->ID ) ) : ?>
							<?php
							echo get_the_post_thumbnail(
								$ks_spotlight->ID,
								'ks-vehicle-hero',
								array(
									'fetchpriority' => 'high',
									'alt'           => get_the_title( $ks_spotlight->ID ),
								)
							);
							?>
						<?php else : ?>
							<div class="ks-stage-placeholder" role="img" aria-label="Foto resmi <?php echo esc_attr( get_the_title( $ks_spotlight->ID ) ); ?> belum diunggah">
								<svg width="180" height="80" viewBox="0 0 160 72" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
									<path d="M22 46L34 26C37 21 43 18 49 18H101C108 18 115 22 119 28L128 38H142C146 38 150 42 150 46V52C150 54 148 56 146 56H136M44 56H112M18 56H14C12 56 10 54 10 52V49C10 47 12 46 14 46H22Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
									<circle cx="38" cy="56" r="10" stroke="currentColor" stroke-width="2"/>
									<circle cx="122" cy="56" r="10" stroke="currentColor" stroke-width="2"/>
									<path d="M40 38H116M74 18V38" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
								</svg>
								<span>Foto resmi belum diunggah</span>
							</div>
						<?php endif; ?>
					</div>
					<div class="ks-stage-body">
						<span class="ks-stage-eyebrow">Sorotan <?php echo esc_html( $sp_cat ); ?></span>
						<h2 class="ks-stage-title"><?php echo esc_html( get_the_title( $ks_spotlight->ID ) ); ?></h2>
						<?php if ( $sp_tag ) : ?>
							<p class="ks-stage-desc"><?php echo esc_html( $sp_tag ); ?></p>
						<?php endif; ?>
						<div class="ks-stage-foot">
							<div>
								<span class="ks-stage-price-label">Harga OTR Ambon Mulai</span>
								<span class="ks-stage-price ks-tabular"><?php echo esc_html( $sp_price ? $sp_price : '[Perlu Konfirmasi Harga OTR Ambon]' ); ?></span>
							</div>
							<a class="ks-btn ks-btn-ghost-dark ks-btn-sm" href="<?php echo esc_url( get_permalink( $ks_spotlight->ID ) ); ?>">Detail Unit</a>
						</div>
					</div>
				<?php else : ?>
					<div class="ks-stage-body">
						<span class="ks-stage-eyebrow">Katalog Kosong</span>
						<h2 class="ks-stage-title">Tambahkan Unit Mobil</h2>
						<p class="ks-stage-desc">Gunakan menu Unit Mobil di Dashboard WordPress untuk menampilkan sorotan utama showroom.</p>
					</div>
				<?php endif; ?>
			</aside>
		</div>

		<div class="ks-hero-strip">
			<div class="ks-hero-strip-item">
				<span class="ks-hero-strip-label">Alamat Showroom</span>
				<span class="ks-hero-strip-val">Jl. Laksdya Leo Wattimena, Passo, Ambon</span>
			</div>
			<div class="ks-hero-strip-item ks-tabular">
				<span class="ks-hero-strip-label">Jam Operasional (WIT)</span>
				<span class="ks-hero-strip-val"><?php echo esc_html( $ks_weekday ); ?></span>
			</div>
			<div class="ks-hero-strip-item ks-tabular">
				<span class="ks-hero-strip-label">Telepon Kantor</span>
				<span class="ks-hero-strip-val">
					<?php if ( $ks_phone ) : ?>
						<a href="<?php echo esc_url( 'tel:' . preg_replace( '/[^0-9+]/', '', $ks_phone ) ); ?>"><?php echo esc_html( $ks_phone ); ?></a>
					<?php else : ?>
						Hubungi halaman Kontak
					<?php endif; ?>
				</span>
			</div>
		</div>
	</div>
</section>

<section class="ks-section ks-section-lineup" id="katalog-unggulan">
	<div class="ks-container">
		<div class="ks-section-head">
			<div>
				<span class="ks-section-eyebrow">Lini Kendaraan</span>
				<h2 class="ks-section-title">Katalog Unit Daihatsu</h2>
			</div>
			<a class="ks-text-link-dark" href="<?php echo esc_url( $ks_cat_url ); ?>">
				<span>Buka Semua Unit</span>
				<?php echo kharisma_theme_icon( 'chevron' ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
			</a>
		</div>

		<?php if ( ! is_wp_error( $ks_terms ) && ! empty( $ks_terms ) ) : ?>
			<div class="ks-filter-bar ks-filter-bar-ruled" data-catalogue-controls>
				<div class="ks-underline-tabs" role="tablist" aria-label="Filter kategori mobil">
					<button type="button" class="ks-tab-underline is-active" data-filter="all" role="tab" aria-selected="true">Semua Unit</button>
					<?php foreach ( $ks_terms as $term ) : ?>
						<button type="button" class="ks-tab-underline" data-filter="<?php echo esc_attr( $term->slug ); ?>" role="tab" aria-selected="false"><?php echo esc_html( $term->name ); ?></button>
					<?php endforeach; ?>
				</div>
			</div>
		<?php endif; ?>

		<?php if ( $ks_vehicles->have_posts() ) : ?>
			<div class="ks-vehicle-grid" data-catalogue-grid>
				<?php
				while ( $ks_vehicles->have_posts() ) :
					$ks_vehicles->the_post();
					get_template_part( 'template-parts/vehicle-card' );
				endwhile;
				wp_reset_postdata();
				?>
			</div>
			<div class="ks-empty-state" data-catalogue-empty hidden>
				<h3>Belum ada unit pada kategori ini</h3>
				<p>Pilih kategori lain atau buka halaman katalog lengkap untuk melihat seluruh unit Daihatsu.</p>
			</div>
		<?php else : ?>
			<div class="ks-empty-state">
				<h3>Katalog mobil belum tersedia</h3>
				<p>Admin dapat menambahkan unit melalui menu <strong>Unit Mobil</strong> di Dashboard WordPress.</p>
			</div>
		<?php endif; ?>
	</div>
</section>

<section class="ks-section ks-section-stone">
	<div class="ks-container">
		<div class="ks-3s-editorial">
			<div class="ks-3s-intro">
				<span class="ks-section-eyebrow">Standar Layanan 3S</span>
				<h2 class="ks-section-title">Satu Dealer Untuk Pembelian dan Perawatan.</h2>
				<p class="ks-section-desc">Seluruh layanan utama Daihatsu tersedia di kawasan Passo, Kecamatan Baguala, Kota Ambon untuk memudahkan pemilik kendaraan pribadi maupun armada usaha.</p>
				<div class="ks-3s-intro-cta">
					<a class="ks-btn ks-btn-dark" href="<?php echo esc_url( $ks_cat_url ); ?>">Jelajahi Unit</a>
					<?php if ( $ks_service_pg ) : ?>
						<a class="ks-btn ks-btn-outline" href="<?php echo esc_url( get_permalink( $ks_service_pg ) ); ?>">Booking Servis</a>
					<?php endif; ?>
				</div>
			</div>

			<ol class="ks-service-rows">
				<li class="ks-service-row">
					<span class="ks-service-num ks-tabular" aria-hidden="true">01</span>
					<div class="ks-service-content">
						<h3>Penjualan Unit Baru &amp; Simulasi Kredit</h3>
						<p>Konsultasikan pilihan tipe, warna, harga OTR Ambon, simulasi uang muka, tenor cicilan, tukar tambah, atau jadwal test drive langsung bersama konsultan sales.</p>
						<?php if ( $ks_sales_pg ) : ?>
							<a class="ks-text-link" href="<?php echo esc_url( get_permalink( $ks_sales_pg ) ); ?>">
								<span>Hubungi Tim Sales</span>
								<?php echo kharisma_theme_icon( 'chevron' ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
							</a>
						<?php endif; ?>
					</div>
				</li>

				<li class="ks-service-row">
					<span class="ks-service-num ks-tabular" aria-hidden="true">02</span>
					<div class="ks-service-content">
						<h3>Bengkel Resmi &amp; Perawatan Berkala</h3>
						<p>Jadwalkan servis rutin sesuai kilometer, ganti oli, pemeriksaan rem, aki, dan perbaikan umum agar antrean kunjungan Anda lebih teratur.</p>
						<?php if ( $ks_service_pg ) : ?>
							<a class="ks-text-link" href="<?php echo esc_url( get_permalink( $ks_service_pg ) ); ?>">
								<span>Jadwalkan Booking Servis</span>
								<?php echo kharisma_theme_icon( 'chevron' ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
							</a>
						<?php endif; ?>
					</div>
				</li>

				<li class="ks-service-row">
					<span class="ks-service-num ks-tabular" aria-hidden="true">03</span>
					<div class="ks-service-content">
						<h3>Suku Cadang Asli Daihatsu</h3>
						<p>Pastikan ketersediaan dan estimasi harga komponen resmi dengan menyebutkan model dan tahun produksi kendaraan Anda ke bagian bengkel.</p>
						<?php if ( $ks_service_pg ) : ?>
							<a class="ks-text-link" href="<?php echo esc_url( get_permalink( $ks_service_pg ) ); ?>">
								<span>Tanyakan Suku Cadang</span>
								<?php echo kharisma_theme_icon( 'chevron' ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
							</a>
						<?php endif; ?>
					</div>
				</li>
			</ol>
		</div>
	</div>
</section>

<section class="ks-section ks-section-sales">
	<div class="ks-container">
		<div class="ks-section-head">
			<div>
				<span class="ks-section-eyebrow">Kontak Langsung</span>
				<h2 class="ks-section-title">Tim Sales Ambon</h2>
				<p class="ks-section-desc">Pilih konsultan penjualan sesuai kebutuhan kendaraan keluarga atau armada niaga Anda.</p>
			</div>
			<?php if ( $ks_sales_pg ) : ?>
				<a class="ks-text-link-dark" href="<?php echo esc_url( get_permalink( $ks_sales_pg ) ); ?>">
					<span>Semua Konsultan Sales</span>
					<?php echo kharisma_theme_icon( 'chevron' ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
				</a>
			<?php endif; ?>
		</div>

		<?php if ( $ks_sales->have_posts() ) : ?>
			<div class="ks-sales-grid">
				<?php
				while ( $ks_sales->have_posts() ) :
					$ks_sales->the_post();
					get_template_part( 'template-parts/sales-card' );
				endwhile;
				wp_reset_postdata();
				?>
			</div>
		<?php else : ?>
			<div class="ks-empty-state">
				<h3>Profil tim sales belum ditambahkan</h3>
				<p>Admin dapat menambahkan nama, foto, dan nomor WhatsApp sales melalui menu <strong>Tim Sales</strong>.</p>
			</div>
		<?php endif; ?>
	</div>
</section>

<?php if ( $ks_news->have_posts() ) : ?>
<section class="ks-section ks-section-stone">
	<div class="ks-container">
		<div class="ks-section-head">
			<div>
				<span class="ks-section-eyebrow">Jurnal &amp; Informasi</span>
				<h2 class="ks-section-title">Berita &amp; Panduan Pemilik</h2>
			</div>
			<?php if ( $ks_blog_pg ) : ?>
				<a class="ks-text-link-dark" href="<?php echo esc_url( get_permalink( $ks_blog_pg ) ); ?>">
					<span>Lihat Semua Artikel</span>
					<?php echo kharisma_theme_icon( 'chevron' ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
				</a>
			<?php endif; ?>
		</div>

		<div class="ks-news-editorial">
			<?php
			$ks_idx = 0;
			while ( $ks_news->have_posts() ) :
				$ks_news->the_post();
				if ( 0 === $ks_idx ) :
					?>
					<article class="ks-news-lead">
						<?php if ( has_post_thumbnail() ) : ?>
							<a class="ks-news-lead-media" href="<?php the_permalink(); ?>">
								<?php the_post_thumbnail( 'large', array( 'loading' => 'lazy' ) ); ?>
							</a>
						<?php endif; ?>
						<div class="ks-post-meta ks-tabular"><?php echo esc_html( get_the_date( 'j F Y' ) ); ?></div>
						<h3 class="ks-news-lead-title"><a href="<?php the_permalink(); ?>"><?php the_title(); ?></a></h3>
						<p class="ks-post-excerpt"><?php echo esc_html( wp_trim_words( get_the_excerpt(), 28 ) ); ?></p>
						<a class="ks-text-link" href="<?php the_permalink(); ?>">
							<span>Baca Artikel Lengkap</span>
							<?php echo kharisma_theme_icon( 'chevron' ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
						</a>
					</article>
					<div class="ks-news-list">
					<?php
				else :
					?>
					<article class="ks-news-row">
						<div class="ks-post-meta ks-tabular"><?php echo esc_html( get_the_date( 'j F Y' ) ); ?></div>
						<h3 class="ks-news-row-title"><a href="<?php the_permalink(); ?>"><?php the_title(); ?></a></h3>
						<p class="ks-post-excerpt"><?php echo esc_html( wp_trim_words( get_the_excerpt(), 18 ) ); ?></p>
						<a class="ks-text-link" href="<?php the_permalink(); ?>">
							<span>Baca</span>
							<?php echo kharisma_theme_icon( 'chevron' ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
						</a>
					</article>
					<?php
				endif;
				++$ks_idx;
			endwhile;
			wp_reset_postdata();
			if ( $ks_idx >= 1 ) {
				echo '</div>';
			}
			?>
		</div>
	</div>
</section>
<?php endif; ?>

<section class="ks-section ks-section-showroom">
	<div class="ks-container">
		<div class="ks-showroom-grid">
			<div>
				<div class="ks-kicker-dark">
					<span class="ks-kicker-rule" aria-hidden="true"></span>
					<span>Kunjungi Dealer</span>
				</div>
				<h2 class="ks-showroom-title">Showroom &amp; Bengkel Passo, Ambon</h2>
				<p class="ks-showroom-desc">Silakan datang langsung untuk melihat lini unit atau konfirmasi jadwal servis dan test drive melalui telepon kantor terlebih dahulu.</p>
				<div class="ks-showroom-actions">
					<?php if ( $ks_maps ) : ?>
						<a class="ks-btn ks-btn-primary" href="<?php echo esc_url( $ks_maps ); ?>" target="_blank" rel="noopener noreferrer">Petunjuk Arah Google Maps</a>
					<?php endif; ?>
					<?php if ( $ks_loc_pg ) : ?>
						<a class="ks-btn ks-btn-ghost-dark" href="<?php echo esc_url( get_permalink( $ks_loc_pg ) ); ?>">Detail Lokasi</a>
					<?php endif; ?>
				</div>
			</div>

			<dl class="ks-showroom-specs ks-tabular">
				<div class="ks-showroom-spec-row">
					<dt>Alamat</dt>
					<dd><?php echo esc_html( $ks_address ); ?></dd>
				</div>
				<div class="ks-showroom-spec-row">
					<dt>Hari Kerja</dt>
					<dd><?php echo esc_html( preg_replace( '/^Senin\s*-\s*Jumat:\s*/i', '', $ks_weekday ) ); ?></dd>
				</div>
				<div class="ks-showroom-spec-row">
					<dt>Sabtu</dt>
					<dd><?php echo esc_html( preg_replace( '/^Sabtu:\s*/i', '', $ks_saturday ) ); ?></dd>
				</div>
				<div class="ks-showroom-spec-row">
					<dt>Libur</dt>
					<dd><?php echo esc_html( preg_replace( '/^Minggu[^:]*:\s*/i', '', $ks_sunday ) ); ?></dd>
				</div>
				<?php if ( $ks_phone ) : ?>
					<div class="ks-showroom-spec-row">
						<dt>Telepon</dt>
						<dd><a href="<?php echo esc_url( 'tel:' . preg_replace( '/[^0-9+]/', '', $ks_phone ) ); ?>"><?php echo esc_html( $ks_phone ); ?></a></dd>
					</div>
				<?php endif; ?>
			</dl>
		</div>
	</div>
</section>

<?php
get_footer();
