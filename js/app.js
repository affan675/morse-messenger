// Timing rules (in milliseconds)
const UNIT = 100;
const DOT = UNIT;
const DASH = UNIT * 3;
const INTRA_CHAR_GAP = UNIT;
const INTER_CHAR_GAP = UNIT * 3;
const WORD_GAP = UNIT * 7;

// DOM Elements
const textInput = document.getElementById('textInput');
const encodeBtn = document.getElementById('encodeBtn');
const decodeBtn = document.getElementById('decodeBtn');

// Helper: Async sleep
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

async function transmit() {
    const text = textInput.value.trim();
    if (!text) return;

    // UI State
    encodeBtn.disabled = true;
    textInput.disabled = true;
    Visualizer.renderTranscript(text);
    
    const morseArray = Translator.textToMorse(text);

    for (let i = 0; i < morseArray.length; i++) {
        const sequence = morseArray[i];
        Visualizer.highlightChar(i);

        if (sequence === ' ') {
            await delay(WORD_GAP);
            continue;
        }

        for (let j = 0; j < sequence.length; j++) {
            const symbol = sequence[j];
            const duration = symbol === '.' ? DOT : DASH;

            // Turn ON
            Visualizer.setLight(true);
            AudioEngine.play(duration);
            await delay(duration);

            // Turn OFF (Intra-character gap)
            Visualizer.setLight(false);
            if (j < sequence.length - 1) {
                await delay(INTRA_CHAR_GAP);
            }
        }
        
        // Inter-character gap
        await delay(INTER_CHAR_GAP);
    }

    // Reset UI State
    encodeBtn.disabled = false;
    textInput.disabled = false;
    document.querySelectorAll('.char').forEach(el => el.classList.remove('active'));
}

// --- DECODE MODE (Bonus) ---
let isDecoding = false;
let pressStartTime = 0;
let currentSequence = "";
let charTimeout = null;

function handlePress(e) {
    if (!isDecoding || e.button !== 0) return; // Only left click
    
    // Clear the timeout that resolves a character
    clearTimeout(charTimeout);
    
    pressStartTime = performance.now();
    Visualizer.setLight(true);
    // Start a long beep, we don't know how long yet so just play for 2s max
    AudioEngine.play(2000); 
}

function handleRelease(e) {
    if (!isDecoding || e.button !== 0) return;
    
    Visualizer.setLight(false);
    
    // Stop the audio immediately by re-initializing the context's gain (simplification)
    if(AudioEngine.ctx) AudioEngine.ctx.suspend().then(() => AudioEngine.ctx.resume());

    const duration = performance.now() - pressStartTime;
    
    // Threshold: Anything under 200ms is a dot, otherwise dash
    currentSequence += (duration < 200) ? '.' : '-';

    // If no click happens for 600ms, assume the character is finished
    charTimeout = setTimeout(() => {
        if (currentSequence) {
            const decoded = Translator.morseToChar(currentSequence);
            Visualizer.appendDecodedChar(decoded);
            currentSequence = "";
        }
    }, 600);
}

function toggleDecodeMode() {
    isDecoding = !isDecoding;
    if (isDecoding) {
        decodeBtn.style.backgroundColor = "var(--neon-color)";
        decodeBtn.style.color = "var(--bg-color)";
        Visualizer.transcript.innerHTML = "";
        textInput.disabled = true;
        encodeBtn.disabled = true;
    } else {
        decodeBtn.style.backgroundColor = "";
        decodeBtn.style.color = "";
        textInput.disabled = false;
        encodeBtn.disabled = false;
        currentSequence = "";
    }
}

// Event Listeners
encodeBtn.addEventListener('click', transmit);
decodeBtn.addEventListener('click', toggleDecodeMode);

// Decode mode listeners (mousedown/up for hold duration)
decodeBtn.addEventListener('mousedown', handlePress);
window.addEventListener('mouseup', handleRelease);