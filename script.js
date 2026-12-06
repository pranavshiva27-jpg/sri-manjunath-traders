
console.log("Sri Manjunath Traders website loaded successfully!");

document.addEventListener("DOMContentLoaded", function () {
    const contactButton = document.querySelector(".btn");

    const contactSection = document.getElementById("contact");

    if (contactButton && contactSection) {
        contactButton.addEventListener("click", function () {
            console.log("Customer is interested in our MS Pipes.");
        });
    }
});
