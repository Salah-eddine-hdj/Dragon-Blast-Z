const buttons = document.querySelectorAll('button') as NodeListOf<HTMLElement>;
const menuButton = document.querySelector('#menu-container')! as HTMLElement;
const creditsIMG = document.querySelector('#img-credits img')! as HTMLElement;
const creditsContributor = document.querySelector('#credits')! as HTMLElement;
const scoreBoard = document.querySelector('#scoreboard')! as HTMLElement;
const canvas = document.querySelector('.gameCanvas')! as HTMLElement;


buttons.forEach(button => {
	button.addEventListener('click', (e: Event) => {
		menuButton.style.display = 'none';

		//La logique de quand on appuiera sur le bouton credits
		//VOir par la suite si preferable d'utiliser switch(pour code plus propre)

		if (button.textContent === 'CREDITS') {
			creditsIMG.style.display = 'block';
			creditsContributor.style.display = 'block';
			//La logique de quand on appuiera sur le bouton Best SCORE
		} else if (button.textContent === 'BEST SCORE') {
			scoreBoard.style.display = 'block';

		} else if(button.textContent === 'NEW GAME'){
			canvas.style.display = 'block';

		}
	});
});
