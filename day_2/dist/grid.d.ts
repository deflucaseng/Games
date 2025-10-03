import { Block } from './block.ts';
/**
 * Exposed API from the Block is
 * - Get_Coordinates_For_Evaluation(operation) => coordinates;
 * - Approve_Evaluated_Coordinates();
 * - Access to coordinate_set field.
 */
declare class Grid {
    current_block: Block;
    next_block: Block;
    loss_detected: boolean;
    grid: (string | null)[][];
    ctx: any;
    constructor(context: any);
    Render_Square(x: number, y: number, color: string): void;
    Grid_Render(): void;
    Detect_Collision(moved_coordinates: Set<{
        x: number;
        y: number;
        center: boolean;
    }>): boolean;
    Resolve_Landed_Block(): void;
    Cycle_Blocks(): void;
    Evaluate_Complete_Rows(): number;
    Move_Block(movement_type: string): number | null;
    Hard_Drop_Block(): void;
}
export default Grid;
//# sourceMappingURL=grid.d.ts.map