import { requireId, requireText, key, INPUT1, responseData, ParallelModelFileTransferException } from './transport.js';
import { ModelType, ModelEnvironment, ModelStatus, ModelAccessType } from './models.js';
export class ParallelModelModelClient {
    transport;
    constructor(transport) {
        this.transport = transport;
    }
    async createAsync(request, timeout, signal) { requireText(request.name ?? '', 'name'); return responseData(await this.transport.send('POST', 'api/v1/model/create', { modelType: ModelType.MachineLearning, environment: ModelEnvironment.Development, status: ModelStatus.Enabled, isLive: false, accessTypes: ModelAccessType.None, ...request }, undefined, undefined, timeout, signal, 'auth')); }
    async getAsync(modelId, timeout, signal) { return responseData(await this.transport.send('GET', `api/v1/model/get/${requireId(modelId)}`, undefined, undefined, undefined, timeout, signal, 'auth')); }
    async getAllAsync(includeDeleted = false, timeout, signal) { return responseData(await this.transport.send('GET', 'api/v1/model/get-all', undefined, { includeDeleted }, undefined, timeout, signal, 'auth')); }
    deleteAsync(modelId, timeout, signal) { return this.transport.send('DELETE', `api/v1/model/delete/${requireId(modelId)}`, undefined, undefined, undefined, timeout, signal, 'auth'); }
}
// Dynamic import keeps Node file support optional; browser callers supply Blob or bytes.
async function fs() { const moduleName = 'node:fs/promises'; return import(moduleName); }
const mime = { csv: 'text/csv', tsv: 'text/tab-separated-values', json: 'application/json', zip: 'application/zip', txt: 'text/plain', png: 'image/png', jpg: 'image/jpeg', pdf: 'application/pdf' };
const basename = (p) => p.replace(/\\/g, '/').split('/').pop();
async function uploadFile(source, name) { if (typeof source === 'string') {
    try {
        const fileName = basename(source), bytes = await (await fs()).readFile(source);
        return { blob: new Blob([new Uint8Array(bytes)], { type: mime[fileName.split('.').pop().toLowerCase()] ?? 'application/octet-stream' }), fileName };
    }
    catch (e) {
        throw new ParallelModelFileTransferException('Unable to read upload source.', { cause: e });
    }
} if (source instanceof Blob)
    return { blob: source, fileName: 'name' in source ? String(source.name) : name }; return { blob: new Blob([new Uint8Array(source.bytes)], { type: source.contentType ?? 'application/octet-stream' }), fileName: source.fileName }; }
export class ParallelModelBlobClient {
    transport;
    constructor(transport) {
        this.transport = transport;
    }
    endpoint(modelId, action, blobId) { return `api/v1/shared/model/${requireId(modelId)}/blob/${blobId ? requireId(blobId) + '/' : ''}${action}`; }
    async write(method, endpoint, source, encryptionKey, name, description = '', recordType = 'Generic', accessTier = 'Hot', tags = [], timeout, signal) { const encryption = key(encryptionKey); const f = await uploadFile(source, name); const form = new FormData(); form.append('Name', requireText(name, 'name')); form.append('Description', description); form.append('RecordType', requireText(recordType, 'recordType')); form.append('AccessTier', requireText(accessTier, 'accessTier')); for (const tag of tags)
        form.append('Tags', requireText(tag, 'tag')); form.append('File', f.blob, f.fileName); return this.transport.send(method, endpoint, form, undefined, { [INPUT1]: encryption }, timeout, signal); }
    uploadAsync(modelId, source, encryptionKey, name, description = '', recordType = 'Generic', accessTier = 'Hot', tags = [], timeout, signal) { return this.write('POST', this.endpoint(modelId, 'upload'), source, encryptionKey, name, description, recordType, accessTier, tags, timeout, signal); }
    updateAsync(modelId, blobId, source, encryptionKey, name, description = '', recordType = 'Generic', accessTier = 'Hot', tags = [], timeout, signal) { return this.write('PUT', this.endpoint(modelId, 'update', blobId), source, encryptionKey, name, description, recordType, accessTier, tags, timeout, signal); }
    deleteAsync(modelId, blobId, encryptionKey, timeout, signal) { return this.transport.send('DELETE', this.endpoint(modelId, 'delete', blobId), undefined, undefined, { [INPUT1]: key(encryptionKey) }, timeout, signal); }
    async downloadWithMetadataAsync(modelId, blobId, encryptionKey, timeout, signal) { const r = await this.transport.raw('GET', this.endpoint(modelId, 'download', blobId), undefined, undefined, { [INPUT1]: key(encryptionKey), Accept: '*/*' }, timeout, signal); const disposition = r.headers.get('content-disposition') ?? ''; const extended = /filename\*=UTF-8''([^;]+)/i.exec(disposition)?.[1]; const normal = /filename="?([^";]+)"?/i.exec(disposition)?.[1]; let fileName = normal; try {
        if (extended)
            fileName = decodeURIComponent(extended);
    }
    catch { } return { bytes: new Uint8Array(await r.arrayBuffer()), fileName }; }
    async downloadBytesAsync(modelId, blobId, encryptionKey, timeout, signal) { return (await this.downloadWithMetadataAsync(modelId, blobId, encryptionKey, timeout, signal)).bytes; }
    async downloadToFileAsync(modelId, blobId, encryptionKey, destinationPath, timeout, signal) { const bytes = await this.downloadBytesAsync(modelId, blobId, encryptionKey, timeout, signal); const file = await fs(), temp = destinationPath + '.' + crypto.randomUUID() + '.part'; try {
        await file.writeFile(temp, bytes);
        await file.rename(temp, destinationPath);
        return destinationPath;
    }
    catch (e) {
        try {
            await file.unlink(temp);
        }
        catch { }
        throw new ParallelModelFileTransferException('Unable to write downloaded blob.', { cause: e });
    } }
}
export class ParallelModelPredictClient {
    transport;
    constructor(transport) {
        this.transport = transport;
    }
    async sendAsync(modelId, request, modelEncryptionKey, timeout, signal) { return responseData(await this.transport.send('POST', `api/v1/ml/model/${requireId(modelId)}/predict`, { request_timeout_seconds: 200, ...request, input: { input_layout: 'auto', ...request.input } }, undefined, { [INPUT1]: key(modelEncryptionKey) }, timeout, signal)); }
}
//# sourceMappingURL=shared.js.map