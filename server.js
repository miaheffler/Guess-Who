const express = require("express")
const fs = require("fs")
const app = express()
const PORT = 3000
const activeGames = {}

app.use(express.static("public"))
app.use(`/data`, express.static("data"))
app.use(express.json())

function generateGameCode() {
   const combination = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789"
   let gameCode = ""
   for (let i = 0 ; i < 4 ; i++) {
      const randomIndex = Math.floor(Math.random() * combination.length)
      gameCode += combination[randomIndex]
   }
   
   return gameCode
}

function getCharacters(series) {
   const data = fs.readFileSync(`data/${series}.json`, "utf8")
   return JSON.parse(data)
}

function getRandomCharacter(series) {
   const characters = getCharacters(series)
   const characterIndex = Math.floor(Math.random() * characters.length)
   const mysteryCharacter = characters[characterIndex]
   return mysteryCharacter
}

function createGame(series) {
   const gameCode = generateGameCode()
   activeGames[gameCode] = {
      series,
      players: [{ 
         name: "Player 1", 
         isHost: true, 
         mysteryCharacter: getRandomCharacter(series)
      }]
   }

   return gameCode
}

app.post("/create-game", (req, res) => {
   const series = req.body.series
   const gameCode = createGame(series)
   res.json({gameCode})
})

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
         res.json({ success: false, message: "Game is full!" })
      }
   }
   else {
      res.json({ success: false, message: "Game not found!" })
   }
})

app.get("/game/:gameCode", (req, res) => {
   const gameCode = req.params.gameCode
   if (gameCode in activeGames) {
      res.json({ 
         series: activeGames[gameCode].series, 
         players: activeGames[gameCode].players})
   }
   else {
      res.json({ success: false, message: "Game not found!"})
   }
})

app.listen(PORT, () => {
   console.log(`Server is running on port ${PORT}.`) 
})