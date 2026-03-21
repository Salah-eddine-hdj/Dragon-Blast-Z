import { startGame } from './game.ts';

//Restructuration pour refaire ça propre sinon c'est horrible les gars


// Ecrans des différentes parties

const ecrans = {
    mainEcran: document.querySelector("#menu-main") as HTMLElement,
    creditsEcran: document.querySelector("#menu-credit") as HTMLElement,
	optionEcran: document.querySelector("#menu-option") as HTMLElement,
	scoreboardEcran: document.querySelector("#menu-scoreboard") as HTMLElement
};

//Buttons

const buttons = document.querySelectorAll('button') as NodeListOf<HTMLElement>;

const canvas = document.querySelector('.gameCanvas')! as HTMLCanvasElement;

let gameStarted = false;

//Fonctions auxiliaires

function showScreen(screenName: keyof typeof ecrans) { //keyof pour les clés (mainEcran...)
    Object.values(ecrans).forEach(ecran => {		   // typeof pour HTMLElement
        ecran.classList.remove('active');
    });
    ecrans[screenName].classList.add('active');
}


// gestion des boutons

buttons.forEach(button => {
    button.addEventListener('click', () => {
        const action = button.getAttribute('class');

        switch (action) {
			case 'new':
				canvas.style.display = 'block';
				showScreen('mainEcran');

				if (!gameStarted) {
					gameStarted = true;
					startGame(canvas);
				}
				break;

            case 'credits':
                showScreen('creditsEcran');
                break;

            case 'options':
                showScreen('optionEcran');
                break;

            case 'scoreboard':
                showScreen('scoreboardEcran');
                break;
        }
    });
});