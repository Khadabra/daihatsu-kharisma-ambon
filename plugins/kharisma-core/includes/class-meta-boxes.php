<?php
/**
 * Native WordPress Meta Boxes for Vehicles, Sales Team, FAQ, and Inquiries.
 *
 * @package Kharisma_Core
 */

defined( 'ABSPATH' ) || exit;

class Kharisma_Core_Meta_Boxes {

	/**
	 * Hook registrations.
	 */
	public static function init() {
		add_action( 'add_meta_boxes', array( __CLASS__, 'register_meta_boxes' ) );
		add_action( 'save_post_ks_vehicle', array( __CLASS__, 'save_vehicle_meta' ) );
		add_action( 'save_post_ks_sales', array( __CLASS__, 'save_sales_meta' ) );
		add_action( 'save_post_ks_faq', array( __CLASS__, 'save_faq_meta' ) );
	}

	/**
	 * Register meta boxes.
	 */
	public static function register_meta_boxes() {
		add_meta_box(
			'ks_vehicle_details',
			'Spesifikasi, Harga OTR & Galeri Unit',
			array( __CLASS__, 'render_vehicle_meta_box' ),
			'ks_vehicle',
			'normal',
			'high'
		);

		add_meta_box(
			'ks_sales_details',
			'Informasi Kontak Sales',
			array( __CLASS__, 'render_sales_meta_box' ),
			'ks_sales',
			'normal',
			'high'
		);

		add_meta_box(
			'ks_faq_details',
			'Pengaturan Pencocokan FAQ Chatbot',
			array( __CLASS__, 'render_faq_meta_box' ),
			'ks_faq',
			'normal',
			'high'
		);

		add_meta_box(
			'ks_inquiry_details',
			'Detail Pesan / Booking Servis Masuk',
			array( __CLASS__, 'render_inquiry_meta_box' ),
			'ks_inquiry',
			'normal',
			'high'
		);
	}

