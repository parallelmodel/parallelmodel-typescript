import { delay, requireId, timeoutSignal, ParallelModelApiException, ParallelModelTransportException } from './transport.js';
export var PipelineMode;
(function (PipelineMode) {
    PipelineMode["Training"] = "Training";
    PipelineMode["PreparationOnly"] = "PreparationOnly";
    PipelineMode["DiagnosticTraining"] = "DiagnosticTraining";
})(PipelineMode || (PipelineMode = {}));
export var PipelinePartition;
(function (PipelinePartition) {
    PipelinePartition["Dataset"] = "Dataset";
    PipelinePartition["Train"] = "Train";
    PipelinePartition["Test"] = "Test";
    PipelinePartition["Both"] = "Both";
})(PipelinePartition || (PipelinePartition = {}));
export var PipelineDataKind;
(function (PipelineDataKind) {
    PipelineDataKind["Text"] = "Text";
    PipelineDataKind["Numeric"] = "Numeric";
    PipelineDataKind["Categorical"] = "Categorical";
    PipelineDataKind["Mixed"] = "Mixed";
})(PipelineDataKind || (PipelineDataKind = {}));
export var PipelineStepKind;
(function (PipelineStepKind) {
    PipelineStepKind["Selection"] = "Selection";
    PipelineStepKind["Transformation"] = "Transformation";
    PipelineStepKind["Training"] = "Training";
    PipelineStepKind["Dataset"] = "Dataset";
    PipelineStepKind["Prediction"] = "Prediction";
})(PipelineStepKind || (PipelineStepKind = {}));
export var PipelineOperation;
(function (PipelineOperation) {
    PipelineOperation["Send"] = "Send";
    PipelineOperation["Status"] = "Status";
    PipelineOperation["Logs"] = "Logs";
    PipelineOperation["Result"] = "Result";
    PipelineOperation["Extract"] = "Extract";
    PipelineOperation["Upload"] = "Upload";
    PipelineOperation["Download"] = "Download";
    PipelineOperation["Inspect"] = "Inspect";
    PipelineOperation["Predict"] = "Predict";
})(PipelineOperation || (PipelineOperation = {}));
export var PipelineExecutionStatus;
(function (PipelineExecutionStatus) {
    PipelineExecutionStatus["Succeeded"] = "Succeeded";
    PipelineExecutionStatus["Failed"] = "Failed";
    PipelineExecutionStatus["Cancelled"] = "Cancelled";
})(PipelineExecutionStatus || (PipelineExecutionStatus = {}));
export var PipelinePredictionInputKind;
(function (PipelinePredictionInputKind) {
    PipelinePredictionInputKind["Transformed"] = "Transformed";
    PipelinePredictionInputKind["Raw"] = "Raw";
})(PipelinePredictionInputKind || (PipelinePredictionInputKind = {}));
const D = PipelineStepKind, P = PipelinePartition, O = PipelineOperation, S = PipelineExecutionStatus;
const basename = (p) => p.replace(/\\/g, '/').split('/').pop();
const format = (p) => basename(p).split('.').pop().toLowerCase();
function object(v) { return v !== null && typeof v === 'object' && !Array.isArray(v) ? v : {}; }
function prop(v, ...names) { return Object.entries(object(v)).find(([k]) => names.some(n => n.toLowerCase() === k.toLowerCase()))?.[1]; }
function payload(v) { for (let i = 0; i < 4; i++) {
    if (prop(v, 'ok') === false || Number(prop(v, 'status_code', 'statusCode')) >= 400)
        throw Error('API reported failure.');
    const n = prop(v, 'response', 'data');
    if (!n || typeof n !== 'object' || Array.isArray(n))
        break;
    v = n;
} return v; }
function id(v, ...names) { return requireId(String(prop(payload(v), ...names) ?? '')); }
function paths(v) { const found = new Set(); function visit(x) { if (Array.isArray(x)) {
    x.forEach(visit);
    return;
} for (const [k, val] of Object.entries(object(x))) {
    if (['artifact_files', 'artifactfiles'].includes(k.toLowerCase())) {
        if (!Array.isArray(val) || val.some(p => typeof p !== 'string' || !p.trim()))
            throw Error('Invalid artifact_files');
        val.forEach(p => found.add(p));
    }
    else
        visit(val);
} } payload(v); visit(v); return [...found]; }
function algorithm(request, fallback) { const input = object(prop(request, 'input')); for (const [k, v] of Object.entries(input))
    if (k.endsWith('_type') && typeof v === 'string' && !['package_type', 'data_type', 'record_type'].includes(k))
        return v; return fallback; }
