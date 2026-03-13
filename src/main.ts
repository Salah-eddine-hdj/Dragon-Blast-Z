import { startGame } from './game.ts';

const buttons = document.querySelectorAll('button') as NodeListOf<HTMLElement>;
const menuButton = document.querySelector('#menu-container')! as HTMLElement;
const creditsIMG = document.querySelector('#img-credits img')! as HTMLElement;
const creditsContributor = document.querySelector('#credits')! as HTMLElement;
const scoreBoard = document.querySelector('#scoreboard')! as HTMLElement;
const canvas = document.querySelector('.gameCanvas')! as HTMLCanvasElement;

let gameStarted = false;

buttons.forEach(button => {
	button.addEventListener('click', () => {
		menuButton.style.display = 'none';

		if (button.textContent === 'CREDITS') {
			creditsIMG.style.display = 'block';
			creditsContributor.style.display = 'block';
		} else if (button.textContent === 'BEST SCORE') {
			scoreBoard.style.display = 'block';
		} else if (button.textContent === 'NEW GAME') {
			canvas.style.display = 'block';
			if (!gameStarted) {
				gameStarted = true;
				startGame(canvas);
			}
		}
	});
});
