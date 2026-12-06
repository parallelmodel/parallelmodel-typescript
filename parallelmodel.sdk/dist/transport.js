export class ParallelModelException extends Error {
    constructor(message, options) { super(message, options); this.name = new.target.name; }
}
export class ParallelModelConfigurationException extends ParallelModelException {
}
export class ParallelModelResponseDecodeException extends ParallelModelException {
}
export class ParallelModelTransportException extends ParallelModelException {
}
export class ParallelModelFileTransferException extends ParallelModelException {
}
export class ParallelModelApiException extends ParallelModelException {
    statusCode;
    body;
    headers;
    constructor(statusCode, body, headers, message) {
        super(message ?? `ParallelModel API request failed (HTTP ${statusCode}).`);
        this.statusCode = statusCode;
        this.body = body;
        this.headers = headers;
    }
    get detail() { return typeof this.body === 'object' && this.body !== null && 'detail' in this.body ? String(this.body.detail) : undefined; }
    get retryAfter() { return this.headers['retry-after']; }
}
export class ParallelModelAuthenticationException extends ParallelModelApiException {
}
export class ParallelModelAuthorizationException extends ParallelModelApiException {
}
export class ParallelModelValidationException extends ParallelModelApiException {
}
export class ParallelModelNotFoundException extends ParallelModelApiException {
}
export class ParallelModelRateLimitException extends ParallelModelApiException {
}
export class ParallelModelServerException extends ParallelModelApiException {
}
export const INPUT1 = 'X-ParallelModel-Encryption-Key-Input1', INPUT2 = 'X-ParallelModel-Encryption-Key-Input2', OUTPUT1 = 'X-ParallelModel-Encryption-Key-Output1';
export function requireText(v, name) { if (typeof v !== 'string' || !v.trim())
    throw new ParallelModelConfigurationException(`${name} must be non-empty.`); return v; }
export function requireId(v) { if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(v) || v === '00000000-0000-0000-0000-000000000000')
    throw new ParallelModelConfigurationException('Expected a non-empty UUID.'); return v.toLowerCase(); }
export function key(v) { try {
    if (typeof v !== 'string' || !/^[A-Za-z0-9+/]{43}=$/.test(v.trim()) || atob(v.trim()).length !== 32)
        throw Error();
    return v.trim();
}
catch {
    throw new ParallelModelConfigurationException('Encryption key must be Base64 encoding of exactly 32 bytes.');
} }
export function jobHeaders(compute, input, output, input2) { const h = { 'X-ParallelModel-Compute-Size': requireText(compute, 'computeSize').trim() }; if (input !== undefined)
    h[INPUT1] = key(input); if (output !== undefined)
    h[OUTPUT1] = key(output); if (input2 !== undefined)
    h[INPUT2] = key(input2); return h; }
export function timeoutSignal(ms, signal) { if (!Number.isFinite(ms) || ms <= 0 || ms > 30 * 86400000)
    throw new ParallelModelConfigurationException('Invalid timeout in milliseconds.'); const t = AbortSignal.timeout(ms); return signal ? AbortSignal.any([t, signal]) : t; }
export function delay(ms, signal) { return new Promise((resolve, reject) => { signal?.throwIfAborted(); const stop = () => { clearTimeout(timer); reject(signal?.reason); }; const timer = setTimeout(() => { signal?.removeEventListener('abort', stop); resolve(); }, ms); signal?.addEventListener('abort', stop, { once: true }); }); }
function base(v) { const u = new URL(v); if (!['https:', 'http:'].includes(u.protocol) || u.username || u.password || u.search || u.hash)
    throw new ParallelModelConfigurationException('Invalid API base URI.'); return u.href.replace(/\/+$/, '') + '/'; }
function url(b, e, q) { if (!e.trim() || e.startsWith('//') || e.includes('://') || e.includes('\\') || e.includes('#') || e.split(/[/?]/).some(p => { try {
    return ['.', '..'].includes(decodeURIComponent(p));
}
catch {
    return true;
} }))
    throw new ParallelModelConfigurationException('Endpoint must be a safe relative path.'); const u = new URL(b + e.replace(/^\/+/, '')); if (q)
    for (const [k, v] of Object.entries(q))
        if (v !== undefined)
            u.searchParams.append(k, String(v ?? '')); return u; }
async function decode(r) { const text = await r.text(); let data = null; if (text)
    try {
        data = JSON.parse(text);
    }
    catch (e) {
        if (r.headers.get('content-type')?.includes('json'))
            throw new ParallelModelResponseDecodeException('Malformed JSON response.', { cause: e });
    } return { statusCode: r.status, data, text, headers: Object.fromEntries(r.headers), ok: r.ok }; }
