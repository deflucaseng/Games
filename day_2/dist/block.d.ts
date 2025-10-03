declare class Block {
    color: string;
    coordinates: Set<{
        x: number;
        y: number;
        center: boolean;
    }>;
    center: {
        x: number;
        y: number;
        center: boolean;
    };
    coordinate_set: Set<string>;
    constructor(color: string, coordinates: Set<{
        x: number;
        y: number;
        center: boolean;
    }>);
    Get_Center(): {
        x: number;
        y: number;
        center: boolean;
    };
    Populate_Coordinate_Set(): Set<string>;
    Apply_Transformation(x: number, y: number, operation: string): [number, number];
    Get_Relative_Coordinates(x: number, y: number): [number, number];
    Get_Absolute_Coordinates(x: number, y: number): [number, number];
    Evaluate_Coordinate(coordinate: {
        x: number;
        y: number;
        center: boolean;
    }, operation: string): {
        x: number;
        y: number;
        center: boolean;
    };
    Get_Coordinates_For_Evaluation(operation: string): Set<{
        x: number;
        y: number;
        center: boolean;
    }>;
    Approve_Evaluated_Coordinates(approved_coordinates: Set<{
        x: number;
        y: number;
        center: boolean;
    }>): void;
}
/**
 * Specific Block Types:
 *
 * - Base Block Class
 *
 *
 *
 */
declare class O_Block extends Block {
    constructor();
}
declare class I_Block extends Block {
    constructor();
}
declare class S_Block extends Block {
    constructor();
}
declare class Z_Block extends Block {
    constructor();
}
declare class L_Block extends Block {
    constructor();
}
declare class J_Block extends Block {
    constructor();
}
declare class T_Block extends Block {
    constructor();
}
export { Block, O_Block, I_Block, S_Block, Z_Block, L_Block, J_Block, T_Block, };
//# sourceMappingURL=block.d.ts.map