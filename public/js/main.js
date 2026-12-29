const createGameButton = document.getElementById("create-game")
const seriesSelect = document.getElementById("series-select")

createGameButton.addEventListener("click", () => {
    sessionStorage.setItem("selectedSeries", seriesSelect.value)
    window.location.href = "game.html"
})