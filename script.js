
const hotspotLayer = document.getElementById("hotspotLayer");

// Heart positions
const hearts = [
    // Upper-left and upper-middle
    { name: "Tamil", left: 22.5, top: 19.8, width: 12.7, height: 13.2 },
    { name: "Swedish", left: 24.4, top: 5.6, width: 9.6, height: 11.6 },
    { name: "Malayalam", left: 34.3, top: 11.0, width: 10.7, height: 13.5 },
    { name: "Russian", left: 14.4, top: 11.8, width: 10.1, height: 12.5 },
    { name: "Telugu", left: 7.7, top: 21.9, width: 11.5, height: 14.0 },
    { name: "Turkish", left: 16.4, top: 61.8, width: 10.4, height: 11.1 },
    { name: "Marathi", left: 5.6, top: 37.5, width: 11.3, height: 13.9 },

    // Upper-middle and right
    { name: "Hindi", left: 54.2, top: 6.2, width: 11.5, height: 14.4 },
    { name: "Finnish", left: 65.4, top: 1.7, width: 10.0, height: 10.4 },
    { name: "Kannada", left: 65.2, top: 13.9, width: 10.4, height: 11.5 },
    { name: "Urdu", left: 44.0, top: 18.4, width: 11.3, height: 11.9 },
    { name: "Bengali", left: 34.4, top: 27.3, width: 11.3, height: 12.9 },
    { name: "German", left: 55.6, top: 21.9, width: 10.1, height: 12.6 },
    { name: "Indonesian", left: 71.0, top: 24.7, width: 9.7, height: 11.8 },
    { name: "Danish", left: 78.1, top: 16.3, width: 9.6, height: 12.2 },

    // Middle
    { name: "Spanish", left: 16.4, top: 31.2, width: 10.5, height: 12.1 },
    { name: "Malay", left: 46.8, top: 30.3, width: 9.5, height: 11.1 },
    { name: "Korean", left: 62.0, top: 31.3, width: 8.1, height: 10.0 },
    { name: "Japanese", left: 80.3, top: 31.1, width: 9.9, height: 11.3 },
    { name: "Thai", left: 71.8, top: 38.9, width: 9.6, height: 11.5 },
    { name: "English", left: 17.1, top: 40.5, width: 56.0, height: 11.8, shape: "oval" },

    // Lower-middle
    { name: "Chinese", left: 8.9, top: 53.9, width: 9.9, height: 12.0 },
    { name: "French", left: 24.9, top: 54.1, width: 8.5, height: 10.8 },
    { name: "Greek", left: 38.0, top: 52.6, width: 9.4, height: 10.8 },
    { name: "Hebrew", left: 56.1, top: 52.7, width: 11.3, height: 12.3 },
    { name: "Polish", left: 69.5, top: 51.0, width: 8.8, height: 10.0 },
    { name: "Czech", left: 81.0, top: 44.5, width: 8.9, height: 11.1 },

    // Bottom
    { name: "Arabic", left: 30.5, top: 62.9, width: 9.2, height: 11.8 },
    { name: "Portuguese", left: 42.7, top: 62.8, width: 10.0, height: 12.7 },
    { name: "Dutch", left: 54.2, top: 66.0, width: 8.8, height: 11.5 },
    { name: "Vietnamese", left: 64.4, top: 70.2, width: 8.1, height: 10.5 },
    { name: "Filipino", left: 69.5, top: 62.7, width: 8.9, height: 10.7 },
    { name: "Italian", left: 77.0, top: 58.4, width: 8.5, height: 10.3 }
];

// Create buttons automatically
hearts.forEach(function(heart, index) {

    const button = document.createElement("button");

    button.className = "heart-button " + (heart.shape || "heart");

    button.style.left = heart.left + "%";
    button.style.top = heart.top + "%";
    button.style.width = heart.width + "%";
    button.style.height = heart.height + "%";

    button.addEventListener("click", function() {
        alert("You clicked " + heart.name + " heart!");
    });

    hotspotLayer.appendChild(button);

});
