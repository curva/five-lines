
const TILE_SIZE = 30;
const FPS = 30;
const SLEEP = 1000 / FPS;

const COLORS = {
  FLUX: "#ccffcc",
  UNBREAKABLE: "#999999",
  STONE: "#0000cc",
  BOX: "#8b4513",
  KEY1: "#ffcc00",
  KEY2: "#00ccff",
  PLAYER: "#ff0000"
};

enum RawTile {
  AIR,
  FLUX,
  UNBREAKABLE,
  PLAYER,
  STONE, FALLING_STONE,
  BOX, FALLING_BOX,
  KEY1, LOCK1,
  KEY2, LOCK2
}

interface Tile {
  isAir(): boolean;
  isFlux(): boolean;
  isUnbreakable(): boolean;
  isPlayer(): boolean;
  isStone(): boolean;
  isFallingStone(): boolean;
  isBox(): boolean;
  isFallingBox(): boolean;
  isKey1(): boolean;
  isKey2(): boolean;
  isLock1(): boolean;
  isLock2(): boolean;
  moveHorizontal(dx: number): void;
  moveVertical(dy: number): void;
  draw(g: CanvasRenderingContext2D, x: number, y: number): void;
}

class Air implements Tile {
  isAir()          { return true;  }
  isFlux()         { return false; }
  isUnbreakable()  { return false; }
  isPlayer()       { return false; }
  isStone()        { return false; }
  isFallingStone() { return false; }
  isBox()          { return false; }
  isFallingBox()   { return false; }
  isKey1()         { return false; }
  isKey2()         { return false; }
  isLock1()        { return false; }
  isLock2()        { return false; }
  moveHorizontal(dx: number) {
    moveToTile(playerx + dx, playery);
  }
  moveVertical(dy: number) {
    moveToTile(playerx, playery + dy);
  }
  draw(g: CanvasRenderingContext2D, x: number, y: number) {
    // Air tiles are not drawn, so this method does nothing.
  }
}

class Flux implements Tile {
  isAir()          { return false; }
  isFlux()         { return true;  }
  isUnbreakable()  { return false; }
  isPlayer()       { return false; }
  isStone()        { return false; }
  isFallingStone() { return false; }
  isBox()          { return false; }
  isFallingBox()   { return false; }
  isKey1()         { return false; }
  isKey2()         { return false; }
  isLock1()        { return false; }
  isLock2()        { return false; }
  moveHorizontal(dx: number) {
    moveToTile(playerx + dx, playery);
  }
  moveVertical(dy: number) {
    moveToTile(playerx, playery + dy);
  }
  draw(g: CanvasRenderingContext2D, x: number, y: number) {
    g.fillStyle = COLORS.FLUX;
    fillRect(g, x, y);
  }
}

class Unbreakable implements Tile {
  isAir()          { return false; }
  isFlux()         { return false; }
  isUnbreakable()  { return true;  }
  isPlayer()       { return false; }
  isStone()        { return false; }
  isFallingStone() { return false; }
  isBox()          { return false; }
  isFallingBox()   { return false; }
  isKey1()         { return false; }
  isKey2()         { return false; }
  isLock1()        { return false; }
  isLock2()        { return false; }
  moveHorizontal(dx: number) { }
  moveVertical(dy: number) { }
  draw(g: CanvasRenderingContext2D, x: number, y: number) {
    g.fillStyle = COLORS.UNBREAKABLE;
    fillRect(g, x, y);
  }
}

class Player implements Tile {
  isAir()          { return false; }
  isFlux()         { return false; }
  isUnbreakable()  { return false; }
  isPlayer()       { return true;  }
  isStone()        { return false; }
  isFallingStone() { return false; }
  isBox()          { return false; }
  isFallingBox()   { return false; }
  isKey1()         { return false; }
  isKey2()         { return false; }
  isLock1()        { return false; }
  isLock2()        { return false; }
  moveHorizontal(dx: number) { }
  moveVertical(dy: number) { }
  draw(g: CanvasRenderingContext2D, x: number, y: number) {
    g.fillStyle = COLORS.PLAYER;
    fillRect(g, x, y);
  }
}

