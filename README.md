# Space Invader 🚀

A classic, retro-inspired arcade shooter built purely with **Vanilla JavaScript, HTML5, and CSS3**. Defend the galaxy from an impending alien threat across three increasingly difficult waves.

## 🌟 Features

* **Classic Arcade Gameplay:** Smooth player movement, rapid-fire mechanics, and classic alien fleet formations.
* **Progressive Difficulty:** Survive through 3 distinct levels where enemies grow more aggressive.
* **Score & Time Tracking:** Try to beat the game as fast as possible while racking up the highest score.
* **Fully Functional UI:** Includes an interactive start screen, a pause menu with wave-clear text, and distinct Win/Loss states.
* **Zero Dependencies:** No frameworks, no build tools, and no external libraries required. 100% native web code.

## 🎮 How to Play

### Controls
* **Left Arrow (`←`)**: Move your ship to the left.
* **Right Arrow (`→`)**: Move your ship to the right.
* **Spacebar**: Fire lasers (Hold or mash to shoot).
* **Escape (`ESC`)**: Pause/Unpause the game.

### Objective
Destroy all aliens before they reach the bottom of the screen or hit you with their projectiles. You have **3 lives** and a maximum of **90 seconds** to clear all three waves and save the galaxy!

## 🚀 Installation & Setup

Since this game is built with standard web technologies, there is no complex setup required.

1.  **Download or Clone** the repository to your local machine.
2.  Ensure you have the following folder structure:
    ```text
    /
    ├── index.html
    ├── style.css
    ├── script.js
    └── images/
        ├── alien.png
        ├── ship.png
        └── icon.png
    ```
3.  **Run the game:** Double-click the `index.html` file to open it in any modern web browser (Chrome, Firefox, Edge, Safari).

## 🛠️ Technical Details

* **Game Loop:** The game utilizes `requestAnimationFrame` for smooth, optimized rendering.
* **Collision Detection:** Uses native DOM `getBoundingClientRect()` to detect overlaps between projectiles, aliens, and the player.
* **State Management:** Vanilla JS variables handle the game state (`isPaused`, `started`, `lose`, `level`, etc.), ensuring accurate transitions between waves.
* **Memory Management:** Arrays dynamically track and clean up off-screen projectiles to prevent memory leaks and "ghost" DOM elements.

## 🎨 Credits & Assets

* **Code:** Developed entirely in Vanilla JS.
* **Assets:** Custom sprites used for the player ship and alien invaders (`/images/` directory).

---
*“The galaxy mourns its fallen hero... but legends never die. Rise again and reclaim the stars!”*
