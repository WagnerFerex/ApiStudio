import { sendRequest } from '../core/http.js';
import {
    escapeHTML,
    formatDuration,
    formatSize,
    statusColorClass,
    highlightJSON,
    withLineNumbers,
} from '../core/format.js';
import { setupTabs, activatePane } from '../core/tabs.js';

const els = {
    method: () => document.getElementById('method'),
    url: () => document.getElementById('url-input'),
    body: () => document.getElementById('request-body'),
    sendBtn: () => document.getElementById('send-btn'),
    status: () => document.getElementById('status-code'),
    time: () => document.getElementById('response-time'),
    size: () => document.getElementById('response-size'),
    headersCount: () => document.getElementById('headers-count'),
    headersDisplay: () => document.getElementById('headers-display'),
    responseBody: () => document.getElementById('response-body'),
    copyBtn: () => document.getElementById('copy-response'),
};

function setLoadingState() {
    els.status().className = 'status-value';
    els.status().innerHTML = '<span class="status-dot"></span>...';
    els.time().textContent = '...';
    els.size().textContent = '...';
    els.headersCount().textContent = '0';
    els.headersDisplay().innerHTML = '<span class="placeholder">Enviando requisição...</span>';
    els.responseBody().innerHTML = '<span class="placeholder">Enviando requisição...</span>';
}

function prettyBodyIfJSON(text) {
    try {
        return JSON.stringify(JSON.parse(text), null, 2);
    } catch (e) {
        return text;
    }
}

function headersToText(headers) {
    return Object.entries(headers)
        .map(([k, v]) => `${k}: ${v}`)
        .join('\n');
}

function renderSuccess(result) {
    const headersText = headersToText(result.headers);
    const pretty = prettyBodyIfJSON(result.bodyText);

    els.status().className = `status-value ${statusColorClass(result.status)}`;
    els.status().innerHTML =
        `<span class="status-dot"></span>${result.status} ${result.statusText || ''}`.trim();
    els.time().textContent = formatDuration(result.elapsedMs);
    els.size().textContent = formatSize(result.sizeBytes);
    els.headersCount().textContent = Object.keys(result.headers).length;
    els.headersDisplay().innerHTML = withLineNumbers(escapeHTML(headersText));
    els.responseBody().innerHTML = withLineNumbers(highlightJSON(pretty));

    activatePane('.res-tab', '.res-pane', 'tab', 'body');
}

function renderError(result) {
    const msg = `Falha ao conectar ou erro de rede: ${result.error.message}`;
    els.status().className = 'status-value status-client-error';
    els.status().innerHTML = '<span class="status-dot"></span>ERRO';
    els.time().textContent = '--';
    els.size().textContent = '--';
    els.headersCount().textContent = '0';
    els.headersDisplay().innerHTML = '<span class="placeholder">N/A</span>';
    els.responseBody().innerHTML = withLineNumbers(escapeHTML(msg));
}

async function onSend() {
    const method = els.method().value;
    const url = els.url().value.trim();
    let body = null;

    if (!url) {
        alert("Por favor, insira um URL.");
        return;
    }

    if (['POST', 'PUT'].includes(method)) {
        const bodyContent = els.body().value.trim();
        try {
            body = JSON.parse(bodyContent);
        } catch (e) {
            alert("O Body deve ser um JSON válido.");
            return;
        }
    }

    const sendBtn = els.sendBtn();
    sendBtn.disabled = true;
    setLoadingState();

    try {
        const result = await sendRequest({ method, url, body });
        if (result.ok) {
            renderSuccess(result);
        } else {
            console.error("Erro na requisição:", result.error);
            renderError(result);
        }
    } finally {
        sendBtn.disabled = false;
    }
}

async function onCopy() {
    try {
        await navigator.clipboard.writeText(els.responseBody().textContent || '');
    } catch (e) {
        console.error('Falha ao copiar:', e);
    }
}

export function initResponse() {
    setupTabs('.res-tab', '.res-pane', 'tab');
    els.sendBtn().addEventListener('click', onSend);
    els.copyBtn().addEventListener('click', onCopy);
}
