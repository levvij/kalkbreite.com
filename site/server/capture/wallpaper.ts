import { Canvas, loadImage } from "skia-canvas";
import { ManagedServer } from "../managed/server";
import { DbContext } from "../managed/database";

const wallpaperWidth = 3840;
const wallpaperHeight = 2160;

export const registerWallpaperInterface = (server: ManagedServer, database: DbContext) => {
	server.app.get('/wallpaper', async (request, response) => {
		const sessions = await database.captureSession
			.where(session => session.corrupted == null)
			.where(session => session.thumbnail != null)
			.includeTree({ thumbnail: true })
			.toArray();

		if (!sessions.length) {
			return response.status(404).end('no capture sessions');
		}

		// draw sessions from a shuffled pool, reshuffle once all have been used
		let pool: Buffer[] = [];

		const nextImage = async () => {
			if (!pool.length) {
				pool = sessions.map(session => session.thumbnail).sort(() => Math.random() - 0.5);
			}

			return await loadImage(pool.pop());
		};

		const canvas = new Canvas(wallpaperWidth, wallpaperHeight);
		const context = canvas.getContext('2d');

		// add rows at the native thumbnail height until the full height is covered
		for (let top = 0; top < wallpaperHeight;) {
			let image = await nextImage();
			const rowHeight = image.height;

			let width = image.width;

			// shift the first image left, so that the rows do not align
			let left = -Math.random() * width;

			// keep adding sessions until the row covers the full width
			while (true) {
				context.drawImage(image, left, top, width, rowHeight);
				left += width;

				if (left >= wallpaperWidth) {
					break;
				}

				image = await nextImage();
				width = rowHeight / image.height * image.width;
			}

			top += rowHeight;
		}

		response.set({
			'content-type': 'image/jpeg',
			'cache-control': 'no-store'
		});

		response.end(await canvas.toBuffer('jpeg'));
	});
};
