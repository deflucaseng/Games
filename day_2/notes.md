# Notes for tetris.

## Structure
- Will need to use some form of inheritance
- Block Types:
![alt text](image.png)
- the rotating should trigger rerendering immediately on top of the already scheduled rendering
- soft drop should cause rerendering and dropping on top of the normal game loop
- Moving to the side should cause a rerendering
- need some way to detect if a piece has hit the bottom or fallen to a point where it can no longer fall. I think I will add some detection and if it detects a collision it will no longer move to that side. 
- Upon the final placement it should try to see if any rows have been completed, could use sets to try to optimize this. 
- Once it hits something all points should be converted to landed pieces which can have different colors
- Try to rotate, and if it cannot rotate rerender. 

                new_coordinates.coordinate_key = {x: this.center.x + new_x, y: this.center.y + new_y};



## Rethinking structure
- The way some of this stuff is being done does not feel right or clean in an organizational sense. 

### Block Class:

``` JS


```

### Grid Class:


``` JS



```   