<?php
/**
 * Idempotent starter content seeder for initial site setup.
 * Clearly marks all sample/unverified items so dealers replace them before launch.
 *
 * @package Kharisma_Core
 */

defined( 'ABSPATH' ) || exit;

class Kharisma_Core_Seeder {

	/**
	 * Hook registrations.
	 */
	public static function init() {
		add_action( 'admin_post_kharisma_run_seeder', array( __CLASS__, 'handle_admin_seed' ) );
	}

	/**
	 * Render admin Setup Konten Awal page.
	 */
	public static function render_setup_page() {
		if ( ! current_user_can( 'manage_options' ) ) {
			return;
		}
		$done = isset( $_GET['seeded'] ) ? sanitize_text_field( wp_unslash( $_GET['seeded'] ) ) : '';
		?>
		<div class="wrap ks-admin-wrap">
			<h1>Setup Konten Awal Website Dealer</h1>
			<p class="description">
				Gunakan tombol di bawah sekali saja pada instalasi WordPress baru untuk membuat halaman standar, menu navigasi, contoh struktur katalog mobil Daihatsu, FAQ awal, dan slot profil tim sales.
			</p>
			<?php if ( '1' === $done ) : ?>
				<div class="notice notice-success is-dismissible">
					<p><strong>Berhasil:</strong> Struktur halaman, menu, dan data awal telah dibuat tanpa menimpa data yang sudah ada. Silakan periksa dan ganti setiap item berlabel <code>[Perlu Konfirmasi Dealer]</code> atau <code>[Data Contoh]</code> sebelum website dipublikasikan.</p>
				</div>
			<?php endif; ?>

			<div class="ks-card">
				<h2>Yang Akan Dibuat Secara Otomatis (Idempoten)</h2>
				<ul class="ks-setup-list">
					<li>Halaman utama: <strong>Beranda</strong>, <strong>Tentang Kami</strong>, <strong>Servis &amp; Bengkel</strong>, <strong>Lokasi Dealer</strong>, <strong>Tim Sales</strong>, <strong>Hubungi Kami</strong>, dan <strong>Berita &amp; Promo</strong>.</li>
					<li>Pengaturan <em>Reading</em> otomatis: Beranda sebagai halaman depan statis dan Berita &amp; Promo sebagai halaman artikel.</li>
					<li>Menu navigasi utama dan footer (mengarah hanya ke halaman yang sudah dibuat).</li>
					<li>6 unit mobil Daihatsu (dengan harga ditandai <code>[Perlu Konfirmasi Harga OTR Ambon]</code>).</li>
					<li>3 slot contoh Tim Sales (ditandai <code>[Data Contoh]</code>, tanpa nomor WA palsu).</li>
					<li>10 item FAQ dealer lokal Ambon untuk chatbot.</li>
					<li>2 artikel informasi layanan awal.</li>
				</ul>

				<form method="post" action="<?php echo esc_url( admin_url( 'admin-post.php' ) ); ?>">
					<input type="hidden" name="action" value="kharisma_run_seeder">
					<?php wp_nonce_field( 'kharisma_run_seeder_action', 'kharisma_seeder_nonce' ); ?>
					<p>
						<button type="submit" class="button button-primary button-hero">Jalankan Setup Konten Awal</button>
					</p>
				</form>
			</div>
		</div>
		<?php
	}

	/**
	 * Handle admin POST trigger for seeder.
	 */
	public static function handle_admin_seed() {
		if ( ! current_user_can( 'manage_options' ) ) {
			wp_die( 'Akses ditolak.', 403 );
		}
		if ( ! isset( $_POST['kharisma_seeder_nonce'] ) || ! wp_verify_nonce( sanitize_text_field( wp_unslash( $_POST['kharisma_seeder_nonce'] ) ), 'kharisma_run_seeder_action' ) ) {
			wp_die( 'Verifikasi keamanan gagal.', 403 );
		}

		self::seed_all();

		wp_safe_redirect( admin_url( 'admin.php?page=kharisma-dealer-setup&seeded=1' ) );
		exit;
	}

