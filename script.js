function calculateQuote(){

    let rate =
    Number(document.getElementById("service").value);

    let hours =
    Number(document.getElementById("hours").value);

    if(hours <= 0){

        document.getElementById("quoteResult")
        .innerHTML =
        "Please enter valid hours.";

        return;
    }

    let total = rate * hours;

    if(hours > 50){

        total = total * 0.9;

    }

    document.getElementById("quoteResult")
    .innerHTML =
    "Estimated Cost: $" + total;
}



document.getElementById("contactForm")
.addEventListener("submit", function(event){

    event.preventDefault();

    let name =
    document.querySelector(
    'input[type="text"]'
    ).value;

    let email =
    document.querySelector(
    'input[type="email"]'
    ).value;

    if(name === "" || email === ""){

        document.getElementById("formMessage")
        .innerHTML =
        "Please fill all required fields.";

    }

    else{

        document.getElementById("formMessage")
        .innerHTML =
        "Message sent successfully!";

    }

});