class Stone implements Tile {
  isAir()          { return false; }
  isFlux()         { return false; }
  isUnbreakable()  { return false; }
  isPlayer()       { return false; }
  isStone()        { return true;  }
  isFallingStone() { return false; }
  isBox()          { return false; }
  isFallingBox()   { return false; }
  isKey1()         { return false; }
  isKey2()         { return false; }  
  isLock1()        { return false; }
  isLock2()        { return false; }
  moveHorizontal(dx: number) { }
  moveVertical(dy: number) { }
  draw(g: CanvasRenderingContext2D, x: number, y: number) {
    g.fillStyle = COLORS.STONE;
    fillRect(g, x, y);
  }
}

class FallingStone implements Tile {
  isAir()          { return false; }
  isFlux()         { return false; }
  isUnbreakable()  { return false; }
  isPlayer()       { return false; }
  isStone()        { return false; }
  isFallingStone() { return true;  }
  isBox()          { return false; }
  isFallingBox()   { return false; }
  isKey1()         { return false; }
  isKey2()         { return false; }
  isLock1()        { return false; }
  isLock2()        { return false; }
  moveHorizontal(dx: number) { }
  moveVertical(dy: number) { }
  draw(g: CanvasRenderingContext2D, x: number, y: number) {
    g.fillStyle = COLORS.STONE;
    fillRect(g, x, y);
  }
}

class Box implements Tile {
  isAir()          { return false; }
  isFlux()         { return false; }
  isUnbreakable()  { return false; }
  isPlayer()       { return false; }
  isStone()        { return false; }
  isFallingStone() { return false; }
  isBox()          { return true;  }
  isFallingBox()   { return false; }
  isKey1()         { return false; }
  isKey2()         { return false; }
  isLock1()        { return false; }
  isLock2()        { return false; }
  moveHorizontal(dx: number) {
    if (map[playery][playerx + dx + dx].isAir()
    && !map[playery + 1][playerx + dx].isAir()) {
      map[playery][playerx + dx + dx] = this;
      moveToTile(playerx + dx, playery);
    }
  }
  moveVertical(dy: number) { }
  draw(g: CanvasRenderingContext2D, x: number, y: number) {
    g.fillStyle = COLORS.BOX;
    fillRect(g, x, y);
  }
}

class FallingBox implements Tile {
  isAir()          { return false; }
  isFlux()         { return false; }
  isUnbreakable()  { return false; }
  isPlayer()       { return false; }
  isStone()        { return false; }
  isFallingStone() { return false; }
  isBox()          { return false; }
  isFallingBox()   { return true;  }
  isKey1()         { return false; }
  isKey2()         { return false; }
  isLock1()        { return false; }
  isLock2()        { return false; }
  moveHorizontal(dx: number) { }
  moveVertical(dy: number) { }
  draw(g: CanvasRenderingContext2D, x: number, y: number) {
    g.fillStyle = COLORS.BOX;
    fillRect(g, x, y);
  }
}

class Key1 implements Tile {
  isAir()          { return false; }
  isFlux()         { return false; }
  isUnbreakable()  { return false; }
  isPlayer()       { return false; }
  isStone()        { return false; }
  isFallingStone() { return false; }
  isBox()          { return false; }
  isFallingBox()   { return false; }
  isKey1()         { return true;  }
  isKey2()         { return false; }
  isLock1()        { return false; }
  isLock2()        { return false; }
  moveHorizontal(dx: number) {
    removeLock1();
    moveToTile(playerx + dx, playery);
  }
  moveVertical(dy: number) {
    removeLock1();
    moveToTile(playerx, playery + dy);
  }
  draw(g: CanvasRenderingContext2D, x: number, y: number) {
    g.fillStyle = COLORS.KEY1;
    fillRect(g, x, y);
  }
}

