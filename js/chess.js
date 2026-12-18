function initialize(){
  gameBoard.fillBoard();
  functionaility.addCondition();
}

function deinitialize(){
  gameBoard.emptyBoard();
  functionaility.resetGameFunctionaility();
  playerWhite = new player("white");
  playerBlack = new player("black");
  gameBoard = new board();
  functionaility = new gameFunctionaility(gameBoard);
}

class gameFunctionaility{
  constructor(gameBoard){
    this.gameBoard = gameBoard;
    this.positionLocked = false;
    this.previousPosition = null;
    this.previousUnitPosition = null;
    this.previousPlayer = null;
    this.currentPlayer = null;
    this.enPassant = [];
    this.validKingMoves = [];
    this.validMoves = [];
    this.kingConditional = false;
    this.gameState = false;
  }

  resetGameFunctionaility(){
    this.positionLocked = false;
    this.previousPosition = null;
    this.previousPlayer = null;
    this.currentPlayer = null;
    this.gameState = false;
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
      if(that.gameState){
        return
      }
      if(!that.positionLocked & this.hasChildNodes()){
        const unitType = this.firstChild.src.split("-")[1];
        that.currentPlayer = this.firstChild.src.split("-")[2].split(".")[0];
        if(that.currentPlayer === that.previousPlayer){
          return;
        }
        switch(unitType){
          case "rook":
            unitMovement(that.currentPlayer,position,false,false,false,true,7,false,0,true,7,false,0,true,7,false,0,true,7,false,0);
            break;
          case "knight":
            unitMovement(that.currentPlayer,position,false,true,false,false,0,false,0,false,0,false,0,false,0,false,0,false,0,false,0);
            break;
          case "bishop":
            unitMovement(that.currentPlayer,position,false,false,false,false,0,true,7,false,0,true,7,false,0,true,7,false,0,true,7);
            break;
          case "queen":
            unitMovement(that.currentPlayer,position,false,false,false,true,7,true,7,true,7,true,7,true,7,true,7,true,7,true,7);
            break;
          case "king":
            unitMovement(that.currentPlayer,position,false,false,that.kingConditional,true,1,true,1,true,1,true,1,true,1,true,1,true,1,true,1);
            break;
          default:
            const spacesFoward = (position.getYAxis() === 1||position.getYAxis() === 6)?2:1;
            unitMovement(that.currentPlayer,position,true,false,false,(that.currentPlayer==="black")?false:true,(that.currentPlayer==="black")?0:spacesFoward,(that.currentPlayer==="black")?false:true,(that.currentPlayer==="black")?0:1,false,0,(that.currentPlayer==="black")?true:false,(that.currentPlayer==="black")?1:0,(that.currentPlayer==="black")?true:false,(that.currentPlayer==="black")?spacesFoward:0,(that.currentPlayer==="black")?true:false,(that.currentPlayer==="black")?1:0,false,0,(that.currentPlayer==="black")?false:true,(that.currentPlayer==="black")?0:1);
        }
        that.previousPosition=position;
        that.positionLocked=true;
      }else if(that.positionLocked & section.style.getPropertyValue("background") === "lightgoldenrodyellow"){
        if(position.getXAxis() === that.previousPosition.getXAxis() & position.getYAxis() === that.previousPosition.getYAxis()){
          resetBackgroundColors();
          that.positionLocked=false;
        }else{
          that.previousUnitPosition=position;
          that.previousPlayer=that.currentPlayer;
          if(that.enPassant.length !== 0){
            setNewUnitPosition(that.previousPosition,position,true);
          }else{
            setNewUnitPosition(that.previousPosition,position,false);
          }
          that.enPassant = []
          that.positionLocked=false;
          if(that.previousPosition.getYAxis() === 1 & position.getYAxis() === 3){
            if(playerBlack.getChessPieceByPosition(position.getXAxis(),position.getYAxis()).getType() === "pawn"){
              if(position.getXAxis()+1<8){
                playerWhite.chessPieceInPosition(position.getXAxis()+1,position.getYAxis())?that.enPassant.push(gameBoard[position.getYAxis()][position.getXAxis()+1]):false;
              }
              if(position.getXAxis()-1>-1){
                playerWhite.chessPieceInPosition(position.getXAxis()-1,position.getYAxis())?that.enPassant.push(gameBoard[position.getYAxis()][position.getXAxis()-1]):false;
              }
            }
          }else if(that.previousPosition.getYAxis() === 6 & position.getYAxis() === 4){
            if(playerWhite.getChessPieceByPosition(position.getXAxis(),position.getYAxis()).getType() === "pawn"){
              if(position.getXAxis()+1<8){
                playerBlack.chessPieceInPosition(position.getXAxis()+1,position.getYAxis())?that.enPassant.push(gameBoard[position.getYAxis()][position.getXAxis()+1]):false;
              }
              if(position.getXAxis()-1>-1){
                playerBlack.chessPieceInPosition(position.getXAxis()-1,position.getYAxis())?that.enPassant.push(gameBoard[position.getYAxis()][position.getXAxis()-1]):false;
              }
            }
          }
          if(kingCondition(that.currentPlayer)){
            that.kingConditional = true;
            unitMovement(that.currentPlayer,that.currentPlayer === "black"?playerWhite.getKingChessPiecePosition():playerBlack.getKingChessPiecePosition(),false,false,that.kingConditional,true,1,true,1,true,1,true,1,true,1,true,1,true,1,true,1);
            //resetBackgroundColors()
            //kingCondition()
            for(let m in that.validKingMoves){
              console.log(`${that.validKingMoves[m].getXAxis()},${that.validKingMoves[m].getYAxis()}`)
            }
            for(let n in that.validMoves){
              console.log(`${that.validMoves[n].getXAxis()},${that.validMoves[n].getYAxis()}`)
            }
            if(that.validKingMoves === 0){
              console.log(`${that.currentPlayer} has won the game.`)
              that.gameState = true;
            }
          }else{
            resetBackgroundColors()
          }
        }
      }
    });

    function kingCondition(checkPlayer){
      playerChessPieceCoverage(checkPlayer)
      if(checkPlayer === "black"){
        if(playerWhite.getKingChessPiecePosition().getBoardSection().style.getPropertyValue("background") === "lightgoldenrodyellow"){
          return true;
        }
      }else if(playerBlack.getKingChessPiecePosition().getBoardSection().style.getPropertyValue("background") === "lightgoldenrodyellow"){
        return true;
      }

      return false;
    }
    
    function playerChessPieceCoverage(specifiedPlayer){
      let pieceArray = specifiedPlayer==="black"?playerBlack.getChessPieceArray():playerWhite.getChessPieceArray();
      for(let u in pieceArray){
        let pieceArrayPosition = pieceArray[u].getPosition();
        let pieceArrayUnitType = pieceArray[u].getType();
        switch(pieceArrayUnitType){
          case "rook":
            unitMovement(specifiedPlayer,pieceArrayPosition,false,false,false,true,7,false,0,true,7,false,0,true,7,false,0,true,7,false,0);
            break;
          case "knight":
            unitMovement(specifiedPlayer,pieceArrayPosition,false,true,false,false,0,false,0,false,0,false,0,false,0,false,0,false,0,false,0);
            break;
          case "bishop":
            unitMovement(specifiedPlayer,pieceArrayPosition,false,false,false,false,0,true,7,false,0,true,7,false,0,true,7,false,0,true,7);
            break;
          case "queen":
            unitMovement(specifiedPlayer,pieceArrayPosition,false,false,false,true,7,true,7,true,7,true,7,true,7,true,7,true,7,true,7);
            break;
          case "king":
            unitMovement(specifiedPlayer,pieceArrayPosition,false,false,false,true,1,true,1,true,1,true,1,true,1,true,1,true,1,true,1);
            break;
          default:
            const spacesFoward = (pieceArrayPosition.getYAxis() === 1||pieceArrayPosition.getYAxis() === 6)?2:1;
            unitMovement(specifiedPlayer,pieceArrayPosition,true,false,false,(specifiedPlayer==="black")?false:true,(specifiedPlayer==="black")?0:spacesFoward,(specifiedPlayer==="black")?false:true,(specifiedPlayer==="black")?0:1,false,0,(specifiedPlayer==="black")?true:false,(specifiedPlayer==="black")?1:0,(specifiedPlayer==="black")?true:false,(specifiedPlayer==="black")?spacesFoward:0,(specifiedPlayer==="black")?true:false,(specifiedPlayer==="black")?1:0,false,0,(specifiedPlayer==="black")?false:true,(specifiedPlayer==="black")?0:1);
        }
      }
    }
    
    function unitMovement(currentPlayer,currentPosition,isPawn,isKnight,kingCondition,moveUp,spacesUp,moveDiagonallyUpRight,spacesDiagonallyUpRight,moveRight,spacesRight,moveDiagonallyDownRight,spacesDiagonallyDownRight,moveDown,spacesDown,moveDiagonallyDownLeft,spacesDiagonallyDownLeft,moveLeft,spacesLeft,moveDiagonallyUpLeft,spacesDiagonallyUpLeft){
      currentPosition.getBoardSection().style.background="lightgoldenrodyellow";
      main:
      while(true){
        //Seperated Knight movement
        if(isKnight){
          if(currentPosition.getYAxis()-2>-1 & currentPosition.getXAxis()+1<8){
            if(!(currentPlayer==="black"?playerBlack.chessPieceInPosition(gameBoard[currentPosition.getYAxis()-2][currentPosition.getXAxis()+1].getXAxis(),gameBoard[currentPosition.getYAxis()-2][currentPosition.getXAxis()+1].getYAxis()):playerWhite.chessPieceInPosition(gameBoard[currentPosition.getYAxis()-2][currentPosition.getXAxis()+1].getXAxis(),gameBoard[currentPosition.getYAxis()-2][currentPosition.getXAxis()+1].getYAxis()))){
              if(kingCondition & gameBoard[currentPosition.getYAxis()-2][currentPosition.getXAxis()+1].getBoardSection().style.getPropertyValue("background") === "lightgoldenrodyellow"){
                that.validMoves.push(gameBoard[currentPosition.getYAxis()-2][currentPosition.getXAxis()+1])
              }
              gameBoard[currentPosition.getYAxis()-2][currentPosition.getXAxis()+1].getBoardSection().style.background="lightgoldenrodyellow";
            }
          }
          if(currentPosition.getYAxis()-1>-1 & currentPosition.getXAxis()+2<8){
            if(!(currentPlayer==="black"?playerBlack.chessPieceInPosition(gameBoard[currentPosition.getYAxis()-1][currentPosition.getXAxis()+2].getXAxis(),gameBoard[currentPosition.getYAxis()-1][currentPosition.getXAxis()+2].getYAxis()):playerWhite.chessPieceInPosition(gameBoard[currentPosition.getYAxis()-1][currentPosition.getXAxis()+2].getXAxis(),gameBoard[currentPosition.getYAxis()-1][currentPosition.getXAxis()+2].getYAxis()))){
              if(kingCondition & gameBoard[currentPosition.getYAxis()-1][currentPosition.getXAxis()+2].getBoardSection().style.getPropertyValue("background") === "lightgoldenrodyellow"){
                that.validMoves.push(gameBoard[currentPosition.getYAxis()-1][currentPosition.getXAxis()+2])
              }
              gameBoard[currentPosition.getYAxis()-1][currentPosition.getXAxis()+2].getBoardSection().style.background="lightgoldenrodyellow";
            }
          }
          if(currentPosition.getYAxis()+1<8 & currentPosition.getXAxis()+2<8){
            if(!(currentPlayer==="black"?playerBlack.chessPieceInPosition(gameBoard[currentPosition.getYAxis()+1][currentPosition.getXAxis()+2].getXAxis(),gameBoard[currentPosition.getYAxis()+1][currentPosition.getXAxis()+2].getYAxis()):playerWhite.chessPieceInPosition(gameBoard[currentPosition.getYAxis()+1][currentPosition.getXAxis()+2].getXAxis(),gameBoard[currentPosition.getYAxis()+1][currentPosition.getXAxis()+2].getYAxis()))){
              if(kingCondition & gameBoard[currentPosition.getYAxis()+1][currentPosition.getXAxis()+2].getBoardSection().style.getPropertyValue("background") === "lightgoldenrodyellow"){
                that.validMoves.push(gameBoard[currentPosition.getYAxis()+1][currentPosition.getXAxis()+2])
              }
              gameBoard[currentPosition.getYAxis()+1][currentPosition.getXAxis()+2].getBoardSection().style.background="lightgoldenrodyellow";
            }
          }
          if(currentPosition.getYAxis()+2<8 & currentPosition.getXAxis()+1<8){
            if(!(currentPlayer==="black"?playerBlack.chessPieceInPosition(gameBoard[currentPosition.getYAxis()+2][currentPosition.getXAxis()+1].getXAxis(),gameBoard[currentPosition.getYAxis()+2][currentPosition.getXAxis()+1].getYAxis()):playerWhite.chessPieceInPosition(gameBoard[currentPosition.getYAxis()+2][currentPosition.getXAxis()+1].getXAxis(),gameBoard[currentPosition.getYAxis()+2][currentPosition.getXAxis()+1].getYAxis()))){
              if(kingCondition & gameBoard[currentPosition.getYAxis()+2][currentPosition.getXAxis()+1].getBoardSection().style.getPropertyValue("background") === "lightgoldenrodyellow"){
                that.validMoves.push(gameBoard[currentPosition.getYAxis()+2][currentPosition.getXAxis()+1])
              }
              gameBoard[currentPosition.getYAxis()+2][currentPosition.getXAxis()+1].getBoardSection().style.background="lightgoldenrodyellow";
            }
          }
          if(currentPosition.getYAxis()+2<8 & currentPosition.getXAxis()-1>-1){
            if(!(currentPlayer==="black"?playerBlack.chessPieceInPosition(gameBoard[currentPosition.getYAxis()+2][currentPosition.getXAxis()-1].getXAxis(),gameBoard[currentPosition.getYAxis()+2][currentPosition.getXAxis()-1].getYAxis()):playerWhite.chessPieceInPosition(gameBoard[currentPosition.getYAxis()+2][currentPosition.getXAxis()-1].getXAxis(),gameBoard[currentPosition.getYAxis()+2][currentPosition.getXAxis()-1].getYAxis()))){
              if(kingCondition & gameBoard[currentPosition.getYAxis()+2][currentPosition.getXAxis()-1].getBoardSection().style.getPropertyValue("background") === "lightgoldenrodyellow"){
                that.validMoves.push(gameBoard[currentPosition.getYAxis()+2][currentPosition.getXAxis()-1])
              }
              gameBoard[currentPosition.getYAxis()+2][currentPosition.getXAxis()-1].getBoardSection().style.background="lightgoldenrodyellow";
            }
          }
          if(currentPosition.getYAxis()+1<8 & currentPosition.getXAxis()-2>-1){
            if(!(currentPlayer==="black"?playerBlack.chessPieceInPosition(gameBoard[currentPosition.getYAxis()+1][currentPosition.getXAxis()-2].getXAxis(),gameBoard[currentPosition.getYAxis()+1][currentPosition.getXAxis()-2].getYAxis()):playerWhite.chessPieceInPosition(gameBoard[currentPosition.getYAxis()+1][currentPosition.getXAxis()-2].getXAxis(),gameBoard[currentPosition.getYAxis()+1][currentPosition.getXAxis()-2].getYAxis()))){
              if(kingCondition & gameBoard[currentPosition.getYAxis()+1][currentPosition.getXAxis()-2].getBoardSection().style.getPropertyValue("background") === "lightgoldenrodyellow"){
                that.validMoves.push(gameBoard[currentPosition.getYAxis()+1][currentPosition.getXAxis()-2])
              }
              gameBoard[currentPosition.getYAxis()+1][currentPosition.getXAxis()-2].getBoardSection().style.background="lightgoldenrodyellow";
            }
          }
          if(currentPosition.getYAxis()-1>-1 & currentPosition.getXAxis()-2>-1){
            if(!(currentPlayer==="black"?playerBlack.chessPieceInPosition(gameBoard[currentPosition.getYAxis()-1][currentPosition.getXAxis()-2].getXAxis(),gameBoard[currentPosition.getYAxis()-1][currentPosition.getXAxis()-2].getYAxis()):playerWhite.chessPieceInPosition(gameBoard[currentPosition.getYAxis()-1][currentPosition.getXAxis()-2].getXAxis(),gameBoard[currentPosition.getYAxis()-1][currentPosition.getXAxis()-2].getYAxis()))){
              if(kingCondition & gameBoard[currentPosition.getYAxis()-1][currentPosition.getXAxis()-2].getBoardSection().style.getPropertyValue("background") === "lightgoldenrodyellow"){
                that.validMoves.push(gameBoard[currentPosition.getYAxis()-1][currentPosition.getXAxis()-2])
              }
              gameBoard[currentPosition.getYAxis()-1][currentPosition.getXAxis()-2].getBoardSection().style.background="lightgoldenrodyellow";
            }
          }
          if(currentPosition.getYAxis()-2>-1 & currentPosition.getXAxis()-1>-1){
            if(!(currentPlayer==="black"?playerBlack.chessPieceInPosition(gameBoard[currentPosition.getYAxis()-2][currentPosition.getXAxis()-1].getXAxis(),gameBoard[currentPosition.getYAxis()-2][currentPosition.getXAxis()-1].getYAxis()):playerWhite.chessPieceInPosition(gameBoard[currentPosition.getYAxis()-2][currentPosition.getXAxis()-1].getXAxis(),gameBoard[currentPosition.getYAxis()-2][currentPosition.getXAxis()-1].getYAxis()))){
              if(kingCondition & gameBoard[currentPosition.getYAxis()-2][currentPosition.getXAxis()-1].getBoardSection().style.getPropertyValue("background") === "lightgoldenrodyellow"){
                that.validMoves.push(gameBoard[currentPosition.getYAxis()-2][currentPosition.getXAxis()-1])
              }
              gameBoard[currentPosition.getYAxis()-2][currentPosition.getXAxis()-1].getBoardSection().style.background="lightgoldenrodyellow";
            }
          }
          break main;
        }
        for(let i=1;i<9;i++){
          //if statements checking to see if its a valid move, within the gameboard cords, and if the chess piece is the same as the chess piece that was selected to avoid highlighting chess pieces that are the same color.(doesn't account for knight)
          if(moveUp){
            if(currentPosition.getYAxis()-i>=0){
              let upPosition = gameBoard[currentPosition.getYAxis()-i][currentPosition.getXAxis()];
              if(kingCondition & gameBoard[currentPosition.getYAxis()-i][currentPosition.getXAxis()].getBoardSection().style.getPropertyValue("background") === "lightgoldenrodyellow" & !(currentPlayer==="black"?playerBlack.chessPieceInPosition(upPosition.getXAxis(),upPosition.getYAxis()):playerWhite.chessPieceInPosition(upPosition.getXAxis(),upPosition.getYAxis()))){
                that.validMoves.push(upPosition)
              }
              if(gameBoard[currentPosition.getYAxis()-i][currentPosition.getXAxis()].getBoardSection().style.getPropertyValue("background") !== "lightgoldenrodyellow" & !(currentPlayer==="black"?playerBlack.chessPieceInPosition(upPosition.getXAxis(),upPosition.getYAxis()):playerWhite.chessPieceInPosition(upPosition.getXAxis(),upPosition.getYAxis()))){
                let upSection = upPosition.getBoardSection();
                if(kingCondition & !upSection.hasChildNodes()){
                  that.validKingMoves.push(upPosition);
                  moveUp = false;
                  continue main;
                }
                if(isPawn & upSection.hasChildNodes()){
                  moveUp = false;
                  continue main;
                }
                if(upSection.hasChildNodes()){
                  upSection.style.background="lightgoldenrodyellow";
                }else if(i <= spacesUp){
                  upSection.style.background="lightgoldenrodyellow";
                  continue;
                }
              }
            }
            moveUp = false;
            continue main;
          }if(moveDown){
            if(currentPosition.getYAxis()+i<8){
              let downPosition = gameBoard[currentPosition.getYAxis()+i][currentPosition.getXAxis()];
              if(kingCondition & gameBoard[currentPosition.getYAxis()+i][currentPosition.getXAxis()].getBoardSection().style.getPropertyValue("background") === "lightgoldenrodyellow" & !(currentPlayer==="black"?playerBlack.chessPieceInPosition(downPosition.getXAxis(),downPosition.getYAxis()):playerWhite.chessPieceInPosition(downPosition.getXAxis(),downPosition.getYAxis()))){
                that.validMoves.push(downPosition)
              }
              if(gameBoard[currentPosition.getYAxis()+i][currentPosition.getXAxis()].getBoardSection().style.getPropertyValue("background") !== "lightgoldenrodyellow" & !(currentPlayer==="black"?playerBlack.chessPieceInPosition(downPosition.getXAxis(),downPosition.getYAxis()):playerWhite.chessPieceInPosition(downPosition.getXAxis(),downPosition.getYAxis()))){
                let downSection = downPosition.getBoardSection();
                if(kingCondition & !downSection.hasChildNodes()){
                  that.validKingMoves.push(downPosition);
                  moveDown = false;
                  continue main;
                }
                if(isPawn & downSection.hasChildNodes()){
                  moveDown = false;
                  continue main;
                }
                if(downSection.hasChildNodes()){
                  downSection.style.background="lightgoldenrodyellow";
                }else if(i <= spacesDown){
                  downSection.style.background="lightgoldenrodyellow";
                  continue;
                }
              }
            }
            moveDown = false;
            continue main;
          }else if(moveDiagonallyUpRight){
            if((currentPosition.getYAxis()-i>=0)&(currentPosition.getXAxis()+i<8)){ 
              let diagonallyUpRightPosition = gameBoard[currentPosition.getYAxis()-i][currentPosition.getXAxis()+i];
              if(kingCondition & gameBoard[currentPosition.getYAxis()-i]  [currentPosition.getXAxis()+i].getBoardSection().style.getPropertyValue("background") === "lightgoldenrodyellow" & !(currentPlayer==="black"?playerBlack.chessPieceInPosition(diagonallyUpRightPosition.getXAxis(),diagonallyUpRightPosition.getYAxis()):playerWhite.chessPieceInPosition(diagonallyUpRightPosition.getXAxis(),diagonallyUpRightPosition.getYAxis()))){
                that.validMoves.push(diagonallyUpRightPosition)
              }
              if(gameBoard[currentPosition.getYAxis()-i]  [currentPosition.getXAxis()+i].getBoardSection().style.getPropertyValue("background") !== "lightgoldenrodyellow" & !(currentPlayer==="black"?playerBlack.chessPieceInPosition(diagonallyUpRightPosition.getXAxis(),diagonallyUpRightPosition.getYAxis()):playerWhite.chessPieceInPosition(diagonallyUpRightPosition.getXAxis(),diagonallyUpRightPosition.getYAxis()))){
                let diagonallyUpRightSection = diagonallyUpRightPosition.getBoardSection();
                if(kingCondition & !diagonallyUpRightSection.hasChildNodes()){
                  that.validKingMoves.push(diagonallyUpRightPosition)
                  moveDiagonallyUpRight = false;
                  continue main;
                }
                if(isPawn & !diagonallyUpRightSection.hasChildNodes()){
                  if(that.enPassant.length !== 0){
                    let toBeTaken = gameBoard[diagonallyUpRightPosition.getYAxis()+1][diagonallyUpRightPosition.getXAxis()];
                    if(canEnPassant(currentPosition) & playerBlack.chessPieceInPosition(toBeTaken.getXAxis(),toBeTaken.getYAxis()) & (toBeTaken.getXAxis() === that.previousUnitPosition.getXAxis() & toBeTaken.getYAxis() === that.previousUnitPosition.getYAxis())){
                      diagonallyUpRightSection.style.background="lightgoldenrodyellow";
                      moveDiagonallyUpRight = false;
                      continue main;
                    }
                  }
                  moveDiagonallyUpRight = false;
                  continue main;
                }
                if(diagonallyUpRightSection.hasChildNodes()){
                  diagonallyUpRightSection.style.background="lightgoldenrodyellow";
                }else if(i <= spacesDiagonallyUpRight){
                  diagonallyUpRightSection.style.background="lightgoldenrodyellow";
                  continue;
                }
              }
            }
            moveDiagonallyUpRight = false;
            continue main;
          }else if(moveRight){
            if(currentPosition.getXAxis()+i<8){
              let rightPosition = gameBoard[currentPosition.getYAxis()][currentPosition.getXAxis()+i];
              if(kingCondition & gameBoard[currentPosition.getYAxis()][currentPosition.getXAxis()+i].getBoardSection().style.getPropertyValue("background") === "lightgoldenrodyellow" & !(currentPlayer==="black"?playerBlack.chessPieceInPosition(rightPosition.getXAxis(),rightPosition.getYAxis()):playerWhite.chessPieceInPosition(rightPosition.getXAxis(),rightPosition.getYAxis()))){
                that.validMoves.push(rightPosition)
              }
              if(gameBoard[currentPosition.getYAxis()][currentPosition.getXAxis()+i].getBoardSection().style.getPropertyValue("background") !== "lightgoldenrodyellow" & !(currentPlayer==="black"?playerBlack.chessPieceInPosition(rightPosition.getXAxis(),rightPosition.getYAxis()):playerWhite.chessPieceInPosition(rightPosition.getXAxis(),rightPosition.getYAxis()))){
                let rightSection = rightPosition.getBoardSection();
                if(kingCondition & !rightSection.hasChildNodes()){
                  that.validKingMoves.push(rightPosition)
                  moveRight = false;
                  continue main;
                }
                if(rightSection.hasChildNodes()){
                  rightSection.style.background="lightgoldenrodyellow";
                }else if(i <= spacesRight){
                  rightSection.style.background="lightgoldenrodyellow";
                  continue;
                }
              }
            }
            moveRight = false;
            continue main;
          }else if(moveDiagonallyDownRight){
            if((currentPosition.getYAxis()+i<8)&(currentPosition.getXAxis()+i<8)){
              let diagonallyDownRightPosition = gameBoard[currentPosition.getYAxis()+i][currentPosition.getXAxis()+i];
              if(kingCondition & gameBoard[currentPosition.getYAxis()+i][currentPosition.getXAxis()+i].getBoardSection().style.getPropertyValue("background") === "lightgoldenrodyellow" & !(currentPlayer==="black"?playerBlack.chessPieceInPosition(diagonallyDownRightPosition.getXAxis(),diagonallyDownRightPosition.getYAxis()):playerWhite.chessPieceInPosition(diagonallyDownRightPosition.getXAxis(),diagonallyDownRightPosition.getYAxis()))){
                that.validMoves.push(diagonallyDownRightPosition)
              }
              if(gameBoard[currentPosition.getYAxis()+i][currentPosition.getXAxis()+i].getBoardSection().style.getPropertyValue("background") !== "lightgoldenrodyellow" & !(currentPlayer==="black"?playerBlack.chessPieceInPosition(diagonallyDownRightPosition.getXAxis(),diagonallyDownRightPosition.getYAxis()):playerWhite.chessPieceInPosition(diagonallyDownRightPosition.getXAxis(),diagonallyDownRightPosition.getYAxis()))){
                let diagonallyDownRightSection = diagonallyDownRightPosition.getBoardSection();
                if(kingCondition & !diagonallyDownRightSection.hasChildNodes()){
                  that.validKingMoves.push(diagonallyDownRightPosition)
                  moveDiagonallyDownRight = false;
                  continue main;
                }
                if(isPawn & !diagonallyDownRightSection.hasChildNodes()){
                  if(that.enPassant.length !== 0){
                    let toBeTaken = gameBoard[diagonallyDownRightPosition.getYAxis()-1][diagonallyDownRightPosition.getXAxis()];
                    if(canEnPassant(currentPosition) & playerWhite.chessPieceInPosition(toBeTaken.getXAxis(),toBeTaken.getYAxis()) & (toBeTaken.getXAxis() === that.previousUnitPosition.getXAxis() & toBeTaken.getYAxis() === that.previousUnitPosition.getYAxis())){
                      diagonallyDownRightSection.style.background="lightgoldenrodyellow";
                      moveDiagonallyDownRight = false;
                      continue main;
                    }
                  }
                  moveDiagonallyDownRight = false;
                  continue main;
                }
                if(diagonallyDownRightSection.hasChildNodes()){
                  diagonallyDownRightSection.style.background="lightgoldenrodyellow";
                }else if(i <= spacesDiagonallyDownRight){
                  diagonallyDownRightSection.style.background="lightgoldenrodyellow";
                  continue;
                }
              }
            }
            moveDiagonallyDownRight = false;
            continue main;
          }else if(moveDiagonallyDownLeft){
            if((currentPosition.getYAxis()+i<8)&(currentPosition.getXAxis()-i>=0)){
              let diagonallyDownLeftPosition = gameBoard[currentPosition.getYAxis()+i][currentPosition.getXAxis()-i];
              if(kingCondition & gameBoard[currentPosition.getYAxis()+i][currentPosition.getXAxis()-i].getBoardSection().style.getPropertyValue("background") === "lightgoldenrodyellow" & !(currentPlayer==="black"?playerBlack.chessPieceInPosition(diagonallyDownLeftPosition.getXAxis(),diagonallyDownLeftPosition.getYAxis()):playerWhite.chessPieceInPosition(diagonallyDownLeftPosition.getXAxis(),diagonallyDownLeftPosition.getYAxis()))){
                that.validMoves.push(diagonallyDownLeftPosition)
              }
              if(!(currentPlayer==="black"?playerBlack.chessPieceInPosition(diagonallyDownLeftPosition.getXAxis(),diagonallyDownLeftPosition.getYAxis()):playerWhite.chessPieceInPosition(diagonallyDownLeftPosition.getXAxis(),diagonallyDownLeftPosition.getYAxis()))){
                let diagonallyDownLeftSection = diagonallyDownLeftPosition.getBoardSection();
                if(kingCondition & !diagonallyDownLeftSection.hasChildNodes()){
                  that.validKingMoves.push(diagonallyDownLeftPosition)
                  moveDiagonallyDownLeft = false;
                  continue main;
                }
                if(isPawn & !diagonallyDownLeftSection.hasChildNodes()){
                  if(that.enPassant.length !== 0){
                    let toBeTaken = gameBoard[diagonallyDownLeftPosition.getYAxis()-1][diagonallyDownLeftPosition.getXAxis()];
                    if(canEnPassant(currentPosition) & playerWhite.chessPieceInPosition(toBeTaken.getXAxis(),toBeTaken.getYAxis()) & (toBeTaken.getXAxis() === that.previousUnitPosition.getXAxis() & toBeTaken.getYAxis() === that.previousUnitPosition.getYAxis())){
                      diagonallyDownLeftSection.style.background="lightgoldenrodyellow";
                      moveDiagonallyDownLeft = false;
                      continue main;
                    }
                  }
                  moveDiagonallyDownLeft = false;
                  continue main;
                }
                if(diagonallyDownLeftSection.hasChildNodes()){
                  diagonallyDownLeftSection.style.background="lightgoldenrodyellow";
                }else if(i <= spacesDiagonallyDownLeft){
                  diagonallyDownLeftSection.style.background="lightgoldenrodyellow";
                  continue;
                }
              }
            }
            moveDiagonallyDownLeft = false;
            continue main;
          }else if(moveLeft){
            if(currentPosition.getXAxis()-i>=0){
              let leftPosition = gameBoard[currentPosition.getYAxis()][currentPosition.getXAxis()-i];
              if(kingCondition & gameBoard[currentPosition.getYAxis()][currentPosition.getXAxis()-i].getBoardSection().style.getPropertyValue("background") === "lightgoldenrodyellow" & !(currentPlayer==="black"?playerBlack.chessPieceInPosition(leftPosition.getXAxis(),leftPosition.getYAxis()):playerWhite.chessPieceInPosition(leftPosition.getXAxis(),leftPosition.getYAxis()))){
                that.validMoves.push(leftPosition)
              }
              if(!(currentPlayer==="black"?playerBlack.chessPieceInPosition(leftPosition.getXAxis(),leftPosition.getYAxis()):playerWhite.chessPieceInPosition(leftPosition.getXAxis(),leftPosition.getYAxis()))){
                let leftSection = leftPosition.getBoardSection();
                if(kingCondition & !leftSection.hasChildNodes()){
                  that.validKingMoves.push(leftPosition)
                  moveLeft = false;
                  continue main;
                }
                if(leftSection.hasChildNodes()){
                  leftSection.style.background="lightgoldenrodyellow";
                }else if(i <= spacesLeft){
                  leftSection.style.background="lightgoldenrodyellow";
                  continue;
                }
              }
            }
            moveLeft = false;
            continue main;
          }else if(moveDiagonallyUpLeft){
            if((currentPosition.getYAxis()-i>=0)&(currentPosition.getXAxis()-i>=0)){
              let diagonallyUpLeftPosition = gameBoard[currentPosition.getYAxis()-i][currentPosition.getXAxis()-i];
              if(kingCondition & gameBoard[currentPosition.getYAxis()-i][currentPosition.getXAxis()-i].getBoardSection().style.getPropertyValue("background") === "lightgoldenrodyellow" & !(currentPlayer==="black"?playerBlack.chessPieceInPosition(diagonallyUpLeftPosition.getXAxis(),diagonallyUpLeftPosition.getYAxis()):playerWhite.chessPieceInPosition(diagonallyUpLeftPosition.getXAxis(),diagonallyUpLeftPosition.getYAxis()))){
                that.validMoves(diagonallyUpLeftPosition)
              }
              if(gameBoard[currentPosition.getYAxis()-i][currentPosition.getXAxis()-i].getBoardSection().style.getPropertyValue("background") !== "lightgoldenrodyellow" & !(currentPlayer==="black"?playerBlack.chessPieceInPosition(diagonallyUpLeftPosition.getXAxis(),diagonallyUpLeftPosition.getYAxis()):playerWhite.chessPieceInPosition(diagonallyUpLeftPosition.getXAxis(),diagonallyUpLeftPosition.getYAxis()))){
                let diagonallyUpLeftSection = diagonallyUpLeftPosition.getBoardSection();
                if(kingCondition & !diagonallyUpLeftSection.hasChildNodes()){
                  that.validKingMoves.push(diagonallyUpLeftPosition)
                  moveDiagonallyUpLeft = false;
                  continue main;
                }
                if(isPawn & !diagonallyUpLeftSection.hasChildNodes()){
                  if(that.enPassant.length !== 0){
                    let toBeTaken = gameBoard[diagonallyUpLeftPosition.getYAxis()+1][diagonallyUpLeftPosition.getXAxis()];
                    if(canEnPassant(currentPosition) & playerBlack.chessPieceInPosition(toBeTaken.getXAxis(),toBeTaken.getYAxis()) & (toBeTaken.getXAxis() === that.previousUnitPosition.getXAxis() & toBeTaken.getYAxis() === that.previousUnitPosition.getYAxis())){
                      diagonallyUpLeftSection.style.background="lightgoldenrodyellow";
                      moveDiagonallyUpLeft = false;
                      continue main;
                    }
                  }
                  moveDiagonallyUpLeft = false;
                  continue main;
                }
                if(diagonallyUpLeftSection.hasChildNodes()){
                  diagonallyUpLeftSection.style.background="lightgoldenrodyellow";
                }else if(i <= spacesDiagonallyUpLeft){
                  diagonallyUpLeftSection.style.background="lightgoldenrodyellow";
                  continue;
                }
              }
            }
            moveDiagonallyUpLeft = false;
            continue main;
          }
        }
        break main;
      }
    }

    function canEnPassant(currentPosition){
      for(let i in that.enPassant){
        if(that.enPassant[i].getXAxis() === currentPosition.getXAxis() & that.enPassant[i].getYAxis() === currentPosition.getYAxis()){
          return true;
        }
      }
      return false;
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

    function setNewUnitPosition(previousPos,currentPos,isEnPassant){
      const currentSection = currentPos.getBoardSection();
      const previousSection = previousPos.getBoardSection();
      const previousBlackChessPiece = playerBlack.getChessPieceByPosition(previousPos.getXAxis(),previousPos.getYAxis());
      const previousWhiteChessPiece = playerWhite.getChessPieceByPosition(previousPos.getXAxis(),previousPos.getYAxis());
      const currentBlackChessPiece = playerBlack.getChessPieceByPosition(currentPos.getXAxis(),currentPos.getYAxis());
      const currentWhiteChessPiece = playerWhite.getChessPieceByPosition(currentPos.getXAxis(),currentPos.getYAxis());
      previousSection.removeChild(previousSection.firstChild);
      if(currentWhiteChessPiece !== null){
        if(currentSection.hasChildNodes()){
          playerWhite.removeChessPiece(currentWhiteChessPiece);
          currentSection.removeChild(currentSection.firstChild);
        }
      }else if(currentBlackChessPiece !== null){
        if(currentSection.hasChildNodes()){
          playerBlack.removeChessPiece(currentBlackChessPiece);
          currentSection.removeChild(currentSection.firstChild);
        }
      }
      
      if(previousBlackChessPiece !== null){
        setUnitImage(playerBlack,previousBlackChessPiece,currentSection);
        previousBlackChessPiece.setPosition(currentPos);
      }else if(previousWhiteChessPiece !== null){
        setUnitImage(playerWhite,previousWhiteChessPiece,currentSection);
        previousWhiteChessPiece.setPosition(currentPos);
      }else{
        console.log("uncaught setNewUnitPosition error/bug");
      }

      if(isEnPassant & canEnPassant(previousPos) & previousPos.getXAxis() !== currentPos.getXAxis()){
        let toBeTakenChessPiecePosition = null;
        if(that.currentPlayer === "black"){
          toBeTakenChessPiecePosition = gameBoard[currentPos.getYAxis()-1][currentPos.getXAxis()];
          playerWhite.removeChessPiece(playerWhite.getChessPieceByPosition(toBeTakenChessPiecePosition.getXAxis(),toBeTakenChessPiecePosition.getYAxis()));
        }else{
          toBeTakenChessPiecePosition = gameBoard[currentPos.getYAxis()+1][currentPos.getXAxis()];
          playerBlack.removeChessPiece(playerBlack.getChessPieceByPosition(toBeTakenChessPiecePosition.getXAxis(),toBeTakenChessPiecePosition.getYAxis()));
        }
        toBeTakenChessPiecePosition.getBoardSection().removeChild(toBeTakenChessPiecePosition.getBoardSection().firstChild);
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

  getKingChessPiecePosition(){
    for(let i in this.chessPieceArray){
      if(this.chessPieceArray[i].getType() === "king"){
        return this.chessPieceArray[i].getPosition();
      }
    }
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
let playerWhite = new player("white");
let playerBlack = new player("black");
let gameBoard = new board();
let functionaility = new gameFunctionaility(gameBoard);

startButton.addEventListener("click",initialize);
resetButton.addEventListener("click",deinitialize);