	/**
	 * Render Vehicle meta box.
	 *
	 * @param WP_Post $post Current post object.
	 */
	public static function render_vehicle_meta_box( $post ) {
		wp_nonce_field( 'ks_vehicle_meta_save', 'ks_vehicle_meta_nonce' );

		$price_display = get_post_meta( $post->ID, '_ks_price_display', true );
		$price_numeric = get_post_meta( $post->ID, '_ks_price_numeric', true );
		$tagline       = get_post_meta( $post->ID, '_ks_tagline', true );
		$transmission  = get_post_meta( $post->ID, '_ks_transmission', true );
		$fuel          = get_post_meta( $post->ID, '_ks_fuel', true );
		$seats         = get_post_meta( $post->ID, '_ks_seats', true );
		$engine        = get_post_meta( $post->ID, '_ks_engine', true );
		$dimensions    = get_post_meta( $post->ID, '_ks_dimensions', true );
		$status_label  = get_post_meta( $post->ID, '_ks_status_label', true );
		$featured      = get_post_meta( $post->ID, '_ks_featured', true );
		$gallery_ids   = get_post_meta( $post->ID, '_ks_gallery_ids', true );
		$variants_raw  = get_post_meta( $post->ID, '_ks_variants', true );
		$variants      = is_array( $variants_raw ) ? $variants_raw : array();

		$ids_array = array_filter( array_map( 'absint', explode( ',', (string) $gallery_ids ) ) );
		?>
		<div class="ks-admin-grid">
			<div class="ks-admin-field">
				<label for="ks_price_display">Harga OTR Mulai (teks tampil)</label>
				<input type="text" id="ks_price_display" name="ks_price_display" value="<?php echo esc_attr( $price_display ); ?>" placeholder="Contoh: Rp 195.000.000 atau [Perlu Konfirmasi Harga OTR Ambon]" class="widefat">
			</div>
			<div class="ks-admin-field">
				<label for="ks_price_numeric">Angka Harga (opsional, untuk urutan termurah)</label>
				<input type="number" id="ks_price_numeric" name="ks_price_numeric" value="<?php echo esc_attr( $price_numeric ); ?>" min="0" step="100000" placeholder="195000000" class="widefat">
			</div>
			<div class="ks-admin-field ks-admin-full">
				<label for="ks_tagline">Ringkasan Singkat (1 kalimat)</label>
				<input type="text" id="ks_tagline" name="ks_tagline" value="<?php echo esc_attr( $tagline ); ?>" placeholder="Contoh: MPV 7 penumpang untuk mobilitas keluarga di Ambon." class="widefat">
			</div>
			<div class="ks-admin-field">
				<label for="ks_engine">Mesin</label>
				<input type="text" id="ks_engine" name="ks_engine" value="<?php echo esc_attr( $engine ); ?>" placeholder="Contoh: 1.5L 2NR-VE DOHC Dual VVT-i" class="widefat">
			</div>
			<div class="ks-admin-field">
				<label for="ks_transmission">Transmisi</label>
				<input type="text" id="ks_transmission" name="ks_transmission" value="<?php echo esc_attr( $transmission ); ?>" placeholder="Contoh: Manual / CVT" class="widefat">
			</div>
			<div class="ks-admin-field">
				<label for="ks_fuel">Bahan Bakar</label>
				<input type="text" id="ks_fuel" name="ks_fuel" value="<?php echo esc_attr( $fuel ); ?>" placeholder="Contoh: Bensin" class="widefat">
			</div>
			<div class="ks-admin-field">
				<label for="ks_seats">Kapasitas Penumpang</label>
				<input type="text" id="ks_seats" name="ks_seats" value="<?php echo esc_attr( $seats ); ?>" placeholder="Contoh: 7 Penumpang" class="widefat">
			</div>
			<div class="ks-admin-field">
				<label for="ks_dimensions">Dimensi (P x L x T)</label>
				<input type="text" id="ks_dimensions" name="ks_dimensions" value="<?php echo esc_attr( $dimensions ); ?>" placeholder="Contoh: 4.395 x 1.730 x 1.700 mm" class="widefat">
			</div>
			<div class="ks-admin-field">
				<label for="ks_status_label">Label Status (opsional)</label>
				<input type="text" id="ks_status_label" name="ks_status_label" value="<?php echo esc_attr( $status_label ); ?>" placeholder="Contoh: Ready Stock / Promo Bulan Ini" class="widefat">
			</div>
			<div class="ks-admin-field ks-admin-full">
				<label class="ks-checkbox-label">
					<input type="checkbox" name="ks_featured" value="1" <?php checked( $featured, '1' ); ?>>
					Tampilkan di bagian Unit Unggulan halaman Beranda
				</label>
			</div>
		</div>

		<hr class="ks-admin-divider">

		<div class="ks-admin-section">
			<h3>Daftar Varian &amp; Harga OTR</h3>
			<p class="description">Tambahkan varian tipe mobil agar pembeli dapat memilih tipe saat menghubungi sales via WhatsApp.</p>
			<div id="ks-variants-list" class="ks-variants-list">
				<?php
				if ( empty( $variants ) ) {
					$variants = array(
						array(
							'name'         => '',
							'transmission' => '',
							'price'        => '',
						),
					);
				}
				foreach ( $variants as $idx => $variant ) :
					$v_name  = isset( $variant['name'] ) ? $variant['name'] : '';
					$v_trans = isset( $variant['transmission'] ) ? $variant['transmission'] : '';
					$v_price = isset( $variant['price'] ) ? $variant['price'] : '';
					?>
					<div class="ks-variant-row">
						<input type="text" name="ks_variants[<?php echo absint( $idx ); ?>][name]" value="<?php echo esc_attr( $v_name ); ?>" placeholder="Nama Varian (cth: 1.3 X MT)">
						<input type="text" name="ks_variants[<?php echo absint( $idx ); ?>][transmission]" value="<?php echo esc_attr( $v_trans ); ?>" placeholder="Transmisi (cth: Manual)">
						<input type="text" name="ks_variants[<?php echo absint( $idx ); ?>][price]" value="<?php echo esc_attr( $v_price ); ?>" placeholder="Harga OTR (cth: Rp 225.000.000)">
						<button type="button" class="button ks-remove-variant">Hapus</button>
					</div>
				<?php endforeach; ?>
			</div>
			<p><button type="button" class="button button-secondary" id="ks-add-variant">+ Tambah Varian</button></p>
		</div>

		<hr class="ks-admin-divider">

		<div class="ks-admin-section">
			<h3>Galeri Foto Unit</h3>
			<p class="description">Pilih beberapa foto eksterior/interior unit dari Media Library. Foto utama tetap menggunakan kolom <strong>Foto Utama Unit</strong> di sebelah kanan.</p>
			<input type="hidden" id="ks_gallery_ids" name="ks_gallery_ids" value="<?php echo esc_attr( implode( ',', $ids_array ) ); ?>">
			<div id="ks-gallery-preview" class="ks-gallery-preview">
				<?php foreach ( $ids_array as $att_id ) : ?>
					<?php $thumb = wp_get_attachment_image_url( $att_id, 'thumbnail' ); ?>
					<?php if ( $thumb ) : ?>
						<div class="ks-gallery-item" data-id="<?php echo absint( $att_id ); ?>">
							<img src="<?php echo esc_url( $thumb ); ?>" alt="">
							<button type="button" class="ks-gallery-remove" aria-label="Hapus foto">&times;</button>
						</div>
					<?php endif; ?>
				<?php endforeach; ?>
			</div>
			<p><button type="button" class="button button-secondary" id="ks-open-gallery">Pilih Foto Galeri</button></p>
		</div>
		<?php
	}

