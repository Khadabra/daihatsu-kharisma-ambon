<?php
/**
 * Custom Post Types and Taxonomies registration.
 *
 * @package Kharisma_Core
 */

defined( 'ABSPATH' ) || exit;

class Kharisma_Core_Post_Types {

	/**
	 * Hook registrations.
	 */
	public static function init() {
		add_action( 'init', array( __CLASS__, 'register_post_types' ) );
		add_action( 'init', array( __CLASS__, 'register_taxonomies' ) );

		add_filter( 'manage_ks_vehicle_posts_columns', array( __CLASS__, 'vehicle_columns' ) );
		add_action( 'manage_ks_vehicle_posts_custom_column', array( __CLASS__, 'render_vehicle_column' ), 10, 2 );

		add_filter( 'manage_ks_sales_posts_columns', array( __CLASS__, 'sales_columns' ) );
		add_action( 'manage_ks_sales_posts_custom_column', array( __CLASS__, 'render_sales_column' ), 10, 2 );

		add_filter( 'manage_ks_faq_posts_columns', array( __CLASS__, 'faq_columns' ) );
		add_action( 'manage_ks_faq_posts_custom_column', array( __CLASS__, 'render_faq_column' ), 10, 2 );

		add_filter( 'manage_ks_inquiry_posts_columns', array( __CLASS__, 'inquiry_columns' ) );
		add_action( 'manage_ks_inquiry_posts_custom_column', array( __CLASS__, 'render_inquiry_column' ), 10, 2 );
	}

	/**
	 * Register all dealer Custom Post Types.
	 */
	public static function register_post_types() {
		register_post_type(
			'ks_vehicle',
			array(
				'labels'             => array(
					'name'                  => 'Unit Mobil',
					'singular_name'         => 'Unit Mobil',
					'menu_name'             => 'Unit Mobil',
					'add_new'               => 'Tambah Unit',
					'add_new_item'          => 'Tambah Unit Mobil Baru',
					'edit_item'             => 'Ubah Unit Mobil',
					'new_item'              => 'Unit Mobil Baru',
					'view_item'             => 'Lihat Unit Mobil',
					'search_items'          => 'Cari Unit Mobil',
					'not_found'             => 'Belum ada unit mobil.',
					'not_found_in_trash'    => 'Tidak ada unit mobil di tong sampah.',
					'all_items'             => 'Semua Unit Mobil',
					'featured_image'        => 'Foto Utama Unit',
					'set_featured_image'    => 'Pilih foto utama unit',
					'remove_featured_image' => 'Hapus foto utama unit',
				),
				'public'             => true,
				'has_archive'        => true,
				'rewrite'            => array(
					'slug'       => 'mobil',
					'with_front' => false,
				),
				'menu_icon'          => 'dashicons-car',
				'menu_position'      => 20,
				'supports'           => array( 'title', 'editor', 'thumbnail', 'excerpt', 'page-attributes' ),
				'show_in_rest'       => true,
				'capability_type'    => 'post',
				'publicly_queryable' => true,
			)
		);

		register_post_type(
			'ks_sales',
			array(
				'labels'             => array(
					'name'                  => 'Tim Sales',
					'singular_name'         => 'Konsultan Sales',
					'menu_name'             => 'Tim Sales',
					'add_new'               => 'Tambah Sales',
					'add_new_item'          => 'Tambah Konsultan Sales',
					'edit_item'             => 'Ubah Profil Sales',
					'new_item'              => 'Profil Sales Baru',
					'search_items'          => 'Cari Tim Sales',
					'not_found'             => 'Belum ada data tim sales.',
					'all_items'             => 'Semua Tim Sales',
					'featured_image'        => 'Foto Profil Sales',
					'set_featured_image'    => 'Pilih foto profil',
					'remove_featured_image' => 'Hapus foto profil',
				),
				'public'             => false,
				'show_ui'            => true,
				'show_in_menu'       => true,
				'show_in_rest'       => false,
				'menu_icon'          => 'dashicons-groups',
				'menu_position'      => 21,
				'supports'           => array( 'title', 'thumbnail', 'page-attributes' ),
				'capability_type'    => 'post',
				'publicly_queryable' => false,
			)
		);

		register_post_type(
			'ks_faq',
			array(
				'labels'             => array(
					'name'          => 'FAQ Chatbot',
					'singular_name' => 'Item FAQ',
					'menu_name'     => 'FAQ Chatbot',
					'add_new'       => 'Tambah FAQ',
					'add_new_item'  => 'Tambah Pertanyaan FAQ',
					'edit_item'     => 'Ubah FAQ',
					'new_item'      => 'FAQ Baru',
					'search_items'  => 'Cari FAQ',
					'not_found'     => 'Belum ada data FAQ.',
					'all_items'     => 'Semua FAQ',
				),
				'public'             => false,
				'show_ui'            => true,
				'show_in_menu'       => true,
				'show_in_rest'       => false,
				'menu_icon'          => 'dashicons-format-chat',
				'menu_position'      => 22,
				'supports'           => array( 'title', 'editor', 'page-attributes' ),
				'capability_type'    => 'post',
				'publicly_queryable' => false,
			)
		);

		register_post_type(
			'ks_inquiry',
			array(
				'labels'             => array(
					'name'          => 'Pesan & Booking',
					'singular_name' => 'Pesan Masuk',
					'menu_name'     => 'Pesan & Booking',
					'edit_item'     => 'Detail Pesan Masuk',
					'search_items'  => 'Cari Pesan',
					'not_found'     => 'Belum ada pesan atau booking servis masuk.',
					'all_items'     => 'Semua Pesan',
				),
				'public'             => false,
				'show_ui'            => true,
				'show_in_menu'       => true,
				'show_in_rest'       => false,
				'menu_icon'          => 'dashicons-email-alt',
				'menu_position'      => 23,
				'supports'           => array( 'title' ),
				'capability_type'    => 'post',
				'capabilities'       => array(
					'create_posts' => 'do_not_allow',
				),
				'map_meta_cap'       => true,
				'publicly_queryable' => false,
			)
		);
	}

