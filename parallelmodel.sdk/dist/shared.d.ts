import { Transport } from './transport.js';
import type { ParallelModelCreateRequestModel, ParallelModelModelResponseModel, ParallelModelGetAllResponseModel, ParallelModelBlobResponseModel, IParallelModelPredictSendRequest } from './models.js';
export declare class ParallelModelModelClient {
    private readonly transport;
    constructor(transport: Transport);
    createAsync(request: ParallelModelCreateRequestModel, timeout?: number, signal?: AbortSignal): Promise<ParallelModelModelResponseModel>;
    getAsync(modelId: string, timeout?: number, signal?: AbortSignal): Promise<ParallelModelModelResponseModel>;
    getAllAsync(includeDeleted?: boolean, timeout?: number, signal?: AbortSignal): Promise<ParallelModelGetAllResponseModel>;
    deleteAsync(modelId: string, timeout?: number, signal?: AbortSignal): Promise<import("./transport.js").ParallelModelResponse<unknown>>;
}
export type UploadSource = string | Blob | {
    bytes: Uint8Array;
    fileName: string;
    contentType?: string;
};
export declare class ParallelModelBlobClient {
    private readonly transport;
    constructor(transport: Transport);
    private endpoint;
    private write;
    uploadAsync(modelId: string, source: UploadSource, encryptionKey: string, name: string, description?: string, recordType?: string, accessTier?: string, tags?: readonly string[], timeout?: number, signal?: AbortSignal): Promise<import("./transport.js").ParallelModelResponse<ParallelModelBlobResponseModel>>;
    updateAsync(modelId: string, blobId: string, source: UploadSource, encryptionKey: string, name: string, description?: string, recordType?: string, accessTier?: string, tags?: readonly string[], timeout?: number, signal?: AbortSignal): Promise<import("./transport.js").ParallelModelResponse<ParallelModelBlobResponseModel>>;
    deleteAsync(modelId: string, blobId: string, encryptionKey: string, timeout?: number, signal?: AbortSignal): Promise<import("./transport.js").ParallelModelResponse<unknown>>;
    downloadWithMetadataAsync(modelId: string, blobId: string, encryptionKey: string, timeout?: number, signal?: AbortSignal): Promise<{
        bytes: Uint8Array<ArrayBuffer>;
        fileName: string | undefined;
    }>;
    downloadBytesAsync(modelId: string, blobId: string, encryptionKey: string, timeout?: number, signal?: AbortSignal): Promise<Uint8Array<ArrayBuffer>>;
    downloadToFileAsync(modelId: string, blobId: string, encryptionKey: string, destinationPath: string, timeout?: number, signal?: AbortSignal): Promise<string>;
}
export declare class ParallelModelPredictClient {
    private readonly transport;
    constructor(transport: Transport);
    sendAsync(modelId: string, request: IParallelModelPredictSendRequest, modelEncryptionKey: string, timeout?: number, signal?: AbortSignal): Promise<unknown>;
}
//# sourceMappingURL=shared.d.ts.map