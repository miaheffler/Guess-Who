const createGameButton = document.getElementById("create-game")
const seriesSelect = document.getElementById("series-select")
const offlineButton = document.getElementById("offline")
const onlineButton = document.getElementById("online")
const joinButton = document.getElementById("join-game")

offlineButton.addEventListener("click", () => {
    sessionStorage.setItem("gameMode", "offline")
    offlineButton.classList.add("selected")
    onlineButton.classList.remove("selected")
    joinButton.style.display = "none"
})

onlineButton.addEventListener("click", () => {
    sessionStorage.setItem("gameMode", "online")
    onlineButton.classList.add("selected")
    offlineButton.classList.remove("selected")
    joinButton.style.display = "block"
})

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
                    window.location.href = "game.html"
                })
    } 
})