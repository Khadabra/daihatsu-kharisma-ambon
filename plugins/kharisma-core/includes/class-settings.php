<?php
/**
 * Dealer settings page under Dashboard > Dealer Daihatsu.
 *
 * @package Kharisma_Core
 */

defined( 'ABSPATH' ) || exit;

class Kharisma_Core_Settings {

	const OPTION_NAME = 'kharisma_dealer_settings';

	/**
	 * Hook registrations.
	 */
	public static function init() {
		add_action( 'admin_menu', array( __CLASS__, 'add_admin_menu' ) );
		add_action( 'admin_init', array( __CLASS__, 'register_settings' ) );
		add_action( 'admin_notices', array( __CLASS__, 'maybe_show_whatsapp_notice' ) );
	}

	/**
	 * Default dealer settings.
	 *
	 * @return array<string, mixed>
	 */
	public static function get_defaults() {
		return array(
			'dealer_name'       => 'PT Kharisma Sentosa Daihatsu Ambon',
			'dealer_short_name' => 'Daihatsu Kharisma Sentosa Ambon',
			'address'           => 'Jl. Laksdya Leo Wattimena, Kelurahan Passo, Kecamatan Baguala, Kota Ambon, Maluku 97232',
			'phone'             => '(0911) 3682299',
			'whatsapp_sales'    => '',
			'whatsapp_service'  => '',
			'email'             => '',
			'hours_weekday'     => 'Senin - Jumat: 08.00 - 16.30 WIT',
			'hours_saturday'    => 'Sabtu: 08.00 - 12.00 WIT',
			'hours_sunday'      => 'Minggu & Hari Libur Nasional: Tutup',
			'maps_url'          => 'https://www.google.com/maps/search/?api=1&query=PT+Kharisma+Sentosa+Daihatsu+Passo+Ambon',
			'maps_embed_src'    => '',
			'instagram_url'     => '',
			'facebook_url'      => '',
			'chatbot_enabled'   => '1',
			'chatbot_greeting'  => 'Halo, ada informasi seputar unit mobil, servis, atau lokasi Daihatsu Kharisma Sentosa Ambon yang bisa saya bantu carikan?',
		);
	}

	/**
	 * Get merged settings.
	 *
	 * @return array<string, mixed>
	 */
	public static function get_settings() {
		$saved = get_option( self::OPTION_NAME, array() );
		if ( ! is_array( $saved ) ) {
			$saved = array();
		}
		return wp_parse_args( $saved, self::get_defaults() );
	}

	/**
	 * Register top-level admin menu and subpages.
	 */
	public static function add_admin_menu() {
		add_menu_page(
			'Pengaturan Dealer Daihatsu',
			'Dealer Daihatsu',
			'manage_options',
			'kharisma-dealer-settings',
			array( __CLASS__, 'render_settings_page' ),
			'dashicons-store',
			24
		);

		add_submenu_page(
			'kharisma-dealer-settings',
			'Pengaturan Dealer',
			'Pengaturan Dealer',
			'manage_options',
			'kharisma-dealer-settings',
			array( __CLASS__, 'render_settings_page' )
		);

		add_submenu_page(
			'kharisma-dealer-settings',
			'Setup Konten Awal',
			'Setup Konten Awal',
			'manage_options',
			'kharisma-dealer-setup',
			array( 'Kharisma_Core_Seeder', 'render_setup_page' )
		);
	}

	/**
	 * Register WordPress Settings API entry.
	 */
	public static function register_settings() {
		register_setting(
			'kharisma_dealer_settings_group',
			self::OPTION_NAME,
			array(
				'type'              => 'array',
				'sanitize_callback' => array( __CLASS__, 'sanitize_settings' ),
				'default'           => self::get_defaults(),
			)
		);
	}

	/**
	 * Sanitize settings array before saving.
	 *
	 * @param array<string, mixed> $input Raw form input.
	 * @return array<string, mixed>
	 */
	public static function sanitize_settings( $input ) {
		$defaults = self::get_defaults();
		$clean    = array();

		if ( ! is_array( $input ) ) {
			return $defaults;
		}

		$text_keys = array(
			'dealer_name',
			'dealer_short_name',
			'phone',
			'hours_weekday',
			'hours_saturday',
			'hours_sunday',
			'chatbot_greeting',
		);

		foreach ( $text_keys as $key ) {
			$clean[ $key ] = isset( $input[ $key ] ) ? sanitize_text_field( $input[ $key ] ) : $defaults[ $key ];
		}

		$clean['address'] = isset( $input['address'] ) ? sanitize_textarea_field( $input['address'] ) : $defaults['address'];
		$clean['email']   = isset( $input['email'] ) ? sanitize_email( $input['email'] ) : '';

		$clean['whatsapp_sales']   = isset( $input['whatsapp_sales'] ) ? preg_replace( '/[^0-9]/', '', (string) $input['whatsapp_sales'] ) : '';
		$clean['whatsapp_service'] = isset( $input['whatsapp_service'] ) ? preg_replace( '/[^0-9]/', '', (string) $input['whatsapp_service'] ) : '';

		$clean['maps_url']      = isset( $input['maps_url'] ) ? esc_url_raw( $input['maps_url'] ) : $defaults['maps_url'];
		$clean['instagram_url'] = isset( $input['instagram_url'] ) ? esc_url_raw( $input['instagram_url'] ) : '';
		$clean['facebook_url']  = isset( $input['facebook_url'] ) ? esc_url_raw( $input['facebook_url'] ) : '';

		// Restrict map iframe embed URL strictly to Google Maps embed origin.
		$embed = isset( $input['maps_embed_src'] ) ? esc_url_raw( trim( (string) $input['maps_embed_src'] ) ) : '';
		if ( '' !== $embed && 0 !== strpos( $embed, 'https://www.google.com/maps/embed' ) ) {
			$embed = '';
			add_settings_error(
				self::OPTION_NAME,
				'invalid_maps_embed',
				'URL Embed Google Maps harus diawali dengan https://www.google.com/maps/embed',
				'error'
			);
		}
		$clean['maps_embed_src'] = $embed;

		$clean['chatbot_enabled'] = ( isset( $input['chatbot_enabled'] ) && '1' === (string) $input['chatbot_enabled'] ) ? '1' : '0';

		return $clean;
	}

