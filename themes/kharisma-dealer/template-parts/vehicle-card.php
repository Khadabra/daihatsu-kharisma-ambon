<?php
/**
 * Reusable Vehicle Pedestal Card (Borderless architectural showroom style).
 * Expects global $post to be a ks_vehicle post.
 *
 * @package Kharisma_Dealer
 */

defined( 'ABSPATH' ) || exit;

$ks_id        = get_the_ID();
$ks_title     = get_the_title( $ks_id );
$ks_permalink = get_permalink( $ks_id );
$ks_tagline   = (string) get_post_meta( $ks_id, '_ks_tagline', true );
$ks_price     = (string) get_post_meta( $ks_id, '_ks_price_display', true );
$ks_trans     = (string) get_post_meta( $ks_id, '_ks_transmission', true );
$ks_seats     = (string) get_post_meta( $ks_id, '_ks_seats', true );
$ks_fuel      = (string) get_post_meta( $ks_id, '_ks_fuel', true );
$ks_status    = (string) get_post_meta( $ks_id, '_ks_status_label', true );

$ks_terms     = get_the_terms( $ks_id, 'ks_vehicle_category' );
$ks_cat_name  = ( ! is_wp_error( $ks_terms ) && ! empty( $ks_terms ) ) ? $ks_terms[0]->name : 'Daihatsu';
$ks_cat_slugs = ( ! is_wp_error( $ks_terms ) && ! empty( $ks_terms ) ) ? implode( ' ', wp_list_pluck( $ks_terms, 'slug' ) ) : 'all';

$ks_wa_url = kharisma_theme_build_wa_url(
	kharisma_theme_get_setting( 'whatsapp_sales', '' ),
	'Halo Daihatsu Kharisma Sentosa Ambon, saya ingin menanyakan harga OTR dan ketersediaan unit ' . $ks_title . '.'
);
?>
<article class="ks-vehicle-card" data-category="<?php echo esc_attr( $ks_cat_slugs ); ?>" data-search="<?php echo esc_attr( strtolower( $ks_title . ' ' . $ks_cat_name . ' ' . $ks_tagline ) ); ?>">
	<a class="ks-vehicle-media" href="<?php echo esc_url( $ks_permalink ); ?>">
		<?php if ( has_post_thumbnail( $ks_id ) ) : ?>
			<?php echo get_the_post_thumbnail( $ks_id, 'ks-vehicle-card', array( 'loading' => 'lazy', 'alt' => $ks_title ) ); ?>
		<?php else : ?>
			<?php echo kharisma_theme_vehicle_placeholder( $ks_title ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
		<?php endif; ?>
		<?php if ( '' !== $ks_status ) : ?>
			<span class="ks-vehicle-tag"><?php echo esc_html( $ks_status ); ?></span>
		<?php endif; ?>
	</a>

	<div class="ks-vehicle-body">
		<div class="ks-vehicle-meta-top">
			<span class="ks-vehicle-cat"><?php echo esc_html( $ks_cat_name ); ?></span>
			<?php if ( $ks_seats ) : ?>
				<span class="ks-vehicle-seats"><?php echo esc_html( $ks_seats ); ?></span>
			<?php endif; ?>
		</div>
		<h3 class="ks-vehicle-title">
			<a href="<?php echo esc_url( $ks_permalink ); ?>"><?php echo esc_html( $ks_title ); ?></a>
		</h3>
		<?php if ( $ks_tagline ) : ?>
			<p class="ks-vehicle-tagline"><?php echo esc_html( $ks_tagline ); ?></p>
		<?php endif; ?>

		<?php if ( $ks_trans || $ks_fuel ) : ?>
			<div class="ks-vehicle-specs-mini">
				<?php if ( $ks_trans ) : ?>
					<span><?php echo esc_html( $ks_trans ); ?></span>
				<?php endif; ?>
				<?php if ( $ks_fuel ) : ?>
					<span><?php echo esc_html( $ks_fuel ); ?></span>
				<?php endif; ?>
			</div>
		<?php endif; ?>

		<div class="ks-vehicle-price-row">
			<span class="ks-price-label">Harga OTR Mulai</span>
			<span class="ks-price-value ks-tabular">
				<?php echo esc_html( $ks_price ? $ks_price : '[Perlu Konfirmasi Harga OTR Ambon]' ); ?>
			</span>
		</div>

		<div class="ks-vehicle-actions">
			<a class="ks-btn ks-btn-outline ks-btn-sm" href="<?php echo esc_url( $ks_permalink ); ?>">Lihat Spesifikasi</a>
			<?php if ( $ks_wa_url ) : ?>
				<a class="ks-btn ks-btn-wa ks-btn-sm" href="<?php echo esc_url( $ks_wa_url ); ?>" target="_blank" rel="noopener noreferrer" aria-label="Tanya <?php echo esc_attr( $ks_title ); ?> via WhatsApp">
					<?php echo kharisma_theme_icon( 'whatsapp' ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
				</a>
			<?php else : ?>
				<a class="ks-btn ks-btn-dark ks-btn-sm" href="<?php echo esc_url( kharisma_theme_contact_url() ); ?>">Tanya</a>
			<?php endif; ?>
		</div>
	</div>
</article>
