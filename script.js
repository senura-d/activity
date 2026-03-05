const characters = [
    { name: "Garfield", file: "Garfield.jpg" },
    { name: "Odie", file: "Odie.jpg" },
    { name: "Nermal", file: "Nermal.jpg" },
    { name: "Pooky", file: "Pooky.jpg" },
    { name: "Jon", file: "Jon.jpg" },
    { name: "AlienX", file: "AlienX.webp" }
];

const selectBox = document.getElementById('characterSelect');
const imageDisplay = document.getElementById('characterImage');

// Fill the box
characters.forEach(char => {
    let option = document.createElement('option');
    option.value = char.file; // The value is now the full filename
    option.text = char.name;
    selectBox.appendChild(option);
});

// Change image logic
selectBox.addEventListener('change', function() {
    // This now correctly points to images/Garfield.jpg or images/AlienX.webp
    imageDisplay.src = `images/${this.value}`;
});