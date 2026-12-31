const messageElement = document.getElementById("message");
const continueButton = document.getElementById("continueButton");

let typingInterval;
let typingFinished = false;
let letterOpened = false;

function showPage(pageId) {

    document.querySelectorAll(".page").forEach(page => {
        page.classList.remove("active");
    });

    document.getElementById(pageId).classList.add("active");

    window.scrollTo(0, 0);
}


// HOME TO STORY

function startJourney() {

    clearInterval(typingInterval);

    typingFinished = false;
    continueButton.disabled = true;
    messageElement.textContent = "";

    showPage("story");
    
    ourSong.play()
    .then(() => {
        musicButton.textContent = "❚❚ Pause Music ❤️";
    })
    .catch(error => {
        console.log("Music playback failed:", error);
    });

    const message =
        "Every moment with you makes my life more beautiful. I'm so lucky to have you in my life, Sara. And I can't wait to make more memories with you in 2027. ❤️";

    let i = 0;

    typingInterval = setInterval(() => {

        messageElement.textContent += message.charAt(i);
        i++;

        if (i >= message.length) {

            clearInterval(typingInterval);

            typingFinished = true;
            continueButton.disabled = false;
        }

    }, 45);
}


// STORY TO MEMORIES

function nextPage() {

    if (!typingFinished) {
        return;
    }

    showPage("memories");
}


// MEMORIES TO LETTER

function goToLetter() {

    showPage("letter");

}


// OPEN LOVE LETTER

function openLetter() {

    if (letterOpened) {
        return;
    }

    letterOpened = true;

    const envelope = document.getElementById("envelope");
    const paper = document.getElementById("letterPaper");
    const hint = document.getElementById("clickHint");

    envelope.classList.add("open");

    hint.textContent = "A letter written just for you ❤️";

    setTimeout(() => {

        paper.classList.add("show");

        setTimeout(() => {

            paper.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        }, 300);

    }, 900);

}
// MEMORIES TO DATES

function goToDates() {
    showPage("dates");
}


// DATE MESSAGES

const dateMessages = [
    "لو رجع بيا الزمن لليوم دا تاني هاخد نفس القرار بنفس كل حاجه بدون تردد وعمري مندمت علي معرفتك ❤️",

    "اليوم دا محفور في ذاكرتي لما خرجنا بعد الجيم وانتي كنتي عسوله اوي وخرجتي معايا عشان تخرجيني من ضغوطات ومشاكل اينعم مكنش وقت كتير بس بجد اتمني يتكرر تاني بس و احنا قدام الناس و مش خايفين من حاجه و مش خايفين من كلام الناس ❤️",

    "اتمني التاريخ دا يجي علينا و احنا لسه مع بعض و احنا بنحب بعض اكتر كمان متشوق اوي لليوم دا و باذن الله قريب نزود تواريخ تانيه لاحداث اهم زي مثلا خطوبتنا قرايه فتحتنا كتب كتابنا بحبك يا سرسورتي ❤️"
];

function showDateMessage(index) {

    const messageBox = document.getElementById("dateMessage");

    messageBox.innerHTML = "";

    const message = document.createElement("p");

    message.textContent = dateMessages[index];

    messageBox.appendChild(message);

    messageBox.classList.remove("show");

    setTimeout(() => {
        messageBox.classList.add("show");
    }, 50);
}


// MUSIC PLAYER

const ourSong = document.getElementById("ourSong");
const musicButton = document.getElementById("musicButton");

function toggleMusic() {

    if (ourSong.paused) {

        ourSong.load();

        ourSong.play()
            .then(() => {
                musicButton.textContent = "❚❚ Pause Our Song ❤️";
            })
            .catch(error => {
                console.log("Music playback failed:", error);
                musicButton.textContent = "Tap Again To Play ❤️";
            });

    } else {

        ourSong.pause();
        musicButton.textContent = "▶ Play Our Song ❤️";

    }
}
// LOVE LETTER TO HAPPY NEW YEAR

function goToNewYear() {

    showPage("newYear");

    const celebration = document.getElementById("celebration");

    celebration.innerHTML = "";

    const symbols = ["❤️", "💖", "✨", "⭐", "💕", "🎆"];

    for (let i = 0; i < 45; i++) {

        const particle = document.createElement("span");

        particle.textContent =
            symbols[Math.floor(Math.random() * symbols.length)];

        particle.style.left = Math.random() * 100 + "%";

        particle.style.fontSize =
            (15 + Math.random() * 25) + "px";

        particle.style.animationDuration =
            (4 + Math.random() * 6) + "s";

        particle.style.animationDelay =
            (Math.random() * 5) + "s";

        celebration.appendChild(particle);
    }
}
