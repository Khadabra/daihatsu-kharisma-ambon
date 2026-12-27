<?php
/**
 * Theme setup, asset loading, and safe template helpers.
 *
 * @package Kharisma_Dealer
 */

defined( 'ABSPATH' ) || exit;

define( 'KHARISMA_THEME_VERSION', '1.0.0' );

/**
 * Configure theme supports and menus.
 */
function kharisma_dealer_setup() {
	add_theme_support( 'title-tag' );
	add_theme_support( 'post-thumbnails' );
	add_theme_support(
		'custom-logo',
		array(
			'height'      => 60,
			'width'       => 220,
			'flex-width'  => true,
			'flex-height' => true,
		)
	);
	add_theme_support(
		'html5',
		array( 'search-form', 'comment-form', 'comment-list', 'gallery', 'caption', 'style', 'script' )
	);

	add_image_size( 'ks-vehicle-card', 800, 500, true );
	add_image_size( 'ks-vehicle-hero', 1200, 750, true );
	add_image_size( 'ks-sales-portrait', 480, 560, true );

	register_nav_menus(
		array(
			'primary' => 'Navigasi Utama Header',
			'footer'  => 'Navigasi Footer',
		)
	);
}
add_action( 'after_setup_theme', 'kharisma_dealer_setup' );

/**
 * Enqueue fonts, stylesheets, and deferred scripts.
 */
function kharisma_dealer_assets() {
	$uri = get_template_directory_uri();

	wp_enqueue_style(
		'kharisma-google-font',
		'https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@600;700;800&family=IBM+Plex+Sans:wght@400;500;600;700&display=swap',
		array(),
		null
	);

	wp_enqueue_style(
		'kharisma-tokens',
		$uri . '/assets/css/tokens.css',
		array(),
		KHARISMA_THEME_VERSION
	);

	wp_enqueue_style(
		'kharisma-main',
		$uri . '/assets/css/main.css',
		array( 'kharisma-tokens' ),
		KHARISMA_THEME_VERSION
	);

	wp_enqueue_script(
		'kharisma-navigation',
		$uri . '/assets/js/navigation.js',
		array(),
		KHARISMA_THEME_VERSION,
		true
	);

	if ( is_front_page() || is_post_type_archive( 'ks_vehicle' ) || is_tax( 'ks_vehicle_category' ) ) {
		wp_enqueue_script(
			'kharisma-catalogue',
			$uri . '/assets/js/catalogue-filter.js',
			array(),
			KHARISMA_THEME_VERSION,
			true
		);
	}

	if ( is_singular( 'ks_vehicle' ) ) {
		wp_enqueue_script(
			'kharisma-vehicle-detail',
			$uri . '/assets/js/vehicle-detail.js',
			array(),
			KHARISMA_THEME_VERSION,
			true
		);
	}

	if ( is_page_template( 'page-contact.php' ) || is_page_template( 'page-service.php' ) ) {
		wp_enqueue_script(
			'kharisma-forms',
			$uri . '/assets/js/forms.js',
			array(),
			KHARISMA_THEME_VERSION,
			true
		);
		wp_localize_script(
			'kharisma-forms',
			'kharismaFormsConfig',
			array(
				'restUrl'   => esc_url_raw( rest_url( 'kharisma/v1/inquiry' ) ),
				'restNonce' => wp_create_nonce( 'wp_rest' ),
			)
		);
	}

	if ( '1' === (string) kharisma_theme_get_setting( 'chatbot_enabled', '1' ) ) {
		wp_enqueue_script(
			'kharisma-faq-chatbot',
			$uri . '/assets/js/faq-chatbot.js',
			array(),
			KHARISMA_THEME_VERSION,
			true
		);

		$initial_payload = array(
			'faqs'   => array(),
			'dealer' => array(
				'name'         => kharisma_theme_get_setting( 'dealer_short_name', 'Daihatsu Kharisma Sentosa Ambon' ),
				'phone'        => kharisma_theme_get_setting( 'phone', '(0911) 3682299' ),
				'whatsapp_url' => kharisma_theme_build_wa_url(
					kharisma_theme_get_setting( 'whatsapp_sales', '' ),
					'Halo Daihatsu Kharisma Sentosa Ambon, saya ingin bertanya.'
				),
				'greeting'     => kharisma_theme_get_setting(
					'chatbot_greeting',
					'Halo, ada informasi seputar unit mobil, servis, atau lokasi Daihatsu Kharisma Sentosa Ambon yang bisa saya bantu carikan?'
				),
				'contact_url'  => home_url( '/hubungi-kami/' ),
			),
		);

		if ( class_exists( 'Kharisma_Core_FAQ_API' ) ) {
			$initial_payload = Kharisma_Core_FAQ_API::build_payload();
		}

		wp_localize_script(
			'kharisma-faq-chatbot',
			'kharismaChatbotConfig',
			array(
				'restUrl' => esc_url_raw( rest_url( 'kharisma/v1/faq' ) ),
				'initial' => $initial_payload,
			)
		);
	}
}
add_action( 'wp_enqueue_scripts', 'kharisma_dealer_assets' );