	/**
	 * Register taxonomies for vehicles and FAQs.
	 */
	public static function register_taxonomies() {
		register_taxonomy(
			'ks_vehicle_category',
			'ks_vehicle',
			array(
				'labels'            => array(
					'name'          => 'Kategori Mobil',
					'singular_name' => 'Kategori Mobil',
					'search_items'  => 'Cari Kategori',
					'all_items'     => 'Semua Kategori',
					'edit_item'     => 'Ubah Kategori',
					'add_new_item'  => 'Tambah Kategori Baru',
					'menu_name'     => 'Kategori Mobil',
				),
				'hierarchical'      => true,
				'show_ui'           => true,
				'show_admin_column' => true,
				'show_in_rest'      => true,
				'rewrite'           => array(
					'slug'       => 'kategori-mobil',
					'with_front' => false,
				),
			)
		);

		register_taxonomy(
			'ks_faq_category',
			'ks_faq',
			array(
				'labels'            => array(
					'name'          => 'Kategori FAQ',
					'singular_name' => 'Kategori FAQ',
					'all_items'     => 'Semua Kategori',
					'add_new_item'  => 'Tambah Kategori FAQ',
					'menu_name'     => 'Kategori FAQ',
				),
				'hierarchical'      => true,
				'show_ui'           => true,
				'show_admin_column' => true,
				'public'            => false,
				'show_in_rest'      => false,
			)
		);
	}

	/**
	 * Admin columns for Unit Mobil.
	 *
	 * @param array<string, string> $columns Existing columns.
	 * @return array<string, string>
	 */
	public static function vehicle_columns( $columns ) {
		$new = array();
		foreach ( $columns as $key => $label ) {
			$new[ $key ] = $label;
			if ( 'title' === $key ) {
				$new['ks_price']    = 'Harga OTR Mulai';
				$new['ks_featured'] = 'Unggulan';
			}
		}
		return $new;
	}

	/**
	 * Render custom columns for Unit Mobil.
	 *
	 * @param string $column  Column key.
	 * @param int    $post_id Post ID.
	 */
	public static function render_vehicle_column( $column, $post_id ) {
		if ( 'ks_price' === $column ) {
			$price = get_post_meta( $post_id, '_ks_price_display', true );
			echo esc_html( $price ? $price : 'Belum diisi' );
		} elseif ( 'ks_featured' === $column ) {
			$featured = get_post_meta( $post_id, '_ks_featured', true );
			echo '1' === (string) $featured ? '<strong style="color:#c8102e;">Ya</strong>' : 'Tidak';
		}
	}