class Key2 implements Tile {
  isAir()          { return false; }
  isFlux()         { return false; }
  isUnbreakable()  { return false; }
  isPlayer()       { return false; }
  isStone()        { return false; }
  isFallingStone() { return false; }
  isBox()          { return false; }
  isFallingBox()   { return false; }
  isKey1()         { return false; }
  isKey2()         { return true;  }
  isLock1()        { return false; }
  isLock2()        { return false; }
  moveHorizontal(dx: number) {
    removeLock2();
    moveToTile(playerx + dx, playery);
  }
  moveVertical(dy: number) {
    removeLock2();
    moveToTile(playerx, playery + dy);
  }
  draw(g: CanvasRenderingContext2D, x: number, y: number) {
    g.fillStyle = COLORS.KEY2;
    fillRect(g, x, y);
  }
}

class Lock1 implements Tile {
  isAir()          { return false; }
  isFlux()         { return false; }
  isUnbreakable()  { return false; }
  isPlayer()       { return false; }
  isStone()        { return false; }
  isFallingStone() { return false; }
  isBox()          { return false; }
  isFallingBox()   { return false; }
  isKey1()         { return false; }
  isKey2()         { return false; }
  isLock1()        { return true;  }
  isLock2()        { return false; }
  moveHorizontal(dx: number) { }
  moveVertical(dy: number) { }
  draw(g: CanvasRenderingContext2D, x: number, y: number) {
    g.fillStyle = COLORS.KEY1;
    fillRect(g, x, y);
  }
}

class Lock2 implements Tile {
  isAir()          { return false; }
  isFlux()         { return false; }
  isUnbreakable()  { return false; }
  isPlayer()       { return false; }
  isStone()        { return false; }
  isFallingStone() { return false; }
  isBox()          { return false; }
  isFallingBox()   { return false; }
  isKey1()         { return false; }
  isKey2()         { return false; }
  isLock1()        { return false; }
  isLock2()        { return true;  }
  moveHorizontal(dx: number) { }
  moveVertical(dy: number) { }
  draw(g: CanvasRenderingContext2D, x: number, y: number) {
    g.fillStyle = COLORS.KEY2;
    fillRect(g, x, y);
  }
}

enum RawInput {
  UP, DOWN, LEFT, RIGHT
}

interface Input {
  isUp(): boolean;
  isDown(): boolean;
  isLeft(): boolean;
  isRight(): boolean;
  handle(): void;
}

class Up implements Input {
  isUp()    { return true;  }
  isDown()  { return false; }
  isLeft()  { return false; }
  isRight() { return false; }

  handle() {
    moveVertical(-1);
  }
}

class Down implements Input {
  isUp()    { return false; }
  isDown()  { return true;  }
  isLeft()  { return false; }
  isRight() { return false; }

  handle() {
    moveVertical(1);
  }
}

class Left implements Input {
  isUp()    { return false; }
  isDown()  { return false; }
  isLeft()  { return true;  }
  isRight() { return false; }

  handle() {
    moveHorizontal(-1);
  }
}

class Right implements Input {
  isUp()    { return false; }
  isDown()  { return false; }
  isLeft()  { return false; }
  isRight() { return true;  }

  handle() {
    moveHorizontal(1);
  }
}

let playerx = 1;
let playery = 1;
let map: Tile[][] = [
  [ new Unbreakable(), new Unbreakable(),   new Unbreakable(),  new Unbreakable(), new Unbreakable(), new Unbreakable(), new Unbreakable(), new Unbreakable() ],
  [ new Unbreakable(), new Player(),        new Air(),          new Flux(),        new Flux(),        new Unbreakable(), new Air(),         new Unbreakable() ],
  [ new Unbreakable(), new FallingStone(),  new Unbreakable(),  new Box(),         new Flux(),        new Unbreakable(), new Air(),         new Unbreakable() ],
  [ new Unbreakable(), new Key1(),          new FallingStone(), new Flux(),        new Flux(),        new Unbreakable(), new Air(),         new Unbreakable() ],
  [ new Unbreakable(), new FallingStone(),  new Flux(),         new Flux(),        new Flux(),        new Lock1(),        new Air(),         new Unbreakable() ],
  [ new Unbreakable(), new Unbreakable(),   new Unbreakable(),  new Unbreakable(), new Unbreakable(), new Unbreakable(), new Unbreakable(), new Unbreakable() ],
];