	/**
	 * Save Vehicle meta fields.
	 *
	 * @param int $post_id Post ID.
	 */
	public static function save_vehicle_meta( $post_id ) {
		if ( ! isset( $_POST['ks_vehicle_meta_nonce'] ) || ! wp_verify_nonce( sanitize_text_field( wp_unslash( $_POST['ks_vehicle_meta_nonce'] ) ), 'ks_vehicle_meta_save' ) ) {
			return;
		}
		if ( defined( 'DOING_AUTOSAVE' ) && DOING_AUTOSAVE ) {
			return;
		}
		if ( ! current_user_can( 'edit_post', $post_id ) ) {
			return;
		}

		$text_fields = array(
			'ks_price_display' => '_ks_price_display',
			'ks_tagline'       => '_ks_tagline',
			'ks_engine'        => '_ks_engine',
			'ks_transmission'  => '_ks_transmission',
			'ks_fuel'          => '_ks_fuel',
			'ks_seats'         => '_ks_seats',
			'ks_dimensions'    => '_ks_dimensions',
			'ks_status_label'  => '_ks_status_label',
		);

		foreach ( $text_fields as $input_key => $meta_key ) {
			if ( isset( $_POST[ $input_key ] ) ) {
				update_post_meta( $post_id, $meta_key, sanitize_text_field( wp_unslash( $_POST[ $input_key ] ) ) );
			}
		}

		$price_numeric = isset( $_POST['ks_price_numeric'] ) ? preg_replace( '/[^0-9]/', '', wp_unslash( $_POST['ks_price_numeric'] ) ) : '';
		update_post_meta( $post_id, '_ks_price_numeric', $price_numeric ? absint( $price_numeric ) : '' );

		$featured = isset( $_POST['ks_featured'] ) && '1' === wp_unslash( $_POST['ks_featured'] ) ? '1' : '0';
		update_post_meta( $post_id, '_ks_featured', $featured );

		if ( isset( $_POST['ks_gallery_ids'] ) ) {
			$raw_ids = sanitize_text_field( wp_unslash( $_POST['ks_gallery_ids'] ) );
			$clean   = array_values( array_unique( array_filter( array_map( 'absint', explode( ',', $raw_ids ) ) ) ) );
			update_post_meta( $post_id, '_ks_gallery_ids', implode( ',', $clean ) );
		}

		$clean_variants = array();
		if ( isset( $_POST['ks_variants'] ) && is_array( $_POST['ks_variants'] ) ) {
			$raw_variants = wp_unslash( $_POST['ks_variants'] );
			foreach ( $raw_variants as $row ) {
				if ( ! is_array( $row ) ) {
					continue;
				}
				$name  = isset( $row['name'] ) ? sanitize_text_field( $row['name'] ) : '';
				$trans = isset( $row['transmission'] ) ? sanitize_text_field( $row['transmission'] ) : '';
				$price = isset( $row['price'] ) ? sanitize_text_field( $row['price'] ) : '';
				if ( '' !== $name || '' !== $price ) {
					$clean_variants[] = array(
						'name'         => $name,
						'transmission' => $trans,
						'price'        => $price,
					);
				}
			}
		}
		update_post_meta( $post_id, '_ks_variants', $clean_variants );
	}

