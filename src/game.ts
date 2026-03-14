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
		for (const ennemy of enemies) {
			ennemy.move();
		}
		enemies.splice(0, enemies.length, ...enemies.filter(e => !e.outField())); //... permet de "return les elements du tab"
	}, 1000 / 60);

	setInterval(() => {
		// tout les 2 secondes on ajoute a notre tableau un nouveau saibaman
		const randomY = Math.floor(Math.random() * canvas.height); // canvas heigth represnte le max possible
		enemies.push(
			new Enemy(canvas.width, randomY, saibaman.width, saibaman.height)
		);
	}, 2000);

	function render(): void {
		context.clearRect(0, 0, canvas.width, canvas.height);
		context.fillRect(0, 0, canvas.width, canvas.height);
		context.drawImage(backgroundImg, 0, 0, canvas.width, canvas.height);

		for (const ennemy of enemies) {
			context.drawImage(
				saibaman,
				ennemy.pos.x,
				ennemy.pos.y,
				ennemy.width,
				ennemy.height
			);
		}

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
