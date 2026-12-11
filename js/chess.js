function initialize(){
  gameBoard.fillBoard();
  functionaility.addCondition();
}

function deinitialize(){
  gameBoard.emptyBoard();
}

class gameFunctionaility{
  constructor(gameBoard){
    this.gameBoard = gameBoard;
    this.positionLocked = false;
    this.previousPosition = null;
  }

  addCondition(){
    const boardPositions = this.gameBoard.getGameBoardPositions();
    for(let y = 0; y < 8; y++){
      for(let x = 0; x < 8; x++){
        this.#functions(boardPositions[y][x]);
      }
    }
  }

  #functions(position){
    let that = this;
    const section = position.getBoardSection();
    const gameBoard = this.gameBoard.getGameBoardPositions();
    section.addEventListener("click", function movement(){
      if(!that.positionLocked & this.hasChildNodes()){
        const unitType = this.firstChild.src.split("-")[1];
        const player = this.firstChild.src.split("-")[2].split(".")[0];
        switch(unitType){
          case "rook":
            break;
          case "knight":
            break;
          case "bishop":
            break;
          case "queen":
            break;
          case "king":
            break;
          default:
            const moves = (position.getYAxis() === 1||position.getYAxis() === 6)?2:1;
            section.style.background="lightgoldenrodyellow";
            for(let i = 1; i <= moves; i++){
              if(hasUnitinFront(player,gameBoard)){
                break;
              }
              if(player==="black"){
                gameBoard[position.getYAxis()+i][position.getXAxis()].getBoardSection().style.background="lightgoldenrodyellow";
              }else{
                gameBoard[position.getYAxis()-i][position.getXAxis()].getBoardSection().style.background="lightgoldenrodyellow";
              }
            }
            that.previousPosition=position;
            that.positionLocked=true;
        }
      }else if(that.positionLocked & section.style.getPropertyValue("background") === "lightgoldenrodyellow"){
        if(this !== that.previousPosition){    
          resetBackgroundColors();
          setNewUnitPosition(that.previousPosition,position);
          that.positionLocked=false;
        }else{
          resetBackgroundColors();
          that.positionLocked=false;
        }
      }
    });

    function hasUnitinFront(player,gameBoard){
      return player==="black"?(gameBoard[position.getYAxis()+1][position.getXAxis()].getBoardSection().hasChildNodes()):(gameBoard[position.getYAxis()-1][position.getXAxis()].getBoardSection().hasChildNodes());
    }

    function resetBackgroundColors(){
      for(let y = 0; y < 8; y++){
        let oddRow = (y+1) % 2 !== 0;
        for(let x = 0; x < 8; x++){
          if((x+1) % 2 === 0 & oddRow === true){
            gameBoard[y][x].getBoardSection().style.background="grey";
          }else if((x+1) % 2 !== 0 & oddRow === false){
            gameBoard[y][x].getBoardSection().style.background="grey";
          }else{
            gameBoard[y][x].getBoardSection().style.background="white";
          }
        }
      }
    }

    function setNewUnitPosition(previousPos,currentPos){
      const section = currentPos.getBoardSection();
      const previousSection = previousPos.getBoardSection();
      previousSection.removeChild(previousPos.getBoardSection().firstChild);
      const blackChessPiece = playerBlack.getChessPieceByPosition(previousPos.getXAxis(),previousPos.getYAxis());
      const whiteChessPiece = playerWhite.getChessPieceByPosition(previousPos.getXAxis(),previousPos.getYAxis());
      if(blackChessPiece !== null){
        setUnitImage(playerBlack,blackChessPiece,section);
        blackChessPiece.setPosition(currentPos);
      }else{
        setUnitImage(playerWhite,whiteChessPiece,section);
        whiteChessPiece.setPosition(currentPos);
      }
    }
    
  }
}

class board{
  constructor(){
    this.gameBoard = document.querySelector(".chess-board");
    this.gameBoardPositions = [];
  }

  fillBoard(){
    for(let y = 0; y < 8; y++){
      let oddRow = (y+1) % 2 !== 0;
      this.gameBoardPositions[y] = [];
      for(let x = 0; x < 8; x++){
        const boardSection = document.createElement("button");
        const currentPosition = new position(x,y,boardSection);
        this.gameBoardPositions[y][x] = currentPosition;
        this.gameBoard.append(boardSection);
        if((x+1) % 2 === 0 & oddRow === true){
          boardSection.style.background="grey";
        }else if((x+1) % 2 !== 0 & oddRow === false){
          boardSection.style.background="grey";
        }

        if(y === 0 || y === 7){
          const chessUnit = new chessPiece(this.#unitType(x,false),currentPosition);
          setUnitImage(y===0?playerBlack:playerWhite,chessUnit,boardSection);
          const currentPlayer = y===0?playerBlack:playerWhite;
          currentPlayer.addChessPiece(chessUnit);
        }else if(y === 1 || y === 6){
          const chessUnit = new chessPiece(this.#unitType(x,true),currentPosition);
          setUnitImage(y===1?playerBlack:playerWhite,chessUnit,boardSection);
          const currentPlayer = y===1?playerBlack:playerWhite;
          currentPlayer.addChessPiece(chessUnit);
        }
      }
    }
  }

  emptyBoard(){
    while(this.gameBoard.hasChildNodes()){
      this.gameBoard.removeChild(this.gameBoard.firstChild);
    }
  }

  getGameBoardPositions(){
    return this.gameBoardPositions;
  }

  #unitType(xPos,pawnRow){
    if(pawnRow){
      return "pawn";
    }
    switch(xPos){
      case 0:
        return "rook";
        break;
      case 1:
        return "knight";
        break;
      case 2:
        return "bishop";  
        break;
      case 3:
        return "queen";
        break;
      case 4:
        return "king";
        break;
      case 5:
        return "bishop";
        break;
      case 6:
        return "knight";
        break;
      case 7:
        return "rook";
        break;
    }
  }
}

function setUnitImage(player,unit,boardSection){
    const unitImage = document.createElement("img");
    unitImage.src=`https://oros6273.github.io/chess/img/chess-${unit.getType()}-${player.getName()}.png`;
    boardSection.append(unitImage);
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
    this.chessPieces.push(chessPiece);
  }

  getChessPieceByPosition(x,y){
    for(let i in this.chessPieces){
      const chessPosition = this.chessPieces[i].getPosition();
      if(chessPosition.getXAxis() === x & chessPosition.getYAxis() === y){
        return this.chessPieces[i];
      }
    }

    return null;
  }

  getChessPieces(){
    return this.chessPieces;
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

  getPosition(){
    return this.position;
  }

  getType(){
    return this.type;
  }
}

const startButton = document.querySelector(".start-button");
const resetButton = document.querySelector(".reset-button");
const gameBoard = new board();
const functionaility = new gameFunctionaility(gameBoard);
const playerWhite = new player("white");
const playerBlack = new player("black");

startButton.addEventListener("click",initialize);
resetButton.addEventListener("click",deinitialize);