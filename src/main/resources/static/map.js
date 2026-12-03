let player1 = document.getElementById("player1")
let map = document.querySelector(".map")
let player2 = document.getElementById("player2")
let player3 = document.getElementById("player3")
let player4 = document.getElementById("player4")

let firstTab =  document.getElementById("firstTab")
let firstTabMenu = document.getElementById("firstTabMenu")
let firstTabMain = document.getElementById("firstTabMain")

let secondTab =  document.getElementById("secondTab")
let secondTabMenu = document.getElementById("secondTabMenu")
let secondTabMain = document.getElementById("secondTabMain")

let thirdTab =  document.getElementById("thirdTab")
let thirdTabMenu = document.getElementById("thirdTabMenu")
let thirdTabMain = document.getElementById("thirdTabMain")

let firstTabMenuFirstP = document.getElementById("firstTabMenuFirstP")
let firstTabMenuSecondP = document.getElementById("firstTabMenuSecondP")
let firstTabMenuThirdP = document.getElementById("firstTabMenuThirdP")

let firstTabMenuFirstPPlace = document.querySelector(".firstTabMenuFirstPPlace")

let choiceDeis = document.getElementById("choiceDeis")
let deisesPlace = document.getElementById("deisesPlace")

let thirdTabMenuNotes = document.getElementById("thirdTabMenuNotes")
let noteBtnfirst = document.getElementById("noteBtnfirst")


let user = 2

if (user === 1) {
    thirdTab.style.backgroundColor = "red"
    thirdTabMenu.style.borderColor = "red"
    firstTab.style.backgroundColor = "red"
    thirdTabMain.style.borderColor = "red"
    deisesPlace.style.borderColor = "red"
    thirdTabMenuNotes.style.borderColor = "red"
    firstTabMenu.style.borderColor = "red"
    firstTabMenuFirstPPlace.style.borderColor = "red"
    secondTab.style.backgroundColor = "red"
    secondTabMenu.style.borderColor = "red"

} else if (user === 2){
    thirdTab.style.backgroundColor = "green"
    thirdTabMenu.style.borderColor = "green"
    firstTab.style.backgroundColor = "green"
    thirdTabMain.style.borderColor = "green"
    deisesPlace.style.borderColor = "green"
    firstTabMenu.style.borderColor = "green"
    thirdTabMenuNotes.style.borderColor = "green"
    firstTabMenuFirstPPlace.style.borderColor = "green"
    secondTab.style.backgroundColor = "green"
    secondTabMenu.style.borderColor = "green"
} else if (user === 3 ){
    thirdTab.style.backgroundColor = "yellow"
    thirdTabMenu.style.borderColor = "yellow"
    firstTab.style.backgroundColor = "yellow"
    thirdTabMain.style.borderColor = "yellow"
    deisesPlace.style.borderColor = "yellow"
    firstTabMenu.style.borderColor = "yellow"
    thirdTabMenuNotes.style.borderColor = "yellow"
    firstTabMenuFirstPPlace.style.borderColor = "yellow"
    secondTab.style.backgroundColor = "yellow"
    secondTabMenu.style.borderColor = "yellow"

} else if (user === 4 ) {
    thirdTab.style.backgroundColor = "blue"
    thirdTabMenu.style.borderColor = "blue"
    firstTab.style.backgroundColor = "blue"
    thirdTabMain.style.borderColor = "blue"
    deisesPlace.style.borderColor = "blue"
    firstTabMenu.style.borderColor = "blue"
    thirdTabMenuNotes.style.borderColor = "blue"
    firstTabMenuFirstPPlace.style.borderColor = "blue"
    secondTab.style.backgroundColor = "blue"
    secondTabMenu.style.borderColor = "blue"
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
        secondTabMenu.classList.remove("active")
        secondTabMain.classList.remove("active")
        thirdTabMenu.classList.remove("active")
        thirdTabMain.classList.remove("active")
    deisesPlace.classList.remove("active")
})
secondTab.addEventListener("click", function (event) {
    event.preventDefault()
    secondTabMenu.classList.toggle("active")
    secondTabMain.classList.toggle("active")
        firstTabMenu.classList.remove("active")
        firstTabMain.classList.remove("active")
        thirdTabMenu.classList.remove("active")
        thirdTabMain.classList.remove("active")
    firstTabMenuFirstPPlace.classList.remove("active")

})

thirdTab.addEventListener("click", function (event) {
    event.preventDefault()
    thirdTabMenu.classList.toggle("active")
    thirdTabMain.classList.toggle("active")
        firstTabMenu.classList.remove("active")
        firstTabMain.classList.remove("active")
        secondTabMenu.classList.remove("active")
        secondTabMain.classList.remove("active")
    firstTabMenuFirstPPlace.classList.remove("active")
    deisesPlace.classList.remove("active")
})




firstTabMenuFirstP.addEventListener("click", function (event) {
    event.preventDefault()
    firstTabMenuFirstPPlace.classList.toggle("active")
})

firstTabMenuSecondP.addEventListener("click", function (event) {
    event.preventDefault()


})
firstTabMenuThirdP.addEventListener("click", function (event) {
    event.preventDefault()

})



choiceDeis.addEventListener("click",function (event){
    event.preventDefault()
    deisesPlace.classList.toggle("active")
})

noteBtnfirst.addEventListener("click", function (event){
    event.preventDefault()
    thirdTabMenuNotes.classList.toggle("active")
})