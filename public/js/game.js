console.log("Game.js is running")

const series = sessionStorage.getItem("selectedSeries")
const gameMode = sessionStorage.getItem("gameMode")
const characterContainer = document.querySelector(".characters")
const backHome = document.getElementById("back-home")
const myCharacterImage = document.querySelector(".my-character img")
const myCharacterName = document.getElementById("my-character-name")
const gameInteraction = document.querySelector(".game-interaction")
const gameContent = document.querySelector(".game-content")
const gameCode = sessionStorage.getItem("gameCode")
const gameCodeDisplay = document.getElementById("game-code")
const playerNumber = sessionStorage.getItem("playerNumber")

// Creates cards for every character and select my character
function loadCharacters(series, mysteryCharacter) {
    fetch(`/data/${series}.json`)
        .then(response => response.json())
            .then(characters => {
                characters.forEach(character => {
                    const card = document.createElement("div")
                    card.classList.add("profile-card")

                    const cardInner = document.createElement("div")
                    cardInner.classList.add("card-inner")
                    card.appendChild(cardInner)

                    const frontFace = document.createElement("div")
                    frontFace.classList.add("front-face")
                    cardInner.appendChild(frontFace)

                    const frontImg = document.createElement("img")
                    frontImg.src = character.image
                    frontImg.alt = character.name
                    frontFace.appendChild(frontImg)

                    const backFace = document.createElement("div")
                    backFace.classList.add("back-face")
                    cardInner.appendChild(backFace)

                    const backImg = document.createElement("img")
                    backImg.src = `/images/${series}/card-back.jpeg`
                    backImg.alt = "Card back"
                    backFace.appendChild(backImg)

                    const name = document.createElement("p")
                    name.textContent = character.name
                    card.appendChild(name)

                    characterContainer.append(card)

                    // If a character card is clicked, it toggles its elimnated class
                    card.addEventListener("click", () => {
                        card.classList.toggle("eliminated")
                    })
                })
                if (gameMode === "offline") {
                    const characterIndex = Math.floor(Math.random() * characters.length)
                    const mysteryCharacter = characters[characterIndex]

                    myCharacterImage.src = mysteryCharacter.image
                    myCharacterName.textContent = mysteryCharacter.name
                }
                else {
                    myCharacterImage.src = mysteryCharacter.image
                    myCharacterName.textContent = mysteryCharacter.name
                }
            })
}

// When clicked takes user back to homepage
backHome.addEventListener("click", () => {
    window.location.href = "index.html"
})

if (gameMode === "offline") {
    gameInteraction.style.display = "none"
    gameContent.classList.add("offline-mode")
    gameCodeDisplay.hidden = true
    loadCharacters(series)
}
// Display game code at top of page
else if (gameMode === "online") {
    gameCodeDisplay.textContent = `Game Code: ${gameCode}`

    fetch(`/game/${gameCode}`)
        .then(response => response.json())
            .then(data => { 
                const playerIndex = Number(playerNumber) - 1
                const mysteryCharacter = data.players[playerIndex].mysteryCharacter
                loadCharacters(data.series, mysteryCharacter)
                console.log(mysteryCharacter)
            })
}