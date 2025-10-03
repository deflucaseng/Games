# Notes

## Game Loop
- Use setInterval or requestAnimationFrame

## Misc
- Snake is in an array with coordinates
- Move by adding a new head and removing the tail unless eating food
- Prevent the snake from reversing direction
- Use canvas.width / gridsize to determine dimensions

## Core Variables
- Canvas and Context References
- Grid size (20x20)
- Snake array
- Food position
- Current direction
- Game speed
- Score tracking
- In terms of the snake's bodyparts, we just need a queue with a set that can check if we have struck any part of the snake's body in O(1) time. 

## Functions to Implement
- Init()

- GameLoop()

- Move Snake()

- changeDirection(newDirection)
- checkCollision()
- spawnFood()
- draw()
- updateScore()
- resetGame()

## Learning Process
- Could be worth getting an LLM to just generate whatever data type you might want. 
- addEventListener('DomContentLoaded') for when whatever code is supposed to start
- for sets it could be worth putting items into strings using
```js
'${},{}'

```
- Check if an element has been rendered before updating it
    -     if(highScoreElement) highScoreElement.textContent = highScore;    
- Create references for any items you might need to deal with
- Add event listeners
``` js
document.addEventListener('keydown', (event) => {
    if (event.key.startsWith('Arrow')){
        ... 
    }

})

```