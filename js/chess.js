function initialize(){
  gameBoard.fillBoard();
  functionaility.addCondition();
}

function deinitialize(){
  gameBoard.emptyBoard();
  functionaility.resetGameFunctionaility();
}

class gameFunctionaility{
  constructor(gameBoard){
    this.gameBoard = gameBoard;
    this.positionLocked = false;
    this.previousPosition = null;
    this.previousPlayer = null;
  }

  resetGameFunctionaility(){
    this.positionLocked = false;
    this.previousPosition = null;
    this.previousPlayer = null;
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
        if(that.previousPosition !== null & that.previousPlayer !== null){
          if(player === that.previousPlayer & !(position.getXAxis() === that.previousPosition.getXAxis() & position.getYAxis() === that.previousPosition.getYAxis())){
          return;
          }
        }
        switch(unitType){
          case "rook":
            main:
            while(true){
              for(let i = 1; i < 8; i++){
                if(!(position.getYAxis()+i > 7) & gameBoard[position.getYAxis()+i][position.getXAxis()].getBoardSection().style.getPropertyValue("background") !== "lightgoldenrodyellow"){
                  if(!gameBoard[position.getYAxis()+i][position.getXAxis()].getBoardSection().hasChildNodes()){
                    gameBoard[position.getYAxis()+i][position.getXAxis()].getBoardSection().style.background="lightgoldenrodyellow";
                    continue;
                  }
                  return;
                }else if(!(position.getYAxis()-i < 0) & gameBoard[position.getYAxis()-i][position.getXAxis()].getBoardSection().style.getPropertyValue("background") !== "lightgoldenrodyellow"){
                  console.log("reached second");
                }else if(!(position.getXAxis()+i > 7) & gameBoard[position.getYAxis()][position.getXAxis()+i].getBoardSection().style.getPropertyValue("background") !== "lightgoldenrodyellow"){
                  console.log("reached third");
                }else if(!(position.getXAxis()-i < 0) & gameBoard[position.getYAxis()][position.getXAxis()-i].getBoardSection().style.getPropertyValue("background") !== "lightgoldenrodyellow"){
                  console.log("reached fourth");
                }
                break main;
              }
            }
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
            const spacesFoward = (position.getYAxis() === 1||position.getYAxis() === 6)?2:1;
            unitMovement(player,position,true,(player==="black")?false:true,(player==="black")?0:spacesFoward,(player==="black")?false:true,(player==="black")?0:1,false,0,(player==="black")?true:false,(player==="black")?1:0,(player==="black")?true:false,(player==="black")?spacesFoward:0,(player==="black")?true:false,(player==="black")?1:0,false,0,(player==="black")?false:true,(player==="black")?0:1);
            /*section.style.background="lightgoldenrodyellow";
            for(let i = 1; i <= moves; i++){
              //Pawn has no checks when it reaches promotion
              if(!(position.getXAxis()-1 < 0)){
                let pawnLeftSide = gameBoard[(player==="black"?position.getYAxis()+1:position.getYAxis()-1)][position.getXAxis()-1];
                if(pawnLeftSide.getBoardSection().hasChildNodes() & !(player==="black"?playerBlack.chessPieceInPosition(pawnLeftSide.getXAxis(),pawnLeftSide.getYAxis()):playerWhite.chessPieceInPosition(pawnLeftSide.getXAxis(),pawnLeftSide.getYAxis()))){
                  pawnLeftSide.getBoardSection().style.background="lightgoldenrodyellow";
                }
              }
              if(!(position.getXAxis()+1 > 7)){
                let pawnRightSide = gameBoard[(player==="black"?position.getYAxis()+1:position.getYAxis()-1)][position.getXAxis()+1];
                if(pawnRightSide.getBoardSection().hasChildNodes() & !(player==="black"?playerBlack.chessPieceInPosition(pawnRightSide.getXAxis(),pawnRightSide.getYAxis()):playerWhite.chessPieceInPosition(pawnRightSide.getXAxis(),pawnRightSide.getYAxis()))){
                  pawnRightSide.getBoardSection().style.background="lightgoldenrodyellow";
                }
              }
              if(hasUnitinFront(player,gameBoard[(player==="black"?position.getYAxis()+i:position.getYAxis()-i)][position.getXAxis()])){
                break;
              }
              if(player==="black"){
                gameBoard[position.getYAxis()+i][position.getXAxis()].getBoardSection().style.background="lightgoldenrodyellow";
              }else{
                gameBoard[position.getYAxis()-i][position.getXAxis()].getBoardSection().style.background="lightgoldenrodyellow";
              }
            }*/
        }
        that.previousPlayer=player;
        that.previousPosition=position;
        that.positionLocked=true;
      }else if(that.positionLocked & section.style.getPropertyValue("background") === "lightgoldenrodyellow"){
        if(position.getXAxis() === that.previousPosition.getXAxis() & position.getYAxis() === that.previousPosition.getYAxis()){
          resetBackgroundColors();
          that.positionLocked=false;
        }else{
          resetBackgroundColors();
          setNewUnitPosition(that.previousPosition,position);
          that.positionLocked=false;
        }
      }
    });

    function unitMovement(currentPlayer,currentPosition,ifPawn,moveUp,spacesUp,moveDiagonallyUpRight,spacesDiagonallyUpRight,moveRight,spacesRight,moveDiagonallyDownRight,spacesDiagonallyDownRight,moveDown,spacesDown,moveDiagonallyDownLeft,spacesDiagonallyDownLeft,moveLeft,spacesLeft,moveDiagonallyUpLeft,spacesDiagonallyUpLeft){
      currentPosition.getBoardSection().style.background="lightgoldenrodyellow";
      main:
      while(true){
        for(let i=1;i<8;i++){
          /*let diagonallyUpRightPosition = gameBoard[currentPosition.getYAxis()-i][currentPosition.getXAxis()+i];
          let rightPosition = gameBoard[currentPosition.getYAxis()][currentPosition.getXAxis()+i];
          let diagonallyDownRightPosition = gameBoard[currentPosition.getYAxis()+i][currentPosition.getXAxis()+i];
          let diagonallyDownLeftPosition = gameBoard[currentPosition.getYAxis()+i][currentPosition.getXAxis()-i];
          let leftPosition = gameBoard[currentPosition.getYAxis()][currentPosition.getXAxis()-i];
          let diagonallyUpLeftPosition = gameBoard[currentPosition.getYAxis()-i][currentPosition.getXAxis()-i];*/
          //if statements checking to see if its a valid move, within the gameboard cords, and if the chess piece is the same as the chess piece that was selected to avoid highlighting chess pieces that are the same color.
          if(moveUp){  
            if((currentPosition.getYAxis()-i>0)?gameBoard[currentPosition.getYAxis()-i][currentPosition.getXAxis()].getBoardSection().style.getPropertyValue("background") !== "lightgoldenrodyellow":false & !(currentPlayer==="black"?playerBlack.chessPieceInPosition(gameBoard[currentPosition.getYAxis()-i][currentPosition.getXAxis()].getXAxis(),gameBoard[currentPosition.getYAxis()-i][currentPosition.getXAxis()].getYAxis()):playerWhite.chessPieceInPosition(gameBoard[currentPosition.getYAxis()-i][currentPosition.getXAxis()].getXAxis(),gameBoard[currentPosition.getYAxis()-i][currentPosition.getXAxis()].getYAxis()))){
              let upSection = gameBoard[currentPosition.getYAxis()-i][currentPosition.getXAxis()].getBoardSection();
              if(ifPawn & upSection.hasChildNodes()){
                moveUp = false;
                continue main;
              }
              if(upSection.hasChildNodes()){
                upSection.style.background="lightgoldenrodyellow";
              }else if(i <= spacesUp){
                upSection.style.background="lightgoldenrodyellow";
                continue;
              }
              moveUp = false;
              continue main;
            }
          }/*else if(moveDiagonallyUpRight & ((currentPosition.getYAxis()-i>0)&(currentPosition.getXAxis()+i<8))?gameBoard[currentPosition.getYAxis()-i][currentPosition.getXAxis()+i].getBoardSection().style.getPropertyValue("background") !== "lightgoldenrodyellow":false & !(currentPlayer==="black"?playerBlack.chessPieceInPosition(diagonallyUpRightPosition.getXAxis(),diagonallyUpRightPosition.getYAxis()):playerWhite.chessPieceInPosition(diagonallyUpRightPosition.getXAxis(),diagonallyUpRightPosition.getYAxis()))){
            console.log("working up diagonally right condition");
            let diagonallyUpRightSection = diagonallyUpRightPosition.getBoardSection();
            if(diagonallyUpRightSection.hasChildNodes()){
              diagonallyUpRightSection.style.background="lightgoldenrodyellow";
            }else if(i <= spacesDiagonallyUpRight){
              diagonallyUpRightSection.style.background="lightgoldenrodyellow";
              continue;
            }
            continue main;
          }else if(moveRight & (currentPosition.getXAxis()+i<8)?gameBoard[currentPosition.getYAxis()][currentPosition.getXAxis()+i].getBoardSection().style.getPropertyValue("background") !== "lightgoldenrodyellow":false & !(currentPlayer==="black"?playerBlack.chessPieceInPosition(rightPosition.getXAxis(),rightPosition.getYAxis()):playerWhite.chessPieceInPosition(rightPosition.getXAxis(),rightPosition.getYAxis()))){
            console.log("working right condition");
            let rightSection = rightPosition.getBoardSection();
            if(rightSection.hasChildNodes()){
              rightSection.style.background="lightgoldenrodyellow";
            }else if(i <= spacesRight){
              rightSection.style.background="lightgoldenrodyellow";
              continue;
            }
            continue main;
          }else if(moveDiagonallyDownRight & ((currentPosition.getYAxis()+i<8)&(currentPosition.getXAxis()+i<8))?gameBoard[currentPosition.getYAxis()+i][currentPosition.getXAxis()+i].getBoardSection().style.getPropertyValue("background") !== "lightgoldenrodyellow":false & !(currentPlayer==="black"?playerBlack.chessPieceInPosition(diagonallyDownRightPosition.getXAxis(),diagonallyDownRightPosition.getYAxis()):playerWhite.chessPieceInPosition(diagonallyDownRightPosition.getXAxis(),diagonallyDownRightPosition.getYAxis()))){
            console.log("working down digonally right condition");
            let diagonallyDownRightSection = diagonallyDownRightPosition.getBoardSection();
            if(diagonallyDownRightSection.hasChildNodes()){
              diagonallyDownRightSection.style.background="lightgoldenrodyellow";
            }else if(i <= spacesDiagonallyDownRight){
              diagonallyDownRightSection.style.background="lightgoldenrodyellow";
              continue;
            }
            continue main;
          }*/else if(moveDown){
            if((currentPosition.getYAxis()+i<8)?gameBoard[currentPosition.getYAxis()+i][currentPosition.getXAxis()].getBoardSection().style.getPropertyValue("background") !== "lightgoldenrodyellow":false & !(currentPlayer==="black"?playerBlack.chessPieceInPosition(gameBoard[currentPosition.getYAxis()+i][currentPosition.getXAxis()].getXAxis(),gameBoard[currentPosition.getYAxis()+i][currentPosition.getXAxis()].getYAxis()):playerWhite.chessPieceInPosition(gameBoard[currentPosition.getYAxis()+i][currentPosition.getXAxis()].getXAxis(),gameBoard[currentPosition.getYAxis()+i][currentPosition.getXAxis()].getYAxis()))){
              let downSection = gameBoard[currentPosition.getYAxis()+i][currentPosition.getXAxis()].getBoardSection();
              if(ifPawn & downSection.hasChildNodes()){
                moveDown = false;
                continue main;
              }
              if(downSection.hasChildNodes()){
                downSection.style.background="lightgoldenrodyellow";
              }else if(i <= spacesDown){
                downSection.style.background="lightgoldenrodyellow";
                continue;
              }
              moveDown = false;
              continue main;
            }
          }/*else if(moveDiagonallyDownLeft & ((currentPosition.getYAxis()+i<8)&(currentPosition.getXAxis()-i>0))?gameBoard[currentPosition.getYAxis()+i][currentPosition.getXAxis()-i].getBoardSection().style.getPropertyValue("background") !== "lightgoldenrodyellow":false & !(currentPlayer==="black"?playerBlack.chessPieceInPosition(diagonallyDownLeftPosition.getXAxis(),diagonallyDownLeftPosition.getYAxis()):playerWhite.chessPieceInPosition(diagonallyDownLeftPosition.getXAxis(),diagonallyDownLeftPosition.getYAxis()))){
            console.log("working down diagonally left condition");
            let diagonallyDownLeftSection = diagonallyDownLeftPosition.getBoardSection();
            if(diagonallyDownLeftSection.hasChildNodes()){
              diagonallyDownLeftSection.style.background="lightgoldenrodyellow";
            }else if(i <= spacesDiagonallyDownLeft){
              diagonallyDownLeftSection.style.background="lightgoldenrodyellow";
              continue;
            }
            continue main;
          }else if(moveLeft & (currentPosition.getXAxis()-i>0)?gameBoard[currentPosition.getYAxis()][currentPosition.getXAxis()-i].getBoardSection().style.getPropertyValue("background") !== "lightgoldenrodyellow":false & !(currentPlayer==="black"?playerBlack.chessPieceInPosition(leftPosition.getXAxis(),leftPosition.getYAxis()):playerWhite.chessPieceInPosition(leftPosition.getXAxis(),leftPosition.getYAxis()))){
            console.log("working left condition");
            let leftSection = leftPosition.getBoardSection();
            if(leftSection.hasChildNodes()){
              leftSection.style.background="lightgoldenrodyellow";
            }else if(i <= spacesLeft){
              leftSection.style.background="lightgoldenrodyellow";
              continue;
            }
            continue main;
          }else if(moveDiagonallyUpLeft & ((currentPosition.getYAxis()-i>0)&(currentPosition.getXAxis()-i>0))?gameBoard[currentPosition.getYAxis()-i][currentPosition.getXAxis()-i].getBoardSection().style.getPropertyValue("background") !== "lightgoldenrodyellow":false & !(currentPlayer==="black"?playerBlack.chessPieceInPosition(diagonallyUpLeftPosition.getXAxis(),diagonallyUpLeftPosition.getYAxis()):playerWhite.chessPieceInPosition(diagonallyUpLeftPosition.getXAxis(),diagonallyUpLeftPosition.getYAxis()))){
            console.log("working up diagonally left condition");
            let diagonallyUpLeftSection = diagonallyUpLeftPosition.getBoardSection();
            if(diagonallyUpLeftSection.hasChildNodes()){
              diagonallyUpLeftSection.style.background="lightgoldenrodyellow";
            }else if(i <= spacesDiagonallyUpLeft){
              diagonallyUpLeftSection.style.background="lightgoldenrodyellow";
              continue;
            }
            continue main;
          }*/
          break main;
        }
      }
    }

    function hasUnitinFront(player,position){
      return player==="black"?(gameBoard[position.getYAxis()][position.getXAxis()].getBoardSection().hasChildNodes()):(gameBoard[position.getYAxis()][position.getXAxis()].getBoardSection().hasChildNodes());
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
      const currentSection = currentPos.getBoardSection();
      const previousSection = previousPos.getBoardSection();
      const blackChessPiece = playerBlack.getChessPieceByPosition(previousPos.getXAxis(),previousPos.getYAxis());
      const whiteChessPiece = playerWhite.getChessPieceByPosition(previousPos.getXAxis(),previousPos.getYAxis());
      previousSection.removeChild(previousSection.firstChild);
      if(blackChessPiece !== null){
        if(currentSection.hasChildNodes()){
          playerWhite.removeChessPiece(whiteChessPiece);
          currentSection.removeChild(currentSection.firstChild);
        }
        setUnitImage(playerBlack,blackChessPiece,currentSection);
        blackChessPiece.setPosition(currentPos);
      }else{
        if(currentSection.hasChildNodes()){
          playerBlack.removeChessPiece(blackChessPiece);
          currentSection.removeChild(currentSection.firstChild);
        }
        setUnitImage(playerWhite,whiteChessPiece,currentSection);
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
      this.gameBoardPositions = [];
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
    this.chessPieceArray = [];
  }

  addChessPiece(chessPiece){
    this.chessPieceArray.push(chessPiece);
  }

  removeChessPiece(chessPiece){
    this.chessPieceArray = this.chessPieceArray.filter(item => item !== chessPiece);
  }

  getChessPieceByPosition(x,y){
    for(let i in this.chessPieceArray){
      const chessPosition = this.chessPieceArray[i].getPosition();
      if(chessPosition.getXAxis() === x & chessPosition.getYAxis() === y){
        return this.chessPieceArray[i];
      }
    }

    return null;
  }

  chessPieceInPosition(x,y){
    for(let i in this.chessPieceArray){
      const chessPosition = this.chessPieceArray[i].getPosition();
      if(chessPosition.getXAxis() === x & chessPosition.getYAxis() === y){
        return true;
      }
    }

    return false;
  }

  getChessPieceArray(){
    return this.chessPieceArray;
  }

  getName(){
    return this.name;
  }

  setName(newName){
    this.name = newName;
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