	/**
	 * Run full idempotent seeding sequence.
	 *
	 * @return array<string, int> Counts of newly created items.
	 */
	public static function seed_all() {
		$stats = array(
			'pages'    => self::seed_pages_and_menus(),
			'vehicles' => self::seed_vehicles(),
			'sales'    => self::seed_sales(),
			'faqs'     => self::seed_faqs(),
			'posts'    => self::seed_posts(),
		);
		if ( '' === (string) get_option( 'permalink_structure', '' ) ) {
			global $wp_rewrite;
			if ( isset( $wp_rewrite ) && is_object( $wp_rewrite ) ) {
				$wp_rewrite->set_permalink_structure( '/%postname%/' );
			}
		}
		flush_rewrite_rules();
		return $stats;
	}

	/**
	 * Helper: find existing post by slug and type.
	 *
	 * @param string $slug      Post slug.
	 * @param string $post_type Post type.
	 * @return int Post ID or 0.
	 */
	private static function find_by_slug( $slug, $post_type ) {
		$existing = get_posts(
			array(
				'name'           => $slug,
				'post_type'      => $post_type,
				'post_status'    => 'any',
				'posts_per_page' => 1,
				'fields'         => 'ids',
			)
		);
		return ! empty( $existing ) ? absint( $existing[0] ) : 0;
	}

	/**
	 * Create core pages, assign templates, Reading options, and menus.
	 *
	 * @return int Created page count.
	 */
	private static function seed_pages_and_menus() {
		$pages = array(
			'beranda'         => array(
				'title'    => 'Beranda',
				'template' => '',
				'content'  => '',
			),
			'tentang-kami'    => array(
				'title'    => 'Tentang Kami',
				'template' => 'page-about.php',
				'content'  => 'PT Kharisma Sentosa Daihatsu Ambon melayani kebutuhan kendaraan baru, perawatan berkala bengkel resmi, dan penyediaan suku cadang asli Daihatsu untuk masyarakat Ambon dan Maluku.',
			),
			'servis-bengkel'  => array(
				'title'    => 'Servis & Bengkel',
				'template' => 'page-service.php',
				'content'  => 'Jadwalkan perawatan berkala, pemeriksaan kendaraan, atau pemesanan suku cadang asli Daihatsu bersama tim teknisi kami di Ambon.',
			),
			'lokasi-dealer'   => array(
				'title'    => 'Lokasi Dealer',
				'template' => 'page-location.php',
				'content'  => 'Kunjungi showroom dan bengkel resmi kami di kawasan Passo, Kecamatan Baguala, Kota Ambon. Silakan konfirmasi jam operasional pada hari libur nasional sebelum berkunjung.',
			),
			'tim-sales'       => array(
				'title'    => 'Tim Sales',
				'template' => 'page-sales.php',
				'content'  => 'Pilih konsultan sales resmi Daihatsu Kharisma Sentosa Ambon untuk informasi harga OTR terbaru, ketersediaan unit, simulasi kredit, atau jadwal test drive.',
			),
			'hubungi-kami'    => array(
				'title'    => 'Hubungi Kami',
				'template' => 'page-contact.php',
				'content'  => 'Kirimkan pertanyaan seputar promo, harga OTR Ambon, simulasi kredit, atau jadwal test drive melalui formulir di bawah ini.',
			),
			'berita-promo'    => array(
				'title'    => 'Berita & Promo',
				'template' => '',
				'content'  => '',
			),
		);

		$page_ids = array();
		$created  = 0;

		foreach ( $pages as $slug => $cfg ) {
			$id = self::find_by_slug( $slug, 'page' );
			if ( ! $id ) {
				$id = wp_insert_post(
					array(
						'post_type'    => 'page',
						'post_status'  => 'publish',
						'post_name'    => $slug,
						'post_title'   => $cfg['title'],
						'post_content' => $cfg['content'],
					)
				);
				if ( ! is_wp_error( $id ) && $id > 0 ) {
					++$created;
				}
			}
			if ( ! is_wp_error( $id ) && $id > 0 ) {
				$page_ids[ $slug ] = $id;
				if ( '' !== $cfg['template'] ) {
					update_post_meta( $id, '_wp_page_template', $cfg['template'] );
				}
			}
		}

		if ( ! empty( $page_ids['beranda'] ) ) {
			update_option( 'show_on_front', 'page' );
			update_option( 'page_on_front', $page_ids['beranda'] );
		}
		if ( ! empty( $page_ids['berita-promo'] ) ) {
			update_option( 'page_for_posts', $page_ids['berita-promo'] );
		}

		// Create Primary Menu if not assigned yet.
		$locations = get_nav_menu_locations();
		if ( empty( $locations['primary'] ) ) {
			$menu_name = 'Navigasi Utama Daihatsu';
			$menu_obj  = wp_get_nav_menu_object( $menu_name );
			$menu_id   = $menu_obj ? $menu_obj->term_id : wp_create_nav_menu( $menu_name );

			if ( ! is_wp_error( $menu_id ) && empty( wp_get_nav_menu_items( $menu_id ) ) ) {
				wp_update_nav_menu_item(
					$menu_id,
					0,
					array(
						'menu-item-title'     => 'Beranda',
						'menu-item-object-id' => $page_ids['beranda'],
						'menu-item-object'    => 'page',
						'menu-item-type'      => 'post_type',
						'menu-item-status'    => 'publish',
					)
				);
				wp_update_nav_menu_item(
					$menu_id,
					0,
					array(
						'menu-item-title'  => 'Katalog Mobil',
						'menu-item-url'    => home_url( '/mobil/' ),
						'menu-item-type'   => 'custom',
						'menu-item-status' => 'publish',
					)
				);
				foreach ( array( 'servis-bengkel' => 'Servis', 'tim-sales' => 'Tim Sales', 'lokasi-dealer' => 'Lokasi', 'berita-promo' => 'Berita', 'tentang-kami' => 'Tentang' ) as $slug => $label ) {
					if ( ! empty( $page_ids[ $slug ] ) ) {
						wp_update_nav_menu_item(
							$menu_id,
							0,
							array(
								'menu-item-title'     => $label,
								'menu-item-object-id' => $page_ids[ $slug ],
								'menu-item-object'    => 'page',
								'menu-item-type'      => 'post_type',
								'menu-item-status'    => 'publish',
							)
						);
					}
				}
			}
			$locations['primary'] = $menu_id;
			set_theme_mod( 'nav_menu_locations', $locations );
		}

		return $created;
	}

