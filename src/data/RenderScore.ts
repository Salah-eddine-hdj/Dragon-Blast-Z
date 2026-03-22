import { images } from './images';

const digitSprites: Record<
	string,
	{ sx: number; sy: number; width: number; height: number }
> = {
	'0': { sx: 33, sy: 430, width: 16, height: 15 },
	'1': { sx: 68, sy: 430, width: 12, height: 15 },
	'2': { sx: 97, sy: 430, width: 15, height: 15 },
	'3': { sx: 129, sy: 430, width: 16, height: 15 },
	'4': { sx: 33, sy: 462, width: 15, height: 15 },
	'5': { sx: 65, sy: 462, width: 16, height: 15 },
	'6': { sx: 97, sy: 462, width: 16, height: 15 },
	'7': { sx: 131, sy: 462, width: 13, height: 15 },
	'8': { sx: 33, sy: 494, width: 16, height: 15 },
	'9': { sx: 65, sy: 494, width: 16, height: 15 },
};

export function renderScore(
	context: CanvasRenderingContext2D,
	score: number,
	startX: number,
	startY: number
): void {
	const scale = 3;
	let currentX = startX;

	for (const digit of String(score)) {
		const sprite = digitSprites[digit];
		context.drawImage(
			images.button,
			sprite.sx,
			sprite.sy,
			sprite.width,
			sprite.height,
			currentX,
			startY,
			sprite.width * scale,
			sprite.height * scale
		);
		currentX += sprite.width * scale + 2;
	}
}
