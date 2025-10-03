import Grid from '../grid.js';
class Game {
    constructor(context, score_banner) {
        this.grid = new Grid(context);
        this.alive = true;
        this.current_score = 0;
        this.score_banner = score_banner;
    }
    Update_Score(update_amount) {
        if (update_amount >= 0) {
            this.current_score += update_amount;
            this.score_banner.textContent = this.current_score;
        }
    }
    Move_Block(movement_type) {
        this.Update_Score(this.grid.Move_Block(movement_type));
    }
    Hard_Drop_Block() {
        this.Update_Score(this.grid.Hard_Drop_Block());
    }
    Game_Loop() {
        if (!this.loss_detected) {
            this.Update_Score(this.grid.Move_Block('Translate_Down'));
            setTimeout(() => {
                requestAnimationFrame(this.Game_Loop);
            }, 500);
        }
    }
}
export default Game;
//# sourceMappingURL=game.js.map