	/**
	 * Seed starter Daihatsu lineup with explicit OTR confirmation placeholders.
	 *
	 * @return int Created count.
	 */
	private static function seed_vehicles() {
		$categories = array(
			'mpv'       => 'MPV',
			'suv'       => 'SUV',
			'hatchback' => 'Hatchback',
			'niaga'     => 'Niaga',
		);

		$term_ids = array();
		foreach ( $categories as $slug => $name ) {
			$term = term_exists( $slug, 'ks_vehicle_category' );
			if ( ! $term ) {
				$term = wp_insert_term( $name, 'ks_vehicle_category', array( 'slug' => $slug ) );
			}
			if ( ! is_wp_error( $term ) ) {
				$term_ids[ $slug ] = is_array( $term ) ? absint( $term['term_id'] ) : absint( $term );
			}
		}

		$vehicles = array(
			array(
				'slug'     => 'daihatsu-xenia',
				'title'    => 'All New Xenia',
				'cat'      => 'mpv',
				'tagline'  => 'MPV keluarga 7 penumpang dengan pilihan penggerak roda depan dan varian mesin 1.3L atau 1.5L.',
				'engine'   => '1.3L 1NR-VE / 1.5L 2NR-VE DOHC Dual VVT-i',
				'trans'    => 'Manual / CVT',
				'fuel'     => 'Bensin',
				'seats'    => '7 Penumpang',
				'dim'      => '4.395 x 1.730 x 1.700 mm',
				'featured' => '1',
				'status'   => 'Unit Populer',
				'order'    => 1,
				'variants' => array(
					array( 'name' => '1.3 M MT', 'transmission' => 'Manual', 'price' => '[Perlu Konfirmasi Harga OTR Ambon]' ),
					array( 'name' => '1.3 X CVT', 'transmission' => 'CVT', 'price' => '[Perlu Konfirmasi Harga OTR Ambon]' ),
					array( 'name' => '1.5 R CVT', 'transmission' => 'CVT', 'price' => '[Perlu Konfirmasi Harga OTR Ambon]' ),
				),
			),
			array(
				'slug'     => 'daihatsu-terios',
				'title'    => 'New Terios',
				'cat'      => 'suv',
				'tagline'  => 'SUV 7 penumpang dengan ground clearance tinggi untuk rute perkotaan maupun jalur luar kota di Maluku.',
				'engine'   => '1.5L 2NR-VE DOHC Dual VVT-i',
				'trans'    => 'Manual / Otomatis',
				'fuel'     => 'Bensin',
				'seats'    => '7 Penumpang',
				'dim'      => '4.455 x 1.695 x 1.705 mm',
				'featured' => '1',
				'status'   => 'Ready Konfirmasi',
				'order'    => 2,
				'variants' => array(
					array( 'name' => 'X MT', 'transmission' => 'Manual', 'price' => '[Perlu Konfirmasi Harga OTR Ambon]' ),
					array( 'name' => 'R MT', 'transmission' => 'Manual', 'price' => '[Perlu Konfirmasi Harga OTR Ambon]' ),
					array( 'name' => 'R Custom AT', 'transmission' => 'Otomatis', 'price' => '[Perlu Konfirmasi Harga OTR Ambon]' ),
				),
			),
			array(
				'slug'     => 'daihatsu-sigra',
				'title'    => 'New Sigra',
				'cat'      => 'mpv',
				'tagline'  => 'Mobil keluarga kompak 7 penumpang yang efisien untuk pemakaian harian di dalam kota Ambon.',
				'engine'   => '1.0L 1KR-VE / 1.2L 3NR-VE',
				'trans'    => 'Manual / Otomatis',
				'fuel'     => 'Bensin',
				'seats'    => '7 Penumpang',
				'dim'      => '4.110 x 1.655 x 1.600 mm',
				'featured' => '1',
				'status'   => '',
				'order'    => 3,
				'variants' => array(
					array( 'name' => '1.0 D MT', 'transmission' => 'Manual', 'price' => '[Perlu Konfirmasi Harga OTR Ambon]' ),
					array( 'name' => '1.2 X AT', 'transmission' => 'Otomatis', 'price' => '[Perlu Konfirmasi Harga OTR Ambon]' ),
					array( 'name' => '1.2 R Deluxe AT', 'transmission' => 'Otomatis', 'price' => '[Perlu Konfirmasi Harga OTR Ambon]' ),
				),
			),
			array(
				'slug'     => 'daihatsu-rocky',
				'title'    => 'Daihatsu Rocky',
				'cat'      => 'suv',
				'tagline'  => 'SUV kompak 5 penumpang dengan pilihan mesin 1.2L atau 1.0L turbo untuk mobilitas perkotaan yang lincah.',
				'engine'   => '1.2L WA-VE / 1.0L Turbo 1KR-VET',
				'trans'    => 'Manual / CVT',
				'fuel'     => 'Bensin',
				'seats'    => '5 Penumpang',
				'dim'      => '4.030 x 1.710 x 1.635 mm',
				'featured' => '1',
				'status'   => '',
				'order'    => 4,
				'variants' => array(
					array( 'name' => '1.2 M MT', 'transmission' => 'Manual', 'price' => '[Perlu Konfirmasi Harga OTR Ambon]' ),
					array( 'name' => '1.2 X CVT', 'transmission' => 'CVT', 'price' => '[Perlu Konfirmasi Harga OTR Ambon]' ),
					array( 'name' => '1.0 R TC CVT', 'transmission' => 'CVT', 'price' => '[Perlu Konfirmasi Harga OTR Ambon]' ),
				),
			),
			array(
				'slug'     => 'daihatsu-ayla',
				'title'    => 'All New Ayla',
				'cat'      => 'hatchback',
				'tagline'  => 'Hatchback kompak yang mudah diparkir dan hemat bahan bakar untuk aktivitas harian.',
				'engine'   => '1.0L KR-VE / 1.2L WA-VE',
				'trans'    => 'Manual / CVT',
				'fuel'     => 'Bensin',
				'seats'    => '5 Penumpang',
				'dim'      => '3.760 x 1.665 x 1.515 mm',
				'featured' => '0',
				'status'   => '',
				'order'    => 5,
				'variants' => array(
					array( 'name' => '1.0 M MT', 'transmission' => 'Manual', 'price' => '[Perlu Konfirmasi Harga OTR Ambon]' ),
					array( 'name' => '1.2 R CVT', 'transmission' => 'CVT', 'price' => '[Perlu Konfirmasi Harga OTR Ambon]' ),
				),
			),
			array(
				'slug'     => 'daihatsu-gran-max-pick-up',
				'title'    => 'Gran Max Pick Up',
				'cat'      => 'niaga',
				'tagline'  => 'Kendaraan niaga bak terbuka dengan kapasitas angkut andal untuk kebutuhan usaha dan distribusi barang.',
				'engine'   => '1.3L K3-DE / 1.5L 2NR-VE',
				'trans'    => 'Manual',
				'fuel'     => 'Bensin',
				'seats'    => '3 Penumpang',
				'dim'      => '4.195 x 1.665 x 1.850 mm',
				'featured' => '0',
				'status'   => 'Niaga',
				'order'    => 6,
				'variants' => array(
					array( 'name' => '1.3 STD GL', 'transmission' => 'Manual', 'price' => '[Perlu Konfirmasi Harga OTR Ambon]' ),
					array( 'name' => '1.5 STD AC PS', 'transmission' => 'Manual', 'price' => '[Perlu Konfirmasi Harga OTR Ambon]' ),
				),
			),
		);

		$created = 0;
		foreach ( $vehicles as $v ) {
			if ( self::find_by_slug( $v['slug'], 'ks_vehicle' ) ) {
				continue;
			}
			$id = wp_insert_post(
				array(
					'post_type'    => 'ks_vehicle',
					'post_status'  => 'publish',
					'post_name'    => $v['slug'],
					'post_title'   => $v['title'],
					'post_excerpt' => $v['tagline'],
					'post_content' => '<p>' . esc_html( $v['tagline'] ) . '</p><p><em>Catatan: Data harga OTR Ambon, promo, ketersediaan warna, dan spesifikasi detail per varian wajib dikonfirmasi dan diperbarui melalui Dashboard WordPress oleh pihak PT Kharisma Sentosa Daihatsu Ambon.</em></p>',
					'menu_order'   => $v['order'],
				)
			);
			if ( is_wp_error( $id ) || ! $id ) {
				continue;
			}
			++$created;

			update_post_meta( $id, '_ks_price_display', '[Perlu Konfirmasi Harga OTR Ambon]' );
			update_post_meta( $id, '_ks_price_numeric', '' );
			update_post_meta( $id, '_ks_tagline', $v['tagline'] );
			update_post_meta( $id, '_ks_engine', $v['engine'] );
			update_post_meta( $id, '_ks_transmission', $v['trans'] );
			update_post_meta( $id, '_ks_fuel', $v['fuel'] );
			update_post_meta( $id, '_ks_seats', $v['seats'] );
			update_post_meta( $id, '_ks_dimensions', $v['dim'] );
			update_post_meta( $id, '_ks_status_label', $v['status'] );
			update_post_meta( $id, '_ks_featured', $v['featured'] );
			update_post_meta( $id, '_ks_variants', $v['variants'] );

			if ( isset( $term_ids[ $v['cat'] ] ) ) {
				wp_set_object_terms( $id, array( $term_ids[ $v['cat'] ] ), 'ks_vehicle_category' );
			}
		}

		return $created;
	}