	/**
	 * Show gentle admin reminder when official WhatsApp Sales number is not configured yet.
	 */
	public static function maybe_show_whatsapp_notice() {
		if ( ! current_user_can( 'manage_options' ) ) {
			return;
		}
		$wa = kharisma_get_setting( 'whatsapp_sales', '' );
		if ( '' !== $wa ) {
			return;
		}
		$screen = function_exists( 'get_current_screen' ) ? get_current_screen() : null;
		if ( ! $screen || false === strpos( $screen->id, 'kharisma' ) && 'dashboard' !== $screen->id ) {
			return;
		}
		$settings_url = admin_url( 'admin.php?page=kharisma-dealer-settings' );
		?>
		<div class="notice notice-warning is-dismissible">
			<p>
				<strong>Daihatsu Kharisma Sentosa Ambon:</strong> Nomor WhatsApp resmi Sales belum diisi.
				Tombol WhatsApp umum dan handoff FAQ chatbot akan aktif penuh setelah Anda mengisinya di
				<a href="<?php echo esc_url( $settings_url ); ?>">Pengaturan Dealer</a>.
			</p>
		</div>
		<?php
	}

	/**
	 * Render the Dealer Settings admin screen.
	 */
	public static function render_settings_page() {
		if ( ! current_user_can( 'manage_options' ) ) {
			return;
		}
		$s = self::get_settings();
		?>
		<div class="wrap ks-admin-wrap">
			<h1>Pengaturan Dealer Daihatsu</h1>
			<p class="description">Seluruh informasi kontak, alamat, jam operasional, dan pengaturan chatbot FAQ di bawah ini tampil otomatis di seluruh halaman website.</p>
			<?php settings_errors(); ?>

			<form method="post" action="options.php" class="ks-settings-form">
				<?php settings_fields( 'kharisma_dealer_settings_group' ); ?>

				<div class="ks-card">
					<h2>Identitas &amp; Alamat Dealer</h2>
					<table class="form-table">
						<tr>
							<th scope="row"><label for="dealer_name">Nama Resmi Dealer</label></th>
							<td><input type="text" id="dealer_name" name="<?php echo esc_attr( self::OPTION_NAME ); ?>[dealer_name]" value="<?php echo esc_attr( $s['dealer_name'] ); ?>" class="regular-text"></td>
						</tr>
						<tr>
							<th scope="row"><label for="dealer_short_name">Nama Singkat (Header)</label></th>
							<td><input type="text" id="dealer_short_name" name="<?php echo esc_attr( self::OPTION_NAME ); ?>[dealer_short_name]" value="<?php echo esc_attr( $s['dealer_short_name'] ); ?>" class="regular-text"></td>
						</tr>
						<tr>
							<th scope="row"><label for="address">Alamat Lengkap</label></th>
							<td>
								<textarea id="address" name="<?php echo esc_attr( self::OPTION_NAME ); ?>[address]" rows="3" class="large-text"><?php echo esc_textarea( $s['address'] ); ?></textarea>
								<p class="description">Harap konfirmasi nomor jalan resmi dengan pihak dealer sebelum publikasi.</p>
							</td>
						</tr>
					</table>
				</div>

				<div class="ks-card">
					<h2>Kontak &amp; WhatsApp</h2>
					<table class="form-table">
						<tr>
							<th scope="row"><label for="phone">Telepon Kantor</label></th>
							<td><input type="text" id="phone" name="<?php echo esc_attr( self::OPTION_NAME ); ?>[phone]" value="<?php echo esc_attr( $s['phone'] ); ?>" class="regular-text"></td>
						</tr>
						<tr>
							<th scope="row"><label for="whatsapp_sales">WhatsApp Sales (awali 628...)</label></th>
							<td>
								<input type="text" id="whatsapp_sales" name="<?php echo esc_attr( self::OPTION_NAME ); ?>[whatsapp_sales]" value="<?php echo esc_attr( $s['whatsapp_sales'] ); ?>" class="regular-text" placeholder="6281234567890">
								<p class="description">Digunakan untuk CTA utama website, katalog mobil, dan handoff FAQ chatbot.</p>
							</td>
						</tr>
						<tr>
							<th scope="row"><label for="whatsapp_service">WhatsApp Bengkel / Booking Servis</label></th>
							<td>
								<input type="text" id="whatsapp_service" name="<?php echo esc_attr( self::OPTION_NAME ); ?>[whatsapp_service]" value="<?php echo esc_attr( $s['whatsapp_service'] ); ?>" class="regular-text" placeholder="Kosongkan jika sama dengan WA Sales">
							</td>
						</tr>
						<tr>
							<th scope="row"><label for="email">Email Resmi (Privat Admin)</label></th>
							<td>
								<input type="email" id="email" name="<?php echo esc_attr( self::OPTION_NAME ); ?>[email]" value="<?php echo esc_attr( $s['email'] ); ?>" class="regular-text" placeholder="contoh@domain.id">
								<p class="description">Tidak ditampilkan pada API publik chatbot.</p>
							</td>
						</tr>
					</table>
				</div>

				<div class="ks-card">
					<h2>Jam Operasional (WIT) &amp; Peta</h2>
					<table class="form-table">
						<tr>
							<th scope="row"><label for="hours_weekday">Senin - Jumat</label></th>
							<td><input type="text" id="hours_weekday" name="<?php echo esc_attr( self::OPTION_NAME ); ?>[hours_weekday]" value="<?php echo esc_attr( $s['hours_weekday'] ); ?>" class="regular-text"></td>
						</tr>
						<tr>
							<th scope="row"><label for="hours_saturday">Sabtu</label></th>
							<td><input type="text" id="hours_saturday" name="<?php echo esc_attr( self::OPTION_NAME ); ?>[hours_saturday]" value="<?php echo esc_attr( $s['hours_saturday'] ); ?>" class="regular-text"></td>
						</tr>
						<tr>
							<th scope="row"><label for="hours_sunday">Minggu &amp; Libur</label></th>
							<td><input type="text" id="hours_sunday" name="<?php echo esc_attr( self::OPTION_NAME ); ?>[hours_sunday]" value="<?php echo esc_attr( $s['hours_sunday'] ); ?>" class="regular-text"></td>
						</tr>
						<tr>
							<th scope="row"><label for="maps_url">Tautan Google Maps</label></th>
							<td><input type="url" id="maps_url" name="<?php echo esc_attr( self::OPTION_NAME ); ?>[maps_url]" value="<?php echo esc_attr( $s['maps_url'] ); ?>" class="large-text"></td>
						</tr>
						<tr>
							<th scope="row"><label for="maps_embed_src">URL Embed Google Maps (opsional)</label></th>
							<td>
								<input type="url" id="maps_embed_src" name="<?php echo esc_attr( self::OPTION_NAME ); ?>[maps_embed_src]" value="<?php echo esc_attr( $s['maps_embed_src'] ); ?>" class="large-text" placeholder="https://www.google.com/maps/embed?pb=...">
								<p class="description">Masukkan hanya nilai <code>src</code> dari kode embed Google Maps resmi.</p>
							</td>
						</tr>
						<tr>
							<th scope="row"><label for="instagram_url">URL Instagram (opsional)</label></th>
							<td><input type="url" id="instagram_url" name="<?php echo esc_attr( self::OPTION_NAME ); ?>[instagram_url]" value="<?php echo esc_attr( $s['instagram_url'] ); ?>" class="large-text"></td>
						</tr>
						<tr>
							<th scope="row"><label for="facebook_url">URL Facebook (opsional)</label></th>
							<td><input type="url" id="facebook_url" name="<?php echo esc_attr( self::OPTION_NAME ); ?>[facebook_url]" value="<?php echo esc_attr( $s['facebook_url'] ); ?>" class="large-text"></td>
						</tr>
					</table>
				</div>

				<div class="ks-card">
					<h2>Pengaturan Chatbot FAQ</h2>
					<table class="form-table">
						<tr>
							<th scope="row">Status Widget</th>
							<td>
								<label>
									<input type="checkbox" name="<?php echo esc_attr( self::OPTION_NAME ); ?>[chatbot_enabled]" value="1" <?php checked( $s['chatbot_enabled'], '1' ); ?>>
									Tampilkan tombol Asisten FAQ di pojok kanan bawah website
								</label>
							</td>
						</tr>
						<tr>
							<th scope="row"><label for="chatbot_greeting">Pesan Pembuka</label></th>
							<td>
								<input type="text" id="chatbot_greeting" name="<?php echo esc_attr( self::OPTION_NAME ); ?>[chatbot_greeting]" value="<?php echo esc_attr( $s['chatbot_greeting'] ); ?>" class="large-text">
								<p class="description">Chatbot ini menggunakan pencocokan data FAQ resmi WordPress (bukan AI generatif).</p>
							</td>
						</tr>
					</table>
				</div>

				<?php submit_button( 'Simpan Pengaturan Dealer' ); ?>
			</form>
		</div>
		<?php
	}
}
