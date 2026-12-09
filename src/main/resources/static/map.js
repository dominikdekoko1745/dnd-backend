const roomCode = "ABC123"

const client = new StompJs.Client({
    brokerURL: "ws://26.69.22.193:8080/ws",

    onConnect: () => {
        console.log("Подключение!")

        client.subscribe(`/topic/lobby/${roomCode}/result`, (message) => {
            const result = JSON.parse(message.body)
            console.log(result)
            DeisResultPlace.textContent = "Результат: "+ result.total
            DeisFormul.textContent  = "Формула:" + result.formula
        })
        client.subscribe(``, (message) => {
            const users = JSON.parse(message.body)
            console.log(users)

        })
        client.subscribe(`/topic/lobby/${roomCode}/chat`, (message) => {
            const result = JSON.parse(message.body)
            let chatAnother = document.createElement("p")
            chatAnother.textContent = result.sender + ": " + result.text
            notesPlace1.appendChild(chatAnother)
            if (user === 1) {
                chatAnother.style.color = "red"
            } else if (user === 2) {
                chatAnother.style.color = "green"
            } else if (user === 3) {
                chatAnother.style.color = "yellow"
            } else if (user === 4) {
                chatAnother.style.color = "blue"
            }
        })
    }
    })

client.activate();

// client.publish({
//     destination: ``,
//     body : JSON.stringify({
//
//     })
// })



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

let fourTab =  document.getElementById("fourTab")
let fourTabMenu = document.getElementById("fourTabMenu")
let fourTabMain = document.getElementById("fourTabMain")
let notesPlace1 = document.querySelector(".notesPlace1")
let four_chatINP = document.getElementById("four_chatINP")

let firstTabMenuFirstP = document.getElementById("firstTabMenuFirstP")
let firstTabMenuSecondP = document.getElementById("firstTabMenuSecondP")
let firstTabMenuThirdP = document.getElementById("firstTabMenuThirdP")

let firstTabMenuFirstPPlace = document.querySelector(".firstTabMenuFirstPPlace")

let choiceDeis = document.getElementById("choiceDeis")
let deisesPlace = document.getElementById("deisesPlace")
let deisesALL_btn = document.getElementById("deisesALL_btn")
let modif = document.getElementById("modif")
let kolvo = document.querySelector(".kolvo")
let DeisResultPlace = document.getElementById("DeisResultPlace")
let DeisFormul = document.getElementById("DeisFormul")

let third3TabMenuNotes = document.getElementById("third3TabMenuNotes")
let third2TabMenuNotes = document.getElementById("third2TabMenuNotes")
let thirdTabMenuNotes = document.getElementById("thirdTabMenuNotes")
let noteBtnfirst = document.getElementById("noteBtnfirst")
let noteBtnsecond = document.getElementById("noteBtnsecond")
let noteBtnthird = document.getElementById("noteBtnthird")


let thirdTabMenuFirstNote_input = document.getElementById("thirdTabMenuFirstNote_input")
let thirdTabMenuSecondNote_input = document.getElementById("thirdTabMenuSecondNote_input")
let thirdTabMenuThirdNote_input = document.getElementById("thirdTabMenuThirdNote_input")
let thirdTabMenuFourNote_input = document.getElementById("thirdTabMenuFourNote_input")
let thirdTabMenuFiveNote_input = document.getElementById("thirdTabMenuFiveNote_input")
let thirdTabMenuSixNote_input = document.getElementById("thirdTabMenuSixNote_input")



let thirdTabMenuFirstNote_btn = document.getElementById("thirdTabMenuFirstNote_btn")
let thirdTabMenuSecondNote_btn = document.getElementById("thirdTabMenuSecondNote_btn")
let thirdTabMenuThirdNote_btn = document.getElementById("thirdTabMenuThirdNote_btn")
let thirdTabMenuFourNote_btn = document.getElementById("thirdTabMenuFourNote_btn")
let thirdTabMenuFiveNote_btn = document.getElementById("thirdTabMenuFiveNote_btn")
let thirdTabMenuSixNote_btn = document.getElementById("thirdTabMenuSixNote_btn")

