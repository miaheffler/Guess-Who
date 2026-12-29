console.log("Game.js is running")

const series = sessionStorage.getItem("selectedSeries")
const characterContainer = document.querySelector(".characters")
const backHome = document.getElementById("back-home")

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
        })

backHome.addEventListener("click", () => {
    window.location.href = "index.html"
})