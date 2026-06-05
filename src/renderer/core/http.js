export async function sendRequest({ method, url, body }) {
    const start = Date.now();
    try {
        const response = await fetch(url, {
            method,
            headers: { 'Content-Type': 'application/json' },
            body: body ? JSON.stringify(body) : null,
        });

        const bodyText = await response.text();
        const elapsedMs = Date.now() - start;
        const sizeBytes = new Blob([bodyText]).size;
        const headers = Object.fromEntries(response.headers.entries());

        return {
            ok: true,
            status: response.status,
            statusText: response.statusText,
            headers,
            bodyText,
            elapsedMs,
            sizeBytes,
        };
    } catch (error) {
        return {
            ok: false,
            error,
            elapsedMs: Date.now() - start,
        };
    }
}
