function showBlessing() {
    const blessings = [
        "Mahadev is always with you 🕉️",
        "Shiv kripa tum par sada bani rahe 🙏",
        "Har problem ka solution Mahadev hai 🔱",
        "Om Namah Shivaya ✨"
    ];

    const random = Math.floor(Math.random() * blessings.length);
    document.getElementById("blessing").innerText = blessings[random];
}