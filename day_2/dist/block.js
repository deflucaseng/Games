class Block {
    color;
    coordinates;
    center;
    coordinate_set;
    constructor(color, coordinates) {
        this.color = color;
        this.coordinates = coordinates;
        this.center = this.Get_Center();
        this.coordinate_set = this.Populate_Coordinate_Set();
    }
    Get_Center() {
        for (const coordinate of this.coordinates) {
            if (coordinate.center) {
                return coordinate;
            }
        }
        return { x: 0, y: 0, center: false };
    }
    Populate_Coordinate_Set() {
        let new_set = new Set();
        for (const coordinate of this.coordinates) {
            new_set.add(`${coordinate.x},${coordinate.y}`);
        }
        return new_set;
    }
    Apply_Transformation(x, y, operation) {
        switch (operation) {
            case 'Translate_Left':
                return [x - 1, y];
            case 'Translate_Right':
                return [x + 1, y];
            case 'Translate_Down':
                return [x, y + 1];
            case 'Rotate':
                return [y, -x];
        }
        return [-1, -1];
    }
    Get_Relative_Coordinates(x, y) {
        return [
            x - this.center.x,
            y - this.center.y
        ];
    }
    Get_Absolute_Coordinates(x, y) {
        return [
            x + this.center.x,
            y + this.center.y
        ];
    }
    Evaluate_Coordinate(coordinate, operation) {
        let relative_x, relative_y, transformed_x, transformed_y, absolute_x, absolute_y;
        [relative_x, relative_y] = this.Get_Relative_Coordinates(coordinate.x, coordinate.y);
        [transformed_x, transformed_y] = this.Apply_Transformation(relative_x, relative_y, operation);
        [absolute_x, absolute_y] = this.Get_Absolute_Coordinates(transformed_x, transformed_y);
        return {
            x: absolute_x,
            y: absolute_y,
            center: coordinate.center
        };
    }
    Get_Coordinates_For_Evaluation(operation) {
        let moved_coordinates = new Set();
        for (const coordinate of this.coordinates) {
            moved_coordinates.add(this.Evaluate_Coordinate(coordinate, operation));
        }
        return moved_coordinates;
    }
    Approve_Evaluated_Coordinates(approved_coordinates) {
        this.coordinates = approved_coordinates;
        this.center = this.Get_Center();
        this.Populate_Coordinate_Set();
    }
}
/**
 * Specific Block Types:
 *
 * - Base Block Class
 *
 *
 *
 */
class O_Block extends Block {
    constructor() {
        const coordinates = new Set([
            { x: 5, y: 3, center: true },
            { x: 6, y: 3, center: false },
            { x: 5, y: 4, center: false },
            { x: 6, y: 4, center: false }
        ]);
        super('Yellow', coordinates);
    }
}
class I_Block extends Block {
    constructor() {
        const coordinates = new Set([
            { x: 5, y: 2, center: false },
            { x: 5, y: 3, center: true },
            { x: 5, y: 4, center: false },
            { x: 5, y: 5, center: false }
        ]);
        super('Blue', coordinates);
    }
}
class S_Block extends Block {
    constructor() {
        const coordinates = new Set([
            { x: 6, y: 3, center: false },
            { x: 5, y: 3, center: true },
            { x: 5, y: 4, center: false },
            { x: 4, y: 4, center: false }
        ]);
        super('Red', coordinates);
    }
}
class Z_Block extends Block {
    constructor() {
        const coordinates = new Set([
            { x: 4, y: 3, center: false },
            { x: 5, y: 3, center: true },
            { x: 5, y: 4, center: false },
            { x: 6, y: 4, center: false }
        ]);
        super('Green', coordinates);
    }
}
class L_Block extends Block {
    constructor() {
        const coordinates = new Set([
            { x: 5, y: 2, center: false },
            { x: 5, y: 3, center: true },
            { x: 5, y: 4, center: false },
            { x: 6, y: 4, center: false }
        ]);
        super('Orange', coordinates);
    }
}
class J_Block extends Block {
    constructor() {
        const coordinates = new Set([
            { x: 5, y: 2, center: false },
            { x: 5, y: 3, center: true },
            { x: 5, y: 4, center: false },
            { x: 4, y: 4, center: false }
        ]);
        super('Pink', coordinates);
    }
}
class T_Block extends Block {
    constructor() {
        const coordinates = new Set([
            { x: 4, y: 3, center: false },
            { x: 5, y: 3, center: true },
            { x: 6, y: 3, center: false },
            { x: 5, y: 4, center: false }
        ]);
        super('Purple', coordinates);
    }
}
export { Block, O_Block, I_Block, S_Block, Z_Block, L_Block, J_Block, T_Block, };
// Default export (optional - exports the base Block class)
//# sourceMappingURL=block.js.map