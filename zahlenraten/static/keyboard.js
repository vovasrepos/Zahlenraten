// Tastatursteuerung als progressive Verbesserung.
// Ohne JavaScript funktioniert alles weiter mit Tab, Enter und Leertaste.

// Tippfeld: ↑/↓ ±1, Umschalt+↑/↓ oder Bild↑/Bild↓ ±10, Esc leert das Feld.
const guess = document.getElementById('guess');
if (guess) {
    const lower = Number(guess.dataset.lower);
    const upper = Number(guess.dataset.upper);
    const steps = { ArrowUp: 1, ArrowDown: -1, PageUp: 10, PageDown: -10 };
    guess.addEventListener('keydown', (event) => {
        if (event.altKey || event.ctrlKey || event.metaKey) return;
        if (event.key === 'Escape' && guess.value) {
            event.preventDefault();
            guess.value = '';
            return;
        }
        if (!(event.key in steps)) return;
        event.preventDefault();
        const step = steps[event.key] * (event.shiftKey && Math.abs(steps[event.key]) === 1 ? 10 : 1);
        const text = guess.value.trim();
        // Leeres oder ungültiges Feld startet in der Mitte des noch möglichen Bereichs.
        const next = /^\d+$/.test(text) ? Number(text) + step : Math.floor((lower + upper) / 2);
        guess.value = String(Math.min(upper, Math.max(lower, next)));
        guess.select();
    });
}

// Einzeltasten-Kürzel (z. B. N = Nochmal spielen), nur wenn kein Eingabefeld aktiv ist.
document.addEventListener('keydown', (event) => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.repeat) return;
    if (event.target.closest('input, textarea, select, [contenteditable="true"]')) return;
    const target = document.querySelector(`[data-shortcut="${CSS.escape(event.key.toLowerCase())}"]`);
    if (target) {
        event.preventDefault();
        target.click();
    }
});
