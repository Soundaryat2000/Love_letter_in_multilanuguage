
const hotspotLayer = document.getElementById("hotspotLayer");

// Heart positions
const hearts = [
    // Upper-left and upper-middle
    { name: "Tamil", left: 22.5, top: 19.8, width: 12.7, height: 13.2, audio: "audios/Tamil.m4a" },
    { name: "Swedish", left: 24.4, top: 5.6, width: 9.6, height: 11.6 ,audio: "audios/swedish.m4a"},
    { name: "Malayalam", left: 34.3, top: 11.0, width: 10.7, height: 13.5 ,audio: "audios/malayalam.m4a"},
    { name: "Russian", left: 14.4, top: 11.8, width: 10.1, height: 12.5 ,audio: "audios/russian.m4a"},
    { name: "Telugu", left: 7.7, top: 21.9, width: 11.5, height: 14.0 ,audio: "audios/Telugu.m4a"},
    { name: "Turkish", left: 16.4, top: 31.2, width: 10.5, height: 12.1, audio: "audios/Turkish.m4a" },
    { name: "Marathi", left: 5.6, top: 37.5, width: 11.3, height: 13.9 ,audio: "audios/Marathi.m4a"},

    // Upper-middle and right
    { name: "Hindi", left: 54.2, top: 6.2, width: 11.5, height: 14.4 , audio: "audios/Hindi.m4a"},
    { name: "Finnish", left: 65.4, top: 1.7, width: 10.0, height: 10.4 , audio: "audios/Finnish .m4a"},
    { name: "Kannada", left: 65.2, top: 13.9, width: 10.4, height: 11.5 , audio: "audios/kannada .m4a"},
    { name: "Urdu", left: 44.0, top: 18.4, width: 11.3, height: 11.9 , audio: "audios/urdhu.m4a"},
    { name: "Bengali", left: 34.4, top: 27.3, width: 11.3, height: 12.9 , audio: "audios/Bengali.m4a"},
    { name: "German", left: 55.6, top: 21.9, width: 10.1, height: 12.6 , audio: "audios/Getman.m4a"},
    { name: "Indonesian", left: 71.0, top: 24.7, width: 9.7, height: 11.8 , audio: "audios/Indonesian.m4a"},
    { name: "Danish", left: 78.1, top: 16.3, width: 9.6, height: 12.2 , audio: "audios/Danish.m4a"},

    // Middle
    { name: "Spanish", left: 16.4, top: 61.8, width: 10.4, height: 11.1 ,audio: "audios/spanish .m4a"},
    { name: "Malay", left: 46.8, top: 30.3, width: 9.5, height: 11.1, audio: "audios/Malay.m4a" },
    { name: "Korean", left: 62.0, top: 31.3, width: 8.1, height: 10.0, audio: "audios/korean.m4a" },
    { name: "Japanese", left: 80.3, top: 31.1, width: 9.9, height: 11.3, audio: "audios/japanese .m4a" },
    { name: "Thai", left: 71.8, top: 38.9, width: 9.6, height: 11.5, audio: "audios/Thai.m4a" },
    { name: "English", left: 17.1, top: 40.5, width: 56.0, height: 11.8, shape: "oval", audio: "audios/English.m4a" },

    // Lower-middle
    { name: "Chinese", left: 8.9, top: 53.9, width: 9.9, height: 12.0, audio: "audios/chineese.m4a" },
    { name: "French", left: 24.9, top: 54.1, width: 8.5, height: 10.8, audio: "audios/French.m4a" },
    { name: "Greek", left: 38.0, top: 52.6, width: 9.4, height: 10.8, audio: "audios/Greek.m4a" },
    { name: "Hebrew", left: 56.1, top: 52.7, width: 11.3, height: 12.3, audio: "audios/Hebrew.m4a" },
    { name: "Polish", left: 69.5, top: 51.0, width: 8.8, height: 10.0, audio: "audios/polish.m4a" },
    { name: "Czech", left: 81.0, top: 44.5, width: 8.9, height: 11.1, audio: "audios/czech.m4a" },

    // Bottom
    { name: "Arabic", left: 30.5, top: 62.9, width: 9.2, height: 11.8 , audio: "audios/arabic.m4a"},
    { name: "Portuguese", left: 42.7, top: 62.8, width: 10.0, height: 12.7 , audio: "audios/Portuguese.m4a"},
    { name: "Dutch", left: 54.2, top: 66.0, width: 8.8, height: 11.5 , audio: "audios/Dutch.m4a"},
    { name: "Vietnamese", left: 64.4, top: 70.2, width: 8.1, height: 10.5 , audio: "audios/Vietnamese.m4a"},
    { name: "Filipino", left: 69.5, top: 62.7, width: 8.9, height: 10.7 , audio: "audios/filipino.m4a"},
    { name: "Italian", left: 77.0, top: 58.4, width: 8.5, height: 10.3, audio: "audios/Italian.m4a" }
];
let currentAudio = null;
// Create buttons automatically
hearts.forEach(function(heart, index) {

    const button = document.createElement("button");

    button.className = "heart-button " + (heart.shape || "heart");

    button.style.left = heart.left + "%";
    button.style.top = heart.top + "%";
    button.style.width = heart.width + "%";
    button.style.height = heart.height + "%";

    button.addEventListener("click", function() {

    // Stop the previous recording
    if (currentAudio) {
        currentAudio.pause();
        currentAudio.currentTime = 0;
    }

    // Play the selected recording
    currentAudio = new Audio(heart.audio);
    currentAudio.play().catch(function(error) {
        console.log("Audio playback failed:", error);
    });

});

    hotspotLayer.appendChild(button);

});



