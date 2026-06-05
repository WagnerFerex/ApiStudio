export const STORAGE_KEY = 'savedApiRequests';

export function loadAll() {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        const parsed = raw ? JSON.parse(raw) : [];
        return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
        console.warn('Falha ao ler savedApiRequests do localStorage:', e);
        return [];
    }
}

export function saveAll(list) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
}

export function add(request) {
    const list = loadAll();
    list.unshift(request);
    saveAll(list);
    return list;
}
