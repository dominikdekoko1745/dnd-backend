document.addEventListener("DOMContentLoaded", function() {


    let characterName = document.getElementById("characterName")
let characterNameForBD = characterName.value


let characterStory = document.getElementById("characterStory")
let characterStoryForBD = characterStory.value


let characterClass = document.getElementById("characterClass")
let characterClassForBD = characterClass.value


let characterRace = document.getElementById("characterRace")
let characterRaceForBD = characterRace.value


let characterSecondClass = document.getElementById("characterSecondClass")
let characterSecondClassForBD = characterSecondClass.value


let initiativeINP = document.getElementById("initiativeINP")
let initiativeINPForBD = initiativeINP.value


let speedINP = document.getElementById("speedINP")
let speedINPForBD = speedINP.value


let perceptionINP = document.getElementById("perceptionINP")
let perceptionINPForBD = perceptionINP.value


let stateINP = document.getElementById("stateINP")
let stateINPForBD = stateINP.value

let skillsANDabilities_inputForBD = []
let attackANDspell_inputForBD = []
let features_inputForBD = []
let AliceAndOrg_inputForBD = []
let goal_inputForBD = []
let additional_skills_inputForBD = []
let treasures_inputForBD = []


let characteristicINP =  document.getElementById("characteristicINP")
let characteristicINPFor = characteristicINP.value


let firstFLINP = document.getElementById("firstFLINP")
let firstFlINPForBD = firstFLINP.value

let secondFLINP = document.getElementById("secondFLINP")
    let secondFlINPForBD = secondFLINP.value

let thirdFLINP = document.getElementById("thirdFLINP")
    let thirdFlINPForBD = thirdFLINP.value


    let load_capacityINP = document.getElementById("load_capacityINP")
    let load_capacityINPForBD = firstFLINP.value

    let jumpVINP = document.getElementById("jumpVINP")
    let jumpVINPForBD = jumpVINP.value

    let jumpDINP = document.getElementById("jumpDINP")
    let jumpDINPForBD = jumpDINP.value

    let appearanceINPUTForBD = []
    let worldvieANDqualitiesINPForBD = []
    let equipmentINPForBD = []

    // Блоки для отображения информации об оружии
    let weaponNameList = document.getElementById("combat-plotsANDweapon_Name_note");
    let weaponBonusList = document.getElementById("bonus-difficult_note");
    let weaponDamageList = document.getElementById("damage_note");
    let weaponNotesList = document.getElementById("note_note");

    // Кнопка добавления оружия
    let addWeaponButton = document.getElementById("readyBAT");

    // Поля ввода информации об оружии
    let weaponNameInput = document.getElementById("combat-plotsANDweapon_Name_input");
    let weaponBonusInput = document.getElementById("bonus-difficult_input");
    let weaponDamageInput = document.getElementById("damage_input");
    let weaponNotesInput = document.getElementById("note_input");

    let combat_plotsANDweapon_Name_inputForBD = []
    let combat_plotsANDweapon_Bonus_inputForBD = []
    let combat_plotsANDweapon_Damage_inputForBD = []
    let combat_plotsANDweapon_Notes_inputForBD = []



    // Кнопка добавления заметки
    let addNoteButton = document.getElementById("readyBTN");

    // Блоки для заметок
    let notesContainer = document.getElementById("blocknote");
    let noteInput = document.getElementById("blocknote1");
    let notesList = document.getElementById("boxList");

    let SandA_BTN = document.getElementById("skillsANDabilities_BTN")

    let SandA_Input = document.getElementById("skillsANDabilities_input")

    let SandA_place = document.getElementById("skillsANDabilities_notePlace")

    let aANDs_BTN = document.getElementById("attackANDspell_BTN")
   
    let aANDs_note = document.getElementById("attackANDspell_note")

    let aANDs_INP = document.getElementById("attackANDspell_input")

    let F_BTN = document.getElementById("features_BTN")
   
    let F_note = document.getElementById("features_note")

    let F_INP = document.getElementById("features_input")

    let AliceAndOrg_BTN = document.getElementById("AliceAndOrg_BTN")
   
    let AliceAndOrg_note = document.getElementById("AliceAndOrg_note")

    let AliceAndOrg_INP = document.getElementById("AliceAndOrg_input")
    
    
    let goal_BTN = document.getElementById("goal_BTN")
   
    let goal_note = document.getElementById("goal_note")

    let goal_INP = document.getElementById("goal_input")

    let additional_skillsBTN = document.getElementById("additional_skills_BTN")
   
    let additional_skills_note = document.getElementById("additional_skills_note")

    let additional_skills_INP = document.getElementById("additional_skills_input")


    let treasures_BTN = document.getElementById("treasures_BTN")
   
    let treasures_note = document.getElementById("treasures_note")

    let treasures_INP = document.getElementById("treasures_input")
    
    let imageInput = document.getElementById("imageInput");
    let characterImage = document.getElementById("characterImage");


    let firstNote_input  = document.getElementById("firstNote_input")
    let secondNote_input  = document.getElementById("secondNote_input")
    let thirdNote_input  = document.getElementById("thirdNote_input")
    let fourNote_input  = document.getElementById("fourNote_input")
    let fiveNote_input =  document.getElementById("fiveNote_input")
    let sixNote_input =  document.getElementById("sixNote_input")

    let firstNote_BTN = document.getElementById("firstNote_BTN")
    let secondNote_BTN = document.getElementById("secondNote_BTN")
    let thirdNote_BTN = document.getElementById("thirdNote_BTN")
    let fourNote_BTN = document.getElementById("fourNote_BTN")
    let fiveNote_BTN = document.getElementById("fiveNote_BTN")
    let sixNote_BTN = document.getElementById("sixNote_BTN")

    let first_Note = document.getElementById("firstNote_note")
    let second_Note = document.getElementById("secondNote_note")
    let third_Note = document.getElementById("thirdNote_note")
    let four_Note = document.getElementById("fourNote_note")
    let five_Note = document.getElementById("fiveNote_note")
    let six_Note = document.getElementById("sixNote_note")




    let DexterityH2 = document.getElementById("DexterityH2")
    let DexterityValueInpa = document.getElementById("DexterityValueInp")


    let StrengthH2 = document.getElementById("StrengthH2")
    const StrengthValueInp = document.getElementById("StrengthValueInp")


    let equipment_input  = document.getElementById("equipment_input")
    let worldvieANDqualities_input  = document.getElementById("worldvieANDqualities_input")
    let appearance_input  = document.getElementById("appearance_input")


    let equipment_BTN = document.getElementById("equipment_BTN")
    let worldvieANDqualities_BTN = document.getElementById("worldvieANDqualities_BTN")
    let appearance_BTN = document.getElementById("appearance_BTN")


    let equipment_Note = document.getElementById("firstNote_note")
    let worldvieANDqualities_Note = document.getElementById("worldvieANDqualities_note")
    let appearance_Note = document.getElementById("appearance_note")


    let IntelligenceH2 = document.querySelector("#IntelligenceCircle h2")
    let IntelligenceValueInp = document.querySelector("#IntelligenceSquer input")

    let WisdomH2 = document.querySelector("#WisdomCircle h2")
    let WisdomValueInp = document.querySelector("#WisdomSquer input")

    let PhysiqueH2 = document.querySelector("#PhysiqueCircle h2")
    let PhysiqueValueInp = document.querySelector("#PhysiqueSquer input")

    let CharismaH2 = document.querySelector("#CharismaCircle h2")
    let CharismaValueInp = document.querySelector("#CharismaSquer input")

    const circlePlace1 = document.getElementById("buttonPLACE1")
    const circlePlace2 = document.getElementById("buttonPLACE2")
    const circlePlace3 = document.getElementById("buttonPLACE3")
    const circlePlace4 = document.getElementById("buttonPLACE4")
    const circlePlace5 = document.getElementById("buttonPLACE5")
    const circlePlace6 = document.getElementById("buttonPLACE6")
    const circlePlace7 = document.getElementById("buttonPLACE7")
    const circlePlace8 = document.getElementById("buttonPLACE8")
    const circlePlace9 = document.getElementById("buttonPLACE9")

    const plusBtn1 = document.getElementById("plusBtn1")
    const minusBtn1 = document.getElementById("minusBtn1")
    const plusBtn2 = document.getElementById("plusBtn2")
    const minusBtn2 = document.getElementById("minusBtn2")
    const plusBtn3 = document.getElementById("plusBtn3")
    const minusBtn3 = document.getElementById("minusBtn3")
    const plusBtn4 = document.getElementById("plusBtn4")
    const minusBtn4 = document.getElementById("minusBtn4")
    const plusBtn5 = document.getElementById("plusBtn5")
    const minusBtn5 = document.getElementById("minusBtn5")
    const plusBtn6 = document.getElementById("plusBtn6")
    const minusBtn6 = document.getElementById("minusBtn6")
    const plusBtn7 = document.getElementById("plusBtn7")
    const minusBtn7 = document.getElementById("minusBtn7")
    const plusBtn8 = document.getElementById("plusBtn8")
    const minusBtn8 = document.getElementById("minusBtn8")
    const plusBtn9 = document.getElementById("plusBtn9")
    const minusBtn9 = document.getElementById("minusBtn9")

plusBtn1.addEventListener("click", function (event){
    event.preventDefault()
    const Pbtn1 = document.createElement("button")
    if (circlePlace1.children.length < 6 ) {
        Pbtn1.classList.add("CiclesB")
        circlePlace1.appendChild(Pbtn1)
        }



    Pbtn1.addEventListener("click", function (){
        Pbtn1.classList.toggle("blackCircle")
    })
})
    minusBtn1.addEventListener("click",function (event){
        event.preventDefault()
        const lastChild = circlePlace1.lastElementChild
        lastChild.remove()
    })


    plusBtn2.addEventListener("click", function (event){
        event.preventDefault()
        const Pbtn2 = document.createElement("button")
        if (circlePlace2.children.length < 6 ) {
            Pbtn2.classList.add("CiclesB")
            circlePlace2.appendChild(Pbtn2)
        }

        Pbtn2.addEventListener("click", function (){
            Pbtn2.classList.toggle("blackCircle")
        })



    })
    minusBtn2.addEventListener("click",function (event){
        event.preventDefault()
        const lastChild = circlePlace2.lastElementChild
        lastChild.remove()
    })

    plusBtn3.addEventListener("click", function (event){
        event.preventDefault()
        const Pbtn3 = document.createElement("button")
        if (circlePlace3.children.length < 6 ) {
            Pbtn3.classList.add("CiclesB")
            circlePlace3.appendChild(Pbtn3)
        }

        Pbtn3.addEventListener("click", function (){
            Pbtn3.classList.toggle("blackCircle")
        })



    })
    minusBtn3.addEventListener("click",function (event){
        event.preventDefault()
        const lastChild = circlePlace3.lastElementChild
        lastChild.remove()
    })


    plusBtn4.addEventListener("click", function (event){
        event.preventDefault()
        const Pbtn4 = document.createElement("button")
        if (circlePlace4.children.length < 6 ) {
            Pbtn4.classList.add("CiclesB")
            circlePlace4.appendChild(Pbtn4)
        }

        Pbtn4.addEventListener("click", function (){
            Pbtn4.classList.toggle("blackCircle")
        })



    })
    minusBtn4.addEventListener("click",function (event){
        event.preventDefault()
        const lastChild = circlePlace4.lastElementChild
        lastChild.remove()
    })


    plusBtn5.addEventListener("click", function (event){
        event.preventDefault()
        const Pbtn5 = document.createElement("button")
        if (circlePlace5.children.length < 6 ) {
            Pbtn5.classList.add("CiclesB")
            circlePlace5.appendChild(Pbtn5)
        }

        Pbtn5.addEventListener("click", function (){
            Pbtn5.classList.toggle("blackCircle")
        })



    })
    minusBtn5.addEventListener("click",function (event){
        event.preventDefault()
        const lastChild = circlePlace5.lastElementChild
        lastChild.remove()
    })



    plusBtn6.addEventListener("click", function (event){
        event.preventDefault()
        const Pbtn6 = document.createElement("button")
        if (circlePlace6.children.length < 6 ) {
            Pbtn6.classList.add("CiclesB")
            circlePlace6.appendChild(Pbtn6)
        }

        Pbtn6.addEventListener("click", function (){
            Pbtn6.classList.toggle("blackCircle")
        })



    })
    minusBtn6.addEventListener("click",function (event){
        event.preventDefault()
        const lastChild = circlePlace6.lastElementChild
        lastChild.remove()
    })


    plusBtn7.addEventListener("click", function (event){
        event.preventDefault()
        const Pbtn7 = document.createElement("button")
        if (circlePlace7.children.length < 6 ) {
            Pbtn7.classList.add("CiclesB")
            circlePlace1.appendChild(Pbtn7)
        }

        Pbtn7.addEventListener("click", function (){
            Pbtn7.classList.toggle("blackCircle")
        })



    })
    minusBtn7.addEventListener("click",function (event){
        event.preventDefault()
        const lastChild = circlePlace7.lastElementChild
        lastChild.remove()
    })


    plusBtn8.addEventListener("click", function (event){
        event.preventDefault()
        const Pbtn8 = document.createElement("button")
        if (circlePlace8.children.length < 6 ) {
            Pbtn8.classList.add("CiclesB")
            circlePlace8.appendChild(Pbtn8)
        }

        Pbtn8.addEventListener("click", function (){
            Pbtn8.classList.toggle("blackCircle")
        })



    })
    minusBtn8.addEventListener("click",function (event){
        event.preventDefault()
        const lastChild = circlePlace8.lastElementChild
        lastChild.remove()
    })

    plusBtn9.addEventListener("click", function (event){
        event.preventDefault()
        const Pbtn9 = document.createElement("button")
        if (circlePlace9.children.length < 6 ) {
            Pbtn9.classList.add("CiclesB")
            circlePlace9.appendChild(Pbtn9)
        }

        Pbtn9.addEventListener("click", function (){
            Pbtn9.classList.toggle("blackCircle")
        })



    })
    minusBtn9.addEventListener("click",function (event){
        event.preventDefault()
        const lastChild = circlePlace9.lastElementChild
        lastChild.remove()
    })


    let StrengthPerem;
    StrengthValueInp.addEventListener("input", function () {

        if (StrengthValueInp.value === ""){
               StrengthValueInp.value = ""
                StrengthH2.textContent = ""

        }
        else if (Number(StrengthValueInp.value) < 1 ){
            StrengthValueInp.value = 1
        }
        else if (Number(StrengthValueInp.value) > 30  ){
            StrengthValueInp.value = 30;
        } else if (Number(StrengthValueInp.value) > 0 && Number(StrengthValueInp.value) < 2 ) {
            StrengthPerem = "-5"
            StrengthH2.textContent = StrengthPerem
        } else if (Number(StrengthValueInp.value) > 1 && Number(StrengthValueInp.value) < 4)  {
            StrengthPerem = "-4"
            StrengthH2.textContent = StrengthPerem
        } else if (Number(StrengthValueInp.value) > 2 && Number(StrengthValueInp.value) < 6) {
            StrengthPerem = "-3"
            StrengthH2.textContent = StrengthPerem
        } else if (Number(StrengthValueInp.value) > 5 && Number(StrengthValueInp.value) < 8) {
            StrengthPerem = "-2"
            StrengthH2.textContent = StrengthPerem
        } else if (Number(StrengthValueInp.value) > 7 && Number(StrengthValueInp.value) <10) {
            StrengthPerem = "-1"
            StrengthH2.textContent = StrengthPerem
        } else if (Number(StrengthValueInp.value) > 9 && Number(StrengthValueInp.value) <12) {
            StrengthPerem = "0"
            StrengthH2.textContent = StrengthPerem
        } else if (Number(StrengthValueInp.value) > 11 && Number(StrengthValueInp.value) <14) {
            StrengthPerem = "+1"
            StrengthH2.textContent = StrengthPerem
        } else if (Number(StrengthValueInp.value) > 13 && Number(StrengthValueInp.value) <16) {
            StrengthPerem = "+2"
            StrengthH2.textContent = StrengthPerem
        }else if (Number(StrengthValueInp.value) > 15 && Number(StrengthValueInp.value) <18) {
            StrengthPerem = "+3"
            StrengthH2.textContent = StrengthPerem
        } else if (Number(StrengthValueInp.value) > 17 && Number(StrengthValueInp.value) <20) {
            StrengthPerem = "+4"
            StrengthH2.textContent = StrengthPerem
        } else if (Number(StrengthValueInp.value) > 19 && Number(StrengthValueInp.value) <22) {
            StrengthPerem = "+5"
            StrengthH2.textContent = StrengthPerem
        } else if (Number(StrengthValueInp.value) > 21 && Number(StrengthValueInp.value) <24) {
            StrengthPerem = "+6"
            StrengthH2.textContent = StrengthPerem
        } else if (Number(StrengthValueInp.value) > 23 && Number(StrengthValueInp.value) <26) {
            StrengthPerem = "+7"
            StrengthH2.textContent = StrengthPerem
        } else if (Number(StrengthValueInp.value) > 25 && Number(StrengthValueInp.value) <28) {
            StrengthPerem = "+8"
            StrengthH2.textContent = StrengthPerem
        } else if (Number(StrengthValueInp.value) > 27 && Number(StrengthValueInp.value) <30) {
            StrengthPerem = "+9"
            StrengthH2.textContent = StrengthPerem
        } else if (Number(StrengthValueInp.value) > 27 && Number(StrengthValueInp.value) <31) {
            StrengthPerem = "+10"
            StrengthH2.textContent = StrengthPerem
        }
        let StrengthPeremForBD = Number(StrengthPerem)
    })

    let DexterityPerem;
    DexterityValueInpa.addEventListener("input", function () {

        if (DexterityValueInpa.value === ""){
            DexterityValueInpa.value = ""
            DexterityH2.textContent = ""

        }
        else if (Number(DexterityValueInpa.value) < 1 ){
            DexterityValueInpa.value = 1
            DexterityPerem = "-5"
            DexterityH2.textContent = DexterityPerem
        }
        else if (Number(DexterityValueInpa.value) > 30  ){
            DexterityValueInpa.value = 30;
            DexterityPerem = "+10"
            DexterityH2.textContent = DexterityPerem
        } else if (Number(DexterityValueInpa.value) > 0 && Number(DexterityValueInpa.value) < 2 ) {
            DexterityPerem = "-5"
            DexterityH2.textContent = DexterityPerem
        } else if (Number(DexterityValueInpa.value) > 1 && Number(DexterityValueInpa.value) < 4)  {
            DexterityPerem = "-4"
            DexterityH2.textContent = DexterityPerem
        } else if (Number(DexterityValueInpa.value) > 2 && Number(DexterityValueInpa.value) < 6) {
            DexterityPerem = "-3"
            DexterityH2.textContent = DexterityPerem
        } else if (Number(DexterityValueInpa.value) > 5 && Number(DexterityValueInpa.value) < 8) {
            DexterityPerem = "-2"
            DexterityH2.textContent = DexterityPerem
        } else if (Number(DexterityValueInpa.value) > 7 && Number(DexterityValueInpa.value) <10) {
            DexterityPerem = "-1"
            DexterityH2.textContent = DexterityPerem
        } else if (Number(DexterityValueInpa.value) > 9 && Number(DexterityValueInpa.value) <12) {
            DexterityPerem = "0"
            DexterityH2.textContent = DexterityPerem
        } else if (Number(DexterityValueInpa.value) > 11 && Number(DexterityValueInpa.value) <14) {
            DexterityPerem = "+1"
            DexterityH2.textContent = DexterityPerem
        } else if (Number(DexterityValueInpa.value) > 13 && Number(DexterityValueInpa.value) <16) {
            DexterityPerem = "+2"
            DexterityH2.textContent =DexterityPerem
        }else if (Number(DexterityValueInpa.value) > 15 && Number(DexterityValueInpa.value) <18) {
            DexterityPerem = "+3"
            DexterityH2.textContent = DexterityPerem
        } else if (Number(DexterityValueInpa.value) > 17 && Number(DexterityValueInpa.value) <20) {
            DexterityPerem = "+4"
            DexterityH2.textContent = DexterityPerem
        } else if (Number(DexterityValueInpa.value) > 19 && Number(DexterityValueInpa.value) <22) {
            DexterityPerem = "+5"
            DexterityH2.textContent = DexterityPerem
        } else if (Number(DexterityValueInpa.value) > 21 && Number(DexterityValueInpa.value) <24) {
            DexterityPerem = "+6"
            DexterityH2.textContent = DexterityPerem
        } else if (Number(DexterityValueInpa.value) > 23 && Number(DexterityValueInpa.value) <26) {
            DexterityPerem = "+7"
            DexterityH2.textContent = DexterityPerem
        } else if (Number(DexterityValueInpa.value) > 25 && Number(DexterityValueInpa.value) <28) {
            DexterityPerem = "+8"
            DexterityH2.textContent = DexterityPerem
        } else if (Number(DexterityValueInpa.value) > 27 && Number(DexterityValueInpa.value) <30) {
            DexterityPerem = "+9"
            DexterityH2.textContent = DexterityPerem
        } else if (Number(DexterityValueInpa.value) > 27 && Number(DexterityValueInpa.value) <31) {
            DexterityPerem = "+10"
            DexterityH2.textContent = DexterityPerem
        }
        let DexterityPeremForBD = Number(DexterityPerem)
    })


    let IntelligencePerem;
    IntelligenceValueInp.addEventListener("input", function () {

        if (IntelligenceValueInp.value === "") {
            IntelligenceH2.textContent = ""
        }
        else if (Number(IntelligenceValueInp.value) < 1) {
            IntelligenceValueInp.value = 1
            IntelligencePerem = "-5"
            IntelligenceH2.textContent = IntelligencePerem
        }
        else if (Number(IntelligenceValueInp.value) > 30) {
            IntelligenceValueInp.value = 30
            IntelligencePerem = "+10"
            IntelligenceH2.textContent = IntelligencePerem
        }
        else if (Number(IntelligenceValueInp.value) < 2) {
            IntelligencePerem = "-5"
            IntelligenceH2.textContent = IntelligencePerem
        }
        else if (Number(IntelligenceValueInp.value) < 4) {
            IntelligencePerem = "-4"
            IntelligenceH2.textContent = IntelligencePerem
        }
        else if (Number(IntelligenceValueInp.value) < 6) {
            IntelligencePerem = "-3"
            IntelligenceH2.textContent = IntelligencePerem
        }
        else if (Number(IntelligenceValueInp.value) < 8) {
            IntelligencePerem = "-2"
            IntelligenceH2.textContent = IntelligencePerem
        }
        else if (Number(IntelligenceValueInp.value) < 10) {
            IntelligencePerem = "-1"
            IntelligenceH2.textContent = IntelligencePerem
        }
        else if (Number(IntelligenceValueInp.value) < 12) {
            IntelligencePerem = "0"
            IntelligenceH2.textContent = IntelligencePerem
        }
        else if (Number(IntelligenceValueInp.value) < 14) {
            IntelligencePerem = "+1"
            IntelligenceH2.textContent = IntelligencePerem
        }
        else if (Number(IntelligenceValueInp.value) < 16) {
            IntelligencePerem = "+2"
            IntelligenceH2.textContent = IntelligencePerem
        }
        else if (Number(IntelligenceValueInp.value) < 18) {
            IntelligencePerem = "+3"
            IntelligenceH2.textContent = IntelligencePerem
        }
        else if (Number(IntelligenceValueInp.value) < 20) {
            IntelligencePerem = "+4"
            IntelligenceH2.textContent = IntelligencePerem
        }
        else if (Number(IntelligenceValueInp.value) < 22) {
            IntelligencePerem = "+5"
            IntelligenceH2.textContent = IntelligencePerem
        }
        else if (Number(IntelligenceValueInp.value) < 24) {
            IntelligencePerem = "+6"
            IntelligenceH2.textContent = IntelligencePerem
        }
        else if (Number(IntelligenceValueInp.value) < 26) {
            IntelligencePerem = "+7"
            IntelligenceH2.textContent = IntelligencePerem
        }
        else if (Number(IntelligenceValueInp.value) < 28) {
            IntelligencePerem = "+8"
            IntelligenceH2.textContent = IntelligencePerem
        }
        else if (Number(IntelligenceValueInp.value) < 30) {
            IntelligencePerem = "+9"
            IntelligenceH2.textContent = IntelligencePerem
        }
        else {
            IntelligencePerem = "+10"
            IntelligenceH2.textContent = IntelligencePerem
        }
        let IntelligencePeremForBD = Number(IntelligencePerem)
    })


    let WisdomPerem;
    WisdomValueInp.addEventListener("input", function () {

        if (WisdomValueInp.value === "") {
            WisdomH2.textContent = ""
        }
        else if (Number(WisdomValueInp.value) < 1) {
            WisdomValueInp.value = 1
            WisdomPerem = "-5"
            WisdomH2.textContent = WisdomPerem
        }
        else if (Number(WisdomValueInp.value) > 30) {
            WisdomValueInp.value = 30
            WisdomPerem = "+10"
            WisdomH2.textContent = WisdomPerem
        }
        else if (Number(WisdomValueInp.value) < 2) {
            WisdomPerem = "-5"
            WisdomH2.textContent = WisdomPerem
        }
        else if (Number(WisdomValueInp.value) < 4) {
            WisdomPerem = "-4"
            WisdomH2.textContent = WisdomPerem
        }
        else if (Number(WisdomValueInp.value) < 6) {
            WisdomPerem = "-3"
            WisdomH2.textContent = WisdomPerem
        }
        else if (Number(WisdomValueInp.value) < 8) {
            WisdomPerem = "-2"
            WisdomH2.textContent = WisdomPerem
        }
        else if (Number(WisdomValueInp.value) < 10) {
            WisdomPerem = "-1"
            WisdomH2.textContent = WisdomPerem
        }
        else if (Number(WisdomValueInp.value) < 12) {
            WisdomPerem = "0"
            WisdomH2.textContent = WisdomPerem
        }
        else if (Number(WisdomValueInp.value) < 14) {
            WisdomPerem = "+1"
            WisdomH2.textContent = WisdomPerem
        }
        else if (Number(WisdomValueInp.value) < 16) {
            WisdomPerem = "+2"
            WisdomH2.textContent = WisdomPerem
        }
        else if (Number(WisdomValueInp.value) < 18) {
            WisdomPerem = "+3"
            WisdomH2.textContent = WisdomPerem
        }
        else if (Number(WisdomValueInp.value) < 20) {
            WisdomPerem = "+4"
            WisdomH2.textContent = WisdomPerem
        }
        else if (Number(WisdomValueInp.value) < 22) {
            WisdomPerem = "+5"
            WisdomH2.textContent = WisdomPerem
        }
        else if (Number(WisdomValueInp.value) < 24) {
            WisdomPerem = "+6"
            WisdomH2.textContent = WisdomPerem
        }
        else if (Number(WisdomValueInp.value) < 26) {
            WisdomPerem = "+7"
            WisdomH2.textContent = WisdomPerem
        }
        else if (Number(WisdomValueInp.value) < 28) {
            WisdomPerem = "+8"
            WisdomH2.textContent = WisdomPerem
        }
        else if (Number(WisdomValueInp.value) < 30) {
            WisdomPerem = "+9"
            WisdomH2.textContent = WisdomPerem
        }
        else {
            WisdomPerem = "+10"
            WisdomH2.textContent = WisdomPerem
        }
        let WisdomPeremForBD = Number(WisdomPerem)
    })


    let PhysiquePerem;
    PhysiqueValueInp.addEventListener("input", function () {

        if (PhysiqueValueInp.value === "") {
            PhysiqueH2.textContent = ""
        }
        else if (Number(PhysiqueValueInp.value) < 1) {
            PhysiqueValueInp.value = 1
            PhysiquePerem = "-5"
            PhysiqueH2.textContent = PhysiquePerem
        }
        else if (Number(PhysiqueValueInp.value) > 30) {
            PhysiqueValueInp.value = 30
            PhysiquePerem = "+10"
            PhysiqueH2.textContent = PhysiquePerem
        }
        else if (Number(PhysiqueValueInp.value) < 2) {
            PhysiquePerem = "-5"
            PhysiqueH2.textContent = PhysiquePerem
        }
        else if (Number(PhysiqueValueInp.value) < 4) {
            PhysiquePerem = "-4"
            PhysiqueH2.textContent = PhysiquePerem
        }
        else if (Number(PhysiqueValueInp.value) < 6) {
            PhysiquePerem = "-3"
            PhysiqueH2.textContent = PhysiquePerem
        }
        else if (Number(PhysiqueValueInp.value) < 8) {
            PhysiquePerem = "-2"
            PhysiqueH2.textContent = PhysiquePerem
        }
        else if (Number(PhysiqueValueInp.value) < 10) {
            PhysiquePerem = "-1"
            PhysiqueH2.textContent = PhysiquePerem
        }
        else if (Number(PhysiqueValueInp.value) < 12) {
            PhysiquePerem = "0"
            PhysiqueH2.textContent = PhysiquePerem
        }
        else if (Number(PhysiqueValueInp.value) < 14) {
            PhysiquePerem = "+1"
            PhysiqueH2.textContent = PhysiquePerem
        }
        else if (Number(PhysiqueValueInp.value) < 16) {
            PhysiquePerem = "+2"
            PhysiqueH2.textContent = PhysiquePerem
        }
        else if (Number(PhysiqueValueInp.value) < 18) {
            PhysiquePerem = "+3"
            PhysiqueH2.textContent = PhysiquePerem
        }
        else if (Number(PhysiqueValueInp.value) < 20) {
            PhysiquePerem = "+4"
            PhysiqueH2.textContent = PhysiquePerem
        }
        else if (Number(PhysiqueValueInp.value) < 22) {
            PhysiquePerem = "+5"
            PhysiqueH2.textContent = PhysiquePerem
        }
        else if (Number(PhysiqueValueInp.value) < 24) {
            PhysiquePerem = "+6"
            PhysiqueH2.textContent = PhysiquePerem
        }
        else if (Number(PhysiqueValueInp.value) < 26) {
            PhysiquePerem = "+7"
            PhysiqueH2.textContent = PhysiquePerem
        }
        else if (Number(PhysiqueValueInp.value) < 28) {
            PhysiquePerem = "+8"
            PhysiqueH2.textContent = PhysiquePerem
        }
        else if (Number(PhysiqueValueInp.value) < 30) {
            PhysiquePerem = "+9"
            PhysiqueH2.textContent = PhysiquePerem
        }
        else {
            PhysiquePerem = "+10"
            PhysiqueH2.textContent = PhysiquePerem
        }
        let PhysiquePeremForBD = Number(PhysiquePerem)
    })


    let CharismaPerem;
    CharismaValueInp.addEventListener("input", function () {

        if (CharismaValueInp.value === "") {
            CharismaH2.textContent = ""
        }
        else if (Number(CharismaValueInp.value) < 1) {
            CharismaValueInp.value = 1
            CharismaPerem = "-5"
            CharismaH2.textContent = CharismaPerem
        }
        else if (Number(CharismaValueInp.value) > 30) {
            CharismaValueInp.value = 30
            CharismaPerem = "+10"
            CharismaH2.textContent = CharismaPerem
        }
        else if (Number(CharismaValueInp.value) < 2) {
            CharismaPerem = "-5"
            CharismaH2.textContent = CharismaPerem
        }
        else if (Number(CharismaValueInp.value) < 4) {
            CharismaPerem = "-4"
            CharismaH2.textContent = CharismaPerem
        }
        else if (Number(CharismaValueInp.value) < 6) {
            CharismaPerem = "-3"
            CharismaH2.textContent = CharismaPerem
        }
        else if (Number(CharismaValueInp.value) < 8) {
            CharismaPerem = "-2"
            CharismaH2.textContent = CharismaPerem
        }
        else if (Number(CharismaValueInp.value) < 10) {
            CharismaPerem = "-1"
            CharismaH2.textContent = CharismaPerem
        }
        else if (Number(CharismaValueInp.value) < 12) {
            CharismaPerem = "0"
            CharismaH2.textContent = CharismaPerem
        }
        else if (Number(CharismaValueInp.value) < 14) {
            CharismaPerem = "+1"
            CharismaH2.textContent = CharismaPerem
        }
        else if (Number(CharismaValueInp.value) < 16) {
            CharismaPerem = "+2"
            CharismaH2.textContent = CharismaPerem
        }
        else if (Number(CharismaValueInp.value) < 18) {
            CharismaPerem = "+3"
            CharismaH2.textContent = CharismaPerem
        }
        else if (Number(CharismaValueInp.value) < 20) {
            CharismaPerem = "+4"
            CharismaH2.textContent = CharismaPerem
        }
        else if (Number(CharismaValueInp.value) < 22) {
            CharismaPerem = "+5"
            CharismaH2.textContent = CharismaPerem
        }
        else if (Number(CharismaValueInp.value) < 24) {
            CharismaPerem = "+6"
            CharismaH2.textContent = CharismaPerem
        }
        else if (Number(CharismaValueInp.value) < 26) {
            CharismaPerem = "+7"
            CharismaH2.textContent = CharismaPerem
        }
        else if (Number(CharismaValueInp.value) < 28) {
            CharismaPerem = "+8"
            CharismaH2.textContent = CharismaPerem
        }
        else if (Number(CharismaValueInp.value) < 30) {
            CharismaPerem = "+9"
            CharismaH2.textContent = CharismaPerem
        }
        else {
            CharismaPerem = "+10"
            CharismaH2.textContent = CharismaPerem
        }
        let CharismaPeremForBD = Number(CharismaPerem)
    })
    plusBtn1.addEventListener("click", function (event) {
        event.preventDefault();

        if (circlePlace1.children.length < 6) {
            const Pbtn1 = document.createElement("button");

            Pbtn1.classList.add("CiclesB");
            circlePlace1.appendChild(Pbtn1);

            Pbtn1.addEventListener("click", function () {
                Pbtn1.classList.toggle("blackCircle");
            });
        }
    });

    minusBtn1.addEventListener("click", function (event) {
        event.preventDefault();

        const lastChild = circlePlace1.lastElementChild;

        if (lastChild) {
            lastChild.remove();
        }
    });

    let characterLVL = document.getElementById("characterLVL")
    let ProficiencyBonusInp = document.getElementById("ProficiencyBonusInp")
    let PrficiencyPeremen

    characterLVL.addEventListener("input", function () {
        if (characterLVL.value === ""){
            ProficiencyBonusInp.value = ""
        }else if (characterLVL.value >21) {
            characterLVL.value = 20
        } else if (characterLVL.value < 1  ){
            characterLVL.value = 1
            PrficiencyPeremen = "+2"
            ProficiencyBonusInp.value = PrficiencyPeremen
        } else if (characterLVL.value > 0 && characterLVL.value <5) {
            PrficiencyPeremen = "+2"
            ProficiencyBonusInp.value = PrficiencyPeremen
        } else if (characterLVL.value > 4 && characterLVL.value < 9) {
            PrficiencyPeremen = "+3"
            ProficiencyBonusInp.value = PrficiencyPeremen
        } else if (characterLVL.value > 8 && characterLVL.value < 13) {
            PrficiencyPeremen = "+4"
            ProficiencyBonusInp.value = PrficiencyPeremen
        } else if (characterLVL.value > 12  && characterLVL.value < 17) {
            PrficiencyPeremen = "+5"
            ProficiencyBonusInp.value = PrficiencyPeremen
        } else if (characterLVL.value > 16 && characterLVL.value < 21) {
            PrficiencyPeremen = "+6"
            ProficiencyBonusInp.value = PrficiencyPeremen
        }


    })

    let ProficiencyBonus = document.querySelector("#InProficiencyBonus input")

    function calculateSkill(statH2, skillID) {

        let skill = document.getElementById(skillID)
        let skillBtn = skill.querySelector("button")
        let skillInput = skill.querySelector("input")

        let proficiencyLevel = 0

        function updateSkill() {

            let modifier = Number(statH2.textContent)
            let proficiency = Number(ProficiencyBonus.value)

            if (statH2.textContent === "") {
                skillInput.value = ""
                return
            }

            let bonus = 0

            if (proficiencyLevel === 1) {
                bonus = proficiency
            } else if (proficiencyLevel === 2) {
                bonus = proficiency + 2
            }

            let result = modifier + bonus

            skillInput.value = result >= 0
                ? "+" + result
                : result
        }

        skillBtn.addEventListener("click", function (event) {
            event.preventDefault()

            proficiencyLevel++

            if (proficiencyLevel > 2) {
                proficiencyLevel = 0
            }

            skillBtn.classList.toggle("blackCircle", proficiencyLevel > 0)

            updateSkill()
        })

        return updateSkill
    }


    let StrengthSavethrowUpdate = calculateSkill(StrengthH2, "StrengthSavethrow")
    let StrengthAthleticsUpdate = calculateSkill(StrengthH2, "StrengthAthletics")

    StrengthValueInp.addEventListener("input", function () {
        StrengthSavethrowUpdate()
        StrengthAthleticsUpdate()
    })


    let DexteritySavethrowUpdate = calculateSkill(DexterityH2, "DexteritySavethrow")
    let DexterityAcrobaticUpdate = calculateSkill(DexterityH2, "DexterityAcrobatic")
    let DexteritySleightUpdate = calculateSkill(DexterityH2, "DexteritySleight_of_hand")
    let DexteritySecrecyUpdate = calculateSkill(DexterityH2, "DexteritySecrecy")

    DexterityValueInpa.addEventListener("input", function () {
        DexteritySavethrowUpdate()
        DexterityAcrobaticUpdate()
        DexteritySleightUpdate()
        DexteritySecrecyUpdate()
    })


    let IntelligenceSavethrowUpdate = calculateSkill(IntelligenceH2, "IntelligenceSavethrow")
    let IntelligencePerceptionUpdate = calculateSkill(IntelligenceH2, "IntelligencePerception")
    let IntelligenceStoryUpdate = calculateSkill(IntelligenceH2, "IntelligenceStory")
    let IntelligenceMagicUpdate = calculateSkill(IntelligenceH2, "IntelligenceMagic")
    let IntelligenceNatureUpdate = calculateSkill(IntelligenceH2, "IntelligenceNature")
    let IntelligenceReligionUpdate = calculateSkill(IntelligenceH2, "IntelligenceReligion")

    IntelligenceValueInp.addEventListener("input", function () {
        IntelligenceSavethrowUpdate()
        IntelligencePerceptionUpdate()
        IntelligenceStoryUpdate()
        IntelligenceMagicUpdate()
        IntelligenceNatureUpdate()
        IntelligenceReligionUpdate()
    })


    let WisdomSavethrowUpdate = calculateSkill(WisdomH2, "WisdomSavethrow")
    let WisdomPerceptionUpdate = calculateSkill(WisdomH2, "WisdomPerception")
    let WisdomSurvivalUpdate = calculateSkill(WisdomH2, "WisdomSurvival")
    let WisdomMedicineUpdate = calculateSkill(WisdomH2, "WisdomMedicine")
    let WisdomInsightUpdate = calculateSkill(WisdomH2, "WisdomInsight")
    let WisdomAnimalUpdate = calculateSkill(WisdomH2, "WisdomAnimal_care")




    WisdomValueInp.addEventListener("input", function () {
        WisdomSavethrowUpdate()
        WisdomPerceptionUpdate()
        WisdomSurvivalUpdate()
        WisdomMedicineUpdate()
        WisdomInsightUpdate()
        WisdomAnimalUpdate()
    })


    let PhysiqueSavethrowUpdate = calculateSkill(PhysiqueH2, "PhysiqueSavethrow")

    PhysiqueValueInp.addEventListener("input", function () {
        PhysiqueSavethrowUpdate()
    })


    let CharismaSavethrowUpdate = calculateSkill(CharismaH2, "CharismaSavethrow")
    let CharismaPerformanceUpdate = calculateSkill(CharismaH2, "CharismaPerformance")
    let CharismaIntimidationUpdate = calculateSkill(CharismaH2, "CharismaIntimidation")
    let CharismaDeceptionUpdate = calculateSkill(CharismaH2, "CharismaDeception")
    let CharismaBeliefUpdate = calculateSkill(CharismaH2, "CharismaBelief")

    CharismaValueInp.addEventListener("input", function () {
        CharismaSavethrowUpdate()
        CharismaPerformanceUpdate()
        CharismaIntimidationUpdate()
        CharismaDeceptionUpdate()
        CharismaBeliefUpdate()
    })


    ProficiencyBonus.addEventListener("input", function () {

        StrengthSavethrowUpdate()
        StrengthAthleticsUpdate()

        DexteritySavethrowUpdate()
        DexterityAcrobaticUpdate()
        DexteritySleightUpdate()
        DexteritySecrecyUpdate()

        IntelligenceSavethrowUpdate()
        IntelligencePerceptionUpdate()
        IntelligenceStoryUpdate()
        IntelligenceMagicUpdate()
        IntelligenceNatureUpdate()
        IntelligenceReligionUpdate()

        WisdomSavethrowUpdate()
        WisdomPerceptionUpdate()
        WisdomSurvivalUpdate()
        WisdomMedicineUpdate()
        WisdomInsightUpdate()
        WisdomAnimalUpdate()

        PhysiqueSavethrowUpdate()

        CharismaSavethrowUpdate()
        CharismaPerformanceUpdate()
        CharismaIntimidationUpdate()
        CharismaDeceptionUpdate()
        CharismaBeliefUpdate()
    })





    addWeaponButton.addEventListener("click", function() {

        if (weaponNameInput.value !== "" && weaponBonusInput.value !== "" && weaponDamageInput.value !== "" && weaponNotesInput.value !== "") {

            let weaponNameButton = document.createElement("button");
            let weaponBonusButton = document.createElement("button");
            let weaponDamageButton = document.createElement("button");
            let weaponNotesButton = document.createElement("button");

            weaponNameButton.classList.add("pp1BTN");
            weaponBonusButton.classList.add("pp2BTN");
            weaponDamageButton.classList.add("pp3BTN");
            weaponNotesButton.classList.add("pp4BTN");

            weaponNameList.appendChild(weaponNameButton);
            weaponBonusList.appendChild(weaponBonusButton);
            weaponDamageList.appendChild(weaponDamageButton);
            weaponNotesList.appendChild(weaponNotesButton);

            weaponNameButton.textContent = weaponNameInput.value;
            weaponBonusButton.textContent = weaponBonusInput.value;
            weaponDamageButton.textContent = weaponDamageInput.value;
            weaponNotesButton.textContent = weaponNotesInput.value;

            combat_plotsANDweapon_Name_inputForBD.push(weaponNameInput.value)
            combat_plotsANDweapon_Bonus_inputForBD.push(weaponBonusInput.value)
            combat_plotsANDweapon_Damage_inputForBD.push(weaponDamageInput.value)
            combat_plotsANDweapon_Notes_inputForBD.push(weaponNotesInput.value)

            weaponNameInput.value = "";
            weaponBonusInput.value = "";
            weaponDamageInput.value = "";
            weaponNotesInput.value = "";

            weaponBonusButton.addEventListener("click", function () {
                weaponBonusButton.remove()
                weaponDamageButton.remove()
                weaponNameButton.remove()
                weaponNotesButton.remove()
            })
            weaponNotesButton.addEventListener("click", function () {
                weaponBonusButton.remove()
                weaponDamageButton.remove()
                weaponNameButton.remove()
                weaponNotesButton.remove()
            })
            weaponNameButton.addEventListener("click", function () {
                weaponBonusButton.remove()
                weaponDamageButton.remove()
                weaponNameButton.remove()
                weaponNotesButton.remove()
            })
            weaponDamageButton.addEventListener("click", function () {
                weaponBonusButton.remove()
                weaponDamageButton.remove()
                weaponNameButton.remove()
                weaponNotesButton.remove()
            })
        }
    });


    addNoteButton.addEventListener("click", function() {
        if (noteInput.value !== "") {
        let noteBox = document.createElement("div");
        notesList.appendChild(noteBox);

        noteInput.classList.add("newOROROR");

        let noteText = document.createElement("p");
        noteText.textContent = noteInput.value;
        noteBox.appendChild(noteText);

        noteText.classList.add("Boxy1");

        noteInput.value = "";

        let deleteNoteButton = document.createElement("button");
        deleteNoteButton.textContent = "❌";
        deleteNoteButton.classList.add("BTAA");

        noteBox.appendChild(deleteNoteButton);
        noteBox.classList.add("boxa");
        deleteNoteButton.addEventListener("click", function() {
        noteBox.remove();
        });
        }
    });
    

    SandA_BTN.addEventListener("click", function(){
        if (SandA_Input.value !== "") {
        let SandA_boxy = document.createElement("div")
        SandA_boxy.classList.add("SandA-BOX")
        let SandA_pp = document.createElement("p")
        SandA_place.appendChild(SandA_boxy)
        SandA_pp.textContent = SandA_Input.value;
        SandA_boxy.appendChild(SandA_pp)
            skillsANDabilities_inputForBD.push(SandA_boxy)
        SandA_Input.value = ""; 
        
        
        let SandA_Btn_delete = document.createElement("button")
        SandA_Btn_delete.textContent = "❌"
        SandA_Btn_delete.classList.add("SANDA_BTN")
        SandA_boxy.appendChild(SandA_Btn_delete)
    
        SandA_Btn_delete.addEventListener("click", function(){
            SandA_boxy.remove()
        })
    }
    })


    aANDs_BTN.addEventListener("click", function () {
        if (aANDs_INP.value !== "") {
        let aANDs_boxy = document.createElement("div")
        aANDs_boxy.classList.add("aANDs-BOX")
        let aANDs_pp = document.createElement("p")
        aANDs_note.appendChild(aANDs_boxy)
        aANDs_pp.textContent = aANDs_INP.value;
        aANDs_boxy.appendChild(aANDs_pp)
            attackANDspell_inputForBD.push(aANDs_boxy)
        aANDs_INP.value = ""; 
        
        
        let aANDs_Btn_delete = document.createElement("button")
        aANDs_Btn_delete.textContent = "❌"
        aANDs_Btn_delete.classList.add("AANDS_BTN")
        aANDs_boxy.appendChild(aANDs_Btn_delete)
        aANDs_Btn_delete.addEventListener("click", function(){
        aANDs_boxy.remove()
        })
    } 
    })


    imageInput.addEventListener("change", function() {

    let file = imageInput.files[0];

    if (file) {
        characterImage.style.display = "flex"
        characterImage.src = URL.createObjectURL(file);
    }

});

    F_BTN.addEventListener("click", function () {
        if (F_INP.value !== "") {
        let F_boxy = document.createElement("div")
        F_boxy.classList.add("F-BOX")
        let F_pp = document.createElement("p")
        F_note.appendChild(F_boxy)
        F_pp.textContent = F_INP.value;
        F_boxy.appendChild(F_pp)
            features_inputForBD.push(F_boxy)
        F_INP.value = ""; 
        
        
        let F_Btn_delete = document.createElement("button")
        F_Btn_delete.textContent = "❌"
        F_Btn_delete.classList.add("F_BTN")
        F_boxy.appendChild(F_Btn_delete)
        F_Btn_delete.addEventListener("click", function(){
        F_boxy.remove()
        })
    } 
    })



        AliceAndOrg_BTN.addEventListener("click", function () {
        if (AliceAndOrg_INP.value !== "") {
        let AliceAndOrg_boxy = document.createElement("div")
        AliceAndOrg_boxy.classList.add("AliceAndOrg-BOX")
        let AliceAndOrg_pp = document.createElement("p")
        AliceAndOrg_note.appendChild(AliceAndOrg_boxy)
        AliceAndOrg_pp.textContent = AliceAndOrg_INP.value;
        AliceAndOrg_boxy.appendChild(AliceAndOrg_pp)
            AliceAndOrg_inputForBD.push(AliceAndOrg_boxy)
        AliceAndOrg_INP.value = ""; 
        
        
        let AliceAndOrg_Btn_delete = document.createElement("button")
        AliceAndOrg_Btn_delete.textContent = "❌"
        AliceAndOrg_Btn_delete.classList.add("AliceAndOrg_BTN")
        AliceAndOrg_boxy.appendChild(AliceAndOrg_Btn_delete)
        AliceAndOrg_Btn_delete.addEventListener("click", function(){
        AliceAndOrg_boxy.remove()
        })
    } 
    })

        goal_BTN.addEventListener("click", function () {
        if (goal_INP.value !== "") {
        let goal_boxy = document.createElement("div")
        goal_boxy.classList.add("goal-BOX")
        let goal_pp = document.createElement("p")
        goal_note.appendChild(goal_boxy)
        goal_pp.textContent = goal_INP.value;
        goal_boxy.appendChild(goal_pp)
        goal_INP.value = ""; 
        
        
        let goal_Btn_delete = document.createElement("button")
        goal_Btn_delete.textContent = "❌"
        goal_Btn_delete.classList.add("F_BTN")
        goal_boxy.appendChild(goal_Btn_delete)
        goal_Btn_delete.addEventListener("click", function(){
            goal_inputForBD.push(goal_boxy)
            goal_boxy.remove()
        })
    } 
    })

    additional_skillsBTN.addEventListener("click", function () {
        if (additional_skills_INP.value !== "") {
        let additional_skills_boxy = document.createElement("div")
        additional_skills_boxy.classList.add("additional_skills-BOX")
        let additional_skills_pp = document.createElement("p")
        additional_skills_note.appendChild(additional_skills_boxy)
        additional_skills_pp.textContent = additional_skills_INP.value;
        additional_skills_boxy.appendChild(additional_skills_pp)
            additional_skills_inputForBD.push(additional_skills_boxy)
        additional_skills_INP.value = ""; 
        
        
        let additional_skills_Btn_delete = document.createElement("button")
        additional_skills_Btn_delete.textContent = "❌"
        additional_skills_Btn_delete.classList.add("F_BTN")
        additional_skills_boxy.appendChild(additional_skills_Btn_delete)
        additional_skills_Btn_delete.addEventListener("click", function(){
        additional_skills_boxy.remove()
        })
    } 
    })

            treasures_BTN.addEventListener("click", function () {
        if (treasures_INP.value !== "") {
        let treasures_boxy = document.createElement("div")
        treasures_boxy.classList.add("treasures-BOX")
        let treasures_pp = document.createElement("p")
        treasures_note.appendChild(treasures_boxy)
        treasures_pp.textContent = treasures_INP.value;
        treasures_boxy.appendChild(treasures_pp);
        treasures_inputForBD.push(treasures_boxy)
        treasures_INP.value = ""; 
        
        
        let treasures_Btn_delete = document.createElement("button")
        treasures_Btn_delete.textContent = "❌"
        treasures_Btn_delete.classList.add("treasures_BTN")
        treasures_boxy.appendChild(treasures_Btn_delete)
        treasures_Btn_delete.addEventListener("click", function(){
        treasures_boxy.remove()
        })
    } 
    })

    thirdNote_BTN.addEventListener("click", function () {
        if (thirdNote_input.value !== "") {
            let thirdNote_boxy = document.createElement("div")
            thirdNote_boxy.classList.add("thirdNote-BOX")
            let thirdNote_pp = document.createElement("p")
            third_Note.appendChild(thirdNote_boxy)
            thirdNote_pp.textContent = thirdNote_input.value;
            thirdNote_boxy.appendChild(thirdNote_pp)
            thirdNote_input.value = "";


            let thirdNote_Btn_delete = document.createElement("button")
            thirdNote_Btn_delete.textContent = "❌"
            thirdNote_Btn_delete.classList.add("thirdNote_BTN")
            thirdNote_boxy.appendChild(thirdNote_Btn_delete)
            thirdNote_Btn_delete.addEventListener("click", function(){
                thirdNote_boxy.remove()
            })
        }
    })

    fourNote_BTN.addEventListener("click", function () {
        if (fourNote_input.value !== "") {
            let fourNote_boxy = document.createElement("div")
            fourNote_boxy.classList.add("fourNote-BOX")
            let fourNote_pp = document.createElement("p")
            four_Note.appendChild(fourNote_boxy)
            fourNote_pp.textContent = fourNote_input.value;
            fourNote_boxy.appendChild(fourNote_pp)
            fourNote_input.value = "";


            let fourNote_Btn_delete = document.createElement("button")
            fourNote_Btn_delete.textContent = "❌"
            fourNote_Btn_delete.classList.add("fourNote_BTN")
            fourNote_boxy.appendChild(fourNote_Btn_delete)
            fourNote_Btn_delete.addEventListener("click", function(){
                fourNote_boxy.remove()
            })
        }
    })

    fiveNote_BTN.addEventListener("click", function () {
        if (fiveNote_input.value !== "") {
            let fiveNote_boxy = document.createElement("div")
            fiveNote_boxy.classList.add("fiveNote-BOX")
            let fiveNote_pp = document.createElement("p")
            five_Note.appendChild(fiveNote_boxy)
            fiveNote_pp.textContent = fiveNote_input.value;
            fiveNote_boxy.appendChild(fiveNote_pp)
            fiveNote_input.value = "";


            let fiveNote_Btn_delete = document.createElement("button")
            fiveNote_Btn_delete.textContent = "❌"
            fiveNote_Btn_delete.classList.add("fiveNote_BTN")
            fiveNote_boxy.appendChild(fiveNote_Btn_delete)
            fiveNote_Btn_delete.addEventListener("click", function(){
                fiveNote_boxy.remove()
            })
        }
    })

    sixNote_BTN.addEventListener("click", function () {
        if (sixNote_input.value !== "") {
            let sixNote_boxy = document.createElement("div")
            sixNote_boxy.classList.add("sixNote-BOX")
            let sixNote_pp = document.createElement("p")
            six_Note.appendChild(sixNote_boxy)
            sixNote_pp.textContent = sixNote_input.value;
            sixNote_boxy.appendChild(sixNote_pp)
            sixNote_input.value = "";


            let sixNote_Btn_delete = document.createElement("button")
            sixNote_Btn_delete.textContent = "❌"
            sixNote_Btn_delete.classList.add("sixNote_BTN")
            sixNote_boxy.appendChild(sixNote_Btn_delete)
            sixNote_Btn_delete.addEventListener("click", function(){
                sixNote_boxy.remove()
            })
        }
    })

    firstNote_BTN.addEventListener("click", function () {
        if (firstNote_input.value !== "") {
            let firstNote_boxy = document.createElement("div")
            firstNote_boxy.classList.add("firstNote-BOX")
            let firstNote_pp = document.createElement("p")
            first_Note.appendChild(firstNote_boxy)
            firstNote_pp.textContent = firstNote_input.value;
            firstNote_boxy.appendChild(firstNote_pp)
            firstNote_input.value = "";


            let firstNote_Btn_delete = document.createElement("button")
            firstNote_Btn_delete.textContent = "❌"
            firstNote_Btn_delete.classList.add("firstNote_BTN")
            firstNote_boxy.appendChild(firstNote_Btn_delete)
            firstNote_Btn_delete.addEventListener("click", function(){
                firstNote_boxy.remove()
            })
        }
    })

    secondNote_BTN.addEventListener("click", function () {
        if (secondNote_input.value !== "") {
            let secondNote_boxy = document.createElement("div")
            secondNote_boxy.classList.add("secondNote-BOX")
            let secondNote_pp = document.createElement("p")
            second_Note.appendChild(secondNote_boxy)
            secondNote_pp.textContent = secondNote_input.value;
            secondNote_boxy.appendChild(secondNote_pp)
            secondNote_input.value = "";


            let secondNote_Btn_delete = document.createElement("button")
            secondNote_Btn_delete.textContent = "❌"
            secondNote_Btn_delete.classList.add("secondNote_BTN")
            secondNote_boxy.appendChild(secondNote_Btn_delete)
            secondNote_Btn_delete.addEventListener("click", function(){
                secondNote_boxy.remove()
            })
        }
    })


    worldvieANDqualities_BTN.addEventListener("click", function () {
        if (worldvieANDqualities_input.value !== "") {
            let worldvieANDqualities_boxy = document.createElement("div")
            worldvieANDqualities_boxy.classList.add("worldvieANDqualities-BOX")
            let worldvieANDqualities_pp = document.createElement("p")
            worldvieANDqualities_Note.appendChild(worldvieANDqualities_boxy)
            worldvieANDqualities_pp.textContent = worldvieANDqualities_input.value;
            worldvieANDqualities_boxy.appendChild(worldvieANDqualities_pp)
            worldvieANDqualitiesINPForBD.push(worldvieANDqualities_boxy)
            worldvieANDqualities_input.value = "";


            let worldvieANDqualities_Btn_delete = document.createElement("button")
            worldvieANDqualities_Btn_delete.textContent = "❌"
            worldvieANDqualities_Btn_delete.classList.add("worldvieANDqualities_BTN")
            worldvieANDqualities_boxy.appendChild(worldvieANDqualities_Btn_delete)
            worldvieANDqualities_Btn_delete.addEventListener("click", function(){
                worldvieANDqualities_boxy.remove()
            })
        }
    })

    appearance_BTN.addEventListener("click", function () {
        if (appearance_input.value !== "") {
            let appearance_boxy = document.createElement("div")
            appearance_boxy.classList.add("appearance-BOX")
            let appearance_pp = document.createElement("p")
            appearance_Note.appendChild(appearance_boxy)
            appearance_pp.textContent = appearance_input.value;
            appearance_boxy.appendChild(appearance_pp)
            appearanceINPUTForBD.push(appearance_boxy)
            appearance_input.value = "";


            let appearance_Btn_delete = document.createElement("button")
            appearance_Btn_delete.textContent = "❌"
            appearance_Btn_delete.classList.add("appearance_BTN")
            appearance_boxy.appendChild(appearance_Btn_delete)
            appearance_Btn_delete.addEventListener("click", function(){
                appearance_boxy.remove()
            })
        }
    })

    equipment_BTN.addEventListener("click", function () {
        if (equipment_input.value !== "") {
            let equipment_boxy = document.createElement("div")
            equipment_boxy.classList.add("equipment-BOX")
            let equipment_pp = document.createElement("p")
            equipment_Note.appendChild(equipment_boxy)
            equipment_pp.textContent = equipment_input.value;
            equipment_boxy.appendChild(equipment_pp)
            equipmentINPForBD.push(equipment_boxy)
            equipment_input.value = "";


            let equipment_Btn_delete = document.createElement("button")
            equipment_Btn_delete.textContent = "❌"
            equipment_Btn_delete.classList.add("equipment_BTN")
            equipment_boxy.appendChild(equipment_Btn_delete)
            equipment_Btn_delete.addEventListener("click", function(){
                equipment_boxy.remove()
            })
        }
    })








});
