import Grid from './grid.ts';

class Game {
    grid: Grid;
    alive: boolean;
    current_score: number;
    score_banner: HTMLElement;

    constructor(context: CanvasRenderingContext2D, score_banner: HTMLElement) {
        this.grid = new Grid(context);
        this.alive = true;
        this.current_score = 0;
        this.score_banner = score_banner;
    }

    Update_Score(update_amount: number | null): void {
        if (update_amount !== null && update_amount >= 0) {
            this.current_score += update_amount;
            this.score_banner.textContent = this.current_score.toString();
        }
    }

    Move_Block(movement_type: string): void {
        this.Update_Score(
            this.grid.Move_Block(movement_type)
        );
    }

    Hard_Drop_Block(): void {
        this.Update_Score(
            this.grid.Hard_Drop_Block()
        );
    }

    Game_Loop = (): void => {
        if (!this.grid.loss_detected) {
            this.Update_Score(
                this.grid.Move_Block('Translate_Down')
            );

            setTimeout(() => {
                requestAnimationFrame(this.Game_Loop);
            }, 500);
        }
    }
}

export default Game;