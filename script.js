const btn = document.getElementById("helloBtn");
const greeting = document.getElementById("greeting");

btn.addEventListener("click", () => {
    greeting.textContent = "Hello, World!";

    // Toggle the "clicked" class each time the button is pressed
    btn.classList.toggle("clicked");
});