	/**
	 * Render Sales Team meta box.
	 *
	 * @param WP_Post $post Current post object.
	 */
	public static function render_sales_meta_box( $post ) {
		wp_nonce_field( 'ks_sales_meta_save', 'ks_sales_meta_nonce' );

		$role    = get_post_meta( $post->ID, '_ks_sales_role', true );
		$wa      = get_post_meta( $post->ID, '_ks_sales_whatsapp', true );
		$phone   = get_post_meta( $post->ID, '_ks_sales_phone', true );
		$area    = get_post_meta( $post->ID, '_ks_sales_area', true );
		$wa_text = get_post_meta( $post->ID, '_ks_sales_wa_text', true );
		$active  = get_post_meta( $post->ID, '_ks_sales_active', true );
		if ( '' === $active ) {
			$active = '1';
		}
		?>
		<div class="ks-admin-grid">
			<div class="ks-admin-field">
				<label for="ks_sales_role">Jabatan</label>
				<input type="text" id="ks_sales_role" name="ks_sales_role" value="<?php echo esc_attr( $role ); ?>" placeholder="Contoh: Sales Executive / Senior Sales" class="widefat">
			</div>
			<div class="ks-admin-field">
				<label for="ks_sales_area">Area / Spesialisasi</label>
				<input type="text" id="ks_sales_area" name="ks_sales_area" value="<?php echo esc_attr( $area ); ?>" placeholder="Contoh: Ambon & Sekitarnya / Fleet & Niaga" class="widefat">
			</div>
			<div class="ks-admin-field">
				<label for="ks_sales_whatsapp">Nomor WhatsApp (awali 628...)</label>
				<input type="text" id="ks_sales_whatsapp" name="ks_sales_whatsapp" value="<?php echo esc_attr( $wa ); ?>" placeholder="Contoh: 6281234567890" class="widefat">
			</div>
			<div class="ks-admin-field">
				<label for="ks_sales_phone">Nomor Telepon Tampil</label>
				<input type="text" id="ks_sales_phone" name="ks_sales_phone" value="<?php echo esc_attr( $phone ); ?>" placeholder="Contoh: 0812-3456-7890" class="widefat">
			</div>
			<div class="ks-admin-field ks-admin-full">
				<label for="ks_sales_wa_text">Pesan Pembuka WhatsApp (opsional)</label>
				<input type="text" id="ks_sales_wa_text" name="ks_sales_wa_text" value="<?php echo esc_attr( $wa_text ); ?>" placeholder="Halo, saya ingin menanyakan promo dan harga OTR Daihatsu Ambon." class="widefat">
			</div>
			<div class="ks-admin-field ks-admin-full">
				<label class="ks-checkbox-label">
					<input type="checkbox" name="ks_sales_active" value="1" <?php checked( $active, '1' ); ?>>
					Tampilkan di halaman Tim Sales
				</label>
			</div>
		</div>
		<?php
	}

	/**
	 * Save Sales meta fields.
	 *
	 * @param int $post_id Post ID.
	 */
	public static function save_sales_meta( $post_id ) {
		if ( ! isset( $_POST['ks_sales_meta_nonce'] ) || ! wp_verify_nonce( sanitize_text_field( wp_unslash( $_POST['ks_sales_meta_nonce'] ) ), 'ks_sales_meta_save' ) ) {
			return;
		}
		if ( defined( 'DOING_AUTOSAVE' ) && DOING_AUTOSAVE ) {
			return;
		}
		if ( ! current_user_can( 'edit_post', $post_id ) ) {
			return;
		}

		$fields = array(
			'ks_sales_role'    => '_ks_sales_role',
			'ks_sales_phone'   => '_ks_sales_phone',
			'ks_sales_area'    => '_ks_sales_area',
			'ks_sales_wa_text' => '_ks_sales_wa_text',
		);

		foreach ( $fields as $input_key => $meta_key ) {
			if ( isset( $_POST[ $input_key ] ) ) {
				update_post_meta( $post_id, $meta_key, sanitize_text_field( wp_unslash( $_POST[ $input_key ] ) ) );
			}
		}

		if ( isset( $_POST['ks_sales_whatsapp'] ) ) {
			$wa = preg_replace( '/[^0-9]/', '', wp_unslash( $_POST['ks_sales_whatsapp'] ) );
			update_post_meta( $post_id, '_ks_sales_whatsapp', $wa );
		}

		$active = isset( $_POST['ks_sales_active'] ) && '1' === wp_unslash( $_POST['ks_sales_active'] ) ? '1' : '0';
		update_post_meta( $post_id, '_ks_sales_active', $active );
	}