function parseTable(text, delimiter) { const rows = []; let row = [], field = '', quoted = false; for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (c === '"') {
        if (quoted && text[i + 1] === '"') {
            field += '"';
            i++;
        }
        else if (quoted || !field)
            quoted = !quoted;
        else
            throw Error('Invalid quoted CSV field.');
    }
    else if (!quoted && c === delimiter) {
        row.push(field);
        field = '';
    }
    else if (!quoted && (c === '\n' || c === '\r')) {
        if (c === '\r' && text[i + 1] === '\n')
            i++;
        row.push(field);
        if (row.some(x => x !== ''))
            rows.push(row);
        row = [];
        field = '';
    }
    else
        field += c;
} if (quoted)
    throw Error('Unclosed quoted CSV field.'); if (field || row.length) {
    row.push(field);
    rows.push(row);
} return rows; }
export function inspectDataset(bytes, fileName, options = {}, features, targets) { const utf16 = bytes[0] === 255 && bytes[1] === 254 ? 'utf-16le' : bytes[0] === 254 && bytes[1] === 255 ? 'utf-16be' : 'utf-8'; const text = new TextDecoder(utf16, { fatal: true }).decode(bytes); if (!text || text.includes('\0'))
    throw Error('Dataset is not a supported text table.'); const ext = fileName?.includes('.') ? format(fileName) : undefined; let fmt = options.fileFormat?.toLowerCase().replace(/^\./, '') ?? ext; if (ext && ['csv', 'tsv'].includes(ext) && fmt !== ext)
    throw Error('Dataset format conflicts with extension.'); if (!fmt) {
    const c = parseTable(text, ',')[0]?.length ?? 0, t = parseTable(text, '\t')[0]?.length ?? 0;
    if (c > 1 && t <= 1)
        fmt = 'csv';
    else if (t > 1 && c <= 1)
        fmt = 'tsv';
    else
        throw Error('Ambiguous dataset format.');
} if (!['csv', 'tsv'].includes(fmt))
    throw Error('Only CSV and TSV are supported.'); const [columns, ...rows] = parseTable(text, fmt === 'csv' ? ',' : '\t'); if (!columns || columns.length < 2 || columns.some(c => !c.trim()) || new Set(columns).size !== columns.length)
    throw Error('Invalid dataset columns.'); const target = options.targetColumn ?? (targets?.length === 1 ? targets[0] : undefined); if (!target || !columns.includes(target))
    throw Error('Specify a valid target column.'); if (features?.some(f => !columns.includes(f)))
    throw Error('Dataset metadata contains missing features.'); const excluded = new Set([target, ...(targets ?? []), ...(options.excludedColumns ?? [])]); const featureColumns = columns.filter(c => !excluded.has(c) && (!features?.length || features.includes(c))); if (!featureColumns.length || !rows.length || rows.some(r => r.length !== columns.length))
    throw Error('Invalid dataset rows or features.'); const columnDataTypes = Object.fromEntries(columns.map((c, i) => { const vals = rows.map(r => r[i].trim()).filter(v => !['', 'NA', 'NaN', 'nan', 'null', '?'].includes(v)); return [c, !vals.length ? 'unknown' : vals.every(v => Number.isFinite(Number(v))) ? 'numeric' : vals.every(v => /^(true|false)$/i.test(v)) ? 'boolean' : 'string']; })); const types = new Set(featureColumns.map(c => columnDataTypes[c]).filter(t => t !== 'unknown')); const dataKind = options.dataKind ?? (types.size === 1 ? (types.has('numeric') ? PipelineDataKind.Numeric : types.has('boolean') ? PipelineDataKind.Categorical : PipelineDataKind.Text) : PipelineDataKind.Mixed); return { fileName, fileExtension: '.' + fmt, fileFormat: fmt, dataKind, columns, featureColumns, targetColumn: target, columnDataTypes, rowCount: rows.length, columnCount: columns.length, fileSizeBytes: bytes.length }; }
