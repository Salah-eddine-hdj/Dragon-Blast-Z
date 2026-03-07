console.log('start');

const buttonMenu = document.querySelector('button.menu-button')! as HTMLElement;

buttonMenu.style.display = 'block';

const creditsIMG = document.querySelector('img') as HTMLElement;

buttonMenu.addEventListener('click', (e: Event) => {
	buttonMenu.style.display = 'none';
	creditsIMG.style.display = 'block';
});
