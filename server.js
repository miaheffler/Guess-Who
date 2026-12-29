const express = require("express")
const app = express()
const PORT = 3000

app.use(express.static("public"))
app.use(`/data`, express.static("data"))

app.listen(PORT, () => {
   console.log(`Server is running on port ${PORT}.`) 
})