	/**
	 * Seed clearly labeled placeholder Sales Team slots (no fake phone numbers or fake photos).
	 *
	 * @return int Created count.
	 */
	private static function seed_sales() {
		$items = array(
			array(
				'slug' => 'contoh-sales-1',
				'name' => '[Data Contoh] Konsultan Sales 1',
				'role' => 'Sales Executive',
				'area' => 'Penjualan Umum & Kredit',
				'ord'  => 1,
			),
			array(
				'slug' => 'contoh-sales-2',
				'name' => '[Data Contoh] Konsultan Sales 2',
				'role' => 'Senior Sales Executive',
				'area' => 'Pembelian Tunai & Tukar Tambah',
				'ord'  => 2,
			),
			array(
				'slug' => 'contoh-sales-3',
				'name' => '[Data Contoh] Konsultan Sales 3',
				'role' => 'Sales Fleet & Niaga',
				'area' => 'Gran Max & Kendaraan Usaha',
				'ord'  => 3,
			),
		);

		$created = 0;
		foreach ( $items as $s ) {
			if ( self::find_by_slug( $s['slug'], 'ks_sales' ) ) {
				continue;
			}
			$id = wp_insert_post(
				array(
					'post_type'   => 'ks_sales',
					'post_status' => 'publish',
					'post_name'   => $s['slug'],
					'post_title'  => $s['name'],
					'menu_order'  => $s['ord'],
				)
			);
			if ( is_wp_error( $id ) || ! $id ) {
				continue;
			}
			++$created;
			update_post_meta( $id, '_ks_sales_role', $s['role'] );
			update_post_meta( $id, '_ks_sales_area', $s['area'] );
			update_post_meta( $id, '_ks_sales_whatsapp', '' );
			update_post_meta( $id, '_ks_sales_phone', '[Isi di Dashboard]' );
			update_post_meta( $id, '_ks_sales_wa_text', 'Halo, saya ingin konsultasi pembelian mobil Daihatsu di Kharisma Sentosa Ambon.' );
			update_post_meta( $id, '_ks_sales_active', '1' );
		}

		return $created;
	}

