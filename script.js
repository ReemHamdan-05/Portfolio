  //loading :
window.addEventListener("load", () => {
    setTimeout(() => {
        document.getElementById("loader").classList.add("loader-hide");

        setTimeout(() => {
            document.getElementById("loader").style.display = "none";
        }, 600);

    }, 1500);
});

// Auto-typing effect :
function autoType(elementId, texts, speed = 190, pause = 1000) {

    const el = document.getElementById(elementId);

    let textIndex = 0;
    let charIndex = 0;
    let deleting = false;

    function tick() {

        const current = texts[textIndex];

        if (!deleting) {

            el.textContent = current.slice(0, ++charIndex);

            if (charIndex === current.length) {
                deleting = true;
                setTimeout(tick, pause);
                return;
            }

        } else {

            el.textContent = current.slice(0, --charIndex);

            if (charIndex === 0) {
                deleting = false;
                textIndex = (textIndex + 1) % texts.length;
            }
        }

        setTimeout(tick, deleting ? speed / 2 : speed);
    }

    tick();
}

autoType("typed", [
    "Software Engineer",
    "Front-End Developer",
]);