let inputs: Input[] = [];

function removeLock1() {
  map.forEach((row, y) => {
    row.forEach((tile, x) => {
      if (tile.isLock1()) {
        map[y][x] = new Air();
      }
    });
  });
}

function removeLock2() {
  map.forEach((row, y) => {
    row.forEach((tile, x) => {
      if (tile.isLock2()) {
        map[y][x] = new Air();
      }
    });
  });
}

function moveToTile(newx: number, newy: number) {
  map[playery][playerx] = new Air();
  map[newy][newx] = new Player();
  playerx = newx;
  playery = newy;
}

function moveHorizontal(dx: number) {
  map[playery][playerx + dx].moveHorizontal(dx);
}

function moveVertical(dy: number) {
  map[playery + dy][playerx].moveVertical(dy);
}

function update() {
  handleInputs();
  updateMap();
}

function handleInputs() {
  while (inputs.length > 0) {
    let input = inputs.pop() as Input;
    input.handle();
  }
}

function updateMap() {
  for (let y = map.length - 1; y >= 0; y--) {
    for (let x = 0; x < map[y].length; x++) {
      updateTile(x, y);
    }
  }
}

function updateTile(x: number, y: number) {
  if ((map[y][x].isStone() || map[y][x].isFallingStone())
    && map[y + 1][x].isAir()) {
    map[y + 1][x] = new FallingStone();
    map[y][x] = new Air();
  } else if ((map[y][x].isBox() || map[y][x].isFallingBox())
    && map[y + 1][x].isAir()) {
    map[y + 1][x] = new FallingBox();
    map[y][x] = new Air();
  } else if (map[y][x].isFallingStone()) {
    map[y][x] = new Stone();
  } else if (map[y][x].isFallingBox()) {
    map[y][x] = new Box();
  }
}

function draw() {
  let g = createCanvas();
  drawMap(g);
  drawPlayer(g);
}

function createCanvas() {
  let canvas = document.getElementById("GameCanvas") as HTMLCanvasElement;
  let g = canvas.getContext("2d") as CanvasRenderingContext2D;

  g.clearRect(0, 0, canvas.width, canvas.height);
  return g;
}

function drawMap(g: CanvasRenderingContext2D) {
  for (let y = 0; y < map.length; y++) {
    for (let x = 0; x < map[y].length; x++) {
      map[y][x].draw(g, x, y);
    }
  }
}

function fillRect(g: CanvasRenderingContext2D, x: number, y: number) {
  g.fillRect(x * TILE_SIZE, y * TILE_SIZE, TILE_SIZE, TILE_SIZE);
}

function drawPlayer(g: CanvasRenderingContext2D) {
  let playerTile = map[playery][playerx];
  playerTile.draw(g, playerx, playery);
}

function gameLoop() {
  let before = Date.now();
  update();
  draw();
  let after = Date.now();
  let frameTime = after - before;
  let sleep = SLEEP - frameTime;
  setTimeout(() => gameLoop(), sleep);
}

window.onload = () => {
  gameLoop();
}

const LEFT_KEY = "ArrowLeft";
const UP_KEY = "ArrowUp";
const RIGHT_KEY = "ArrowRight";
const DOWN_KEY = "ArrowDown";
window.addEventListener("keydown", e => {
  if (e.key === LEFT_KEY || e.key === "a") inputs.push(new Left());
  else if (e.key === UP_KEY || e.key === "w") inputs.push(new Up());
  else if (e.key === RIGHT_KEY || e.key === "d") inputs.push(new Right());
  else if (e.key === DOWN_KEY || e.key === "s") inputs.push(new Down());
});