/**
 * Add defer attribute to theme scripts for better rendering performance.
 *
 * @param string $tag    Script HTML tag.
 * @param string $handle Script handle.
 * @return string
 */
function kharisma_dealer_defer_scripts( $tag, $handle ) {
	$defer_handles = array(
		'kharisma-navigation',
		'kharisma-catalogue',
		'kharisma-vehicle-detail',
		'kharisma-forms',
		'kharisma-faq-chatbot',
	);
	if ( in_array( $handle, $defer_handles, true ) && false === strpos( $tag, 'defer' ) ) {
		return str_replace( ' src=', ' defer src=', $tag );
	}
	return $tag;
}
add_filter( 'script_loader_tag', 'kharisma_dealer_defer_scripts', 10, 2 );

/**
 * Safely retrieve a dealer setting even when kharisma-core is deactivated.
 *
 * @param string $key     Setting key.
 * @param mixed  $default Fallback value.
 * @return mixed
 */
function kharisma_theme_get_setting( $key, $default = '' ) {
	if ( function_exists( 'kharisma_get_setting' ) ) {
		return kharisma_get_setting( $key, $default );
	}

	$fallbacks = array(
		'dealer_name'       => 'PT Kharisma Sentosa Daihatsu Ambon',
		'dealer_short_name' => 'Daihatsu Kharisma Sentosa Ambon',
		'address'           => 'Jl. Laksdya Leo Wattimena, Kelurahan Passo, Kecamatan Baguala, Kota Ambon, Maluku 97232',
		'phone'             => '(0911) 3682299',
		'whatsapp_sales'    => '',
		'whatsapp_service'  => '',
		'hours_weekday'     => 'Senin - Jumat: 08.00 - 16.30 WIT',
		'hours_saturday'    => 'Sabtu: 08.00 - 12.00 WIT',
		'hours_sunday'      => 'Minggu & Hari Libur Nasional: Tutup',
		'maps_url'          => 'https://www.google.com/maps/search/?api=1&query=PT+Kharisma+Sentosa+Daihatsu+Passo+Ambon',
		'maps_embed_src'    => '',
		'chatbot_enabled'   => '0',
		'chatbot_greeting'  => 'Halo, ada informasi seputar Daihatsu Kharisma Sentosa Ambon yang ingin Anda cari?',
	);

	if ( array_key_exists( $key, $fallbacks ) ) {
		return $fallbacks[ $key ];
	}
	return $default;
}

/**
 * Safely build a WhatsApp click-to-chat URL even when plugin is inactive.
 *
 * @param string $phone   Raw phone number.
 * @param string $message Optional message.
 * @return string
 */
function kharisma_theme_build_wa_url( $phone, $message = '' ) {
	if ( function_exists( 'kharisma_build_wa_url' ) ) {
		return kharisma_build_wa_url( $phone, $message );
	}
	$digits = preg_replace( '/[^0-9]/', '', (string) $phone );
	if ( '' === $digits ) {
		return '';
	}
	if ( 0 === strpos( $digits, '0' ) ) {
		$digits = '62' . substr( $digits, 1 );
	}
	$url = 'https://wa.me/' . $digits;
	if ( '' !== trim( (string) $message ) ) {
		$url = add_query_arg( 'text', rawurlencode( (string) $message ), $url );
	}
	return esc_url_raw( $url );
}

/**
 * Return link to Contact page with safe fallback.
 *
 * @return string
 */
function kharisma_theme_contact_url() {
	$page = get_page_by_path( 'hubungi-kami' );
	return $page ? get_permalink( $page ) : home_url( '/hubungi-kami/' );
}

/**
 * Return archive URL for vehicles safely.
 *
 * @return string
 */
function kharisma_theme_catalogue_url() {
	if ( post_type_exists( 'ks_vehicle' ) ) {
		$url = get_post_type_archive_link( 'ks_vehicle' );
		if ( $url ) {
			return $url;
		}
	}
	return home_url( '/mobil/' );
}