export class PipelineSteps {
    static datasetGenerate(packageType, algorithmType, algorithmParams, callbacks, targetColumn, dataKind, artifactPath) { const params = structuredClone(algorithmParams); return { kind: D.Dataset, module: 'Dataset', algorithm: algorithmType, callbacks, targetColumn, dataKind, outputArtifact: artifactPath, factory: (name) => ({ input: { package_type: packageType, algorithm_type: algorithmType, algorithm_params: structuredClone(params) }, output: { name, record_type: 'Generic', access_tier: 'Hot', tags: ['datasets', 'pipeline', algorithmType] }, request_timeout_seconds: 300 }) }; }
    static datasetGenerateRequest(algorithmType, factory, callbacks, targetColumn, dataKind, artifactPath) { return { kind: D.Dataset, module: 'Dataset', algorithm: algorithmType, factory, callbacks, targetColumn, dataKind, outputArtifact: artifactPath }; }
    static datasetUpload(source, targetColumn, callbacks, dataKind) { return { kind: D.Dataset, module: 'Dataset', algorithm: 'Upload', source, targetColumn, callbacks, dataKind }; }
    static datasetExisting(blobId, callbacks) { return { kind: D.Dataset, module: 'Dataset', algorithm: 'Existing', blobId: typeof blobId === 'string' ? requireId(blobId) : requireId(blobId.blobId), dataset: typeof blobId === 'string' ? undefined : blobId, callbacks }; }
    static modelSelection(factory, callbacks) { return { kind: D.Selection, module: 'ModelSelection', algorithm: 'TrainTestSplit', factory, callbacks }; }
    static transform(module, factory, outputArtifact, resolveSchema, callbacks) { return { kind: D.Transformation, module, algorithm: module, factory, outputArtifact, resolveSchema, callbacks }; }
    static train(module, factory, callbacks) { return { kind: D.Training, module, algorithm: module, factory, callbacks }; }
    static predict(inferenceType, inputValues, inputKind = PipelinePredictionInputKind.Transformed, callbacks, requestTimeoutSeconds = 200) { return this.predictRows(inferenceType, [inputValues], inputKind, callbacks, requestTimeoutSeconds); }
    static predictRows(inferenceType, rows, inputKind = PipelinePredictionInputKind.Transformed, callbacks, requestTimeoutSeconds = 200) { if (!['Auto', 'Predict', 'PredictProba', 'DecisionFunction', 'Transform'].includes(inferenceType) || !rows.length || requestTimeoutSeconds < 1 || requestTimeoutSeconds > 3600)
        throw Error('Invalid prediction settings.'); return { kind: D.Prediction, module: 'Predict', algorithm: inferenceType, rows: structuredClone(rows), inputKind, callbacks, requestTimeoutSeconds }; }
    static impute(factory, callbacks, outputArtifact = 'imputed.csv', resolveSchema) { return this.transform('Impute', factory, outputArtifact, resolveSchema, callbacks); }
    static preprocessing(factory, callbacks, outputArtifact = 'transformed.csv', resolveSchema) { return this.transform('Preprocessing', factory, outputArtifact, resolveSchema, callbacks); }
    static featureExtraction(factory, outputArtifact, resolveSchema, callbacks) { return this.transform('FeatureExtraction', factory, outputArtifact, resolveSchema, callbacks); }
    static randomProjection(factory, outputArtifact, resolveSchema, callbacks) { return this.transform('RandomProjection', factory, outputArtifact, resolveSchema, callbacks); }
    static featureSelection(factory, outputArtifact, resolveSchema, callbacks) { return this.transform('FeatureSelection', factory, outputArtifact, resolveSchema, callbacks); }
    static decomposition(factory, outputArtifact, resolveSchema, callbacks) { return this.transform('Decomposition', factory, outputArtifact, resolveSchema, callbacks); }
    static tree(factory, callbacks) { return this.train('Tree', factory, callbacks); }
    static svm(factory, callbacks) { return this.train('Svm', factory, callbacks); }
    static neuralNetwork(factory, callbacks) { return this.train('NeuralNetwork', factory, callbacks); }
    static linearModel(factory, callbacks) { return this.train('LinearModel', factory, callbacks); }
    static ensemble(factory, callbacks) { return this.train('Ensemble', factory, callbacks); }
    static naiveBayes(factory, callbacks) { return this.train('NaiveBayes', factory, callbacks); }
    static neighbors(factory, callbacks) { return this.train('Neighbors', factory, callbacks); }
    static gaussianProcess(factory, callbacks) { return this.train('GaussianProcess', factory, callbacks); }
    static kernelRidge(factory, callbacks) { return this.train('KernelRidge', factory, callbacks); }
    static isotonic(factory, callbacks) { return this.train('Isotonic', factory, callbacks); }
}
export class ParallelModelPipelineClient {
    client;
    next = Promise.resolve();
    last = 0;
    constructor(client) {
        this.client = client;
    }
    create(input, options) { return new ParallelModelPipeline(this.client, this, typeof input === 'string' ? input : input.modelId, options, typeof input === 'string' ? undefined : input.dataset); }
    async waitForSend(interval, signal) { const task = this.next.then(async () => { const ms = this.last + interval - Date.now(); if (ms > 0)
        await delay(ms, signal); signal.throwIfAborted(); this.last = Date.now(); }); this.next = task.catch(() => { }); await task; }
}
export class ParallelModelPipeline {
    client;
    owner;
    modelId;
    initial;
    steps = [];
    running = false;
    options;
    constructor(client, owner, modelId, options, initial) {
        this.client = client;
        this.owner = owner;
        this.modelId = modelId;
        this.initial = initial;
        requireId(modelId);
        this.options = { mode: PipelineMode.Training, apiTimeout: 300000, pollingInterval: 30000, statusTimeout: 600000, logTimeout: 300000, resultTimeout: 300000, extractTimeout: 300000, minSendInterval: 12000, logMaxAttempts: 10, ...options };
    }
    configure(...steps) { if (this.running)
        throw Error('Cannot configure a running pipeline.'); if (this.initial && steps.some(s => s.kind === D.Dataset))
        throw Error('Dataset already supplied.'); const all = this.initial ? [PipelineSteps.datasetExisting(this.initial), ...steps] : steps; this.validate(all); this.steps = all; return this; }
    validate(steps) { if (steps[0]?.kind !== D.Dataset || steps.filter(s => s.kind === D.Dataset).length !== 1 || steps[1]?.kind !== D.Selection || steps.filter(s => s.kind === D.Selection).length !== 1)
        throw Error('Exactly one dataset and model selection must be first.'); const o = this.options; const predictions = steps.filter(s => s.kind === D.Prediction).length; if (predictions > 1 || (predictions && steps.at(-1)?.kind !== D.Prediction))
        throw Error('Optional prediction must be last.'); const remaining = steps.slice(2, predictions ? -1 : undefined); if (o.mode === PipelineMode.PreparationOnly) {
        if (predictions || remaining.some(s => s.kind !== D.Transformation))
            throw Error('PreparationOnly accepts transformations only.');
    }
    else if (remaining.at(-1)?.kind !== D.Training || remaining.slice(0, -1).some(s => s.kind !== D.Transformation))
        throw Error('Exactly one trainer is required after transformations.'); if (steps.some(s => s.kind === D.Transformation) && (o.mode === PipelineMode.Training || !o.allowIndependentPartitionFitForDiagnostics))
        throw Error('Independent partition fitting is diagnostic only.'); }
    async runAsync(callbacks, signal) {
        if (this.running)
            throw Error('A run is already active.');
        this.validate(this.steps);
        this.running = true;
        const o = this.options;
        const token = o.overallTimeout ? timeoutSignal(o.overallTimeout, signal) : signal ?? new AbortController().signal;
        const runId = crypto.randomUUID();
        const result = { runId, modelId: this.modelId, status: S.Succeeded, steps: [], evaluationReady: false };
        let sequence = 0;
        let current;
        let currentStep;
        let activeJob;
        let activeOperation;
        const modelId = this.modelId, compute = o.computeSize, timeout = o.apiTimeout;
        const emit = async (operation, response, partition, job, artifactPath, attempt = 1, pollNumber) => { const ev = { runId, stepIndex: current.index, stepName: current.name, module: current.module, algorithm: current.algorithm, partition, modelId, jobId: job?.jobId, operation, sequence: ++sequence, attempt, pollNumber, artifactPath, receivedAt: new Date().toISOString(), response }; job?.responses.push(ev); const handler = ('on' + operation); for (const cb of [callbacks, currentStep?.callbacks]) {
            await cb?.onResponse?.(ev, token);
            const fn = cb?.[handler];
            await fn?.(ev, token);
        } };
        const request = async (operation, call, partition, job, path, attempt = 1, poll) => { activeOperation = operation; token.throwIfAborted(); const response = await call(); await emit(operation, response, partition, job, path, attempt, poll); return response; };
        const retry = async (operation, call, partition, job, ms, max = Infinity, poll) => { const end = Date.now() + ms; for (let i = 1;; i++) {
            try {
                return await request(operation, call, partition, job, undefined, i, poll);
            }
            catch (e) {
                const transient = e instanceof ParallelModelTransportException || e instanceof ParallelModelApiException && ([408, 409, 429, 404].includes(e.statusCode) || e.statusCode >= 500);
                if (!transient || i >= max || Date.now() + o.pollingInterval >= end)
                    throw e;
                await delay(o.pollingInterval, token);
            }
        } };
        const jobRun = async (api, send, partition, inputs, keyRef, roleFor, required, dataset = false) => {
            const job = { partition, inputBlobIds: inputs, status: S.Succeeded, responses: [], artifacts: [], failures: [], statusResponses: [], logResponses: [], extractResponses: [] };
            current.jobs.push(job);
            activeJob = job;
            const key = o.resolveEncryptionKey(keyRef);
            try {
                await this.owner.waitForSend(o.minSendInterval, token);
                job.sendResponse = await request(O.Send, send, partition, job);
                job.jobId = id(job.sendResponse, 'job_id', 'jobId');
                const jid = job.jobId;
                const deadline = Date.now() + o.statusTimeout;
                for (let poll = 1;; poll++) {
                    if (Date.now() >= deadline)
                        throw Error('Job status timeout.');
                    const response = await retry(O.Status, () => api.statusAsync(modelId, jid, compute, timeout, token), partition, job, Math.max(1, deadline - Date.now()), Infinity, poll);
                    job.statusResponses.push(response);
                    const status = String(prop(payload(response), 'status') ?? '').toLowerCase();
                    if (['success', 'succeeded', 'completed'].includes(status))
                        break;
                    if (!status || ['error', 'failed', 'cancelled', 'canceled', 'deadletter', 'dead-letter', 'dead-lettered', 'deadlettered', 'dead_letter', 'dead_lettered'].includes(status))
                        throw Error(`Remote job ended with status ${status}.`);
                    await delay(o.pollingInterval, token);
                }
                job.logResponses.push(await retry(O.Logs, () => api.logAsync(modelId, jid, compute, timeout, token), partition, job, o.logTimeout, o.logMaxAttempts));
                job.resultResponse = await retry(O.Result, () => dataset ? api.resultAsync(modelId, jid, compute, key, timeout, token) : api.resultAsync(modelId, jid, compute, key, undefined, undefined, timeout, token), partition, job, o.resultTimeout);
                const files = paths(job.resultResponse);
                for (const role of required)
                    if (files.filter(p => roleFor(p) === role).length !== 1)
                        throw Error(`Expected exactly one ${role} artifact.`);
                for (const path of files) {
                    const role = roleFor(path);
                    if (dataset && role === 'auxiliary')
                        continue;
                    const response = await request(O.Extract, () => dataset ? api.extractAsync(modelId, jid, path, compute, key, key, timeout, token) : api.extractAsync(modelId, jid, path, compute, key, key, undefined, timeout, token), partition, job, path);
                    if (Number(prop(payload(response), 'upload_status_code', 'uploadStatusCode')) >= 400 || ['failed', 'error', 'cancelled', 'canceled'].includes(String(prop(payload(response), 'status')).toLowerCase()))
                        throw Error('Artifact extraction failed.');
                    job.extractResponses.push(response);
                    job.artifacts.push({ blobId: id(response, 'uploaded_blob_id', 'uploadedBlobId'), artifactPath: path, role, encryptionKeyReference: keyRef, sourceJobId: jid, partition: role === 'train' ? P.Train : role === 'test' ? P.Test : partition });
                }
                return job;
            }
            catch (e) {
                job.status = token.aborted ? S.Cancelled : S.Failed;
                throw e;
            }
        };
        const ref = (a, schema) => ({ ...schema, blobId: a.blobId, artifactPath: a.artifactPath, fileFormat: format(a.artifactPath), sourceJobId: a.sourceJobId, partition: a.partition, encryptionKeyReference: a.encryptionKeyReference });
        const getArtifact = (job, role) => job.artifacts.find(a => a.role === role);
        try {
            for (let i = 0; i < this.steps.length; i++) {
                token.throwIfAborted();
                const step = this.steps[i];
                currentStep = step;
                activeJob = undefined;
                const index = i + 1, name = `${String(index).padStart(2, '0')}-${step.module}`;
                current = { index, name, module: step.module, algorithm: step.algorithm, status: S.Succeeded, jobs: [], evaluationReady: false };
                result.steps.push(current);
                const legacyName = `${String(index - 1).padStart(2, '0')}-${step.module}`;
                const keyRef = o.stepOutputKeyReferences?.[name] ?? (this.initial ? o.stepOutputKeyReferences?.[legacyName] : undefined) ?? o.defaultOutputKeyReference, key = o.resolveEncryptionKey(keyRef);
                const outName = (part) => `pipeline-${runId.replace(/-/g, '')}-${name}-${part}.zip`;
                const api = this.client[step.module[0].toLowerCase() + step.module.slice(1) + 'Client'];
                if (step.kind === D.Dataset) {
                    let blobId = step.blobId, refKey = step.dataset?.encryptionKeyReference ?? o.datasetInspection?.existingBlobEncryptionKeyReference ?? keyRef, fileName, features = step.dataset?.featureColumns, targets;
                    if (step.factory) {
                        const req = step.factory(outName(P.Dataset));
                        const job = await jobRun(api, () => api.sendAsync(modelId, req, compute, key, timeout, token), P.Dataset, [], keyRef, p => step.outputArtifact ? (p.replace(/\\/g, '/') === step.outputArtifact.replace(/\\/g, '/') ? 'dataset' : 'auxiliary') : /^dataset\.(csv|tsv)$/i.test(basename(p)) ? 'dataset' : 'auxiliary', ['dataset'], true);
                        const artifact = getArtifact(job, 'dataset');
                        blobId = artifact.blobId;
                        fileName = basename(artifact.artifactPath);
                        refKey = keyRef;
                        const stats = prop(payload(job.resultResponse), 'stats');
                        features = prop(stats, 'feature_columns', 'featureColumns');
                        targets = prop(stats, 'target_columns', 'targetColumns');
                    }
                    else if (step.source) {
                        const source = step.source;
                        fileName = typeof source === 'string' ? basename(source) : source instanceof Blob ? ('name' in source ? String(source.name) : 'dataset.csv') : source.fileName;
                        await this.owner.waitForSend(o.minSendInterval, token);
                        const upload = await request(O.Upload, () => this.client.blobClient.uploadAsync(modelId, source, key, fileName, '', 'Generic', 'Hot', ['datasets', 'pipeline'], timeout, token), P.Dataset);
                        blobId = id(upload, 'id', 'blob_id', 'blobId', 'uploaded_blob_id', 'uploadedBlobId');
                        refKey = keyRef;
                    }
                    if (!blobId)
                        throw Error('Missing dataset blob.');
                    const download = await this.client.blobClient.downloadWithMetadataAsync(modelId, blobId, o.resolveEncryptionKey(refKey), timeout, token);
                    fileName ??= download.fileName;
                    await emit(O.Download, { blobId, fileName, fileSizeBytes: download.bytes.length }, P.Dataset);
                    const metadata = inspectDataset(download.bytes, fileName, { ...o.datasetInspection, targetColumn: step.targetColumn ?? step.dataset?.targetColumn ?? o.datasetInspection?.targetColumn, dataKind: step.dataKind ?? step.dataset?.dataKind ?? o.datasetInspection?.dataKind, fileFormat: step.dataset?.fileFormat ?? o.datasetInspection?.fileFormat }, features, targets);
                    await emit(O.Inspect, metadata, P.Dataset);
                    result.datasetMetadata = metadata;
                    result.dataset = result.input = { blobId, fileFormat: metadata.fileFormat, dataKind: metadata.dataKind, featureColumns: metadata.featureColumns, targetColumn: metadata.targetColumn, encryptionKeyReference: refKey };
                }
                else if (step.kind === D.Selection) {
                    const dataset = result.dataset;
                    const req = step.factory(dataset, outName(P.Dataset));
                    const job = await jobRun(api, () => api.sendAsync(modelId, req, compute, o.resolveEncryptionKey(dataset.encryptionKeyReference), key, timeout, token), P.Dataset, [dataset.blobId], keyRef, p => /^train\.(csv|tsv)$/i.test(basename(p)) ? 'train' : /^test\.(csv|tsv)$/i.test(basename(p)) ? 'test' : 'auxiliary', ['train', 'test']);
                    result.finalPartitions = { train: ref(getArtifact(job, 'train'), dataset), test: ref(getArtifact(job, 'test'), dataset) };
                }
                else if (step.kind === D.Transformation) {
                    const prior = result.finalPartitions;
                    const transform = async (part) => { const req = step.factory(part, outName(part.partition)); current.algorithm = algorithm(req, step.algorithm); const job = await jobRun(api, () => api.sendAsync(modelId, req, compute, o.resolveEncryptionKey(part.encryptionKeyReference), key, timeout, token), part.partition, [part.blobId], keyRef, p => basename(p).toLowerCase() === step.outputArtifact.toLowerCase() ? 'dataset' : 'auxiliary', ['dataset']); return ref(getArtifact(job, 'dataset'), step.resolveSchema?.(job) ?? part); };
                    result.finalPartitions = { train: await transform(prior.train), test: await transform(prior.test) };
                }
                else if (step.kind === D.Training) {
                    const parts = result.finalPartitions, { train, test } = parts;
                    if (train.blobId === test.blobId || train.fileFormat !== test.fileFormat || JSON.stringify(train.featureColumns) !== JSON.stringify(test.featureColumns) || train.targetColumn !== test.targetColumn)
                        throw Error('Training requires distinct partitions with matching ordered schema.');
                    const req = step.factory(parts, outName(P.Both));
                    current.algorithm = algorithm(req, step.algorithm);
                    const job = await jobRun(api, () => api.sendAsync(modelId, req, compute, o.resolveEncryptionKey(train.encryptionKeyReference), o.resolveEncryptionKey(test.encryptionKeyReference), key, timeout, token), P.Both, [train.blobId, test.blobId], keyRef, p => basename(p).toLowerCase() === 'model.joblib' ? 'model' : 'auxiliary', ['model']);
                    const artifact = getArtifact(job, 'model');
                    result.model = { modelBlobId: artifact.blobId, artifactPath: artifact.artifactPath, module: step.module, algorithm: current.algorithm, trainingJobId: artifact.sourceJobId, featureColumns: train.featureColumns, dataKind: train.dataKind, targetColumn: train.targetColumn, encryptionKeyReference: keyRef, transformationArtifacts: [], acceptsRawInput: !this.steps.some(s => s.kind === D.Transformation) };
                }
                else if (step.kind === D.Prediction) {
                    const model = result.model;
                    if (step.inputKind === PipelinePredictionInputKind.Raw && !model.acceptsRawInput)
                        throw Error('Raw prediction requires fitted transformation replay.');
                    if (![PipelineDataKind.Numeric, PipelineDataKind.Text].includes(model.dataKind))
                        throw Error('Predict supports numeric and text only.');
                    const rows = step.rows.map(row => { if (row.length !== model.featureColumns.length)
                        throw Error('Prediction input width mismatch.'); return Object.fromEntries(model.featureColumns.map((c, i) => [c, row[i]])); });
                    const req = { model_id: modelId, request_id: crypto.randomUUID(), input: { model_blob_id: model.modelBlobId, model_file_path: null, input_values: rows, feature_columns: [...model.featureColumns], inference_type: step.algorithm, data_type: model.dataKind.toLowerCase(), input_layout: 'auto' }, request_timeout_seconds: step.requestTimeoutSeconds };
                    result.prediction = await request(O.Predict, () => this.client.predictClient.sendAsync(modelId, req, o.resolveEncryptionKey(model.encryptionKeyReference), timeout, token), P.Both);
                    payload(result.prediction);
                }
                Object.assign(current, { dataset: result.dataset, datasetMetadata: result.datasetMetadata, partitions: result.finalPartitions, model: result.model, prediction: result.prediction, evaluationReady: !!result.model && o.mode === PipelineMode.Training && !!o.confirmTrainingEvaluationContract });
                for (const cb of [callbacks, step.callbacks])
                    await cb?.onStepCompleted?.(current, token);
            }
            result.evaluationReady = !!result.model && o.mode === PipelineMode.Training && !!o.confirmTrainingEvaluationContract;
        }
        catch (exception) {
            result.status = token.aborted ? S.Cancelled : S.Failed;
            if (current)
                current.status = result.status;
            result.failure = { runId, stepIndex: current?.index ?? 0, module: current?.module ?? '', partition: activeJob?.partition ?? P.Dataset, jobId: activeJob?.jobId, operation: activeOperation, attempt: 1, willRetry: false, exception };
            activeJob?.failures.push(result.failure);
            for (const cb of [callbacks, currentStep?.callbacks])
                await cb?.onError?.(result.failure, token);
        }
        finally {
            this.running = false;
        }
        return result;
    }
}
//# sourceMappingURL=pipeline.js.map