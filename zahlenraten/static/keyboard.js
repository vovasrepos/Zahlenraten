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

// Übersicht der Tastenkürzel (natives <dialog>: hält den Fokus, Esc schließt,
// danach kehrt der Fokus zur auslösenden Schaltfläche zurück).
const dialog = document.getElementById('shortcuts');
const toggle = document.getElementById('shortcuts-enabled');
const STORAGE_KEY = 'zahlenraten-einzeltasten';
const shortcutsEnabled = () => localStorage.getItem(STORAGE_KEY) !== 'aus';
if (dialog && typeof dialog.showModal === 'function') {
    document.querySelectorAll('[aria-controls="shortcuts"]').forEach((button) => {
        button.hidden = false;
        button.addEventListener('click', () => dialog.showModal());
    });
    toggle.checked = shortcutsEnabled();
    toggle.addEventListener('change', () => {
        if (toggle.checked) localStorage.removeItem(STORAGE_KEY);
        else localStorage.setItem(STORAGE_KEY, 'aus');
    });
}

// Einzeltasten-Kürzel (z. B. N = Nochmal spielen), nur wenn kein Eingabefeld aktiv ist
// und sie nicht abgeschaltet wurden (WCAG 2.1.4 „Tastaturkürzel“).
document.addEventListener('keydown', (event) => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.repeat) return;
    if (!shortcutsEnabled() || (dialog && dialog.open)) return;
    if (event.target.closest('input, textarea, select, [contenteditable="true"]')) return;
    const target = document.querySelector(`[data-shortcut="${CSS.escape(event.key.toLowerCase())}"]:not([hidden])`);
    if (target) {
        event.preventDefault();
        target.click();
    }
});

// Nach einem Sprung zur Bestenliste (Link oder Taste B) den Fokus dorthin setzen,
// damit Screenreader und Tab-Reihenfolge an der richtigen Stelle weitermachen.
const focusHashTarget = () => {
    const section = location.hash && document.getElementById(location.hash.slice(1));
    if (section && section.tabIndex === -1) section.focus();
};
window.addEventListener('hashchange', focusHashTarget);
focusHashTarget();