async function apiError(r) { const text = await r.text(); let body = text; try {
    body = JSON.parse(text);
}
catch { } const E = r.status === 401 ? ParallelModelAuthenticationException : r.status === 403 ? ParallelModelAuthorizationException : r.status === 404 ? ParallelModelNotFoundException : r.status === 429 ? ParallelModelRateLimitException : r.status === 400 || r.status === 422 ? ParallelModelValidationException : r.status >= 500 ? ParallelModelServerException : ParallelModelApiException; return new E(r.status, body, Object.fromEntries(r.headers)); }
export class DefaultParallelModelAuthentication {
    transport;
    state;
    pending;
    constructor(transport) {
        this.transport = transport;
    }
    async getScopesAsync(signal) { const r = await this.transport.authRequest('GET', 'api/v1/scope/getall', undefined, signal); const d = await decode(r); const scopes = Array.isArray(d.data) ? d.data : d.data?.scopes; if (!scopes?.length)
        throw new ParallelModelResponseDecodeException('OAuth server returned no valid scopes.'); const names = new Set(); return scopes.filter(scope => { requireId(scope.id ?? ''); const name = requireText(scope.name ?? '', 'scope name').trim(); if (names.has(name))
        return false; names.add(name); scope.name = name; return true; }); }
    authenticateAsync(signal) { return this.getTokenAsync(signal); }
    async getTokenAsync(signal) { const s = this.state; if (s && Date.now() < (this.transport.options.autoRefreshToken ? s.refresh : s.expires))
        return s.token; return this.refreshAsync(signal); }
    async refreshIfRejectedAsync(rejected, signal) { if (this.state && this.state.token !== rejected && this.state.expires > Date.now())
        return this.state.token; return this.refreshAsync(signal); }
    async refreshAsync(signal) { if (!this.pending)
        this.pending = this.issue(signal).finally(() => { this.pending = undefined; }); return this.pending; }
    async issue(signal) { const o = this.transport.options; await this.getScopesAsync(signal); const form = new URLSearchParams({ grant_type: o.grantType, client_id: o.clientId, client_secret: o.clientSecret, scope: o.scope }); const r = await this.transport.authRequest('POST', 'api/v1/authorization/exchange', form, signal); const { data } = await decode(r); if (!data?.access_token || !(data.expires_in > 0) || data.error || (data.token_type && data.token_type.toLowerCase() !== 'bearer'))
        throw new ParallelModelResponseDecodeException('Invalid OAuth token response.'); const expires = Date.now() + Math.min(data.expires_in, 31536000) * 1000; this.state = { token: data.access_token, expires, refresh: expires - Math.min(o.refreshBeforeExpiry, data.expires_in * 500) }; return data.access_token; }
}
export class Transport {
    options;
    authentication;
    constructor(options) { for (const k of ['region', 'clientId', 'clientSecret'])
        requireText(options[k], k); this.options = { ...options, grantType: options.grantType ?? 'client_credentials', authBaseUri: base(options.authBaseUri ?? 'https://api.parallelmodel.io/auth/'), coreBaseUri: base(options.coreBaseUri ?? 'https://api.parallelmodel.io/core/'), timeout: options.timeout ?? 30000, maxRetries: options.maxRetries ?? 3, autoRefreshToken: options.autoRefreshToken ?? true, retryOnUnauthorized: options.retryOnUnauthorized ?? true, refreshBeforeExpiry: options.refreshBeforeExpiry ?? 60000, scope: options.scope ?? 'shared.blob.delete shared.blob.download shared.blob.read shared.blob.upload shared.blob.write shared.health.read', fetch: options.fetch ?? globalThis.fetch.bind(globalThis) }; if (!Number.isInteger(this.options.maxRetries) || this.options.maxRetries < 0 || this.options.maxRetries > 10)
        throw new ParallelModelConfigurationException('maxRetries must be between 0 and 10.'); this.authentication = new DefaultParallelModelAuthentication(this); }
    async fetchRequest(u, init) { try {
        return await this.options.fetch(u, init);
    }
    catch (e) {
        if (init.signal?.aborted)
            throw init.signal.reason;
        throw new ParallelModelTransportException('HTTP transport failed.', { cause: e });
    } }
    async authRequest(method, endpoint, form, signal) { const o = this.options; const s = timeoutSignal(o.timeout, signal); for (let i = 0;; i++) {
        let r;
        try {
            r = await this.fetchRequest(url(o.authBaseUri, endpoint), { method, body: form, headers: { Accept: 'application/json', 'X-ParallelModel-Region': o.region }, signal: s });
        }
        catch (e) {
            if (i >= o.maxRetries || s.aborted)
                throw e;
            await delay(250 * 2 ** i, s);
            continue;
        }
        if (r.ok)
            return r;
        if (i < o.maxRetries && (r.status === 408 || r.status === 429 || r.status >= 500)) {
            const retry = r.headers.get('retry-after');
            await r.body?.cancel();
            await delay(retry && Number.isFinite(Number(retry)) ? Number(retry) * 1000 : 250 * 2 ** i, s);
            continue;
        }
        throw await apiError(r);
    } }
    async raw(method, endpoint, body, query, headers, timeout, signal, api = 'core') { const o = this.options, s = timeoutSignal(timeout ?? o.timeout, signal); const u = url(api === 'auth' ? o.authBaseUri : o.coreBaseUri, endpoint, query); const h = new Headers(headers); if (!h.has('Accept'))
        h.set('Accept', 'application/json'); h.set('X-ParallelModel-Region', o.region); let token = await this.authentication.getTokenAsync(s); for (let i = 0;; i++) {
        h.set('Authorization', `Bearer ${token}`);
        const r = await this.fetchRequest(u, { method, body, headers: h, signal: s });
        if (r.status === 401 && i === 0 && o.retryOnUnauthorized) {
            await r.body?.cancel();
            token = await this.authentication.refreshIfRejectedAsync(token, s);
            continue;
        }
        if (!r.ok)
            throw await apiError(r);
        return r;
    } }
    async send(method, endpoint, payload, query, headers, timeout, signal, api = 'core') { const h = new Headers(headers); let body; if (payload !== undefined && payload !== null) {
        if (payload instanceof FormData)
            body = payload;
        else {
            body = JSON.stringify(payload);
            h.set('Content-Type', 'application/json');
        }
    } return decode(await this.raw(method, endpoint, body, query, h, timeout, signal, api)); }
}
export function responseData(r) { if (r.data === null)
    throw new ParallelModelResponseDecodeException('Empty JSON response.'); return r.data; }
//# sourceMappingURL=transport.js.map