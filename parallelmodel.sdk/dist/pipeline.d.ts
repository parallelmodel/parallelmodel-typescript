import type { ParallelModelClient } from './client.js';
import type { UploadSource } from './shared.js';
import type * as M from './models.js';
export declare enum PipelineMode {
    Training = "Training",
    PreparationOnly = "PreparationOnly",
    DiagnosticTraining = "DiagnosticTraining"
}
export declare enum PipelinePartition {
    Dataset = "Dataset",
    Train = "Train",
    Test = "Test",
    Both = "Both"
}
export declare enum PipelineDataKind {
    Text = "Text",
    Numeric = "Numeric",
    Categorical = "Categorical",
    Mixed = "Mixed"
}
export declare enum PipelineStepKind {
    Selection = "Selection",
    Transformation = "Transformation",
    Training = "Training",
    Dataset = "Dataset",
    Prediction = "Prediction"
}
export declare enum PipelineOperation {
    Send = "Send",
    Status = "Status",
    Logs = "Logs",
    Result = "Result",
    Extract = "Extract",
    Upload = "Upload",
    Download = "Download",
    Inspect = "Inspect",
    Predict = "Predict"
}
export declare enum PipelineExecutionStatus {
    Succeeded = "Succeeded",
    Failed = "Failed",
    Cancelled = "Cancelled"
}
export declare enum PipelinePredictionInputKind {
    Transformed = "Transformed",
    Raw = "Raw"
}
export interface PipelineDatasetReference {
    blobId: string;
    fileFormat: string;
    dataKind: PipelineDataKind;
    featureColumns: readonly string[];
    targetColumn?: string | null;
    encryptionKeyReference: string;
}
export interface PipelineInput {
    modelId: string;
    dataset: PipelineDatasetReference;
}
export interface PipelineArtifactReference extends PipelineDatasetReference {
    artifactPath: string;
    sourceJobId: string;
    partition: PipelinePartition;
}
export interface PipelinePartitionSet {
    train: PipelineArtifactReference;
    test: PipelineArtifactReference;
}
export interface PipelineExtractedArtifact {
    blobId: string;
    artifactPath: string;
    role: string;
    encryptionKeyReference: string;
    sourceJobId: string;
    partition: PipelinePartition;
}
export interface PipelineModelReference {
    modelBlobId: string;
    artifactPath: string;
    module: string;
    algorithm: string;
    trainingJobId: string;
    featureColumns: readonly string[];
    dataKind: PipelineDataKind;
    targetColumn?: string | null;
    encryptionKeyReference: string;
    transformationArtifacts: readonly PipelineExtractedArtifact[];
    acceptsRawInput: boolean;
}
export interface PipelineDatasetInspectionOptions {
    targetColumn?: string;
    fileFormat?: string;
    dataKind?: PipelineDataKind;
    existingBlobEncryptionKeyReference?: string;
    excludedColumns?: readonly string[];
}
export interface PipelineDatasetMetadata {
    fileName?: string;
    fileExtension: string;
    fileFormat: string;
    dataKind: PipelineDataKind;
    columns: readonly string[];
    featureColumns: readonly string[];
    targetColumn: string;
    columnDataTypes: Record<string, string>;
    rowCount: number;
    columnCount: number;
    fileSizeBytes: number;
}
export interface PipelineDatasetDownloadResponse {
    blobId: string;
    fileName?: string;
    fileSizeBytes: number;
}
export interface PipelineOptions {
    mode?: PipelineMode;
    datasetInspection?: PipelineDatasetInspectionOptions;
    computeSize: string;
    resolveEncryptionKey: (reference: string) => string;
    defaultOutputKeyReference: string;
    stepOutputKeyReferences?: Record<string, string>;
    apiTimeout?: number;
    pollingInterval?: number;
    statusTimeout?: number;
    logTimeout?: number;
    resultTimeout?: number;
    extractTimeout?: number;
    overallTimeout?: number;
    minSendInterval?: number;
    logMaxAttempts?: number;
    allowIndependentPartitionFitForDiagnostics?: boolean;
    confirmTrainingEvaluationContract?: boolean;
}
export interface PipelineResponseEvent {
    runId: string;
    stepIndex: number;
    stepName: string;
    module: string;
    algorithm: string;
    partition: PipelinePartition;
    modelId: string;
    jobId?: string;
    operation: PipelineOperation;
    sequence: number;
    attempt: number;
    pollNumber?: number;
    artifactPath?: string;
    receivedAt: string;
    response: unknown;
}
export type PipelineResponseHandler = (event: PipelineResponseEvent, signal: AbortSignal) => void | Promise<void>;
export interface PipelineCallbacks {
    onResponse?: PipelineResponseHandler;
    onSend?: PipelineResponseHandler;
    onStatus?: PipelineResponseHandler;
    onLogs?: PipelineResponseHandler;
    onResult?: PipelineResponseHandler;
    onExtract?: PipelineResponseHandler;
    onUpload?: PipelineResponseHandler;
    onDownload?: PipelineResponseHandler;
    onInspect?: PipelineResponseHandler;
    onPredict?: PipelineResponseHandler;
    onStepCompleted?: (step: PipelineStepResult, signal: AbortSignal) => void | Promise<void>;
    onError?: (failure: PipelineFailure, signal: AbortSignal) => void | Promise<void>;
}
export interface PipelineFailure {
    runId: string;
    stepIndex: number;
    module: string;
    partition: PipelinePartition;
    operation?: PipelineOperation;
    jobId?: string;
    attempt: number;
    willRetry: boolean;
    exception: unknown;
}
export interface PipelineJobResult {
    jobId?: string;
    partition: PipelinePartition;
    inputBlobIds: readonly string[];
    status: PipelineExecutionStatus;
    responses: PipelineResponseEvent[];
    artifacts: PipelineExtractedArtifact[];
    failures: PipelineFailure[];
    sendResponse?: unknown;
    statusResponses: unknown[];
    logResponses: unknown[];
    resultResponse?: unknown;
    extractResponses: unknown[];
}
export interface PipelineStepResult {
    index: number;
    name: string;
    module: string;
    algorithm: string;
    status: PipelineExecutionStatus;
    jobs: PipelineJobResult[];
    partitions?: PipelinePartitionSet;
    model?: PipelineModelReference;
    evaluationReady: boolean;
    dataset?: PipelineDatasetReference;
    datasetMetadata?: PipelineDatasetMetadata;
    prediction?: unknown;
}
export interface PipelineRunResult {
    runId: string;
    modelId: string;
    input?: PipelineDatasetReference;
    dataset?: PipelineDatasetReference;
    status: PipelineExecutionStatus;
    steps: PipelineStepResult[];
    finalPartitions?: PipelinePartitionSet;
    model?: PipelineModelReference;
    evaluationReady: boolean;
    failure?: PipelineFailure;
    datasetMetadata?: PipelineDatasetMetadata;
    prediction?: unknown;
}
type Factory<T, R = unknown> = (input: T, outputName: string) => R;
type Schema = Pick<PipelineDatasetReference, 'featureColumns' | 'targetColumn' | 'dataKind'>;
type SchemaResolver = (result: PipelineJobResult) => Schema;
export interface IPipelineStep {
    kind: PipelineStepKind;
    module: string;
    algorithm: string;
    callbacks?: PipelineCallbacks;
    factory?: (...args: any[]) => unknown;
    outputArtifact?: string;
    resolveSchema?: SchemaResolver;
    source?: UploadSource;
    blobId?: string;
    dataset?: PipelineDatasetReference;
    targetColumn?: string;
    dataKind?: PipelineDataKind;
    rows?: readonly (readonly unknown[])[];
    inputKind?: PipelinePredictionInputKind;
    requestTimeoutSeconds?: number;
}
export type StepDescriptor = IPipelineStep;
export declare function inspectDataset(bytes: Uint8Array, fileName: string | undefined, options?: PipelineDatasetInspectionOptions, features?: readonly string[], targets?: readonly string[]): PipelineDatasetMetadata;
export declare class PipelineSteps {
    static datasetGenerate<T>(packageType: string, algorithmType: string, algorithmParams: T, callbacks?: PipelineCallbacks, targetColumn?: string, dataKind?: PipelineDataKind, artifactPath?: string): IPipelineStep;
    static datasetGenerateRequest<T>(algorithmType: string, factory: (name: string) => M.ParallelModelDatasetSendRequestModel<T>, callbacks?: PipelineCallbacks, targetColumn?: string, dataKind?: PipelineDataKind, artifactPath?: string): IPipelineStep;
    static datasetUpload(source: UploadSource, targetColumn?: string, callbacks?: PipelineCallbacks, dataKind?: PipelineDataKind): IPipelineStep;
    static datasetExisting(blobId: string | PipelineDatasetReference, callbacks?: PipelineCallbacks): IPipelineStep;
    static modelSelection(factory: Factory<PipelineDatasetReference, M.TrainTestSplitJobSendRequestModel>, callbacks?: PipelineCallbacks): IPipelineStep;
    private static transform;
    private static train;
    static predict(inferenceType: string, inputValues: readonly number[], inputKind?: PipelinePredictionInputKind, callbacks?: PipelineCallbacks, requestTimeoutSeconds?: number): IPipelineStep;
    static predictRows(inferenceType: string, rows: readonly (readonly unknown[])[], inputKind?: PipelinePredictionInputKind, callbacks?: PipelineCallbacks, requestTimeoutSeconds?: number): IPipelineStep;
    static impute(factory: Factory<PipelineArtifactReference, M.IParallelModelImputeSendRequest>, callbacks?: PipelineCallbacks, outputArtifact?: string, resolveSchema?: SchemaResolver): IPipelineStep;
    static preprocessing(factory: Factory<PipelineArtifactReference, M.IParallelModelPreprocessingSendRequest>, callbacks?: PipelineCallbacks, outputArtifact?: string, resolveSchema?: SchemaResolver): IPipelineStep;
    static featureExtraction(factory: Factory<PipelineArtifactReference, M.IParallelModelFeatureExtractionSendRequest>, outputArtifact: string, resolveSchema: SchemaResolver, callbacks?: PipelineCallbacks): IPipelineStep;
    static randomProjection(factory: Factory<PipelineArtifactReference, M.IParallelModelRandomProjectionSendRequest>, outputArtifact: string, resolveSchema: SchemaResolver, callbacks?: PipelineCallbacks): IPipelineStep;
    static featureSelection(factory: Factory<PipelineArtifactReference, M.IParallelModelFeatureSelectionSendRequest>, outputArtifact: string, resolveSchema: SchemaResolver, callbacks?: PipelineCallbacks): IPipelineStep;
    static decomposition(factory: Factory<PipelineArtifactReference, M.IParallelModelDecompositionSendRequest>, outputArtifact: string, resolveSchema: SchemaResolver, callbacks?: PipelineCallbacks): IPipelineStep;
    static tree(factory: Factory<PipelinePartitionSet, M.IParallelModelTreeSendRequest>, callbacks?: PipelineCallbacks): IPipelineStep;
    static svm(factory: Factory<PipelinePartitionSet, M.IParallelModelSvmSendRequest>, callbacks?: PipelineCallbacks): IPipelineStep;
    static neuralNetwork(factory: Factory<PipelinePartitionSet, M.IParallelModelNeuralNetworkSendRequest>, callbacks?: PipelineCallbacks): IPipelineStep;
    static linearModel(factory: Factory<PipelinePartitionSet, M.IParallelModelLinearModelSendRequest>, callbacks?: PipelineCallbacks): IPipelineStep;
    static ensemble(factory: Factory<PipelinePartitionSet, M.IParallelModelEnsembleSendRequest>, callbacks?: PipelineCallbacks): IPipelineStep;
    static naiveBayes(factory: Factory<PipelinePartitionSet, M.IParallelModelNaiveBayesSendRequest>, callbacks?: PipelineCallbacks): IPipelineStep;
    static neighbors(factory: Factory<PipelinePartitionSet, M.IParallelModelNeighborsSendRequest>, callbacks?: PipelineCallbacks): IPipelineStep;
    static gaussianProcess(factory: Factory<PipelinePartitionSet, M.IParallelModelGaussianProcessSendRequest>, callbacks?: PipelineCallbacks): IPipelineStep;
    static kernelRidge(factory: Factory<PipelinePartitionSet, M.IParallelModelKernelRidgeSendRequest>, callbacks?: PipelineCallbacks): IPipelineStep;
    static isotonic(factory: Factory<PipelinePartitionSet, M.IParallelModelIsotonicSendRequest>, callbacks?: PipelineCallbacks): IPipelineStep;
}
export declare class ParallelModelPipelineClient {
    private readonly client;
    private next;
    private last;
    constructor(client: ParallelModelClient);
    create(input: string | PipelineInput, options: PipelineOptions): ParallelModelPipeline;
    waitForSend(interval: number, signal: AbortSignal): Promise<void>;
}
export declare class ParallelModelPipeline {
    private readonly client;
    private readonly owner;
    private readonly modelId;
    private readonly initial?;
    private steps;
    private running;
    private readonly options;
    constructor(client: ParallelModelClient, owner: ParallelModelPipelineClient, modelId: string, options: PipelineOptions, initial?: PipelineDatasetReference | undefined);
    configure(...steps: IPipelineStep[]): this;
    private validate;
    runAsync(callbacks?: PipelineCallbacks, signal?: AbortSignal): Promise<PipelineRunResult>;
}
export {};
//# sourceMappingURL=pipeline.d.ts.map