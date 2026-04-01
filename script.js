document.addEventListener("DOMContentLoaded", function () {

    // Message de bienvenue
    alert("Bienvenue f site dyalk SAAD 😎");

    // Changer texte
    const title = document.querySelector("h1");
    title.addEventListener("click", function () {
        title.textContent = "Rak klikiti 3lia 😄";
    });

    // Button creation
    const btn = document.createElement("button");
    btn.textContent = "Klik ici";
    btn.style.padding = "10px 20px";
    btn.style.marginTop = "20px";

    document.body.appendChild(btn);

    // Action button
    btn.addEventListener("click", function () {
        document.body.style.backgroundColor = getRandomColor();
    });

    // Function random color
    function getRandomColor() {
        const colors = ["#ff5733", "#33ff57", "#3357ff", "#f1c40f", "#8e44ad"];
        return colors[Math.floor(Math.random() * colors.length)];
    }

});