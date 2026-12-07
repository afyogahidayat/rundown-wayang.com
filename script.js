
document.addEventListener("DOMContentLoaded", () => {

    // OPENING GUNUNGAN

    const hero = document.querySelector(".hero");
    const left = document.querySelector(".curtain-left");
    const right = document.querySelector(".curtain-right");
    const content = document.querySelector(".hero-content");

    if (hero && left && right && content) {

        content.style.opacity = "0";
        content.style.visibility = "hidden";

        let finished = 0;

        function curtainFinished(event) {
            if (
                event.animationName === "openLeft" ||
                event.animationName === "openRight"
            ) {
                finished++;

                if (finished === 2) {
                    content.style.visibility = "visible";
                    content.style.opacity = "1";
                    content.style.transform = "translateY(0)";
                    content.style.transition =
                        "opacity 1.2s ease, transform 1.2s ease";
                }
            }
        }

        left.addEventListener("animationend", curtainFinished);
        right.addEventListener("animationend", curtainFinished);
    }

    // RUNDOWN CARD ANIMATION

    const rundownCards = document.querySelectorAll(".rundown-card");

    const cardObserver = new IntersectionObserver((entries) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {
                entry.target.classList.add("show");
                cardObserver.unobserve(entry.target);
            }

        });

    }, {
        threshold: 0.15
    });

    rundownCards.forEach((card) => {
        cardObserver.observe(card);
    });

});
