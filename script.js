
// This file is kept for small interactive features.

// When someone clicks the gift,
// the page moves to the surprise section.

const gift = document.querySelector(".gift");

gift.addEventListener("click", function() {

    document.querySelector("#surprise").scrollIntoView({
        behavior: "smooth"
    });

});

