const createGameButton = document.getElementById("create-game")
const seriesSelect = document.getElementById("series-select")
const offlineButton = document.getElementById("offline")
const onlineButton = document.getElementById("online")
const joinButton = document.getElementById("join-game")
const joinCodeInput = document.getElementById("join-code")
const joinDivider = document.querySelector(".join-divider")

// Handles selecting offline gamemode
offlineButton.addEventListener("click", () => {
    sessionStorage.setItem("gameMode", "offline")
    createGameButton.disabled = false
    offlineButton.classList.add("selected")
    onlineButton.classList.remove("selected")
    joinButton.style.display = "none"
    joinCodeInput.style.display = "none"
    joinDivider.style.display = "none"
})

// Handles selecting online gamemode
onlineButton.addEventListener("click", () => {
    sessionStorage.setItem("gameMode", "online")
    createGameButton.disabled = false
    onlineButton.classList.add("selected")
    offlineButton.classList.remove("selected")
    joinButton.style.display = "block"
    joinCodeInput.style.display = "block"
    joinDivider.style.display = "block" 
})

// Handles creating a new game
createGameButton.addEventListener("click", () => {
    sessionStorage.setItem("selectedSeries", seriesSelect.value)
    const gameMode = sessionStorage.getItem("gameMode")

    if (gameMode === "offline") {
        window.location.href = "game.html"
    }
    else if (gameMode === "online") {
        console.log("Creating an online game.")
        fetch("/create-game", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                series: sessionStorage.getItem("selectedSeries")
            })
        })
            .then(response => response.json())
                .then(data => {
                    sessionStorage.setItem("gameCode", data.gameCode)
                    sessionStorage.setItem("playerNumber", "1")
                    window.location.href = "game.html"
                })
    } 
})

// Handles joining an existing game
joinButton.addEventListener("click", () => {
    const gameCode = joinCodeInput.value

    if (gameCode === "") {
        alert("Please enter a game code!")
        return 
    }

    fetch(`/join-game/${gameCode}`)
        .then(response => response.json())
            .then(data => {
                if (data.success === true) {
                    sessionStorage.setItem("gameCode", gameCode)
                    sessionStorage.setItem("playerNumber", '2')
                    window.location.href = "game.html"
                }
                else {
                    alert(data.message)
                }
            })
})