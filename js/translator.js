const Translator = {
    dict: {
        'A': '.-', 'B': '-...', 'C': '-.-.', 'D': '-..', 'E': '.', 'F': '..-.',
        'G': '--.', 'H': '....', 'I': '..', 'J': '.---', 'K': '-.-', 'L': '.-..',
        'M': '--', 'N': '-.', 'O': '---', 'P': '.--.', 'Q': '--.-', 'R': '.-.',
        'S': '...', 'T': '-', 'U': '..-', 'V': '...-', 'W': '.--', 'X': '-..-',
        'Y': '-.--', 'Z': '--..', '1': '.----', '2': '..---', '3': '...--',
        '4': '....-', '5': '.....', '6': '-....', '7': '--...', '8': '---..',
        '9': '----.', '0': '-----'
    },
    
    getReverseDict() {
        if (!this.reverseDict) {
            this.reverseDict = Object.fromEntries(
                Object.entries(this.dict).map(([letter, morse]) => [morse, letter])
            );
        }
        return this.reverseDict;
    },

    textToMorse(text) {
        return text.toUpperCase().split('').map(char => {
            if (char === ' ') return ' ';
            return this.dict[char] || '';
        });
    },

    morseToChar(morseSequence) {
        return this.getReverseDict()[morseSequence] || '?';
    }
};