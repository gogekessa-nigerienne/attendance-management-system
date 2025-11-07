const email = document.getElementById("email");
const password = document.getElementById("password");
const form = document.getElementById("form");
const errorElement = document.getElementById(error);



form.addEventListener('submit', (e) =>{
    let messages =[]
    if(email.value === ""  || email.value == null){
        messages.push("email is required")
    }
    if(password.value.length <=30){
        messages.push(" password must between 15 to 30")
    }
    if(password.value.length >=30){
        messages.push(" password must be between 15 to 30")
    }
    if(password.value === "password"){
        messages.push(" password must be between 15 to 30")
    }
    if(messages.length >0){
        e.preventDefault()
        errorElement.innerText = messages.join(",")
    }

})



