// Story situations and choices

const story = {

    start: {
        text: "You wake up in a mysterious forest. You see two paths in front of you. Which path will you choose?",
        choices: [
            { text: "Enter the dark cave 🕳️", next: "cave" },
            { text: "Follow the glowing river 🌊", next: "river" }
        ]
    },

    cave: {
        text: "You enter the dark cave. Suddenly, you discover a treasure chest and hear a strange noise behind you. What will you do?",
        choices: [
            { text: "Open the treasure chest 🎁", next: "treasure" },
            { text: "Run away quickly 🏃", next: "monster" }
        ]
    },

    river: {
        text: "You follow the glowing river and discover a wooden bridge and a small boat. What will you choose?",
        choices: [
            { text: "Cross the bridge 🌉", next: "bridge" },
            { text: "Take the boat 🚣", next: "boat" }
        ]
    },

    treasure: {
        text: "Congratulations! 🎉 You opened the treasure chest and discovered gold and diamonds. YOU WIN!",
        ending: true
    },

    monster: {
        text: "Oh no! 😱 A monster appeared behind you! You couldn't escape. GAME OVER!",
        ending: true
    },

    bridge: {
        text: "Amazing! You cross the bridge and discover a secret golden key. It unlocks a hidden treasure room. You found the SECRET ENDING! 🗝️",
        ending: true
    },

    boat: {
        text: "You sail down the river and reach a peaceful island. You are safe, but the treasure remains undiscovered. ADVENTURE COMPLETE!",
        ending: true
    }

};


// Start the adventure

function startGame() {
    showScene("start");
}


// Display a story situation

function showScene(sceneName) {

    const currentScene = story[sceneName];

    document.getElementById("story").textContent =
        currentScene.text;

    const choices = document.getElementById("choices");

    choices.innerHTML = "";

    // Check if the story has ended

    if (currentScene.ending) {

        choices.innerHTML =
            '<button onclick="startGame()">Play Again 🔄</button>';

    } else {

        // Display the available choices

        for (let i = 0; i < currentScene.choices.length; i++) {

            const button = document.createElement("button");

            button.textContent = currentScene.choices[i].text;

            button.onclick = function() {
                showScene(currentScene.choices[i].next);
            };

            choices.appendChild(button);
        }
    }
}