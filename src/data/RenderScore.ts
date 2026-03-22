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
const spritesLetters: Record<
	string,
	{ sx: number; sy: number; width: number; height: number }
> = {
	s: { sx: 261, sy: 329, width: 10, height: 13 },
	c: { sx: 283, sy: 287, width: 10, height: 13 },
	o: { sx: 285, sy: 315, width: 10, height: 13 },
	r: { sx: 317, sy: 315, width: 10, height: 13 },
	e: { sx: 305, sy: 287, width: 8, height: 13 },
};

function renderTextScore(
	context: CanvasRenderingContext2D,
	texte: string,
	startX: number,
	startY: number
): void {
	const scale = 3;
	let currentX = startX;

	for (const letter of texte) {
		const sprite = spritesLetters[letter];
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

export function renderScore(
	context: CanvasRenderingContext2D,
	score: number,
	startX: number,
	startY: number
): void {
	const scale = 3;
	let currentX = startX;
	renderTextScore(context, 'score', 1920 / 2 - 100, 20);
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
