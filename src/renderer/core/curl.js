function shellEscape(s) {
    return String(s).replace(/'/g, `'\\''`);
}

export function toCurl({ method, url, body }) {
    const upper = String(method || 'GET').toUpperCase();
    const lines = [`curl -X ${upper} '${shellEscape(url)}'`];
    lines.push(`  -H 'Content-Type: application/json'`);
    lines.push(`  -H 'Accept: application/json'`);

    if (body && upper !== 'GET' && upper !== 'HEAD') {
        const bodyStr = typeof body === 'string' ? body : JSON.stringify(body);
        lines.push(`  -d '${shellEscape(bodyStr)}'`);
    }

    return lines.join(' \\\n');
}