	/**
	 * Render FAQ meta box.
	 *
	 * @param WP_Post $post Current post object.
	 */
	public static function render_faq_meta_box( $post ) {
		wp_nonce_field( 'ks_faq_meta_save', 'ks_faq_meta_nonce' );

		$keywords  = get_post_meta( $post->ID, '_ks_faq_keywords', true );
		$suggested = get_post_meta( $post->ID, '_ks_faq_suggested', true );
		?>
		<div class="ks-admin-grid">
			<div class="ks-admin-field ks-admin-full">
				<label for="ks_faq_keywords">Kata Kunci Pencarian (pisahkan dengan koma)</label>
				<input type="text" id="ks_faq_keywords" name="ks_faq_keywords" value="<?php echo esc_attr( $keywords ); ?>" placeholder="Contoh: harga, otr ambon, biaya, pricelist, daftar harga" class="widefat">
				<p class="description">Judul post digunakan sebagai pertanyaan FAQ. Isi editor utama digunakan sebagai jawaban yang tampil di chatbot.</p>
			</div>
			<div class="ks-admin-field ks-admin-full">
				<label class="ks-checkbox-label">
					<input type="checkbox" name="ks_faq_suggested" value="1" <?php checked( $suggested, '1' ); ?>>
					Tampilkan sebagai tombol pertanyaan populer saat chatbot dibuka
				</label>
			</div>
		</div>
		<?php
	}

	/**
	 * Save FAQ meta fields.
	 *
	 * @param int $post_id Post ID.
	 */
	public static function save_faq_meta( $post_id ) {
		if ( ! isset( $_POST['ks_faq_meta_nonce'] ) || ! wp_verify_nonce( sanitize_text_field( wp_unslash( $_POST['ks_faq_meta_nonce'] ) ), 'ks_faq_meta_save' ) ) {
			return;
		}
		if ( defined( 'DOING_AUTOSAVE' ) && DOING_AUTOSAVE ) {
			return;
		}
		if ( ! current_user_can( 'edit_post', $post_id ) ) {
			return;
		}

		if ( isset( $_POST['ks_faq_keywords'] ) ) {
			update_post_meta( $post_id, '_ks_faq_keywords', sanitize_text_field( wp_unslash( $_POST['ks_faq_keywords'] ) ) );
		}

		$suggested = isset( $_POST['ks_faq_suggested'] ) && '1' === wp_unslash( $_POST['ks_faq_suggested'] ) ? '1' : '0';
		update_post_meta( $post_id, '_ks_faq_suggested', $suggested );
	}

	/**
	 * Render read-only Inquiry detail box.
	 *
	 * @param WP_Post $post Current post object.
	 */
	public static function render_inquiry_meta_box( $post ) {
		$name         = (string) get_post_meta( $post->ID, '_ks_inquiry_name', true );
		$phone        = (string) get_post_meta( $post->ID, '_ks_inquiry_phone', true );
		$type         = (string) get_post_meta( $post->ID, '_ks_inquiry_type', true );
		$subject      = (string) get_post_meta( $post->ID, '_ks_inquiry_subject', true );
		$service_date = (string) get_post_meta( $post->ID, '_ks_inquiry_service_date', true );
		$message      = (string) get_post_meta( $post->ID, '_ks_inquiry_message', true );
		$wa_url       = kharisma_build_wa_url( $phone, 'Halo ' . $name . ', menindaklanjuti pesan Anda mengenai ' . $subject . ' di Daihatsu Kharisma Sentosa Ambon.' );
		?>
		<table class="form-table ks-inquiry-table">
			<tr>
				<th>Nama Lengkap</th>
				<td><?php echo esc_html( $name ); ?></td>
			</tr>
			<tr>
				<th>Nomor Telepon / WhatsApp</th>
				<td>
					<?php echo esc_html( $phone ); ?>
					<?php if ( $wa_url ) : ?>
						&nbsp;<a href="<?php echo esc_url( $wa_url ); ?>" target="_blank" rel="noopener noreferrer" class="button button-small">Balas via WhatsApp</a>
					<?php endif; ?>
				</td>
			</tr>
			<tr>
				<th>Jenis Permintaan</th>
				<td><?php echo esc_html( $type ); ?></td>
			</tr>
			<tr>
				<th>Unit / Jenis Layanan</th>
				<td><?php echo esc_html( $subject ? $subject : '-' ); ?></td>
			</tr>
			<tr>
				<th>Rencana Tanggal Servis</th>
				<td><?php echo esc_html( $service_date ? $service_date : '-' ); ?></td>
			</tr>
			<tr>
				<th>Pesan Tambahan</th>
				<td><?php echo nl2br( esc_html( $message ? $message : '-' ) ); ?></td>
			</tr>
		</table>
		<?php
	}
}