let firstNotesPlace_note = document.getElementById("firstNotesPlace_note")
let secondNotesPlace_note = document.getElementById("secondNotesPlace_note")
let thirdNotesPlace_note = document.getElementById("thirdNotesPlace_note")
let fourNotesPlace_note = document.getElementById("fourNotesPlace_note")
let fiveNotesPlace_note = document.getElementById("fiveNotesPlace_note")
let sixNotesPlace_note = document.getElementById("sixNotesPlace_note")

let d4BTN = document.getElementById("d4BTN")
let d6BTN = document.getElementById("d6BTN")
let d8BTN = document.getElementById("d8BTN")
let d10BTN = document.getElementById("d10BTN")
let d12BTN = document.getElementById("d12BTN")
let d20BTN = document.getElementById("d20BTN")
let d100BTN = document.getElementById("d100BTN")


let dicePeremenaya
console.log(dicePeremenaya)
d4BTN.addEventListener("click", function (event) {
    event.preventDefault()
    choiceDeis.textContent = "d4"
    deisesPlace.classList.remove("active")
    dicePeremenaya = 4
})
d6BTN.addEventListener("click", function (event) {
    event.preventDefault()
    choiceDeis.textContent = "d6"
    deisesPlace.classList.remove("active")
    dicePeremenaya = 6
})
d8BTN.addEventListener("click", function (event) {
    event.preventDefault()
    choiceDeis.textContent = "d8"
    deisesPlace.classList.remove("active")
    dicePeremenaya = 8
})
d10BTN.addEventListener("click", function (event) {
    event.preventDefault()
    choiceDeis.textContent = "d10"
    deisesPlace.classList.remove("active")
    dicePeremenaya = 10
})
d12BTN.addEventListener("click", function (event) {
    event.preventDefault()
    choiceDeis.textContent = "d12"
    deisesPlace.classList.remove("active")
    dicePeremenaya = 12
})
d20BTN.addEventListener("click", function (event) {
    event.preventDefault()
    choiceDeis.textContent = "d20"
    deisesPlace.classList.remove("active")
    dicePeremenaya = 20
})
d100BTN.addEventListener("click", function (event) {
    event.preventDefault()
    choiceDeis.textContent = "d100"
    deisesPlace.classList.remove("active")
    dicePeremenaya = 100
})

let modifPeremanaya = 0
modif.addEventListener("change", function (){
    if (modif.value === "" ){
        modif.value = 0
    }
    modifPeremanaya = modif.value
})

let kolvoPeremanaya = 1
kolvo.addEventListener("change", function (){
    if (kolvo.value < 1 ){
        kolvo.value = 1
    }else if (kolvo.value > 100) {
        kolvo.value = 100
    }
    kolvoPeremanaya= kolvo.value
})



deisesALL_btn.addEventListener("click", function (event) {
    event.preventDefault();

    if (!client.connected) {
        console.log("Нет подключения к серверу!");
        return;
    }

    if (dicePeremenaya === undefined) {
        console.log("Выбери кубик!");
        return;
    }

    client.publish({
        destination: `/app/lobby/${roomCode}/roll`,
        body: JSON.stringify({
            senderName: "Kuba",
            count: Number(kolvoPeremanaya),
            sides: Number(dicePeremenaya),
            modifier: Number(modifPeremanaya)
        })
    });
})


four_chatINP.addEventListener("keydown", function (event) {
    if (event.key === "Enter" && four_chatINP.value !== ""){
        client.publish({
            destination: `/app/lobby/${roomCode}/chat`,
            body: JSON.stringify({
                sender: "Kuba",
                text: four_chatINP.value
            })
        })
        four_chatINP.value = ""
    }

})



