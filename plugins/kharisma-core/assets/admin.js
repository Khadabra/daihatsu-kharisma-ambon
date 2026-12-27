(function ($) {
	'use strict';

	$(function () {
		// Variant repeater.
		var $list = $('#ks-variants-list');
		var nextIndex = $list.find('.ks-variant-row').length;

		$('#ks-add-variant').on('click', function () {
			var idx = nextIndex++;
			var html =
				'<div class="ks-variant-row">' +
				'<input type="text" name="ks_variants[' + idx + '][name]" placeholder="Nama Varian (cth: 1.3 X MT)">' +
				'<input type="text" name="ks_variants[' + idx + '][transmission]" placeholder="Transmisi (cth: Manual)">' +
				'<input type="text" name="ks_variants[' + idx + '][price]" placeholder="Harga OTR (cth: Rp 225.000.000)">' +
				'<button type="button" class="button ks-remove-variant">' +
				((window.kharismaAdminData && kharismaAdminData.removeLabel) || 'Hapus') +
				'</button>' +
				'</div>';
			$list.append(html);
		});

		$list.on('click', '.ks-remove-variant', function () {
			var $rows = $list.find('.ks-variant-row');
			if ($rows.length > 1) {
				$(this).closest('.ks-variant-row').remove();
			} else {
				$rows.find('input').val('');
			}
		});

		// Native WordPress Media Gallery picker.
		var galleryFrame;
		var $input = $('#ks_gallery_ids');
		var $preview = $('#ks-gallery-preview');

		function syncGalleryIds() {
			var ids = [];
			$preview.find('.ks-gallery-item').each(function () {
				var id = $(this).attr('data-id');
				if (id && ids.indexOf(id) === -1) {
					ids.push(id);
				}
			});
			$input.val(ids.join(','));
		}

		$('#ks-open-gallery').on('click', function (e) {
			e.preventDefault();
			if (galleryFrame) {
				galleryFrame.open();
				return;
			}
			galleryFrame = wp.media({
				title: (window.kharismaAdminData && kharismaAdminData.galleryTitle) || 'Pilih Foto Galeri',
				button: {
					text: (window.kharismaAdminData && kharismaAdminData.galleryButton) || 'Tambahkan'
				},
				multiple: true,
				library: { type: 'image' }
			});

			galleryFrame.on('select', function () {
				var selection = galleryFrame.state().get('selection');
				selection.each(function (attachment) {
					var data = attachment.toJSON();
					var id = String(data.id);
					if ($preview.find('.ks-gallery-item[data-id="' + id + '"]').length) {
						return;
					}
					var url = (data.sizes && data.sizes.thumbnail) ? data.sizes.thumbnail.url : data.url;
					var $item = $('<div class="ks-gallery-item"></div>').attr('data-id', id);
					$('<img>').attr('src', url).attr('alt', '').appendTo($item);
					$('<button type="button" class="ks-gallery-remove" aria-label="Hapus foto">&times;</button>').appendTo($item);
					$preview.append($item);
				});
				syncGalleryIds();
			});

			galleryFrame.open();
		});

		$preview.on('click', '.ks-gallery-remove', function () {
			$(this).closest('.ks-gallery-item').remove();
			syncGalleryIds();
		});
	});
})(jQuery);
