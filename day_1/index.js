// Imports

import Queue from './Queue.js'


const oppositeHashMap = {
    'ArrowUp': 'ArrowDown',
    'ArrowDown': 'ArrowUp',
    'ArrowLeft': 'ArrowRight',
    'ArrowRight': 'ArrowLeft'
}

const directionVectors = {
    'ArrowUp': {x: 0, y: -1},
    'ArrowDown': {x: 0, y: 1},
    'ArrowLeft': {x: -1, y: 0},
    'ArrowRight': {x: 1, y: 0}
}


// References to HTML elements

function initializeElements() {
    canvas = document.getElementById('gameCanvas');
    if (!canvas) {
        console.error('Canvas element not found! Make sure your HTML has <canvas id="canvas"></canvas>');
        return false;
    }
    
    ctx = canvas.getContext('2d');
    scoreElement = document.getElementById('score');
    highScoreElement = document.getElementById('highScore');
    gameOverDiv = document.getElementById('gameOver');
    restartButton = document.getElementById('restartBtn');
    
    // Set canvas size
    canvas.width = 400;
    canvas.height = 400;
    
    return true;
}

// Game variables

const GRID_SIZE = 20;
let canvas, ctx, scoreElement, highScoreElement, gameOverDiv, restartButton;
let snakeBody, bodySet;

let currentScore = 0;
let highScore = 0;
let currentDirection = 'ArrowRight';
let nextDirection = 'ArrowRight';
let currHeadX = 9;
let currHeadY = 10;
let newHeadX = -1;
let newHeadY = -1;
let struckApple = false;
let fruitLocation = null;
let finished = false;
// Listeners

document.addEventListener('keydown', (event) => {
    if (event.key.startsWith('Arrow')){
        if(event.key !== oppositeHashMap[currentDirection]){
            nextDirection = event.key;
        }
    }
})

// Implementations





function drawSquare(x, y, color=null){
    ctx.fillStyle = color;
    ctx.fillRect(
        x * GRID_SIZE, 
        y * GRID_SIZE,
        GRID_SIZE,
        GRID_SIZE
    )
}

function getNewCoords(){
    return [
        currHeadX + directionVectors[currentDirection].x,
        currHeadY + directionVectors[currentDirection].y
    ]
}

function MoveSnake(x_loc, y_loc){
    // Add new head position
    const coordString = `${x_loc},${y_loc}`;
    bodySet.add(coordString);
    snakeBody.enqueue([x_loc, y_loc]);
    
    // Update head position
    currHeadX = x_loc;
    currHeadY = y_loc;
    
    if(!struckApple){
        let removePoint = snakeBody.dequeue();
        const removeString = `${removePoint[0]},${removePoint[1]}`;
        bodySet.delete(removeString);
    }
    struckApple = false;
}

function GameOver(){
    if(gameOverDiv) gameOverDiv.style.display = 'block';
    finished = true;
}

function SpawnFood(){
    let validPosition = false;
    while(!validPosition){
        const x = Math.floor(Math.random() * 20);
        const y = Math.floor(Math.random() * 20);
        const coordString = `${x},${y}`;
        
        if(!bodySet.has(coordString)){
            fruitLocation = [x, y];
            validPosition = true;
        }
    }
}

function CheckCollision(x_loc, y_loc){
    const coordString = `${x_loc},${y_loc}`;
    // Check if it collides with itself or wall
    if(
        bodySet.has(coordString) ||
        x_loc < 0 ||
        x_loc > 19 ||
        y_loc < 0 ||
        y_loc > 19
    ){
        return false;
    }
    if(`${fruitLocation[0]},${fruitLocation[1]}` == coordString){
        currentScore = currentScore + 1;
        highScore = Math.max(currentScore, highScore);
        SpawnFood();
        struckApple = true;
    }
    return true
}



function Draw(){
    // Clear canvas
    ctx.fillStyle = 'black';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // Draw grid
    for (let y = 0; y < 20; y++){
        for (let x = 0; x < 20; x++){
            const coordString = `${x},${y}`;
            let color = null;
            
            if(bodySet.has(coordString)){
                color = 'lime';
            } else if(fruitLocation && x === fruitLocation[0] && y === fruitLocation[1]){
                color = 'red';
            }
            
            if(color){
                drawSquare(x, y, color);
            }
        }
    }
    
    // Update score displays
    if(highScoreElement) highScoreElement.textContent = highScore;    
    if(scoreElement) scoreElement.textContent = currentScore;
}




function GameLoop(){
    if(finished) return;
    
    if(bodySet.size === 400){
        finished = true;
        GameOver();
        return;
    }
    
    [newHeadX, newHeadY] = getNewCoords();

    if(!CheckCollision(newHeadX, newHeadY)){
        GameOver();
        return;
    }
    
    MoveSnake(newHeadX, newHeadY);
    Draw();
    currentDirection = nextDirection;
    setTimeout(() => {
        requestAnimationFrame(GameLoop);
    }, 150);
}



function InitializePoint(x_loc, y_loc){
    const coordString = `${x_loc},${y_loc}`;
    bodySet.add(coordString);
    snakeBody.enqueue([x_loc, y_loc]);    
}


function InitializeSnake(){
    InitializePoint([7, 10]);
    InitializePoint([8, 10]);
    InitializePoint([9, 10]);
    currHeadX = 9;
    currHeadY = 10;
}

function Init(){
    if (!initializeElements()) {
        return; // Exit if canvas not found
    }
    
    snakeBody = new Queue();
    bodySet = new Set();

    console.log('Game is starting ...');
    // Initialize the snake
    InitializeSnake();
    console.log('Snake is Initialized, commencing game loop');

    SpawnFood();
    console.log('Initial food is spawned')
    Draw();
    GameLoop();

};

function ResetGame(){
    // Reset game state
    snakeBody = new Queue();
    bodySet = new Set();
    currentScore = 0;
    currentDirection = 'ArrowRight';
    nextDirection = 'ArrowRight';
    currHeadX = 9;
    currHeadY = 10;
    struckApple = false;
    fruitLocation = null;
    finished = false;
    if(gameOverDiv) gameOverDiv.style.display = 'none';
    Init();
}

document.addEventListener('DOMContentLoaded', () => {
    Init();
    
    // Add restart button functionality
    const restartBtn = document.getElementById('restartBtn');
    if (restartBtn) {
        restartBtn.addEventListener('click', ResetGame);
    }
});