const openLetter = document.getElementById("openLetter");
const poemContainer = document.getElementById("poemContainer");
const poemVoice = new Audio("audios/lovePoem.m4a");
poemVoice.volume = 0.85;
const poemText = document.getElementById("poemText");

const poem = [
    "மொழி வெவ்வேறாய் இருந்தாலும் அர்த்தம் ஒன்றுதான்…",
    "உடல் வெவ்வேறாய் இருந்தாலும் நம் காதல் ஒன்றுதான்…",
    "",
    "பல வேறு மொழிகளிலே நான் சொல்ல வருவது,",
    "என் பல நூறு உணர்ச்சிகளின் வெளிப்பாடு…",
    "",
    "உன் இனிய பிறந்த நாளில் நான் வேண்டும் வரமொன்று…",
    "",
    "பார்க்கும் இடமெல்லாம் உன் முகமாக,",
    "கேட்கும் குரலெல்லாம் உன் குரலாக,",
    "நான் இருக்கும் நாள் வரையில் உன் அருகிலேயே இருக்கும்",
    "அந்த ஒரு வரம் தருவாயா?",
    "",
    "வரம் ஒன்றை நான் பெற்று,",
    "வாழ்த்தொன்றை உனக்களிப்பேன்…",
    "",
    "இனிய பிறந்தநாள் வாழ்த்துகள் என் அன்பே…",
    "",
    "Wish you many more happy birthdays, my love! ❤️"
];

openLetter.addEventListener("click", function() {

    openLetter.classList.add("opened");

    setTimeout(function() {
        poemVoice.currentTime = 0;
        poemVoice.play().catch(error => {
        console.log("Audio playback failed:", error);
          });
        poemContainer.classList.add("show-poem");
        poemText.innerHTML = "";

        let lineIndex = 0;

        function typeNextLine() {

            if (lineIndex >= poem.length) return;

            const line = poem[lineIndex];

            if (line === "") {
                const space = document.createElement("div");
                space.style.height = "15px";
                poemText.appendChild(space);
                lineIndex++;
                setTimeout(typeNextLine, 300);
                return;
            }

            const span = document.createElement("span");
            span.className = "poem-line typing-cursor";
            poemText.appendChild(span);

            let charIndex = 0;

            function typeCharacter() {

                if (charIndex < line.length) {
                    span.textContent += line.charAt(charIndex);
                    charIndex++;
                    setTimeout(typeCharacter, 90);
                } else {
                    span.classList.remove("typing-cursor");
                    lineIndex++;
                    setTimeout(typeNextLine, 500);
                }

            }

            typeCharacter();
        }

        typeNextLine();

    }, 900);

});

