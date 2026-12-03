async function checkAuth(){
    const token = localStorage.getItem("token")


    if (!token) {
        console.log("Usera NET")
    }
    else {
        window.location = "lobby.html"
    }

}