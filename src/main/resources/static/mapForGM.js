let player1 = document.getElementById("player1")
let map = document.querySelector(".map")
let player2 = document.getElementById("player2")
let player3 = document.getElementById("player3")
let player4 = document.getElementById("player4")

let firstTab =  document.getElementById("firstTab")
let firstTabMenu = document.getElementById("firstTabMenu")
let firstTabMain = document.getElementById("firstTabMain")

let firstTabMenuFirstP = document.getElementById("firstTabMenuFirstP")
let firstTabMenuSecondP = document.getElementById("firstTabMenuSecondP")
let firstTabMenuThirdP = document.getElementById("firstTabMenuThirdP")

let firstTabMenuFirstPPlace = document.querySelector(".firstTabMenuFirstPPlace")

let user = 2

if (user === 1) {
    firstTab.style.backgroundColor = "red"
    firstTabMenu.style.borderColor = "red"
    firstTabMenuFirstPPlace.style.borderColor = "red"
} else if (user === 2){
    firstTab.style.backgroundColor = "green"
    firstTabMenu.style.borderColor = "green"
    firstTabMenuFirstPPlace.style.borderColor = "green"
} else if (user === 3 ){
    firstTab.style.backgroundColor = "yellow"
    firstTabMenu.style.borderColor = "yellow"
    firstTabMenuFirstPPlace.style.borderColor = "yellow"
} else if (user === 4 ) {
    firstTab.style.backgroundColor = "blue"
    firstTabMenu.style.borderColor = "blue"
    firstTabMenuFirstPPlace.style.borderColor = "blue"
}


if (user === 1) {

    let isDragging = false;

    let rect = map.getBoundingClientRect()

    player1.addEventListener("pointerdown", () => {
        isDragging = true
    })
    document.addEventListener("pointermove", (event) => {
        if (isDragging) {
            player1.style.left = (event.clientX - rect.left) + "px";
            player1.style.top = (event.clientY - rect.top) + "px";
        }
    })
    document.addEventListener("pointerup", () => {
        isDragging = false
    })


} else if (user === 2) {
    let isDragging2 = false;
    let rect2 = map.getBoundingClientRect()

    player2.addEventListener("pointerdown", () => {
        isDragging2 = true
    })

    document.addEventListener("pointermove", (event) => {
        if (isDragging2) {
            player2.style.left = (event.clientX - rect2.left) + "px";
            player2.style.top = (event.clientY - rect2.top) + "px";
        }
    })

    document.addEventListener("pointerup", () => {
        isDragging2 = false
    })

} else if (user === 3){
    let isDragging3 = false;

    let rect3 = map.getBoundingClientRect()

    player3.addEventListener("pointerdown", () => {
        isDragging3 = true
    })

    document.addEventListener("pointermove", (event) => {
        if (isDragging3) {
            player3.style.left = (event.clientX - rect3.left) + "px";
            player3.style.top = (event.clientY - rect3.top) + "px";
        }
    })

    document.addEventListener("pointerup", () => {
        isDragging3 = false
    })
} else if (user === 4){
    let isDragging4 = false;

    let rect4 = map.getBoundingClientRect()

    player4.addEventListener("pointerdown", () => {
        isDragging4 = true
    })

    document.addEventListener("pointermove", (event) => {
        if (isDragging4) {
            player4.style.left = (event.clientX - rect4.left) + "px";
            player4.style.top = (event.clientY - rect4.top) + "px";
        }
    })

    document.addEventListener("pointerup", () => {
        isDragging4 = false
    })
}



firstTab.addEventListener("click", function (event) {
    event.preventDefault()
    firstTabMenu.classList.toggle("active")
    firstTabMain.classList.toggle("active")
})



firstTabMenuFirstP.addEventListener("click", function (event) {
    event.preventDefault()
    firstTabMenuFirstPPlace.classList.toggle("active")
})

firstTabMenuSecondP.addEventListener("click", function (event) {
    event.preventDefault()
    if (firstTabMenuFirstPPlace.classList.contains("active")) {
        firstTabMenuFirstPPlace.classList.toggle("active")
    } else {

}
})
firstTabMenuThirdP.addEventListener("click", function (event) {
    event.preventDefault()

})


