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
const questionHistory = document.getElementById("question-history")
const questionInput = document.getElementById("question-input")
const submitQuestionButton = document.getElementById("submit-question-button")
const guessedCharacter = document.getElementById("guessed-character")
const guessButton = document.getElementById("guess-button")
const guessMessage = document.getElementById("guess-message")
const turnMessage = document.getElementById("turn-message")
const questionErrorMessage = document.getElementById("question-error-message")

// Creates cards for every character and selects user's character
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

// Updates display for offline gamemode
if (gameMode === "offline") {
    gameInteraction.style.display = "none"
    gameContent.classList.add("offline-mode")
    gameCodeDisplay.hidden = true
    loadCharacters(series)
}
// Updates display for online gamemode
else if (gameMode === "online") {
    gameCodeDisplay.textContent = `Game Code: ${gameCode}`

    fetch(`/game/${gameCode}`)
        .then(response => response.json())
            .then(data => { 
                const playerIndex = Number(playerNumber) - 1
                const mysteryCharacter = data.players[playerIndex].mysteryCharacter
                loadCharacters(data.series, mysteryCharacter)
                displayQuestions(data.questions)
            })

    setInterval(() => {
        fetch(`/game/${gameCode}`)
            .then(response => response.json())
                .then(data => {
                    displayQuestions(data.questions)
                    if (data.gameOver === true) {
                        turnMessage.textContent = `Game Over! Player ${data.winner} wins!`

                        questionInput.disabled = true
                        submitQuestionButton.disabled = true
                        guessedCharacter.disabled = true
                        guessButton.disabled = true
                    }
                    else if (data.players.length < 2) {
                        turnMessage.textContent = "Waiting for Player 2 to join..."

                        questionInput.disabled = true
                        submitQuestionButton.disabled = true
                        guessedCharacter.disabled = true
                        guessMessage.disabled = true
                    }
                    else if (data.currentTurn === Number(playerNumber)) {
                        turnMessage.textContent = "Your turn!"

                        questionInput.disabled = false
                        submitQuestionButton.disabled = false
                        guessedCharacter.disabled = false
                        guessButton.disabled = false 
                    }
                    else {
                        turnMessage.textContent = `Waiting for Player ${data.currentTurn}...`

                        questionInput.disabled = true
                        submitQuestionButton.disabled = true
                        guessedCharacter.disabled = true
                        guessButton.disabled = true 
                    }
                })
    }, 1000)
}

// Displays the questions and answers in the question history
function displayQuestions(questions) {
    questionHistory.innerHTML = ""

    questions.forEach((question, index) => {
        const questionDiv = document.createElement("div")
        const playerNumbertext = document.createElement("p")
        const questionText = document.createElement("p")

        questionDiv.classList.add("question-entry")
        playerNumbertext.classList.add("player-label")
        questionText.classList.add("question-label")

        playerNumbertext.textContent = `Player ${question.playerNumber}:`
        questionText.textContent = question.question

        questionDiv.append(playerNumbertext)
        questionDiv.append(questionText)

        const isMyQuestion = question.playerNumber === Number(playerNumber)

        if (question.answer === null && isMyQuestion === true) {
            const answerLabel = document.createElement("span")
            const answerText = document.createElement("span")

            answerLabel.textContent = "Answer: "
            answerLabel.classList.add("answer-label")
            answerText.textContent = "Waiting for response..."

            questionDiv.append(answerLabel, answerText)
        }
        else if (question.answer === null && isMyQuestion === false) {
            const yesButton = document.createElement("button")
            yesButton.textContent = "Yes"
            questionDiv.appendChild(yesButton)

            const noButton = document.createElement("button")
            noButton.textContent = "No"
            questionDiv.appendChild(noButton)

            yesButton.addEventListener("click", () => {
                fetch("/game/answer", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        gameCode,
                        playerNumber: Number(playerNumber),
                        questionIndex: index,
                        answer: "Yes"
                    })
                })
            })

            noButton.addEventListener("click", () => {
                fetch("/game/answer", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        gameCode,
                        playerNumber: Number(playerNumber),
                        questionIndex: index,
                        answer: "No"
                    })
                })
            })
        }
        else {
            const answerLabel = document.createElement("span")
            const answerText = document.createElement("span")

            answerLabel.textContent = "Answer: "
            answerLabel.classList.add("answer-label")
            answerText.textContent = question.answer

            questionDiv.append(answerLabel, answerText)
        }

        questionHistory.appendChild(questionDiv)
    })
}

// Takes user back to the homepage
backHome.addEventListener("click", () => {
    window.location.href = "index.html"
})

// Handles submitting a question to the server
submitQuestionButton.addEventListener("click", () => {
    const question = questionInput.value

    if (question === "") {
        return
    }

    fetch('/game/questions', {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            gameCode,
            playerNumber: Number(playerNumber),
            question
        })
    })
        .then(response => response.json())
            .then(data => {
                if (data.success === true) {
                    questionInput.value = ""
                    questionErrorMessage.textContent = ""
                }
                else {
                    questionErrorMessage.textContent = data.message
                }
            })
})

// Handles submitting a guess to the server and determining if its right or wrong
guessButton.addEventListener("click", () => {
    const guess = guessedCharacter.value

    if (guess === "") {
        return
    }

    fetch("/game/guess", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            gameCode,
            playerNumber: Number(playerNumber),
            guess
        })
    })
        .then(response => response.json())
            .then(data => {
                if (data.success === true && data.correct === true) {
                    guessMessage.textContent = "Your guess was correct. You win!"
                }
                else if (data.success === true && data.correct === false) {
                    guessMessage.textContent = "Your guess was wrong. Try again."
                }
                else if (data.success === false) {
                    guessMessage.textContent = data.message
                }
            })
})