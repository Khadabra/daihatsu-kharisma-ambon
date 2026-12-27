<?php
/**
 * Reusable Sales Consultant Profile (Sharp top-ruled editorial directory style).
 * Expects global $post to be a ks_sales post.
 *
 * @package Kharisma_Dealer
 */

defined( 'ABSPATH' ) || exit;

$ks_id      = get_the_ID();
$ks_name    = get_the_title( $ks_id );
$ks_role    = (string) get_post_meta( $ks_id, '_ks_sales_role', true );
$ks_area    = (string) get_post_meta( $ks_id, '_ks_sales_area', true );
$ks_wa      = (string) get_post_meta( $ks_id, '_ks_sales_whatsapp', true );
$ks_phone   = (string) get_post_meta( $ks_id, '_ks_sales_phone', true );
$ks_wa_text = (string) get_post_meta( $ks_id, '_ks_sales_wa_text', true );

if ( '' === $ks_wa_text ) {
	$ks_wa_text = 'Halo ' . $ks_name . ', saya ingin menanyakan harga OTR dan promo Daihatsu di Kharisma Sentosa Ambon.';
}

$ks_wa_url    = kharisma_theme_build_wa_url( $ks_wa, $ks_wa_text );
$ks_clean_tel = preg_replace( '/[^0-9+]/', '', $ks_phone );
$ks_has_tel   = ( strlen( $ks_clean_tel ) >= 6 );
$ks_initials  = kharisma_theme_initials( $ks_name );
$ks_heading   = ( isset( $args['heading_tag'] ) && in_array( $args['heading_tag'], array( 'h2', 'h3' ), true ) ) ? $args['heading_tag'] : 'h3';
?>
<article class="ks-sales-card" data-search="<?php echo esc_attr( strtolower( $ks_name . ' ' . $ks_role . ' ' . $ks_area ) ); ?>">
	<div class="ks-sales-top">
		<div class="ks-sales-avatar" aria-hidden="<?php echo has_post_thumbnail( $ks_id ) ? 'false' : 'true'; ?>">
			<?php if ( has_post_thumbnail( $ks_id ) ) : ?>
				<?php echo get_the_post_thumbnail( $ks_id, 'ks-sales-portrait', array( 'loading' => 'lazy', 'alt' => $ks_name ) ); ?>
			<?php else : ?>
				<span><?php echo esc_html( $ks_initials ); ?></span>
			<?php endif; ?>
		</div>
		<div class="ks-sales-identity">
			<<?php echo esc_attr( $ks_heading ); ?> class="ks-sales-name"><?php echo esc_html( $ks_name ); ?></<?php echo esc_attr( $ks_heading ); ?>>
			<?php if ( $ks_role ) : ?>
				<p class="ks-sales-role"><?php echo esc_html( $ks_role ); ?></p>
			<?php endif; ?>
			<?php if ( $ks_area ) : ?>
				<p class="ks-sales-area"><?php echo esc_html( $ks_area ); ?></p>
			<?php endif; ?>
		</div>
	</div>

	<div class="ks-sales-actions">
		<?php if ( $ks_wa_url ) : ?>
			<a class="ks-btn ks-btn-wa ks-btn-sm" href="<?php echo esc_url( $ks_wa_url ); ?>" target="_blank" rel="noopener noreferrer">
				<?php echo kharisma_theme_icon( 'whatsapp' ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
				<span>WhatsApp</span>
			</a>
		<?php else : ?>
			<a class="ks-btn ks-btn-outline ks-btn-sm" href="<?php echo esc_url( kharisma_theme_contact_url() ); ?>">Kirim Pesan</a>
		<?php endif; ?>

		<?php if ( $ks_has_tel ) : ?>
			<a class="ks-btn ks-btn-outline ks-btn-sm ks-tabular" href="<?php echo esc_url( 'tel:' . $ks_clean_tel ); ?>">
				<?php echo kharisma_theme_icon( 'phone' ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
				<span>Telepon</span>
			</a>
		<?php else : ?>
			<a class="ks-btn ks-btn-outline ks-btn-sm ks-tabular" href="<?php echo esc_url( 'tel:' . preg_replace( '/[^0-9+]/', '', (string) kharisma_theme_get_setting( 'phone', '' ) ) ); ?>">
				<?php echo kharisma_theme_icon( 'phone' ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
				<span>Kantor</span>
			</a>
		<?php endif; ?>
	</div>
</article>
