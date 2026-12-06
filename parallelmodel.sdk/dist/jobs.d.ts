import type * as Cluster from './cluster-responses.js';
import { Transport } from './transport.js';
import type * as M from './models.js';
export declare class JobClient<S = unknown, C = unknown, L = unknown, R = unknown, E = unknown, X = unknown> {
    protected readonly transport: Transport;
    readonly module: string;
    readonly eventType: string;
    readonly dataset: boolean;
    readonly typed: boolean;
    constructor(transport: Transport, module: string, eventType: string, dataset?: boolean, typed?: boolean);
    private decode;
    private defaults;
    protected endpoint(modelId: string): string;
    protected job(modelId: string, jobId: string, operation: string): string;
    protected sendJob<T = S>(modelId: string, request: unknown, compute: string, input?: string, output?: string, input2?: string, timeout?: number, signal?: AbortSignal): Promise<T>;
    cancelAsync(modelId: string, jobId: string, computeSize: string, timeout?: number, signal?: AbortSignal): Promise<C>;
    statusAsync(modelId: string, jobId: string, computeSize: string, timeout?: number, signal?: AbortSignal): Promise<X>;
    logAsync(modelId: string, jobId: string, computeSize: string, timeout?: number, signal?: AbortSignal): Promise<L>;
    protected result(modelId: string, jobId: string, computeSize: string, inputEncryptionKey: string, eventType: string, fileName: string, timeout?: number, signal?: AbortSignal): Promise<R>;
    protected extract(modelId: string, jobId: string, fileName: string, computeSize: string, inputEncryptionKey: string, outputEncryptionKey: string, eventType: string, timeout?: number, signal?: AbortSignal): Promise<E>;
    private download;
    downloadBytesAsync(modelId: string, jobId: string, blobId: string, computeSize: string, inputEncryptionKey: string, timeout?: number, signal?: AbortSignal): Promise<Uint8Array<ArrayBuffer>>;
    downloadToStreamAsync(modelId: string, jobId: string, blobId: string, destination: WritableStream<Uint8Array>, computeSize: string, inputEncryptionKey: string, timeout?: number, signal?: AbortSignal): Promise<void>;
}
export declare class ArtifactJobClient<S = unknown, C = unknown, L = unknown, R = unknown, E = unknown, X = unknown> extends JobClient<S, C, L, R, E, X> {
    resultAsync(modelId: string, jobId: string, computeSize: string, inputEncryptionKey: string, eventType?: string, fileName?: string, timeout?: number, signal?: AbortSignal): Promise<R>;
    extractAsync(modelId: string, jobId: string, fileName: string, computeSize: string, inputEncryptionKey: string, outputEncryptionKey: string, eventType?: string, timeout?: number, signal?: AbortSignal): Promise<E>;
}
export declare class ParallelModelNeighborsClient extends ArtifactJobClient {
    constructor(transport: Transport);
    sendAsync(modelId: string, request: M.IParallelModelNeighborsSendRequest, computeSize: string, trainEncryptionKey: string, testEncryptionKey: string, outputEncryptionKey: string, timeout?: number, signal?: AbortSignal): Promise<unknown>;
}
export declare class ParallelModelRandomProjectionClient extends ArtifactJobClient {
    constructor(transport: Transport);
    sendAsync(modelId: string, request: M.IParallelModelRandomProjectionSendRequest, computeSize: string, inputEncryptionKey: string, outputEncryptionKey: string, timeout?: number, signal?: AbortSignal): Promise<unknown>;
}
export declare class ParallelModelDecompositionClient extends ArtifactJobClient {
    constructor(transport: Transport);
    sendAsync(modelId: string, request: M.IParallelModelDecompositionSendRequest, computeSize: string, inputEncryptionKey: string, outputEncryptionKey: string, timeout?: number, signal?: AbortSignal): Promise<unknown>;
}
export declare class ParallelModelFeatureSelectionClient extends ArtifactJobClient<M.ParallelModelFeatureSelectionSendResponseModel, M.ParallelModelFeatureSelectionCancelResponseModel, Array<M.ParallelModelFeatureSelectionLogResponseModel>, M.ParallelModelFeatureSelectionResultResponseModel, M.ParallelModelFeatureSelectionExtractResponseModel, M.ParallelModelFeatureSelectionStatusResponseModel> {
    constructor(transport: Transport);
    sendAsync(modelId: string, request: M.IParallelModelFeatureSelectionSendRequest, computeSize: string, inputEncryptionKey: string, outputEncryptionKey: string, timeout?: number, signal?: AbortSignal): Promise<M.ParallelModelFeatureSelectionSendResponseModel>;
}
export declare class ParallelModelImputeClient extends ArtifactJobClient<M.ParallelModelImputeSendResponseModel, M.ParallelModelImputeCancelResponseModel, Array<M.ParallelModelImputeLogResponseModel>, M.ParallelModelImputeResultResponseModel, M.ParallelModelImputeExtractResponseModel, M.ParallelModelImputeStatusResponseModel> {
    constructor(transport: Transport);
    sendAsync(modelId: string, request: M.IParallelModelImputeSendRequest, computeSize: string, inputEncryptionKey: string, outputEncryptionKey: string, timeout?: number, signal?: AbortSignal): Promise<M.ParallelModelImputeSendResponseModel>;
}
export declare class ParallelModelLinearModelClient extends ArtifactJobClient {
    constructor(transport: Transport);
    sendAsync(modelId: string, request: M.IParallelModelLinearModelSendRequest, computeSize: string, trainEncryptionKey: string, testEncryptionKey: string, outputEncryptionKey: string, timeout?: number, signal?: AbortSignal): Promise<unknown>;
}
export declare class ParallelModelFeatureExtractionClient extends ArtifactJobClient {
    constructor(transport: Transport);
    sendAsync(modelId: string, request: M.IParallelModelFeatureExtractionSendRequest, computeSize: string, inputEncryptionKey: string, outputEncryptionKey: string, timeout?: number, signal?: AbortSignal): Promise<unknown>;
}
export declare class ParallelModelClusterClient extends ArtifactJobClient<Cluster.ParallelModelClusterJobSendResponseModel<unknown>, unknown, Cluster.ParallelModelClusterJobLogResponseModel[], unknown, Cluster.ParallelModelClusterJobExtractResponseModel, Cluster.ParallelModelClusterJobStatusResponseModel> {
    constructor(transport: Transport);
    sendAsync(modelId: string, request: M.AgglomerativeClusteringJobSendRequestModel, computeSize: string, trainEncryptionKey: string, outputEncryptionKey: string, timeout?: number, signal?: AbortSignal): Promise<Cluster.AgglomerativeClusteringJobSendResponseModel>;
    sendAsync(modelId: string, request: M.DBSCANJobSendRequestModel, computeSize: string, trainEncryptionKey: string, outputEncryptionKey: string, timeout?: number, signal?: AbortSignal): Promise<Cluster.DBSCANJobSendResponseModel>;
    sendAsync(modelId: string, request: M.HDBSCANJobSendRequestModel, computeSize: string, trainEncryptionKey: string, outputEncryptionKey: string, timeout?: number, signal?: AbortSignal): Promise<Cluster.HDBSCANJobSendResponseModel>;
    sendAsync(modelId: string, request: M.OPTICSJobSendRequestModel, computeSize: string, trainEncryptionKey: string, outputEncryptionKey: string, timeout?: number, signal?: AbortSignal): Promise<Cluster.OPTICSJobSendResponseModel>;
    sendAsync(modelId: string, request: M.SpectralClusteringJobSendRequestModel, computeSize: string, trainEncryptionKey: string, outputEncryptionKey: string, timeout?: number, signal?: AbortSignal): Promise<Cluster.SpectralClusteringJobSendResponseModel>;
    sendAsync(modelId: string, request: M.AffinityPropagationJobSendRequestModel, computeSize: string, trainEncryptionKey: string, testEncryptionKey: string, outputEncryptionKey: string, timeout?: number, signal?: AbortSignal): Promise<Cluster.AffinityPropagationJobSendResponseModel>;
    sendAsync(modelId: string, request: M.BirchJobSendRequestModel, computeSize: string, trainEncryptionKey: string, testEncryptionKey: string, outputEncryptionKey: string, timeout?: number, signal?: AbortSignal): Promise<Cluster.BirchJobSendResponseModel>;
    sendAsync(modelId: string, request: M.BisectingKMeansJobSendRequestModel, computeSize: string, trainEncryptionKey: string, testEncryptionKey: string, outputEncryptionKey: string, timeout?: number, signal?: AbortSignal): Promise<Cluster.BisectingKMeansJobSendResponseModel>;
    sendAsync(modelId: string, request: M.KMeansJobSendRequestModel, computeSize: string, trainEncryptionKey: string, testEncryptionKey: string, outputEncryptionKey: string, timeout?: number, signal?: AbortSignal): Promise<Cluster.KMeansJobSendResponseModel>;
    sendAsync(modelId: string, request: M.MeanShiftJobSendRequestModel, computeSize: string, trainEncryptionKey: string, testEncryptionKey: string, outputEncryptionKey: string, timeout?: number, signal?: AbortSignal): Promise<Cluster.MeanShiftJobSendResponseModel>;
    sendAsync(modelId: string, request: M.MiniBatchKMeansJobSendRequestModel, computeSize: string, trainEncryptionKey: string, testEncryptionKey: string, outputEncryptionKey: string, timeout?: number, signal?: AbortSignal): Promise<Cluster.MiniBatchKMeansJobSendResponseModel>;
}
export declare class ParallelModelPreprocessingClient extends ArtifactJobClient<M.ParallelModelPreprocessingSendResponseModel, M.ParallelModelPreprocessingCancelResponseModel, Array<M.ParallelModelPreprocessingLogResponseModel>, M.ParallelModelPreprocessingResultResponseModel, M.ParallelModelPreprocessingExtractResponseModel, M.ParallelModelPreprocessingStatusResponseModel> {
    constructor(transport: Transport);
    sendAsync(modelId: string, request: M.IParallelModelPreprocessingSendRequest, computeSize: string, inputEncryptionKey: string, outputEncryptionKey: string, timeout?: number, signal?: AbortSignal): Promise<M.ParallelModelPreprocessingSendResponseModel>;
}
export declare class ParallelModelSvmClient extends ArtifactJobClient {
    constructor(transport: Transport);
    sendAsync(modelId: string, request: M.IParallelModelSvmSendRequest, computeSize: string, trainEncryptionKey: string, testEncryptionKey: string, outputEncryptionKey: string, timeout?: number, signal?: AbortSignal): Promise<unknown>;
}
export declare class ParallelModelModelSelectionClient extends ArtifactJobClient<M.ParallelModelModelSelectionSendResponseModel, M.ParallelModelModelSelectionCancelResponseModel, Array<M.ParallelModelModelSelectionLogResponseModel>, M.ParallelModelModelSelectionResultResponseModel, M.ParallelModelModelSelectionExtractResponseModel, M.ParallelModelModelSelectionStatusResponseModel> {
    constructor(transport: Transport);
    sendAsync(modelId: string, request: M.IParallelModelModelSelectionSendRequest, computeSize: string, inputEncryptionKey: string, outputEncryptionKey: string, timeout?: number, signal?: AbortSignal): Promise<M.ParallelModelModelSelectionSendResponseModel>;
}
export declare class ParallelModelDatasetClient extends JobClient<M.ParallelModelDatasetSendResponseModel, M.ParallelModelDatasetCancelResponseModel, Array<M.ParallelModelDatasetLogResponseModel>, M.ParallelModelDatasetResultResponseModel, M.ParallelModelDatasetExtractResponseModel, M.ParallelModelDatasetStatusResponseModel> {
    constructor(transport: Transport);
    sendAsync<T>(modelId: string, request: M.ParallelModelDatasetSendRequestModel<T>, computeSize: string, outputEncryptionKey: string, timeout?: number, signal?: AbortSignal): Promise<M.ParallelModelDatasetSendResponseModel<T>>;
    resultAsync(modelId: string, jobId: string, computeSize: string, inputEncryptionKey: string, timeout?: number, signal?: AbortSignal): Promise<M.ParallelModelDatasetResultResponseModel>;
    extractAsync(modelId: string, jobId: string, filePath: string, computeSize: string, inputEncryptionKey: string, outputEncryptionKey: string, timeout?: number, signal?: AbortSignal): Promise<M.ParallelModelDatasetExtractResponseModel>;
}
export declare class ParallelModelNaiveBayesClient extends ArtifactJobClient {
    constructor(transport: Transport);
    sendAsync(modelId: string, request: M.IParallelModelNaiveBayesSendRequest, computeSize: string, trainEncryptionKey: string, testEncryptionKey: string, outputEncryptionKey: string, timeout?: number, signal?: AbortSignal): Promise<unknown>;
}
export declare class ParallelModelEnsembleClient extends ArtifactJobClient {
    constructor(transport: Transport);
    sendAsync(modelId: string, request: M.IParallelModelEnsembleSendRequest, computeSize: string, trainEncryptionKey: string, testEncryptionKey: string, outputEncryptionKey: string, timeout?: number, signal?: AbortSignal): Promise<unknown>;
}
export declare class ParallelModelIsotonicClient extends ArtifactJobClient {
    constructor(transport: Transport);
    sendAsync(modelId: string, request: M.IParallelModelIsotonicSendRequest, computeSize: string, trainEncryptionKey: string, testEncryptionKey: string, outputEncryptionKey: string, timeout?: number, signal?: AbortSignal): Promise<unknown>;
}
export declare class ParallelModelGaussianProcessClient extends ArtifactJobClient {
    constructor(transport: Transport);
    sendAsync(modelId: string, request: M.IParallelModelGaussianProcessSendRequest, computeSize: string, trainEncryptionKey: string, testEncryptionKey: string, outputEncryptionKey: string, timeout?: number, signal?: AbortSignal): Promise<unknown>;
}
export declare class ParallelModelTreeClient extends ArtifactJobClient {
    constructor(transport: Transport);
    sendAsync(modelId: string, request: M.IParallelModelTreeSendRequest, computeSize: string, trainEncryptionKey: string, testEncryptionKey: string, outputEncryptionKey: string, timeout?: number, signal?: AbortSignal): Promise<unknown>;
}
export declare class ParallelModelNeuralNetworkClient extends ArtifactJobClient {
    constructor(transport: Transport);
    sendAsync(modelId: string, request: M.IParallelModelNeuralNetworkSendRequest, computeSize: string, trainEncryptionKey: string, testEncryptionKey: string, outputEncryptionKey: string, timeout?: number, signal?: AbortSignal): Promise<unknown>;
}
export declare class ParallelModelKernelRidgeClient extends ArtifactJobClient {
    constructor(transport: Transport);
    sendAsync(modelId: string, request: M.IParallelModelKernelRidgeSendRequest, computeSize: string, trainEncryptionKey: string, testEncryptionKey: string, outputEncryptionKey: string, timeout?: number, signal?: AbortSignal): Promise<unknown>;
}
//# sourceMappingURL=jobs.d.ts.map