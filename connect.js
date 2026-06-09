function sendMessage() {

    let name = document.querySelector('input[placeholder="Name"]').value;
    let email = document.querySelector('input[placeholder="E-mail"]').value;
    let contact = document.querySelector('input[placeholder="contact no"]').value;
    let subject = document.querySelector('input[placeholder="enter your message"]').value;

    if(name === "" || email === "" || contact === "" || subject === ""){
        document.getElementById("msg").innerHTML = "Please fill all fields!";
    }
    else{
        document.getElementById("msg").innerHTML = "Message sent successfully!";
        alert("Message sent successfully!");
    }
}