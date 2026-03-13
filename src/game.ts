import { Player } from './domain/Player';
import { Enemy } from './domain/Enemy';

export function startGame(canvas: HTMLCanvasElement): void {
	const context = canvas.getContext('2d')!;
	const player = new Player(canvas.width, canvas.height);

	const gokuImage = new Image();
	gokuImage.src = 'images/testGOKU.png';

	const backgroundImg = new Image();
	backgroundImg.src = 'images/kameHouse.png';

	const saibaman = new Image();
	saibaman.src = 'images/saibaman.png';

	const enemies: Enemy[] = []; // on met nos ennemis dans un tableau pour stocker tout leur position etc

	window.addEventListener('keydown', (e: KeyboardEvent) => {
		player.setDirection(e.key, true);
	});

	window.addEventListener('keyup', (e: KeyboardEvent) => {
		player.setDirection(e.key, false);
	});

	setInterval(() => {
		player.move();
	}, 1000 / 60);

	function ennemySpawn(img: HTMLImageElement): void {
		const randomY = Math.floor(Math.random() * canvas.height); // canvas heigth represnte le max possible
		context.drawImage(img, canvas.width, randomY);
		enemies.push(
			new Enemy(canvas.height, randomY, saibaman.width, saibaman.height)
		);
	}

	function render(): void {
		context.clearRect(0, 0, canvas.width, canvas.height);
		context.fillRect(0, 0, canvas.width, canvas.height);
		context.drawImage(backgroundImg, 0, 0, canvas.width, canvas.height);

		setInterval(ennemySpawn, 2000);

		const pos = player.position;
		if (gokuImage.complete) {
			context.drawImage(gokuImage, pos.x, pos.y, pos.width, pos.height);
		} else {
			context.fillRect(pos.x, pos.y, pos.width, pos.height);
		}

		requestAnimationFrame(render);
	}

	gokuImage.addEventListener('load', () => {
		requestAnimationFrame(render);
	});

	if (gokuImage.complete) {
		requestAnimationFrame(render);
	}
}
