const express = require("express")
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

function createGame(series) {
   const gameCode = generateGameCode()
   activeGames[gameCode] = {
      series,
      players: []
   }

   return gameCode
}

app.post("/create-game", (req, res) => {
   const series = req.body.series
   const gameCode = createGame(series)
   res.json({gameCode})
})

app.listen(PORT, () => {
   console.log(`Server is running on port ${PORT}.`) 
})