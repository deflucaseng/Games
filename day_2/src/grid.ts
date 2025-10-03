import {O_Block, I_Block, S_Block, Z_Block, 
    L_Block, J_Block, T_Block, Block} from './block.ts';

const GRID_WIDTH = 10;
const GRID_HEIGHT = 20;
type BlockConstructor = new () => Block;
const BLOCK_TYPES: (new () => Block)[] = [
    O_Block,
    I_Block,
    S_Block,
    Z_Block,
    L_Block,
    J_Block,
    T_Block
];

/**
 * Exposed API from the Block is
 * - Get_Coordinates_For_Evaluation(operation) => coordinates;
 * - Approve_Evaluated_Coordinates();
 * - Access to coordinate_set field. 
 */


class Grid {
    current_block: Block;
    next_block: Block;
    loss_detected: boolean; // Changed from Boolean to boolean
    grid: (string | null)[][]; // Added proper type annotation
    ctx: any; // Add this property

    constructor(context: any){ // Add type annotation for context
        this.ctx = context; // Add this line
        this.grid = Array.from({ length: GRID_HEIGHT}, () => Array(GRID_WIDTH).fill(null));
        this.loss_detected = false;
        this.next_block = new BLOCK_TYPES[Math.floor(Math.random() * BLOCK_TYPES.length)]!();
        this.current_block = new BLOCK_TYPES[Math.floor(Math.random() * BLOCK_TYPES.length)]!();
    }

    Render_Square(x: number, y: number, color:string){
        if(color){
            this.ctx.fillStyle = color;
            this.ctx.fillRect(
                x * GRID_WIDTH,
                y * GRID_HEIGHT,
                GRID_WIDTH,
                GRID_HEIGHT
            )
        }
    }

    
    Grid_Render(){
        this.ctx.fillStyle = 'white';
        this.ctx.fillRect(0, 0, GRID_WIDTH * 10, GRID_HEIGHT * 10); // Fixed canvas size

        let coordinate_string: string; 
        let square_color: string | null;

        for (let y = 0; y < GRID_HEIGHT; y++){
            for (let x = 0; x < GRID_WIDTH; x++){

                coordinate_string = `${x},${y}`;
                if(this.current_block.coordinate_set.has(coordinate_string)){
                    square_color = this.current_block.color;
                }else{
                    square_color = this.grid[y]?.[x] ?? null;
                }

                // Fix: Only render if square_color is not null/undefined
                if(square_color) {
                    this.Render_Square(x, y, square_color);
                }
            }
        }
    }


    Detect_Collision(moved_coordinates: Set<{ x: number; y: number; center: boolean }>): boolean{// Return true if collision detected
        for (const coordinate of moved_coordinates){
            if(this.grid[coordinate.y]?.[coordinate.x]
                || coordinate.y > 19
                || coordinate.x < 0
                || coordinate.x > 9
            ){
                return true;
            }
        }
        return false;
    }


    Resolve_Landed_Block(): void{
        for(const coordinate of this.current_block.coordinates){
            this.grid[coordinate.y]![coordinate.x] = this.current_block.color;
        }
    }

    Cycle_Blocks(){
        this.current_block = this.next_block;
        this.next_block = new BLOCK_TYPES[
                                Math.floor(Math.random() * BLOCK_TYPES.length)
                            ]!();
        if(this.current_block){
            this.loss_detected = this.Detect_Collision(this.current_block.coordinates);
        }


    }

    Evaluate_Complete_Rows(){
        let row_scan = 0;
        let rows_completed = 0;
        let row_full;


        while(row_scan < this.grid.length){
            row_full = true;

            for (let x = 0; x < GRID_WIDTH; x++){
                if(!this.grid[row_scan]?.[x]){
                    row_full = false;
                }
            }

            if(row_full){
                rows_completed++;
                this.grid.splice(row_scan);
            }else{
                row_scan++;
            }
        }
        for (let _ = 0; _ < rows_completed; _++){
            this.grid.unshift(
                Array(GRID_WIDTH).fill(null)
            )
        }
        return rows_completed;
    }

    Move_Block(movement_type: string): number | null {
        let collision_detected: boolean;
        let moved_coordinates: Set<{ x: number; y: number; center: boolean }>;

        if (!(movement_type === 'Rotate' && (this.current_block instanceof O_Block))) {
            moved_coordinates = this.current_block.Get_Coordinates_For_Evaluation(movement_type);
            collision_detected = this.Detect_Collision(moved_coordinates);
        
            if (collision_detected && movement_type === 'Translate_Down') {
                this.Resolve_Landed_Block();
                this.Cycle_Blocks();
                return this.Evaluate_Complete_Rows();
            } else {
                this.current_block.Approve_Evaluated_Coordinates(moved_coordinates);
                
                if (!collision_detected) {
                    return -1;
                }
            }
        }
        
        return null;
    }

    Hard_Drop_Block(): number{
        let finished_rows: number = -1;
        let holder: number | null;
        while (finished_rows === -1) {
            holder = this.Move_Block('Translate_Down');
            if(holder){
                if(holder >= 0){
                    finished_rows = holder;
                }
            }
        }
        return finished_rows;
    }
}

export default Grid;