	/**
	 * Admin columns for Tim Sales.
	 *
	 * @param array<string, string> $columns Existing columns.
	 * @return array<string, string>
	 */
	public static function sales_columns( $columns ) {
		return array(
			'cb'            => isset( $columns['cb'] ) ? $columns['cb'] : '',
			'title'         => 'Nama Sales',
			'ks_sales_role' => 'Jabatan',
			'ks_sales_wa'   => 'WhatsApp',
			'ks_sales_area' => 'Area / Spesialisasi',
			'ks_sales_stat' => 'Status',
			'date'          => 'Tanggal',
		);
	}

	/**
	 * Render custom columns for Tim Sales.
	 *
	 * @param string $column  Column key.
	 * @param int    $post_id Post ID.
	 */
	public static function render_sales_column( $column, $post_id ) {
		switch ( $column ) {
			case 'ks_sales_role':
				echo esc_html( (string) get_post_meta( $post_id, '_ks_sales_role', true ) );
				break;
			case 'ks_sales_wa':
				echo esc_html( (string) get_post_meta( $post_id, '_ks_sales_whatsapp', true ) );
				break;
			case 'ks_sales_area':
				echo esc_html( (string) get_post_meta( $post_id, '_ks_sales_area', true ) );
				break;
			case 'ks_sales_stat':
				$active = get_post_meta( $post_id, '_ks_sales_active', true );
				echo ( '' === $active || '1' === (string) $active ) ? '<strong style="color:#0f7a40;">Aktif</strong>' : 'Nonaktif';
				break;
		}
	}

	/**
	 * Admin columns for FAQ Chatbot.
	 *
	 * @param array<string, string> $columns Existing columns.
	 * @return array<string, string>
	 */
	public static function faq_columns( $columns ) {
		$new = array();
		foreach ( $columns as $key => $label ) {
			$new[ $key ] = $label;
			if ( 'title' === $key ) {
				$new['ks_faq_keywords']  = 'Kata Kunci Pencarian';
				$new['ks_faq_suggested'] = 'Pertanyaan Populer';
			}
		}
		return $new;
	}

	/**
	 * Render custom columns for FAQ Chatbot.
	 *
	 * @param string $column  Column key.
	 * @param int    $post_id Post ID.
	 */
	public static function render_faq_column( $column, $post_id ) {
		if ( 'ks_faq_keywords' === $column ) {
			$kw = (string) get_post_meta( $post_id, '_ks_faq_keywords', true );
			echo esc_html( $kw ? $kw : '-' );
		} elseif ( 'ks_faq_suggested' === $column ) {
			echo '1' === (string) get_post_meta( $post_id, '_ks_faq_suggested', true ) ? '<strong style="color:#0f7a40;">Ya</strong>' : 'Tidak';
		}
	}

	/**
	 * Admin columns for Pesan & Booking.
	 *
	 * @param array<string, string> $columns Existing columns.
	 * @return array<string, string>
	 */
	public static function inquiry_columns( $columns ) {
		return array(
			'cb'              => isset( $columns['cb'] ) ? $columns['cb'] : '',
			'title'           => 'Pengirim',
			'ks_inq_type'     => 'Jenis Permintaan',
			'ks_inq_phone'    => 'Telepon / WA',
			'ks_inq_subject'  => 'Unit / Layanan',
			'ks_inq_date'     => 'Jadwal Servis',
			'date'            => 'Dikirim',
		);
	}

	/**
	 * Render custom columns for Pesan & Booking.
	 *
	 * @param string $column  Column key.
	 * @param int    $post_id Post ID.
	 */
	public static function render_inquiry_column( $column, $post_id ) {
		switch ( $column ) {
			case 'ks_inq_type':
				echo esc_html( (string) get_post_meta( $post_id, '_ks_inquiry_type', true ) );
				break;
			case 'ks_inq_phone':
				echo esc_html( (string) get_post_meta( $post_id, '_ks_inquiry_phone', true ) );
				break;
			case 'ks_inq_subject':
				echo esc_html( (string) get_post_meta( $post_id, '_ks_inquiry_subject', true ) );
				break;
			case 'ks_inq_date':
				$val = (string) get_post_meta( $post_id, '_ks_inquiry_service_date', true );
				echo esc_html( $val ? $val : '-' );
				break;
		}
	}
}
