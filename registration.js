document.getElementById("gymForm").addEventListener("submit", function(e){
    e.preventDefault();

    let name = document.getElementById("name").value;
    let age = document.getElementById("age").value;

    if(age < 16){
        alert("Minimum age for registration is 16.");
        return;
    }

    document.getElementById("message").innerText =
        "Thank you " + name + "! Your registration was successful.";

    this.reset();
});