/**
 * Curated inline SVG icons for automotive dealership UI (aria-hidden).
 *
 * @param string $name Icon key.
 * @return string Safe SVG markup.
 */
function kharisma_theme_icon( $name ) {
	$icons = array(
		'phone'    => '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>',
		'whatsapp' => '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>',
		'map-pin'  => '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>',
		'clock'    => '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>',
		'wrench'   => '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>',
		'car'      => '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 16H9m10 0h3v-3.15a1 1 0 0 0-.84-.99L16 11l-2.7-3.6a1 1 0 0 0-.8-.4H5.24a2 2 0 0 0-1.8 1.1l-.8 1.63A6 6 0 0 0 2 12.42V16h2"/><circle cx="6.5" cy="16.5" r="2.5"/><circle cx="16.5" cy="16.5" r="2.5"/></svg>',
		'shield'   => '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 12 11 14 15 10"/></svg>',
		'menu'     => '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>',
		'close'    => '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
		'chat'     => '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>',
		'send'     => '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>',
		'search'   => '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>',
		'chevron'  => '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="9 18 15 12 9 6"/></svg>',
	);

	return isset( $icons[ $name ] ) ? $icons[ $name ] : '';
}

/**
 * Render an honest automotive placeholder frame when no unit photo is uploaded yet.
 *
 * @param string $title Vehicle model title.
 * @return string
 */
function kharisma_theme_vehicle_placeholder( $title ) {
	return '<div class="ks-media-placeholder" role="img" aria-label="Foto resmi ' . esc_attr( $title ) . ' belum diunggah">' .
		'<svg width="160" height="72" viewBox="0 0 160 72" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' .
		'<path d="M22 46L34 26C37 21 43 18 49 18H101C108 18 115 22 119 28L128 38H142C146 38 150 42 150 46V52C150 54 148 56 146 56H136M44 56H112M18 56H14C12 56 10 54 10 52V49C10 47 12 46 14 46H22Z" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>' .
		'<circle cx="38" cy="56" r="10" stroke="currentColor" stroke-width="2.2"/>' .
		'<circle cx="122" cy="56" r="10" stroke="currentColor" stroke-width="2.2"/>' .
		'<path d="M40 38H116M74 18V38" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>' .
		'</svg>' .
		'<span class="ks-media-placeholder-label">Foto resmi belum diunggah</span>' .
		'</div>';
}

/**
 * Extract 1-2 uppercase initials for a sales consultant without fabricating photos.
 *
 * @param string $name Full name.
 * @return string
 */
function kharisma_theme_initials( $name ) {
	$clean = preg_replace( '/\[[^\]]*\]/', '', (string) $name );
	$parts = preg_split( '/\s+/', trim( (string) $clean ) );
	$init  = '';
	if ( is_array( $parts ) ) {
		foreach ( array_slice( $parts, 0, 2 ) as $part ) {
			if ( '' !== $part ) {
				$init .= strtoupper( substr( $part, 0, 1 ) );
			}
		}
	}
	return $init ? $init : 'KS';
}

/**
 * Fallback menu showing only real pages that exist.
 */
function kharisma_dealer_fallback_menu() {
	$items = array(
		array( 'label' => 'Beranda', 'url' => home_url( '/' ) ),
		array( 'label' => 'Katalog Mobil', 'url' => kharisma_theme_catalogue_url() ),
	);

	$page_map = array(
		'servis-bengkel' => 'Servis',
		'tim-sales'      => 'Tim Sales',
		'lokasi-dealer'  => 'Lokasi',
		'berita-promo'   => 'Berita',
		'tentang-kami'   => 'Tentang',
	);

	foreach ( $page_map as $slug => $label ) {
		$page = get_page_by_path( $slug );
		if ( $page ) {
			$items[] = array(
				'label' => $label,
				'url'   => get_permalink( $page ),
			);
		}
	}

	echo '<ul class="ks-nav-list">';
	foreach ( $items as $item ) {
		echo '<li><a href="' . esc_url( $item['url'] ) . '">' . esc_html( $item['label'] ) . '</a></li>';
	}
	echo '</ul>';
}

/**
 * Strip WordPress emoji bloat from head.
 */
function kharisma_dealer_cleanup_head() {
	remove_action( 'wp_head', 'print_emoji_detection_script', 7 );
	remove_action( 'wp_print_styles', 'print_emoji_styles' );
}
add_action( 'init', 'kharisma_dealer_cleanup_head' );
