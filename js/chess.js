function initialize(){
  gameBoard.fillBoard();
}

function deinitialize(){
  gameBoard.emptyBoard();
}

class board{
  constructor(){
    this.gameBoard = document.querySelector(".chess-board");
    this.gameBoardPositions = [];
  }

  fillBoard(){
    for(let y = 8; y >= 1; y--){
      let evenRow = (y % 2 === 0)
      for(let x = 1; x <= 8; x++){
        const boardSection = document.createElement("button");
        const currentPosition = new position(String(y),this.#convertXAxis(x),boardSection);
        this.gameBoardPositions.push(currentPosition);
        this.gameBoard.append(boardSection);
        if(x % 2 === 0 & evenRow){
          boardSection.style.background="grey";
        }else if(x % 2 !== 0 & !evenRow){
          boardSection.style.background="grey";
        }
        
        if(y === 8 || y === 1){
          const chessUnit = new chessPiece(this.unitType(x,false),currentPosition);
          this.setUnitImage(playerBlack,chessUnit,boardSection);
        }else if(y === 7 || y === 2){
          const chessUnit = new chessPiece(this.unitType(x,true),currentPosition);
          this.setUnitImage(playerBlack,chessUnit,boardSection);
        }
      }
    }
  }

  emptyBoard(){
    while(this.gameBoard.hasChildNodes()){
      this.gameBoard.removeChild(this.gameBoard.firstChild);
    }
  }

  #convertXAxis(xAxisCord){
    let convertedCords = null;
    switch(xAxisCord){
      case 1:
        convertedCords = "A";
        break;
      case 2:
        convertedCords = "B";
        break;
      case 3:
        convertedCords = "C";
        break;
      case 4:
        convertedCords = "D";
        break;
      case 5:
        convertedCords = "E";
        break;
      case 6:
        convertedCords = "F";
        break;
      case 7:
        convertedCords = "G";
        break;
      case 8:
        convertedCords = "H";
        break;
    }
    return convertedCords;
  }

  #unitType(xPos,pawnRow){
    if(pawnRow){
      return "pawn";
    }
    switch(xPos){
      case 1:
        return "rook";
        break;
      case 2:
        return "knight";
        break;
      case 3:
        return "bishop";  
        break;
      case 4:
        return "queen";
        break;
      case 5:
        return "king";
        break;
      case 6:
        return "bishop";
        break;
      case 7:
        return "knight";
        break;
      case 8:
        return "rook";
        break;
    }
  }

  #setUnitImage(player,unit,boardSection){
    const unitImage = document.createElement("img");
    unitImage.src=`https://oros6273.github.io/chess/img/chess-${unit.getType()}-${player.getName()}.png`;
  }
}

class position{
  constructor(xAxis,yAxis,boardSection){
    this.xAxis = xAxis;
    this.yAxis = yAxis;
    this.boardSection = boardSection;
  }

  getXAxis(){
    return this.xAxis;
  }

  getYAxis(){
    return this.yAxis;
  }

  getBoardSection(){
    return this.boardSection;
  }

  toString(){
    return `${xAxis},${yAxis}`;
  }
}

class player{
  constructor(name){
    this.name = name;
    this.chessPieces = [];
  }

  addChessPiece(chessPiece){
    this.chesPieces.push(chessPiece);
  }

  getName(){
    return this.name;
  }
}

class chessPiece{
  constructor(type,position){
    this.type = type;
    this.position = position;
  }

  setType(newType){
    this.type = newType;
  }

  setPosition(newPosition){
    this.position = newPosition;
  }

  getType(){
    return this.type;
  }
}

const startButton = document.querySelector(".start-button");
const resetButton = document.querySelector(".reset-button");
const gameBoard = new board();
const playerWhite = new Player("white");
const playerBlack = new Player("black");

startButton.addEventListener("click",initialize);
resetButton.addEventListener("click",deinitialize);