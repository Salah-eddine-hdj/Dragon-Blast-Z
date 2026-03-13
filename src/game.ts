
import {Player} from './domain/Player'



export function startGame(canvas: HTMLCanvasElement): void {
	const context = canvas.getContext('2d')!;
	const player = new Player(canvas.width, canvas.height);

	const gokuImage = new Image();
	gokuImage.src = 'images/testGOKU.png';

	window.addEventListener('keydown', (e: KeyboardEvent) => {
		player.setDirection(e.key,true);
	});

	window.addEventListener('keyup', (e: KeyboardEvent) => {
		player.setDirection(e.key,false) ;
	});

	setInterval(()=> {
		player.move();
	}, 1000 / 60);

	function render(): void {
		context.clearRect(0, 0, canvas.width, canvas.height);
		context.fillRect(0, 0, canvas.width, canvas.height);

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



