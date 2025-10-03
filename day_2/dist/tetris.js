// Imports
import Game from './game.js';
// Game Variables
// HTML References
let ctx, game_board, start_button, score, next_piece, level, final_score, restart_button;
let game;
// Functions
function Initialize_Elements() {
    game_board = document.getElementById('gameBoard');
    if (!game_board) {
        console.error('game board element not found!');
        return false;
    }
    ctx = game_board.getContext('2d');
    start_button = document.getElementById('startBtn');
    score = document.getElementById('score');
    next_piece = document.getElementById('nextPiece');
    level = document.getElementById('level');
    final_score = document.getElementById('finalScore');
    restart_button = document.getElementById('restartBtn');
}
function Init() {
    game = new Game(ctx, score);
    Initialize_Elements(Game);
    game.Game_Loop();
    final_score;
}
document.addEventListener('DOMContentLoaded', () => {
    Init();
});
document.addEventListener('keydown', (event) => {
    if (!game.Check_Loss()) {
        event.preventDefault();
        switch (event.key) {
            case 'ArrowUp':
                game.Move_Block('Rotate');
                break;
            case 'ArrowLeft':
                game.Move_Block('Translate_Left');
                break;
            case 'ArrowRight':
                game.Move_Block('Translate_Right');
                break;
            case 'ArrowDown':
                game.Move_Block('Translate_Down');
                break;
            case ' ':
                game.Hard_Drop_Block();
        }
    }
    ;
});
if (start_button) {
    start_button.addEventListener('click', Init);
}
if (restart_button) {
    restart_button.addEventListener('click', Init);
}
//# sourceMappingURL=tetris.js.map