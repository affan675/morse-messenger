# 📡 Morse Messenger

**Turn your browser into a high-tech telegraph station.**

Morse Messenger is a web-based communication tool that translates text into Morse code—complete with visual light pulses and audible square-wave beeps. Designed with a sleek, neon-drenched aesthetic, it bridges the gap between classic radio communication and modern web design.

---

## 🎨 Design Philosophy
This project focuses on a **"Modern Dark Glassmorphism"** aesthetic.
- **Glassmorphism**: Translucent panels with blur effects for a futuristic, HUD-like feel.
- **Neon-Contrast**: High-visibility cyan and magenta accents against a deep, technical charcoal background.
- **Responsive Layout**: A fluid, grid-based UI that adapts seamlessly from desktop to mobile.

---

## 🛠 Tech Stack
* **HTML5/CSS3**: Custom design system with CSS variables and glass-effect overlays.
* **Vanilla JavaScript (ES6+)**: Orchestrates logic without external dependencies.
* **Web Audio API**: Generates real-time, precision-timed square-wave oscillator signals.
* **Async/Await**: Manages the timing-critical Morse code transmission without blocking the main browser thread.

---

## 📂 Project Structure
```
morse-messenger/
│
├── index.html          # Main application shell
├── css/
│   └── style.css       # Aesthetic UI system (300+ lines)
├── js/
│   ├── app.js          # Core logic & async timing engine
│   ├── translator.js   # Morse dictionary mapping
│   ├── visualizer.js   # DOM and animation handler
│   └── audioEngine.js  # Web Audio sound synthesis
```
### 🚀 Getting Started

#### Prerequisites
* A modern web browser (Chrome, Firefox, Edge, or Safari).
* No build steps required. This is a static web application.

#### Installation
1. Clone this repository:
   ```
   git clone [https://github.com/yourusername/morse-messenger.git](https://github.com/yourusername/morse-messenger.git)

   ```

Open `index.html` in your favorite web browser.

---

### 🎮 How to Use

#### Transmit Mode:
* Type your message into the text area.
* Click **"Transmit"**.
* Watch the glowing light pulse in real-time as the app highlights the current character being broadcast.

#### Receive Mode:
* Click **"Receive Mode"**.
* Click and hold the button for short durations (dots) and long durations (dashes).
* The system decodes your rhythm back into text in the transcript window.

---

### 🏗 Key Features

* **Precision Timing**: Uses `Promises` and `setTimeout` to strictly adhere to international Morse code duration standards (Dot = 1 unit, Dash = 3 units).
* **Visual Feedback**: Glowing UI elements that react to every pulse.
* **Accessibility**: Text-transcript window that provides a live visual trail of the message flow.

---

### 📜 License
This project is open-source. Feel free to modify, break, and rebuild the logic to suit your needs!

*Built with passion for code and classic radio vibes.*