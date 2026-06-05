const METHOD_CLASSES = ['method-GET', 'method-POST', 'method-PUT', 'method-DELETE'];

function applyMethodColor(select) {
    METHOD_CLASSES.forEach((c) => select.classList.remove(c));
    select.classList.add(`method-${select.value}`);
}

export function initUrlBar() {
    const methodSelect = document.getElementById('method');
    applyMethodColor(methodSelect);
    methodSelect.addEventListener('change', () => applyMethodColor(methodSelect));
}
