const Visualizer = {
    light: document.getElementById('light'),
    transcript: document.getElementById('transcript'),

    setLight(isOn) {
        if (isOn) {
            this.light.classList.add('glow');
        } else {
            this.light.classList.remove('glow');
        }
    },

    renderTranscript(text) {
        this.transcript.innerHTML = '';
        text.split('').forEach((char, index) => {
            const span = document.createElement('span');
            span.textContent = char;
            span.className = 'char';
            span.id = `char-${index}`;
            this.transcript.appendChild(span);
        });
    },

    highlightChar(index) {
        document.querySelectorAll('.char').forEach(el => el.classList.remove('active'));
        const activeSpan = document.getElementById(`char-${index}`);
        if (activeSpan && activeSpan.textContent !== ' ') {
            activeSpan.classList.add('active');
        }
    },

    appendDecodedChar(char) {
        this.transcript.textContent += char;
    }
};