const user = 2
if (user === 1) {

    fourTabMenu.style.borderColor = "red"
    fourTab.style.backgroundColor = "red"
    thirdTab.style.backgroundColor = "red"
    thirdTabMenu.style.borderColor = "red"
    firstTab.style.backgroundColor = "red"
    thirdTabMain.style.borderColor = "red"
    deisesPlace.style.borderColor = "red"
    thirdTabMenuNotes.style.borderColor = "red"
    third2TabMenuNotes.style.borderColor = "red"
    third3TabMenuNotes.style.borderColor = "red"
    firstTabMenu.style.borderColor = "red"
    firstTabMenuFirstPPlace.style.borderColor = "red"
    secondTab.style.backgroundColor = "red"
    secondTabMenu.style.borderColor = "red"
} else if (user === 2){
    fourTabMenu.style.borderColor = "green"
    fourTab.style.backgroundColor = "green"
    thirdTab.style.backgroundColor = "green"
    thirdTabMenu.style.borderColor = "green"
    firstTab.style.backgroundColor = "green"
    thirdTabMain.style.borderColor = "green"
    deisesPlace.style.borderColor = "green"
    firstTabMenu.style.borderColor = "green"
    thirdTabMenuNotes.style.borderColor = "green"
    third2TabMenuNotes.style.borderColor = "green"
    third3TabMenuNotes.style.borderColor = "green"
    firstTabMenuFirstPPlace.style.borderColor = "green"
    secondTab.style.backgroundColor = "green"
    secondTabMenu.style.borderColor = "green"
} else if (user === 3 ){
    fourTabMenu.style.borderColor = "yellow"
    fourTab.style.backgroundColor = "yellow"
    thirdTab.style.backgroundColor = "yellow"
    thirdTabMenu.style.borderColor = "yellow"
    firstTab.style.backgroundColor = "yellow"
    thirdTabMain.style.borderColor = "yellow"
    deisesPlace.style.borderColor = "yellow"
    firstTabMenu.style.borderColor = "yellow"
    thirdTabMenuNotes.style.borderColor = "yellow"
    third2TabMenuNotes.style.borderColor = "yellow"
    third3TabMenuNotes.style.borderColor = "yellow"
    firstTabMenuFirstPPlace.style.borderColor = "yellow"
    secondTab.style.backgroundColor = "yellow"
    secondTabMenu.style.borderColor = "yellow"
} else if (user === 4 ) {
    fourTabMenu.style.borderColor = "blue"
    fourTab.style.backgroundColor = "blue"
    thirdTab.style.backgroundColor = "blue"
    thirdTabMenu.style.borderColor = "blue"
    firstTab.style.backgroundColor = "blue"
    thirdTabMain.style.borderColor = "blue"
    deisesPlace.style.borderColor = "blue"
    firstTabMenu.style.borderColor = "blue"
    thirdTabMenuNotes.style.borderColor = "blue"
    third2TabMenuNotes.style.borderColor = "blue"
    third3TabMenuNotes.style.borderColor = "blue"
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
    fourTabMain.classList.remove("active")
    fourTabMenu.classList.remove("active")
    firstTabMenu.classList.toggle("active")
    firstTabMain.classList.toggle("active")
        secondTabMenu.classList.remove("active")
        secondTabMain.classList.remove("active")
        thirdTabMenu.classList.remove("active")
        thirdTabMain.classList.remove("active")
    deisesPlace.classList.remove("active")
    thirdTabMenuNotes.classList.remove("active")
    third2TabMenuNotes.classList.remove("active")
    third3TabMenuNotes.classList.remove("active")
})
secondTab.addEventListener("click", function (event) {
    event.preventDefault()
    fourTabMain.classList.remove("active")
    fourTabMenu.classList.remove("active")
    secondTabMenu.classList.toggle("active")
    secondTabMain.classList.toggle("active")
        firstTabMenu.classList.remove("active")
        firstTabMain.classList.remove("active")
        thirdTabMenu.classList.remove("active")
        thirdTabMain.classList.remove("active")
    firstTabMenuFirstPPlace.classList.remove("active")
    thirdTabMenuNotes.classList.remove("active")
    third2TabMenuNotes.classList.remove("active")
    third3TabMenuNotes.classList.remove("active")
})

thirdTab.addEventListener("click", function (event) {
    event.preventDefault()
    thirdTabMenu.classList.toggle("active")
    thirdTabMain.classList.toggle("active")
    fourTabMain.classList.remove("active")
    fourTabMenu.classList.remove("active")
        firstTabMenu.classList.remove("active")
        firstTabMain.classList.remove("active")
        secondTabMenu.classList.remove("active")
        secondTabMain.classList.remove("active")
    firstTabMenuFirstPPlace.classList.remove("active")
    deisesPlace.classList.remove("active")
})