	/**
	 * Seed 10 real dealership FAQ entries for the rule-based FAQ matcher.
	 *
	 * @return int Created count.
	 */
	private static function seed_faqs() {
		$faqs = array(
			array(
				'slug'      => 'faq-lokasi-alamat-dealer',
				'question'  => 'Di mana alamat showroom Daihatsu Kharisma Sentosa Ambon?',
				'answer'    => 'Showroom berada di kawasan Jl. Laksdya Leo Wattimena, Kelurahan Passo, Kecamatan Baguala, Kota Ambon, Maluku 97232. Untuk petunjuk arah terbaru dan konfirmasi nomor gedung, buka halaman Lokasi Dealer.',
				'keywords'  => 'alamat, lokasi, showroom, passo, baguala, peta, google maps, dimana, tempat',
				'cat'       => 'Dealer & Lokasi',
				'suggested' => '1',
			),
			array(
				'slug'      => 'faq-jam-operasional',
				'question'  => 'Kapan jam buka showroom dan bengkel dealer?',
				'answer'    => 'Jam operasional kantor dan sales pada umumnya Senin sampai Jumat pukul 08.00 - 16.30 WIT, dan Sabtu pukul 08.00 - 12.00 WIT. Minggu dan hari libur nasional tutup. Harap konfirmasi melalui telepon (0911) 3682299 jika berencana datang mendekati jam tutup.',
				'keywords'  => 'jam buka, operasional, tutup, sabtu, minggu, wit, jadwal buka, hari kerja',
				'cat'       => 'Dealer & Lokasi',
				'suggested' => '1',
			),
			array(
				'slug'      => 'faq-harga-otr-ambon',
				'question'  => 'Bagaimana cara mengetahui harga OTR Ambon terbaru?',
				'answer'    => 'Harga OTR Ambon dapat berubah sesuai promo dan kebijakan dealer. Anda dapat memilih unit di halaman Katalog Mobil lalu klik tombol WhatsApp Sales untuk mendapatkan daftar harga OTR terbaru beserta rincian diskon yang berlaku.',
				'keywords'  => 'harga, otr, pricelist, daftar harga, biaya, berapa harga, promo, diskon',
				'cat'       => 'Penjualan',
				'suggested' => '1',
			),
			array(
				'slug'      => 'faq-syarat-kredit',
				'question'  => 'Apa saja syarat pengajuan kredit mobil baru?',
				'answer'    => 'Secara umum dokumen pengajuan kredit meliputi KTP pemohon (dan pasangan jika sudah menikah), Kartu Keluarga, NPWP, bukti tempat tinggal, serta bukti penghasilan (slip gaji atau mutasi rekening). Tim sales kami akan membantu menghitung DP dan tenor sesuai kebutuhan Anda.',
				'keywords'  => 'kredit, cicilan, dp, uang muka, tenor, leasing, syarat kredit, angsuran, simulasi',
				'cat'       => 'Penjualan',
				'suggested' => '1',
			),
			array(
				'slug'      => 'faq-booking-servis',
				'question'  => 'Bagaimana cara booking servis bengkel resmi?',
				'answer'    => 'Anda dapat mengisi formulir pada halaman Servis & Bengkel untuk memilih tanggal kunjungan yang diinginkan, lalu lanjutkan konfirmasi melalui WhatsApp bengkel atau telepon kantor agar jadwal antrean dapat dipastikan.',
				'keywords'  => 'servis, service, bengkel, booking, jadwal servis, perawatan berkala, ganti oli, tune up',
				'cat'       => 'Servis & Spare Parts',
				'suggested' => '1',
			),
			array(
				'slug'      => 'faq-test-drive',
				'question'  => 'Apakah tersedia layanan test drive unit Daihatsu?',
				'answer'    => 'Silakan hubungi konsultan sales melalui halaman Tim Sales atau formulir Hubungi Kami untuk menanyakan ketersediaan unit test drive dan membuat jadwal kunjungan di showroom Passo.',
				'keywords'  => 'test drive, coba mobil, uji coba, tes jalan',
				'cat'       => 'Penjualan',
				'suggested' => '0',
			),
			array(
				'slug'      => 'faq-suku-cadang',
				'question'  => 'Apakah bengkel menyediakan suku cadang asli Daihatsu?',
				'answer'    => 'Untuk ketersediaan suku cadang asli (spare parts) dan estimasi harga komponen tertentu, silakan sebutkan tipe kendaraan dan tahun produksi melalui halaman Servis & Bengkel atau WhatsApp dealer.',
				'keywords'  => 'spare part, spareparts, suku cadang, onderdil, asli, komponen, inden part',
				'cat'       => 'Servis & Spare Parts',
				'suggested' => '0',
			),
			array(
				'slug'      => 'faq-tukar-tambah',
				'question'  => 'Apakah bisa tukar tambah (trade-in) mobil lama?',
				'answer'    => 'Tim sales kami dapat membantu menginformasikan mekanisme tukar tambah yang berlaku di dealer. Siapkan informasi merek, tipe, tahun kendaraan, dan kondisi mobil lama Anda saat menghubungi sales.',
				'keywords'  => 'tukar tambah, trade in, mobil lama, jual mobil',
				'cat'       => 'Penjualan',
				'suggested' => '0',
			),
			array(
				'slug'      => 'faq-stnk-bpkb',
				'question'  => 'Bagaimana proses pengurusan STNK dan BPKB?',
				'answer'    => 'Estimasi waktu penerbitan STNK dan BPKB mengikuti proses administrasi Samsat wilayah Ambon dan Maluku serta skema pembelian (tunai atau kredit). Tim sales akan memberikan pembaruan status dokumen kendaraan Anda.',
				'keywords'  => 'stnk, bpkb, plat nomor, surat kendaraan, dokumen, faktur',
				'cat'       => 'Administrasi',
				'suggested' => '0',
			),
			array(
				'slug'      => 'faq-nomor-telepon',
				'question'  => 'Berapa nomor telepon kantor dealer di Ambon?',
				'answer'    => 'Nomor telepon kantor PT Kharisma Sentosa Daihatsu Ambon yang tercatat adalah (0911) 3682299. Anda juga dapat memilih konsultan sales langsung melalui halaman Tim Sales.',
				'keywords'  => 'telepon, telp, nomor hp, kontak, call, hubungi, cs',
				'cat'       => 'Dealer & Lokasi',
				'suggested' => '0',
			),
		);

		$created = 0;
		foreach ( $faqs as $idx => $f ) {
			if ( self::find_by_slug( $f['slug'], 'ks_faq' ) ) {
				continue;
			}
			$term = term_exists( $f['cat'], 'ks_faq_category' );
			if ( ! $term ) {
				$term = wp_insert_term( $f['cat'], 'ks_faq_category' );
			}
			$id = wp_insert_post(
				array(
					'post_type'    => 'ks_faq',
					'post_status'  => 'publish',
					'post_name'    => $f['slug'],
					'post_title'   => $f['question'],
					'post_content' => $f['answer'],
					'menu_order'   => $idx + 1,
				)
			);
			if ( is_wp_error( $id ) || ! $id ) {
				continue;
			}
			++$created;
			update_post_meta( $id, '_ks_faq_keywords', $f['keywords'] );
			update_post_meta( $id, '_ks_faq_suggested', $f['suggested'] );
			if ( ! is_wp_error( $term ) ) {
				$tid = is_array( $term ) ? absint( $term['term_id'] ) : absint( $term );
				wp_set_object_terms( $id, array( $tid ), 'ks_faq_category' );
			}
		}

		return $created;
	}

