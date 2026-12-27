<?php
/**
 * Accessible rule-based FAQ Chatbot widget.
 * Clearly labeled as FAQ lookup assistant (never claims to be generative AI).
 *
 * @package Kharisma_Dealer
 */

defined( 'ABSPATH' ) || exit;
?>
<button
	type="button"
	class="ks-chatbot-launcher"
	id="ks-chatbot-toggle"
	aria-expanded="false"
	aria-controls="ks-chatbot-panel"
	aria-label="Buka Asisten FAQ Daihatsu Ambon"
>
	<?php echo kharisma_theme_icon( 'chat' ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
	<span>Tanya FAQ</span>
</button>

<section
	class="ks-chatbot-panel"
	id="ks-chatbot-panel"
	role="dialog"
	aria-modal="false"
	aria-labelledby="ks-chatbot-heading"
	hidden
>
	<header class="ks-chatbot-head">
		<div>
			<h2 class="ks-chatbot-title" id="ks-chatbot-heading">Asisten FAQ Daihatsu Ambon</h2>
			<p class="ks-chatbot-subtitle">Pencarian cepat informasi resmi dealer</p>
		</div>
		<button type="button" class="ks-chatbot-close" id="ks-chatbot-close" aria-label="Tutup jendela FAQ">
			<?php echo kharisma_theme_icon( 'close' ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
		</button>
	</header>

	<div class="ks-chatbot-messages" id="ks-chatbot-messages" aria-live="polite" aria-relevant="additions"></div>

	<p class="ks-chatbot-hint" id="ks-chatbot-hint" hidden></p>

	<form class="ks-chatbot-form" id="ks-chatbot-form" novalidate>
		<label for="ks-chatbot-input" class="ks-sr-only">Ketik pertanyaan FAQ Anda</label>
		<input
			type="text"
			id="ks-chatbot-input"
			class="ks-chatbot-input"
			placeholder="Tulis pertanyaan, cth: jam buka..."
			autocomplete="off"
			maxlength="240"
		>
		<button type="submit" class="ks-chatbot-send" aria-label="Kirim pertanyaan">
			<?php echo kharisma_theme_icon( 'send' ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
		</button>
	</form>
</section>