fourTab.addEventListener("click", function (event) {
    event.preventDefault()
    fourTabMain.classList.toggle("active")
    fourTabMenu.classList.toggle("active")
    thirdTabMenu.classList.remove("active")
    thirdTabMain.classList.remove("active")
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
    firstTabMenuFirstPPlace.classList.remove("active")

})
firstTabMenuThirdP.addEventListener("click", function (event) {
    event.preventDefault()
    firstTabMenuFirstPPlace.classList.remove("active")
})



choiceDeis.addEventListener("click",function (event){
    event.preventDefault()
    deisesPlace.classList.toggle("active")
})



// кнокпикккк для вызова заметок
noteBtnfirst.addEventListener("click", function (event){
    event.preventDefault()
    thirdTabMenuNotes.classList.toggle("active")
    third2TabMenuNotes.classList.remove("active")
    third3TabMenuNotes.classList.remove("active")
})


noteBtnsecond.addEventListener("click", function (event) {
    event.preventDefault()
    third2TabMenuNotes.classList.toggle("active")
    thirdTabMenuNotes.classList.remove("active")
    third3TabMenuNotes.classList.remove("active")
})




noteBtnthird.addEventListener("click", function (event) {
    event.preventDefault()
    third3TabMenuNotes.classList.toggle("active")
    third2TabMenuNotes.classList.remove("active")
    thirdTabMenuNotes.classList.remove("active")
})


// ЗАметкиииииииииииииииииииииииииии
thirdTabMenuFirstNote_btn.addEventListener("click" ,function(event){
    event.preventDefault()
    let new_p = document.createElement("p")
    new_p.textContent = thirdTabMenuFirstNote_input.value
    firstNotesPlace_note.appendChild(new_p)
    thirdTabMenuFirstNote_input.value = ""
    new_p.addEventListener("dblclick", function (event) {
        event.preventDefault()
        new_p.remove()
    })
})

thirdTabMenuSecondNote_btn.addEventListener("click" ,function(event){
    event.preventDefault()
    let new_p = document.createElement("p")
    new_p.textContent = thirdTabMenuSecondNote_input.value
    secondNotesPlace_note.appendChild(new_p)
    thirdTabMenuSecondNote_input.value = ""
    new_p.addEventListener("dblclick", function (event) {
        event.preventDefault()
        new_p.remove()
    })
})

thirdTabMenuThirdNote_btn.addEventListener("click", function (event) {
    event.preventDefault()
    let new_p = document.createElement("p")
    new_p.textContent = thirdTabMenuThirdNote_input.value
    thirdNotesPlace_note.appendChild(new_p)
    thirdTabMenuThirdNote_input.value = ""
    new_p.addEventListener("dblclick", function (event) {
        event.preventDefault()
        new_p.remove()
    })
})

thirdTabMenuFourNote_btn.addEventListener("click", function (event) {
    event.preventDefault()
    let new_p = document.createElement("p")
    new_p.textContent = thirdTabMenuFourNote_input.value
    fourNotesPlace_note.appendChild(new_p)
    thirdTabMenuFourNote_input.value = ""
    new_p.addEventListener("dblclick", function (event) {
        event.preventDefault()
        new_p.remove()
    })
})


thirdTabMenuFiveNote_btn.addEventListener("click", function (event) {
    event.preventDefault()
    let new_p = document.createElement("p")
    new_p.textContent = thirdTabMenuFiveNote_input.value
    fiveNotesPlace_note.appendChild(new_p)
    thirdTabMenuFiveNote_input.value = ""
    new_p.addEventListener("dblclick", function (event) {
        event.preventDefault()
        new_p.remove()
    })
})

thirdTabMenuSixNote_btn.addEventListener("click", function (event) {
    event.preventDefault()
    let new_p = document.createElement("p")
    new_p.textContent = thirdTabMenuSixNote_input.value
    sixNotesPlace_note.appendChild(new_p)
    thirdTabMenuSixNote_input.value = ""
    new_p.addEventListener("dblclick", function (event) {
        event.preventDefault()
        new_p.remove()
    })
})