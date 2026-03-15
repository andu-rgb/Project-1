function showMessage(){
    alert("Thank you for your message!");
}

function showFunFact{
    let facts = [
       "I love cute and playful designs",
        "My favorite drink is Hong Kong milk tea",
        "I enjoy hiking around San Francisco",
        "I love drawing and designing cute things"
    ];

    let randomFact = facts [Math.floor(Math.random() * facts.lenght)];
    document.getElementById("fun-fact").textContent = randomFact;
}

function changeTheme() {
    document.body.classList.toggle("dark-mode");
}