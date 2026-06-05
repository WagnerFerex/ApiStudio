export function setupTabs(tabsSelector, panesSelector, dataKey) {
    const tabs = document.querySelectorAll(tabsSelector);
    const panes = document.querySelectorAll(panesSelector);

    tabs.forEach((tab) => {
        tab.addEventListener('click', () => {
            const target = tab.dataset[dataKey];
            tabs.forEach((t) => t.classList.toggle('active', t === tab));
            panes.forEach((p) => p.classList.toggle('active', p.dataset[dataKey] === target));
        });
    });
}

export function activatePane(tabsSelector, panesSelector, dataKey, target) {
    document.querySelectorAll(tabsSelector).forEach((t) =>
        t.classList.toggle('active', t.dataset[dataKey] === target)
    );
    document.querySelectorAll(panesSelector).forEach((p) =>
        p.classList.toggle('active', p.dataset[dataKey] === target)
    );
}
