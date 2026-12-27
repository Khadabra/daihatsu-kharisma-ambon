<?php
/**
 * Header template (Architectural Japanese automotive navigation).
 *
 * @package Kharisma_Dealer
 */

defined( 'ABSPATH' ) || exit;

$ks_short_name = kharisma_theme_get_setting( 'dealer_short_name', 'Daihatsu Kharisma Sentosa Ambon' );
$ks_phone      = kharisma_theme_get_setting( 'phone', '(0911) 3682299' );
$ks_hours      = kharisma_theme_get_setting( 'hours_weekday', 'Senin - Jumat: 08.00 - 16.30 WIT' );
$ks_phone_href = 'tel:' . preg_replace( '/[^0-9+]/', '', (string) $ks_phone );
$ks_contact    = kharisma_theme_contact_url();
?>
<!doctype html>
<html <?php language_attributes(); ?>>
<head>
	<meta charset="<?php bloginfo( 'charset' ); ?>">
	<meta name="viewport" content="width=device-width, initial-scale=1">
	<?php wp_head(); ?>
</head>
<body <?php body_class(); ?>>
<?php wp_body_open(); ?>

<a class="ks-skip-link" href="#main-content">Lewati ke konten utama</a>

<div class="ks-topbar">
	<div class="ks-container ks-topbar-inner">
		<div class="ks-topbar-group">
			<span class="ks-topbar-item">
				<?php echo kharisma_theme_icon( 'map-pin' ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
				<span>Passo, Kecamatan Baguala, Kota Ambon</span>
			</span>
			<span class="ks-topbar-item ks-tabular">
				<?php echo kharisma_theme_icon( 'clock' ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
				<span><?php echo esc_html( $ks_hours ); ?></span>
			</span>
		</div>
		<?php if ( $ks_phone ) : ?>
			<div class="ks-topbar-item ks-tabular">
				<?php echo kharisma_theme_icon( 'phone' ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
				<a href="<?php echo esc_url( $ks_phone_href ); ?>"><?php echo esc_html( $ks_phone ); ?></a>
			</div>
		<?php endif; ?>
	</div>
</div>

<header class="ks-header" id="site-header">
	<div class="ks-container ks-header-inner">
		<a class="ks-brand" href="<?php echo esc_url( home_url( '/' ) ); ?>">
			<?php if ( has_custom_logo() ) : ?>
				<?php the_custom_logo(); ?>
			<?php else : ?>
				<span class="ks-brand-wordmark">DAIHATSU</span>
				<span class="ks-brand-divider" aria-hidden="true"></span>
				<span class="ks-brand-sub"><?php echo esc_html( strtoupper( str_ireplace( 'Daihatsu ', '', $ks_short_name ) ) ); ?></span>
			<?php endif; ?>
		</a>

		<nav class="ks-nav-desktop" aria-label="Navigasi utama">
			<?php
			if ( has_nav_menu( 'primary' ) ) {
				wp_nav_menu(
					array(
						'theme_location' => 'primary',
						'container'      => false,
						'menu_class'     => 'ks-nav-list',
						'depth'          => 1,
					)
				);
			} else {
				kharisma_dealer_fallback_menu();
			}
			?>
			<a class="ks-btn ks-btn-primary ks-btn-sm" href="<?php echo esc_url( $ks_contact ); ?>">Hubungi Sales</a>
		</nav>

		<button type="button" class="ks-mobile-toggle" id="ks-mobile-open" aria-label="Buka menu navigasi" aria-expanded="false" aria-controls="ks-mobile-drawer">
			<?php echo kharisma_theme_icon( 'menu' ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
		</button>
	</div>
</header>

<div class="ks-drawer-backdrop" id="ks-drawer-backdrop" hidden></div>
<aside class="ks-drawer" id="ks-mobile-drawer" aria-label="Menu navigasi seluler" aria-hidden="true">
	<div class="ks-drawer-head">
		<strong class="ks-display-sm">MENU DEALER</strong>
		<button type="button" class="ks-drawer-close" id="ks-mobile-close" aria-label="Tutup menu navigasi">
			<?php echo kharisma_theme_icon( 'close' ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
		</button>
	</div>
	<nav aria-label="Navigasi seluler">
		<?php
		if ( has_nav_menu( 'primary' ) ) {
			wp_nav_menu(
				array(
					'theme_location' => 'primary',
					'container'      => false,
					'menu_class'     => 'ks-nav-list',
					'depth'          => 1,
				)
			);
		} else {
			kharisma_dealer_fallback_menu();
		}
		?>
	</nav>
	<div class="ks-drawer-foot">
		<a class="ks-btn ks-btn-primary" href="<?php echo esc_url( $ks_contact ); ?>">Hubungi Sales</a>
		<?php if ( $ks_phone ) : ?>
			<a class="ks-btn ks-btn-outline ks-tabular" href="<?php echo esc_url( $ks_phone_href ); ?>">
				<?php echo kharisma_theme_icon( 'phone' ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
				<span><?php echo esc_html( $ks_phone ); ?></span>
			</a>
		<?php endif; ?>
	</div>
</aside>

<main id="main-content" tabindex="-1">
