const board = document.getElementById('board');
const availableHexesContainer = document.getElementById('available-hexes');

const COLORS = ['green', 'black', 'white', 'red'];
const boardSize = 5;

let boardHexes = {};

// Tworzymy planszę i ustawiamy środkowy heks jako miasto
function initBoard(){
  for(let i=0; i<boardSize*boardSize; i++){
    const hex = document.createElement('div');
    hex.className = 'hex';
    hex.dataset.index = i;
    board.appendChild(hex);
    boardHexes[i] = null;
  }
  // środkowy heks w środku planszy
  const midIndex = Math.floor(boardSize*boardSize/2);
  boardHexes[midIndex] = 'city';
  const cityHex = board.querySelector(`.hex[data-index='${midIndex}']`);
  cityHex.style.backgroundColor = '#ffd700';
  cityHex.textContent = 'Miasto';
}

// Tworzymy dostępne hexy
function initAvailableHexes(){
  availableHexesContainer.innerHTML = '<h2>Dostępne hexy</h2>';
  for(let i=0; i<4; i++){
    createAvailableHex(i);
  }
}

function createAvailableHex(pos){
  const color = COLORS[Math.floor(Math.random()*COLORS.length)];
  const hex = document.createElement('div');
  hex.className = 'available-hex';
  hex.style.backgroundColor = color;
  hex.textContent = color.charAt(0).toUpperCase();
  hex.dataset.color = color;
  hex.addEventListener('click', ()=>placeHex(hex));
  availableHexesContainer.appendChild(hex);
}

// Umieszczanie hexa na planszy obok miasta lub innego hexu
function placeHex(hex){
  // prosty prototyp: losowe puste miejsce obok miasta lub położonego hexa
  const emptyIndexes = Object.keys(boardHexes).filter(idx => boardHexes[idx]===null);
  const targetIndex = emptyIndexes[Math.floor(Math.random()*emptyIndexes.length)];
  boardHexes[targetIndex] = hex.dataset.color;
  const boardHex = board.querySelector(`.hex[data-index='${targetIndex}']`);
  boardHex.style.backgroundColor = hex.dataset.color;
  boardHex.textContent = '';
  // usuń hex z dostępnych
  hex.remove();
  // dodaj nowy dostępny heks
  createAvailableHex();
}

initBoard();
initAvailableHexes();

