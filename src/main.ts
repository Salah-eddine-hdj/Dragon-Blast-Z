import { startGame } from './game.ts';

//Restructuration pour refaire ça propre sinon c'est horrible les gars

// Ecrans des différentes parties

const ecrans = {
	mainEcran: document.querySelector('#menu-main') as HTMLElement,
	creditsEcran: document.querySelector('#menu-credit') as HTMLElement,
	optionEcran: document.querySelector('#menu-option') as HTMLElement,
	scoreboardEcran: document.querySelector('#menu-scoreboard') as HTMLElement,
	newGameEcran: document.querySelector('#menu-new-game') as HTMLElement,
};

//Buttons

const buttons = document.querySelectorAll('button') as NodeListOf<HTMLElement>;

const canvas = document.querySelector('.gameCanvas')! as HTMLCanvasElement;

let gameStarted = false;

//Fonctions auxiliaires

function showScreen(screenName: keyof typeof ecrans) {
	//keyof pour les clés (mainEcran...)
	Object.values(ecrans).forEach(ecran => {
		// typeof pour HTMLElement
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
				showScreen('newGameEcran');
                break;

			case 'lancer-partie': 
                
                const pseudoInput = document.querySelector('#pseudo-input') as HTMLInputElement;
                const difficulteSelect = document.querySelector('#difficulte-select') as HTMLSelectElement;
                
                const pseudo = pseudoInput?.value || 'Guerrier_Inconnu';
                const difficulte = difficulteSelect?.value || 'normal';

                // On cache tous les menus et on affiche le Canvas
                canvas.style.display = 'block';
                Object.values(ecrans).forEach(ecran => {
                    if (ecran) ecran.classList.remove('active');
                });

                if (!gameStarted) {
                    gameStarted = true;
                    // Bientôt, on enverra pseudo et difficulte ici !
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
			case 'retour':
    			showScreen('mainEcran');
   	 			break;
		}
	});
});
