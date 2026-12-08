// Pfeiltasten springen von Element zu Element, Enter löst aus.
// Alles andere kann der Browser selbst: Tab, Enter, Alt+Buchstabe (accesskey),
// autofocus und ↑/↓ im Zahlenfeld. Ohne JavaScript bleibt alles mit Tab bedienbar.
const FOCUSABLE = 'a[href], button, input:not([type="hidden"])';
const follows = (a, b) => b.compareDocumentPosition(a) & Node.DOCUMENT_POSITION_FOLLOWING;

document.addEventListener('keydown', (event) => {
    const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[event.key];
    if (!step || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    const current = document.activeElement;
    const sideways = event.key === 'ArrowLeft' || event.key === 'ArrowRight';
    // Im Namensfeld bewegen ← → den Cursor, im Zahlenfeld ändern ↑ ↓ die Zahl.
    if ((current.type === 'text' && sideways) || (current.type === 'number' && !sideways)) return;
    const items = [...document.querySelectorAll(FOCUSABLE)];
    const next = step > 0
        ? items.find((item) => follows(item, current))
        : items.reverse().find((item) => follows(current, item));
    if (next) {
        event.preventDefault();
        next.focus();
    }
});
