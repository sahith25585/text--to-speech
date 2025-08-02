let speech = new SpeechSynthesisUtterance();
let voices = [];
let voiceSelect = document.querySelector("select");
function loadVoices() {
    voices = window.speechSynthesis.getVoices();
    if (voices.length > 0) {
        speech.voice = voices[0]; 
        voiceSelect.innerHTML = '';
        voices.forEach((voice, i) => {
            let option = document.createElement('option');
            option.textContent = voice.name;
            option.value = i;
            voiceSelect.appendChild(option);
        });
    }
}
window.speechSynthesis.onvoiceschanged = loadVoices;
function ensureVoicesLoaded() {
    if (voices.length === 0) {
        setTimeout(ensureVoicesLoaded, 100); 
    } else {
        loadVoices(); 
    }
}
ensureVoicesLoaded();
voiceSelect.addEventListener("change", () => {
    const selectedVoice = voices[voiceSelect.value] || voices[0];
    speech.voice = selectedVoice;
});
document.querySelector("button").addEventListener("click", () => {
    speech.text = document.querySelector("textarea").value;
    if (speech.text.trim() !== "") {
        window.speechSynthesis.speak(speech);
    } else {
        alert("Please enter some text to speak.");
    }
});
