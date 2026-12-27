<?php
/**
 * Plugin Name:       Kharisma Core: Daihatsu Ambon
 * Plugin URI:        https://daihatsukharismaambon.example
 * Description:       Plugin inti untuk mengelola katalog unit mobil, tim sales, FAQ chatbot, pengaturan dealer, dan pesan/booking servis PT Kharisma Sentosa Daihatsu Ambon.
 * Version:           1.0.0
 * Requires at least: 6.0
 * Requires PHP:      8.0
 * Author:            PT Kharisma Sentosa Daihatsu Ambon
 * License:           GPL-2.0-or-later
 * License URI:       https://www.gnu.org/licenses/gpl-2.0.html
 * Text Domain:       kharisma-core
 */

defined( 'ABSPATH' ) || exit;

define( 'KHARISMA_CORE_VERSION', '1.0.0' );
define( 'KHARISMA_CORE_FILE', __FILE__ );
define( 'KHARISMA_CORE_DIR', plugin_dir_path( __FILE__ ) );
define( 'KHARISMA_CORE_URL', plugin_dir_url( __FILE__ ) );

require_once KHARISMA_CORE_DIR . 'includes/class-post-types.php';
require_once KHARISMA_CORE_DIR . 'includes/class-settings.php';
require_once KHARISMA_CORE_DIR . 'includes/class-meta-boxes.php';
require_once KHARISMA_CORE_DIR . 'includes/class-inquiries.php';
require_once KHARISMA_CORE_DIR . 'includes/class-faq-api.php';
require_once KHARISMA_CORE_DIR . 'includes/class-seeder.php';

/**
 * Bootstrap plugin modules.
 */
function kharisma_core_init() {
	Kharisma_Core_Post_Types::init();
	Kharisma_Core_Settings::init();
	Kharisma_Core_Meta_Boxes::init();
	Kharisma_Core_Inquiries::init();
	Kharisma_Core_FAQ_API::init();
	Kharisma_Core_Seeder::init();
}
add_action( 'plugins_loaded', 'kharisma_core_init' );

/**
 * Enqueue admin scripts and styles on relevant screens only.
 *
 * @param string $hook Current admin page hook suffix.
 */
function kharisma_core_admin_assets( $hook ) {
	$screen = function_exists( 'get_current_screen' ) ? get_current_screen() : null;
	if ( ! $screen ) {
		return;
	}

	$allowed_types = array( 'ks_vehicle', 'ks_sales', 'ks_faq', 'ks_inquiry' );
	$is_dealer_page = ( false !== strpos( $hook, 'kharisma-dealer' ) );

	if ( ! in_array( $screen->post_type, $allowed_types, true ) && ! $is_dealer_page ) {
		return;
	}

	wp_enqueue_style(
		'kharisma-core-admin',
		KHARISMA_CORE_URL . 'assets/admin.css',
		array(),
		KHARISMA_CORE_VERSION
	);

	if ( 'ks_vehicle' === $screen->post_type && in_array( $hook, array( 'post.php', 'post-new.php' ), true ) ) {
		wp_enqueue_media();
		wp_enqueue_script(
			'kharisma-core-admin',
			KHARISMA_CORE_URL . 'assets/admin.js',
			array( 'jquery' ),
			KHARISMA_CORE_VERSION,
			true
		);
		wp_localize_script(
			'kharisma-core-admin',
			'kharismaAdminData',
			array(
				'galleryTitle'  => 'Pilih Foto Galeri Unit Mobil',
				'galleryButton' => 'Tambahkan ke Galeri',
				'removeLabel'   => 'Hapus',
			)
		);
	}
}
add_action( 'admin_enqueue_scripts', 'kharisma_core_admin_assets' );

/**
 * Register CPTs and flush rewrite rules on plugin activation.
 */
function kharisma_core_activate() {
	Kharisma_Core_Post_Types::register_post_types();
	Kharisma_Core_Post_Types::register_taxonomies();
	flush_rewrite_rules();
}
register_activation_hook( __FILE__, 'kharisma_core_activate' );

/**
 * Flush rewrite rules on deactivation without removing any dealer data.
 */
function kharisma_core_deactivate() {
	flush_rewrite_rules();
}
register_deactivation_hook( __FILE__, 'kharisma_core_deactivate' );

/**
 * Helper: Return all dealer settings merged with defaults.
 *
 * @return array<string, mixed>
 */
function kharisma_get_settings() {
	return Kharisma_Core_Settings::get_settings();
}

/**
 * Helper: Return a single dealer setting value.
 *
 * @param string $key     Setting key.
 * @param mixed  $default Fallback value.
 * @return mixed
 */
function kharisma_get_setting( $key, $default = '' ) {
	$settings = kharisma_get_settings();
	return array_key_exists( $key, $settings ) ? $settings[ $key ] : $default;
}

/**
 * Helper: Build a sanitized WhatsApp click-to-chat URL.
 *
 * @param string $phone   Phone number (e.g. 0812... or 62812...).
 * @param string $message Optional prefilled message.
 * @return string Valid https://wa.me URL or empty string if phone is blank.
 */
function kharisma_build_wa_url( $phone, $message = '' ) {
	$digits = preg_replace( '/[^0-9]/', '', (string) $phone );
	if ( empty( $digits ) ) {
		return '';
	}

	if ( 0 === strpos( $digits, '0' ) ) {
		$digits = '62' . substr( $digits, 1 );
	} elseif ( 0 !== strpos( $digits, '62' ) && strlen( $digits ) >= 8 ) {
		$digits = '62' . $digits;
	}

	$url = 'https://wa.me/' . $digits;
	if ( '' !== trim( (string) $message ) ) {
		$url = add_query_arg( 'text', rawurlencode( (string) $message ), $url );
	}

	return esc_url_raw( $url );
}
