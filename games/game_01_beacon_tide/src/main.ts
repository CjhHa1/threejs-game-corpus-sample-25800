import { Game } from './game';

const container = document.getElementById('app')!;
const uiRoot = document.getElementById('ui')!;

const game = new Game(container, uiRoot);
game.run();