	/**
	 * Seed 2 starter informational articles.
	 *
	 * @return int Created count.
	 */
	private static function seed_posts() {
		$articles = array(
			array(
				'slug'    => 'panduan-persiapan-servis-berkala-daihatsu',
				'title'   => 'Persiapan Sebelum Melakukan Servis Berkala di Bengkel Resmi',
				'excerpt' => 'Beberapa hal sederhana yang perlu disiapkan agar proses perawatan rutin kendaraan Daihatsu berjalan lebih cepat.',
				'content' => '<p>Sebelum membawa kendaraan ke bengkel resmi di kawasan Passo, Ambon, ada beberapa langkah praktis yang bisa Anda siapkan:</p><ol><li>Catat keluhan ringan yang terasa saat berkendara, misalnya bunyi di kaki-kaki atau AC kurang dingin.</li><li>Bawa buku servis kendaraan agar riwayat perawatan tercatat dengan rapi.</li><li>Ajukan jadwal kunjungan melalui halaman Servis &amp; Bengkel untuk memastikan ketersediaan slot antrean.</li></ol><p><em>Catatan admin: Artikel ini merupakan konten awal. Anda dapat mengedit atau menggantinya melalui menu Pos di Dashboard WordPress.</em></p>',
			),
			array(
				'slug'    => 'tips-memilih-mobil-keluarga-di-ambon',
				'title'   => 'Pertimbangan Memilih Mobil Keluarga untuk Jalanan Ambon',
				'excerpt' => 'Membandingkan kapasitas penumpang, efisiensi bahan bakar, dan ground clearance saat memilih unit Daihatsu.',
				'content' => '<p>Memilih kendaraan keluarga perlu disesuaikan dengan rute harian Anda. Untuk perjalanan dalam kota dan kebutuhan efisiensi bahan bakar, model kompak 7 penumpang seperti Sigra dapat menjadi pertimbangan. Jika membutuhkan kabin lebih lega dengan pilihan mesin 1.3L dan 1.5L, Xenia menawarkan fleksibilitas untuk keluarga. Sedangkan untuk rute menanjak dan jalanan bervariasi, Terios memiliki ground clearance yang lebih tinggi.</p><p>Diskusikan kebutuhan Anda langsung bersama tim sales melalui halaman Tim Sales atau Katalog Mobil.</p>',
			),
		);

		$created = 0;
		foreach ( $articles as $a ) {
			if ( self::find_by_slug( $a['slug'], 'post' ) ) {
				continue;
			}
			$id = wp_insert_post(
				array(
					'post_type'    => 'post',
					'post_status'  => 'publish',
					'post_name'    => $a['slug'],
					'post_title'   => $a['title'],
					'post_excerpt' => $a['excerpt'],
					'post_content' => $a['content'],
				)
			);
			if ( ! is_wp_error( $id ) && $id > 0 ) {
				++$created;
			}
		}

		return $created;
	}
}
