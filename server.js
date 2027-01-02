// =========================================
// IMPORTS AND SERVER SETUP
// =========================================

const express = require("express")
const fs = require("fs")
const app = express()
const PORT = 3000
const activeGames = {}

app.use(express.static("public"))
app.use(`/data`, express.static("data"))
app.use(express.json())


// =========================================
// HELPER FUNCTIONS
// =========================================

// Generates a random four-character game code
function generateGameCode() {
   const combination = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789"
   let gameCode = ""
   for (let i = 0 ; i < 4 ; i++) {
      const randomIndex = Math.floor(Math.random() * combination.length)
      gameCode += combination[randomIndex]
   }

   return gameCode
}

// Gets the character data for a selected series
function getCharacters(series) {
   const data = fs.readFileSync(`data/${series}.json`, "utf8")
   return JSON.parse(data)
}

// Selects a random mystery character
function getRandomCharacter(series) {
   const characters = getCharacters(series)
   const characterIndex = Math.floor(Math.random() * characters.length)
   const mysteryCharacter = characters[characterIndex]
   return mysteryCharacter
}


// =========================================
// GAME CREATION
// =========================================

// Creates a new game and initializes Player 1
function createGame(series) {
   const gameCode = generateGameCode()
   activeGames[gameCode] = {
      series,
      players: [{
         name: "Player 1",
         isHost: true,
         mysteryCharacter: getRandomCharacter(series)
      }],
      questions: [],
      currentTurn: 1,
      winner: null,
      gameOver: false
   }

   return gameCode
}

// Handles requests to create a new game
app.post("/create-game", (req, res) => {
   const series = req.body.series
   const gameCode = createGame(series)
   res.json({gameCode})
})


// =========================================
// JOINING GAMES
// =========================================

// Handles requests to join an existing game
app.get("/join-game/:gameCode", (req, res) => {
   const gameCode = req.params.gameCode
   if (gameCode in activeGames) {
      if (activeGames[gameCode].players.length === 1) {
         const player1Character = activeGames[gameCode].players[0].mysteryCharacter
         let player2Character = getRandomCharacter(activeGames[gameCode].series)

         while (player1Character.id === player2Character.id) {
            player2Character = getRandomCharacter(activeGames[gameCode].series)
         }

         activeGames[gameCode].players.push({
            name: "Player 2",
            isHost: false,
            mysteryCharacter: player2Character
         })
         res.json({ success: true })
      }
      else {
         res.json({ success: false, message: "Error! Game is full." })
      }
   }
   else {
      res.json({ success: false, message: "Error! Game not found." })
   }
})


// =========================================
// GAME INFORMATION
// =========================================

// Sends the current game information to a player
app.get("/game/:gameCode", (req, res) => {
   const gameCode = req.params.gameCode
   if (gameCode in activeGames) {
      res.json({
         series: activeGames[gameCode].series,
         players: activeGames[gameCode].players,
         questions: activeGames[gameCode].questions,
         currentTurn: activeGames[gameCode].currentTurn,
         winner: activeGames[gameCode].winner,
         gameOver: activeGames[gameCode].gameOver
      })
   }
   else {
      res.json({ success: false, message: "Error! Game not found."})
   }
})


// =========================================
// QUESTION HANDLING
// =========================================

// Handles a player submitting a question
app.post("/game/questions", (req, res) => {
   // Your existing question route goes here
})


// =========================================
// ANSWER HANDLING
// =========================================

// Handles a player answering their opponent's question
app.post("/game/answer", (req, res) => {
   // Your existing answer route goes here
})


// =========================================
// GUESS HANDLING
// =========================================

// Handles a player guessing their opponent's character
app.post("/game/guess", (req,res) => {
   // Your existing guess route goes here
})


// =========================================
// START SERVER
// =========================================

app.listen(PORT, () => {
   console.log(`Server is running on port ${PORT}.`)
})
