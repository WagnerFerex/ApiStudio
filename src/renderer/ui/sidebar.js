import { loadAll, saveAll, add as addToStorage } from '../core/storage.js';
import { toCurl } from '../core/curl.js';
import { escapeHTML } from '../core/format.js';

let savedRequests = loadAll();
let openMenuIndex = null;

const els = {
    list: () => document.getElementById('saved-requests-list'),
    method: () => document.getElementById('method'),
    url: () => document.getElementById('url-input'),
    body: () => document.getElementById('request-body'),
    saveBtn: () => document.getElementById('save-request-btn'),
    menu: () => document.getElementById('options-menu'),
};

function formatDate(ts) {
    return new Date(ts).toLocaleString('pt-BR', {
        day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit'
    });
}

function displayName(req) {
    if (req.name && req.name.trim()) return req.name;
    return req.url || '(sem URL)';
}

export function renderSavedRequests() {
    const listContainer = els.list();
    if (!listContainer) return;

    listContainer.innerHTML = '';

    if (savedRequests.length === 0) {
        listContainer.innerHTML = '<p class="saved-empty">Nenhuma requisição salva.</p>';
        return;
    }

    savedRequests.forEach((req, index) => {
        const item = document.createElement('div');
        item.className = 'saved-item';
        item.dataset.index = index;
        if (openMenuIndex === index) item.classList.add('menu-open');
        item.title = `${req.method} ${req.url}`;
        item.innerHTML = `
            <div class="saved-item-head">
                <span class="method-tag" data-method="${req.method}">${req.method}</span>
                <span class="saved-url">${escapeHTML(displayName(req))}</span>
                <button class="options-btn" data-index="${index}" title="Mais opções" aria-label="Mais opções">⋮</button>
            </div>
            <div class="saved-meta">${formatDate(req.timestamp)}</div>
        `;
        listContainer.appendChild(item);
    });
}

export function loadRequestFromSidebar(index) {
    const req = savedRequests[index];
    if (!req) return;

    const methodEl = els.method();
    methodEl.value = req.method;
    methodEl.dispatchEvent(new Event('change'));

    els.url().value = req.url;
    els.body().value = req.body ? JSON.stringify(req.body, null, 2) : '';

    alert(`Requisição "${req.method} ${req.url}" carregada com sucesso!`);
}

export function saveCurrentRequest() {
    const method = els.method().value;
    const url = els.url().value.trim();
    let bodyContent = els.body().value.trim();
    let bodyData = null;

    if (!url) {
        alert("Por favor, insira um URL para salvar a requisição.");
        return;
    }

    try {
        bodyData = JSON.parse(bodyContent);
    } catch (e) {
        console.warn("Body não é um JSON válido. Salvando como texto puro.");
        bodyData = bodyContent;
    }

    const newRequest = { method, url, body: bodyData, timestamp: Date.now() };

    savedRequests = addToStorage(newRequest);
    renderSavedRequests();
    alert(`Requisição "${method} ${url}" salva com sucesso!`);
}

function closeMenu() {
    const menu = els.menu();
    if (menu) menu.classList.remove('open');
    document.querySelectorAll('.saved-item.menu-open').forEach((el) => el.classList.remove('menu-open'));
    openMenuIndex = null;
}

function openMenuFor(index, anchor) {
    const menu = els.menu();
    if (!menu) return;
    const rect = anchor.getBoundingClientRect();
    const menuWidth = menu.offsetWidth || 180;
    const left = Math.max(8, Math.min(window.innerWidth - menuWidth - 8, rect.right - menuWidth));
    const top = rect.bottom + 4;
    menu.style.top = `${top}px`;
    menu.style.left = `${left}px`;
    menu.classList.add('open');
    openMenuIndex = index;
    anchor.closest('.saved-item')?.classList.add('menu-open');
}

function deleteSavedRequest(index) {
    const req = savedRequests[index];
    if (!req) return;
    if (!confirm(`Excluir a requisição "${displayName(req)}"?`)) return;
    closeMenu();
    savedRequests.splice(index, 1);
    saveAll(savedRequests);
    renderSavedRequests();
}

function renameSavedRequest(index) {
    const req = savedRequests[index];
    if (!req) return;
    const current = displayName(req);
    const next = prompt('Renomear requisição:', current);
    if (next === null) return;
    const trimmed = next.trim();
    if (!trimmed) {
        delete req.name;
    } else if (trimmed !== current) {
        req.name = trimmed;
    }
    closeMenu();
    saveAll(savedRequests);
    renderSavedRequests();
}

async function exportCurlFor(index) {
    closeMenu();
    const req = savedRequests[index];
    if (!req) return;
    const curl = toCurl({ method: req.method, url: req.url, body: req.body });
    try {
        await navigator.clipboard.writeText(curl);
        alert('cURL copiado para a área de transferência.');
    } catch (e) {
        console.error('Falha ao copiar cURL:', e);
        prompt('Não foi possível copiar automaticamente. Selecione e copie:', curl);
    }
}

function handleAction(action) {
    if (openMenuIndex === null) return;
    if (action === 'delete') deleteSavedRequest(openMenuIndex);
    else if (action === 'rename') renameSavedRequest(openMenuIndex);
    else if (action === 'curl') exportCurlFor(openMenuIndex);
}

function onListClick(e) {
    const optionsBtn = e.target.closest('.options-btn');
    if (optionsBtn) {
        e.stopPropagation();
        const index = Number(optionsBtn.dataset.index);
        if (openMenuIndex === index) {
            closeMenu();
        } else {
            openMenuFor(index, optionsBtn);
        }
        return;
    }
    const item = e.target.closest('.saved-item');
    if (item) {
        const index = Number(item.dataset.index);
        loadRequestFromSidebar(index);
    }
}

function onMenuClick(e) {
    const btn = e.target.closest('.menu-item');
    if (!btn) return;
    handleAction(btn.dataset.action);
}

function onDocumentClick(e) {
    if (openMenuIndex === null) return;
    if (!e.target.closest('.options-menu') && !e.target.closest('.options-btn')) {
        closeMenu();
    }
}

function onKeydown(e) {
    if (e.key === 'Escape' && openMenuIndex !== null) {
        closeMenu();
    }
}

export function initSidebar() {
    renderSavedRequests();
    els.saveBtn().addEventListener('click', saveCurrentRequest);
    els.list().addEventListener('click', onListClick);
    els.menu().addEventListener('click', onMenuClick);
    document.addEventListener('click', onDocumentClick);
    document.addEventListener('keydown', onKeydown);
}
