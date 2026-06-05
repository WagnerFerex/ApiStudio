export function escapeHTML(s) {
    return String(s)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

export function formatDuration(ms) {
    if (ms < 1000) return `${ms} ms`;
    return `${(ms / 1000).toFixed(2)} s`;
}

export function formatSize(bytes) {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function statusColorClass(status) {
    if (!status) return '';
    if (status >= 200 && status < 300) return 'status-ok';
    if (status >= 300 && status < 400) return 'status-redirect';
    if (status >= 400 && status < 500) return 'status-client-error';
    if (status >= 500) return 'status-server-error';
    return 'status-client-error';
}

export function highlightJSON(json) {
    const safe = escapeHTML(json);
    return safe.replace(
        /("(\\u[a-fA-F0-9]{4}|\\[^u]|[^\\"])*"(\s*:)?|\b(true|false|null)\b|-?\d+(?:\.\d+)?(?:[eE][+\-]?\d+)?)/g,
        (match) => {
            let cls = 'code-syntax-number';
            if (/^"/.test(match)) {
                cls = /:\s*$/.test(match) ? 'code-syntax-key' : 'code-syntax-string';
            } else if (/true|false/.test(match)) {
                cls = 'code-syntax-bool';
            } else if (/null/.test(match)) {
                cls = 'code-syntax-null';
            }
            return `<span class="${cls}">${match}</span>`;
        }
    );
}

export function withLineNumbers(text) {
    const lines = text.split('\n');
    const width = String(lines.length).length;
    return lines.map((line, i) =>
        `<span class="line-num">${String(i + 1).padStart(width, ' ')}</span>${line}`
    ).join('\n');
}
