import { requireId, requireText, jobHeaders, responseData, ParallelModelResponseDecodeException } from './transport.js';
export class JobClient {
    transport;
    module;
    eventType;
    dataset;
    typed;
    constructor(transport, module, eventType, dataset = false, typed = false) {
        this.transport = transport;
        this.module = module;
        this.eventType = eventType;
        this.dataset = dataset;
        this.typed = typed;
    }
    decode(value, operation) { if (!this.typed || !['send', 'status', 'cancel', 'log'].includes(operation))
        return value; let data = value; for (const field of ['response', 'data'])
        if (data && typeof data === 'object' && field in data)
            data = data[field]; if (operation === 'log') {
        if (!Array.isArray(data))
            throw new ParallelModelResponseDecodeException('Expected log array.');
        data = data.map(entry => { if (!entry || typeof entry.timestamp !== 'string' || !Number.isFinite(Date.parse(entry.timestamp)))
            throw new ParallelModelResponseDecodeException('Invalid log timestamp.'); let log = entry.log; try {
            if (typeof log === 'string')
                log = JSON.parse(log);
        }
        catch (e) {
            throw new ParallelModelResponseDecodeException('Invalid log JSON.', { cause: e });
        } if (!log || typeof log !== 'object' || Array.isArray(log))
            throw new ParallelModelResponseDecodeException('Expected log object.'); return { ...entry, log }; });
    }
    else if (!data || typeof data !== 'object')
        throw new ParallelModelResponseDecodeException('Expected job response object.'); return data; }
    defaults(request) { if (this.dataset || !request || typeof request !== 'object')
        return request; const r = request; const output = r.output; return { ...r, request_timeout_seconds: r.request_timeout_seconds ?? (this.module === 'ensemble' ? 1800 : 300), ...(output && typeof output === 'object' ? { output: { record_type: 'Generic', access_tier: 'Hot', tags: [], ...(['tree', 'svm', 'cluster', 'ensemble', 'gaussian-process', 'isotonic', 'kernel-ridge', 'linear-model', 'naive-bayes', 'neighbors', 'neural-network'].includes(this.module) ? { artifact_contract_version: '2.0' } : {}), ...output } } : {}) }; }
    endpoint(modelId) { return `api/v1/ml/model/${requireId(modelId)}/${this.module}/job`; }
    job(modelId, jobId, operation) { return `${this.endpoint(modelId)}/${requireId(jobId)}/${operation}`; }
    async sendJob(modelId, request, compute, input, output, input2, timeout, signal) { return this.decode(responseData(await this.transport.send('POST', this.endpoint(modelId) + '/send', this.defaults(request), undefined, jobHeaders(compute, input, output, input2), timeout, signal)), 'send'); }
    async cancelAsync(modelId, jobId, computeSize, timeout, signal) { return this.decode(responseData(await this.transport.send('POST', this.job(modelId, jobId, 'cancel'), undefined, undefined, jobHeaders(computeSize), timeout, signal)), 'cancel'); }
    async statusAsync(modelId, jobId, computeSize, timeout, signal) { return this.decode(responseData(await this.transport.send('GET', this.job(modelId, jobId, 'status'), undefined, undefined, jobHeaders(computeSize), timeout, signal)), 'status'); }
    async logAsync(modelId, jobId, computeSize, timeout, signal) { return this.decode(responseData(await this.transport.send('GET', this.job(modelId, jobId, 'log'), undefined, undefined, jobHeaders(computeSize), timeout, signal)), 'log'); }
    async result(modelId, jobId, computeSize, inputEncryptionKey, eventType, fileName, timeout, signal) { return responseData(await this.transport.send('GET', this.job(modelId, jobId, 'result'), undefined, this.dataset ? undefined : { eventType: requireText(eventType, 'eventType'), fileName: requireText(fileName, 'fileName') }, jobHeaders(computeSize, inputEncryptionKey), timeout, signal)); }
    async extract(modelId, jobId, fileName, computeSize, inputEncryptionKey, outputEncryptionKey, eventType, timeout, signal) { return responseData(await this.transport.send('POST', this.job(modelId, jobId, this.dataset ? 'extract' : 'artifact/extract'), undefined, this.dataset ? { filepath: requireText(fileName, 'filePath') } : { eventType: requireText(eventType, 'eventType'), fileName: requireText(fileName, 'fileName') }, jobHeaders(computeSize, inputEncryptionKey, outputEncryptionKey), timeout, signal)); }
    download(modelId, jobId, blobId, computeSize, inputEncryptionKey, timeout, signal) { return this.transport.raw('GET', this.job(modelId, jobId, `${this.dataset ? 'dataset' : 'artifact'}/${requireId(blobId)}/download`), undefined, undefined, { ...jobHeaders(computeSize, inputEncryptionKey), Accept: '*/*' }, timeout, signal); }
    async downloadBytesAsync(modelId, jobId, blobId, computeSize, inputEncryptionKey, timeout, signal) { return new Uint8Array(await (await this.download(modelId, jobId, blobId, computeSize, inputEncryptionKey, timeout, signal)).arrayBuffer()); }
    async downloadToStreamAsync(modelId, jobId, blobId, destination, computeSize, inputEncryptionKey, timeout, signal) { const r = await this.download(modelId, jobId, blobId, computeSize, inputEncryptionKey, timeout, signal); if (r.body)
        await r.body.pipeTo(destination, { preventClose: true, signal }); }
}
export class ArtifactJobClient extends JobClient {
    resultAsync(modelId, jobId, computeSize, inputEncryptionKey, eventType = this.eventType, fileName = 'result.json', timeout, signal) { return this.result(modelId, jobId, computeSize, inputEncryptionKey, eventType, fileName, timeout, signal); }
    extractAsync(modelId, jobId, fileName, computeSize, inputEncryptionKey, outputEncryptionKey, eventType = this.eventType, timeout, signal) { return this.extract(modelId, jobId, fileName, computeSize, inputEncryptionKey, outputEncryptionKey, eventType, timeout, signal); }
}
export class ParallelModelNeighborsClient extends ArtifactJobClient {
    constructor(transport) { super(transport, 'neighbors', 'neighbors_blob_uploaded'); }
    sendAsync(modelId, request, computeSize, trainEncryptionKey, testEncryptionKey, outputEncryptionKey, timeout, signal) { return this.sendJob(modelId, request, computeSize, trainEncryptionKey, outputEncryptionKey, testEncryptionKey, timeout, signal); }
}
export class ParallelModelRandomProjectionClient extends ArtifactJobClient {
    constructor(transport) { super(transport, 'random-projection', 'random_projection_blob_uploaded'); }
    sendAsync(modelId, request, computeSize, inputEncryptionKey, outputEncryptionKey, timeout, signal) { return this.sendJob(modelId, request, computeSize, inputEncryptionKey, outputEncryptionKey, undefined, timeout, signal); }
}
export class ParallelModelDecompositionClient extends ArtifactJobClient {
    constructor(transport) { super(transport, 'decomposition', 'decomposition_blob_uploaded'); }
    sendAsync(modelId, request, computeSize, inputEncryptionKey, outputEncryptionKey, timeout, signal) { return this.sendJob(modelId, request, computeSize, inputEncryptionKey, outputEncryptionKey, undefined, timeout, signal); }
}
export class ParallelModelFeatureSelectionClient extends ArtifactJobClient {
    constructor(transport) { super(transport, 'feature-selection', 'feature_selection_blob_uploaded', false, true); }
    sendAsync(modelId, request, computeSize, inputEncryptionKey, outputEncryptionKey, timeout, signal) { return this.sendJob(modelId, request, computeSize, inputEncryptionKey, outputEncryptionKey, undefined, timeout, signal); }
}
export class ParallelModelImputeClient extends ArtifactJobClient {
    constructor(transport) { super(transport, 'impute', 'impute_blob_uploaded', false, true); }
    sendAsync(modelId, request, computeSize, inputEncryptionKey, outputEncryptionKey, timeout, signal) { return this.sendJob(modelId, request, computeSize, inputEncryptionKey, outputEncryptionKey, undefined, timeout, signal); }
}
export class ParallelModelLinearModelClient extends ArtifactJobClient {
    constructor(transport) { super(transport, 'linear-model', 'linear_model_blob_uploaded'); }
    sendAsync(modelId, request, computeSize, trainEncryptionKey, testEncryptionKey, outputEncryptionKey, timeout, signal) { return this.sendJob(modelId, request, computeSize, trainEncryptionKey, outputEncryptionKey, testEncryptionKey, timeout, signal); }
}
export class ParallelModelFeatureExtractionClient extends ArtifactJobClient {
    constructor(transport) { super(transport, 'feature-extraction', 'feature_extraction_blob_uploaded'); }
    sendAsync(modelId, request, computeSize, inputEncryptionKey, outputEncryptionKey, timeout, signal) { return this.sendJob(modelId, request, computeSize, inputEncryptionKey, outputEncryptionKey, undefined, timeout, signal); }
}
export class ParallelModelClusterClient extends ArtifactJobClient {
    constructor(transport) {
        super(transport, 'cluster', 'cluster_blob_uploaded');
    }
    sendAsync(modelId, request, computeSize, trainEncryptionKey, secondKey, outputOrTimeout, timeoutOrSignal, signal) {
        const hasTestInput = 'test_blob_id' in request.input;
        if (hasTestInput !== (typeof outputOrTimeout === 'string')) {
            throw new TypeError('The encryption keys must match the cluster input partitions.');
        }
        if (typeof outputOrTimeout === 'string') {
            return this.sendJob(modelId, request, computeSize, trainEncryptionKey, outputOrTimeout, secondKey, timeoutOrSignal, signal);
        }
        return this.sendJob(modelId, request, computeSize, trainEncryptionKey, secondKey, undefined, outputOrTimeout, timeoutOrSignal);
    }
}
export class ParallelModelPreprocessingClient extends ArtifactJobClient {
    constructor(transport) { super(transport, 'preprocessing', 'preprocessing_blob_uploaded', false, true); }
    sendAsync(modelId, request, computeSize, inputEncryptionKey, outputEncryptionKey, timeout, signal) { return this.sendJob(modelId, request, computeSize, inputEncryptionKey, outputEncryptionKey, undefined, timeout, signal); }
}
export class ParallelModelSvmClient extends ArtifactJobClient {
    constructor(transport) { super(transport, 'svm', 'svm_blob_uploaded'); }
    sendAsync(modelId, request, computeSize, trainEncryptionKey, testEncryptionKey, outputEncryptionKey, timeout, signal) { return this.sendJob(modelId, request, computeSize, trainEncryptionKey, outputEncryptionKey, testEncryptionKey, timeout, signal); }
}
export class ParallelModelModelSelectionClient extends ArtifactJobClient {
    constructor(transport) { super(transport, 'model-selection', 'model_selection_blob_uploaded', false, true); }
    sendAsync(modelId, request, computeSize, inputEncryptionKey, outputEncryptionKey, timeout, signal) { return this.sendJob(modelId, request, computeSize, inputEncryptionKey, outputEncryptionKey, undefined, timeout, signal); }
}
export class ParallelModelDatasetClient extends JobClient {
    constructor(transport) { super(transport, 'dataset', '', true, true); }
    sendAsync(modelId, request, computeSize, outputEncryptionKey, timeout, signal) { return this.sendJob(modelId, request, computeSize, undefined, outputEncryptionKey, undefined, timeout, signal); }
    resultAsync(modelId, jobId, computeSize, inputEncryptionKey, timeout, signal) { return this.result(modelId, jobId, computeSize, inputEncryptionKey, '', '', timeout, signal); }
    extractAsync(modelId, jobId, filePath, computeSize, inputEncryptionKey, outputEncryptionKey, timeout, signal) { return this.extract(modelId, jobId, filePath, computeSize, inputEncryptionKey, outputEncryptionKey, '', timeout, signal); }
}
export class ParallelModelNaiveBayesClient extends ArtifactJobClient {
    constructor(transport) { super(transport, 'naive-bayes', 'naive_bayes_blob_uploaded'); }
    sendAsync(modelId, request, computeSize, trainEncryptionKey, testEncryptionKey, outputEncryptionKey, timeout, signal) { return this.sendJob(modelId, request, computeSize, trainEncryptionKey, outputEncryptionKey, testEncryptionKey, timeout, signal); }
}
export class ParallelModelEnsembleClient extends ArtifactJobClient {
    constructor(transport) { super(transport, 'ensemble', 'ensemble_blob_uploaded'); }
    sendAsync(modelId, request, computeSize, trainEncryptionKey, testEncryptionKey, outputEncryptionKey, timeout, signal) { return this.sendJob(modelId, request, computeSize, trainEncryptionKey, outputEncryptionKey, testEncryptionKey, timeout, signal); }
}
export class ParallelModelIsotonicClient extends ArtifactJobClient {
    constructor(transport) { super(transport, 'isotonic', 'isotonic_blob_uploaded'); }
    sendAsync(modelId, request, computeSize, trainEncryptionKey, testEncryptionKey, outputEncryptionKey, timeout, signal) { return this.sendJob(modelId, request, computeSize, trainEncryptionKey, outputEncryptionKey, testEncryptionKey, timeout, signal); }
}
export class ParallelModelGaussianProcessClient extends ArtifactJobClient {
    constructor(transport) { super(transport, 'gaussian-process', 'gaussian_process_blob_uploaded'); }
    sendAsync(modelId, request, computeSize, trainEncryptionKey, testEncryptionKey, outputEncryptionKey, timeout, signal) { return this.sendJob(modelId, request, computeSize, trainEncryptionKey, outputEncryptionKey, testEncryptionKey, timeout, signal); }
}
export class ParallelModelTreeClient extends ArtifactJobClient {
    constructor(transport) { super(transport, 'tree', 'tree_blob_uploaded'); }
    sendAsync(modelId, request, computeSize, trainEncryptionKey, testEncryptionKey, outputEncryptionKey, timeout, signal) { return this.sendJob(modelId, request, computeSize, trainEncryptionKey, outputEncryptionKey, testEncryptionKey, timeout, signal); }
}
export class ParallelModelNeuralNetworkClient extends ArtifactJobClient {
    constructor(transport) { super(transport, 'neural-network', 'neural_network_blob_uploaded'); }
    sendAsync(modelId, request, computeSize, trainEncryptionKey, testEncryptionKey, outputEncryptionKey, timeout, signal) { return this.sendJob(modelId, request, computeSize, trainEncryptionKey, outputEncryptionKey, testEncryptionKey, timeout, signal); }
}
export class ParallelModelKernelRidgeClient extends ArtifactJobClient {
    constructor(transport) { super(transport, 'kernel-ridge', 'kernel_ridge_blob_uploaded'); }
    sendAsync(modelId, request, computeSize, trainEncryptionKey, testEncryptionKey, outputEncryptionKey, timeout, signal) { return this.sendJob(modelId, request, computeSize, trainEncryptionKey, outputEncryptionKey, testEncryptionKey, timeout, signal); }
}
//# sourceMappingURL=jobs.js.map