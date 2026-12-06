import type * as Cluster from './cluster-responses.js';
import {Transport, requireId, requireText, jobHeaders, responseData, ParallelModelResponseDecodeException} from './transport.js';
import type * as M from './models.js';
/**
 * Base client for job submission infrastructure, cancellation, status, logs and artifact downloads.
 *
 * @typeParam S - Job submission response type.
 * @typeParam C - Job cancellation response type.
 * @typeParam L - Job log response type.
 * @typeParam R - Job result response type.
 * @typeParam E - Artifact extraction response type.
 * @typeParam X - Job status response type.
 */
export class JobClient<S=unknown,C=unknown,L=unknown,R=unknown,E=unknown,X=unknown>{
 /**
  * Creates a JobClient instance.
  *
  * @param transport - Shared HTTP transport and authentication context.
  * @param module - API module or pipeline module identifier.
  * @param eventType - Artifact event identifier; defaults to the job client's configured event type when applicable.
  * @param dataset - Whether to use dataset-specific result and artifact routes.
  * @param typed - Whether selected lifecycle responses receive additional decoding.
  */
 constructor(protected readonly transport:Transport,readonly module:string,readonly eventType:string,readonly dataset=false,readonly typed=false){}
 private decode<T>(value:T,operation:string):T{if(!this.typed||!['send','status','cancel','log'].includes(operation))return value;let data:unknown=value;for(const field of ['response','data'])if(data&&typeof data==='object'&&field in data)data=(data as Record<string,unknown>)[field];if(operation==='log'){if(!Array.isArray(data))throw new ParallelModelResponseDecodeException('Expected log array.');data=data.map(entry=>{if(!entry||typeof entry.timestamp!=='string'||!Number.isFinite(Date.parse(entry.timestamp)))throw new ParallelModelResponseDecodeException('Invalid log timestamp.');let log=entry.log;try{if(typeof log==='string')log=JSON.parse(log);}catch(e){throw new ParallelModelResponseDecodeException('Invalid log JSON.',{cause:e});}if(!log||typeof log!=='object'||Array.isArray(log))throw new ParallelModelResponseDecodeException('Expected log object.');return {...entry,log};});}else if(!data||typeof data!=='object')throw new ParallelModelResponseDecodeException('Expected job response object.');return data as T;}
 private defaults(request:unknown):unknown{if(this.dataset||!request||typeof request!=='object')return request;const r=request as Record<string,unknown>;const output=r.output;return {...r,request_timeout_seconds:r.request_timeout_seconds??(this.module==='ensemble'?1800:300),...(output&&typeof output==='object'?{output:{record_type:'Generic',access_tier:'Hot',tags:[],...(['tree','svm','cluster','ensemble','gaussian-process','isotonic','kernel-ridge','linear-model','naive-bayes','neighbors','neural-network'].includes(this.module)?{artifact_contract_version:'2.0'}:{}),...output}}:{})};}
 protected endpoint(modelId:string){return `api/v1/ml/model/${requireId(modelId)}/${this.module}/job`;}
 protected job(modelId:string,jobId:string,operation:string){return `${this.endpoint(modelId)}/${requireId(jobId)}/${operation}`;}
 protected async sendJob<T=S>(modelId:string,request:unknown,compute:string,input?:string,output?:string,input2?:string,timeout?:number,signal?:AbortSignal){return this.decode(responseData(await this.transport.send<T>('POST',this.endpoint(modelId)+'/send',this.defaults(request),undefined,jobHeaders(compute,input,output,input2),timeout,signal)),'send');}
 /**
  * Requests cancellation of a remote job.
  *
  * @param modelId - UUID of the ParallelModel model that owns the resource.
  * @param jobId - UUID of the remote job.
  * @param computeSize - Compute-size identifier used in the job request header.
  * @param timeout - HTTP request timeout in milliseconds; omit to use the transport default.
  * @param signal - Optional abort signal used to cancel local waiting or HTTP requests.
  * @returns The job cancellation response data.
  */
 async cancelAsync(modelId:string,jobId:string,computeSize:string,timeout?:number,signal?:AbortSignal){return this.decode(responseData(await this.transport.send<C>('POST',this.job(modelId,jobId,'cancel'),undefined,undefined,jobHeaders(computeSize),timeout,signal)),'cancel');}
 /**
  * Retrieves the current status of a remote job.
  *
  * @param modelId - UUID of the ParallelModel model that owns the resource.
  * @param jobId - UUID of the remote job.
  * @param computeSize - Compute-size identifier used in the job request header.
  * @param timeout - HTTP request timeout in milliseconds; omit to use the transport default.
  * @param signal - Optional abort signal used to cancel local waiting or HTTP requests.
  * @returns The job status response data.
  */
 async statusAsync(modelId:string,jobId:string,computeSize:string,timeout?:number,signal?:AbortSignal){return this.decode(responseData(await this.transport.send<X>('GET',this.job(modelId,jobId,'status'),undefined,undefined,jobHeaders(computeSize),timeout,signal)),'status');}
 /**
  * Retrieves logs emitted by the remote job.
  *
  * @param modelId - UUID of the ParallelModel model that owns the resource.
  * @param jobId - UUID of the remote job.
  * @param computeSize - Compute-size identifier used in the job request header.
  * @param timeout - HTTP request timeout in milliseconds; omit to use the transport default.
  * @param signal - Optional abort signal used to cancel local waiting or HTTP requests.
  * @returns The job log response data.
  */
 async logAsync(modelId:string,jobId:string,computeSize:string,timeout?:number,signal?:AbortSignal){return this.decode(responseData(await this.transport.send<L>('GET',this.job(modelId,jobId,'log'),undefined,undefined,jobHeaders(computeSize),timeout,signal)),'log');}
 protected async result(modelId:string,jobId:string,computeSize:string,inputEncryptionKey:string,eventType:string,fileName:string,timeout?:number,signal?:AbortSignal){return responseData(await this.transport.send<R>('GET',this.job(modelId,jobId,'result'),undefined,this.dataset?undefined:{eventType:requireText(eventType,'eventType'),fileName:requireText(fileName,'fileName')},jobHeaders(computeSize,inputEncryptionKey),timeout,signal));}
 protected async extract(modelId:string,jobId:string,fileName:string,computeSize:string,inputEncryptionKey:string,outputEncryptionKey:string,eventType:string,timeout?:number,signal?:AbortSignal){return responseData(await this.transport.send<E>('POST',this.job(modelId,jobId,this.dataset?'extract':'artifact/extract'),undefined,this.dataset?{filepath:requireText(fileName,'filePath')}:{eventType:requireText(eventType,'eventType'),fileName:requireText(fileName,'fileName')},jobHeaders(computeSize,inputEncryptionKey,outputEncryptionKey),timeout,signal));}
 private download(modelId:string,jobId:string,blobId:string,computeSize:string,inputEncryptionKey:string,timeout?:number,signal?:AbortSignal){return this.transport.raw('GET',this.job(modelId,jobId,`${this.dataset?'dataset':'artifact'}/${requireId(blobId)}/download`),undefined,undefined,{...jobHeaders(computeSize,inputEncryptionKey),Accept:'*/*'},timeout,signal);}
 /**
  * Downloads a stored artifact or blob as a Uint8Array.
  *
  * @param modelId - UUID of the ParallelModel model that owns the resource.
  * @param jobId - UUID of the remote job.
  * @param blobId - UUID of the stored blob.
  * @param computeSize - Compute-size identifier used in the job request header.
  * @param inputEncryptionKey - Base64-encoded 32-byte key for the input blob or job artifact.
  * @param timeout - HTTP request timeout in milliseconds; omit to use the transport default.
  * @param signal - Optional abort signal used to cancel local waiting or HTTP requests.
  * @returns The downloaded file contents as bytes.
  */
 async downloadBytesAsync(modelId:string,jobId:string,blobId:string,computeSize:string,inputEncryptionKey:string,timeout?:number,signal?:AbortSignal){return new Uint8Array(await (await this.download(modelId,jobId,blobId,computeSize,inputEncryptionKey,timeout,signal)).arrayBuffer());}
 /**
  * Streams a job artifact to a writable stream without closing the destination.
  *
  * @param modelId - UUID of the ParallelModel model that owns the resource.
  * @param jobId - UUID of the remote job.
  * @param blobId - UUID of the stored blob.
  * @param destination - Writable stream receiving the downloaded bytes without being closed by the SDK.
  * @param computeSize - Compute-size identifier used in the job request header.
  * @param inputEncryptionKey - Base64-encoded 32-byte key for the input blob or job artifact.
  * @param timeout - HTTP request timeout in milliseconds; omit to use the transport default.
  * @param signal - Optional abort signal used to cancel local waiting or HTTP requests.
  * @returns A promise that resolves when the stream transfer completes.
  */
 async downloadToStreamAsync(modelId:string,jobId:string,blobId:string,destination:WritableStream<Uint8Array>,computeSize:string,inputEncryptionKey:string,timeout?:number,signal?:AbortSignal){const r=await this.download(modelId,jobId,blobId,computeSize,inputEncryptionKey,timeout,signal);if(r.body)await r.body.pipeTo(destination,{preventClose:true,signal});}
}
/**
 * Job client with result retrieval and named artifact extraction operations.
 *
 * @typeParam S - Job submission response type.
 * @typeParam C - Job cancellation response type.
 * @typeParam L - Job log response type.
 * @typeParam R - Job result response type.
 * @typeParam E - Artifact extraction response type.
 * @typeParam X - Job status response type.
 */
export class ArtifactJobClient<S=unknown,C=unknown,L=unknown,R=unknown,E=unknown,X=unknown> extends JobClient<S,C,L,R,E,X>{
 /**
  * Retrieves the result of a remote job.
  *
  * @param modelId - UUID of the ParallelModel model that owns the resource.
  * @param jobId - UUID of the remote job.
  * @param computeSize - Compute-size identifier used in the job request header.
  * @param inputEncryptionKey - Base64-encoded 32-byte key for the input blob or job artifact.
  * @param eventType - Artifact event identifier; defaults to the job client's configured event type when applicable.
  * @param fileName - File name or artifact name, depending on the operation.
  * @param timeout - HTTP request timeout in milliseconds; omit to use the transport default.
  * @param signal - Optional abort signal used to cancel local waiting or HTTP requests.
  * @returns The decoded job result response data.
  */
 resultAsync(modelId:string,jobId:string,computeSize:string,inputEncryptionKey:string,eventType=this.eventType,fileName='result.json',timeout?:number,signal?:AbortSignal){return this.result(modelId,jobId,computeSize,inputEncryptionKey,eventType,fileName,timeout,signal);}
 /**
  * Extracts a file from a job artifact into a separately accessible blob.
  *
  * @param modelId - UUID of the ParallelModel model that owns the resource.
  * @param jobId - UUID of the remote job.
  * @param fileName - File name or artifact name, depending on the operation.
  * @param computeSize - Compute-size identifier used in the job request header.
  * @param inputEncryptionKey - Base64-encoded 32-byte key for the input blob or job artifact.
  * @param outputEncryptionKey - Base64-encoded 32-byte key for the output artifact.
  * @param eventType - Artifact event identifier; defaults to the job client's configured event type when applicable.
  * @param timeout - HTTP request timeout in milliseconds; omit to use the transport default.
  * @param signal - Optional abort signal used to cancel local waiting or HTTP requests.
  * @returns The artifact extraction response data.
  */
 extractAsync(modelId:string,jobId:string,fileName:string,computeSize:string,inputEncryptionKey:string,outputEncryptionKey:string,eventType=this.eventType,timeout?:number,signal?:AbortSignal){return this.extract(modelId,jobId,fileName,computeSize,inputEncryptionKey,outputEncryptionKey,eventType,timeout,signal);}
}
/** Client for submitting Neighbors jobs and accessing their lifecycle operations and artifacts. */
export class ParallelModelNeighborsClient extends ArtifactJobClient {
 /**
  * Creates a ParallelModelNeighborsClient instance.
  *
  * @param transport - Shared HTTP transport and authentication context.
  */
 constructor(transport:Transport){super(transport,'neighbors','neighbors_blob_uploaded');}
 /**
  * Submits a Neighbors job using the supplied request, compute size and encryption keys.
  *
  * @param modelId - UUID of the ParallelModel model that owns the resource.
  * @param request - Typed request payload for the operation.
  * @param computeSize - Compute-size identifier used in the job request header.
  * @param trainEncryptionKey - Base64-encoded 32-byte key for the training dataset.
  * @param testEncryptionKey - Base64-encoded 32-byte key for the test dataset.
  * @param outputEncryptionKey - Base64-encoded 32-byte key for the output artifact.
  * @param timeout - HTTP request timeout in milliseconds; omit to use the transport default.
  * @param signal - Optional abort signal used to cancel local waiting or HTTP requests.
  * @returns Decoded job submission response; this does not wait for job completion.
  */
 sendAsync(modelId:string,request:M.IParallelModelNeighborsSendRequest,computeSize:string,trainEncryptionKey:string,testEncryptionKey:string,outputEncryptionKey:string,timeout?:number,signal?:AbortSignal){return this.sendJob(modelId,request,computeSize,trainEncryptionKey,outputEncryptionKey,testEncryptionKey,timeout,signal);}
}
/** Client for submitting Random Projection jobs and accessing their lifecycle operations and artifacts. */
export class ParallelModelRandomProjectionClient extends ArtifactJobClient {
 /**
  * Creates a ParallelModelRandomProjectionClient instance.
  *
  * @param transport - Shared HTTP transport and authentication context.
  */
 constructor(transport:Transport){super(transport,'random-projection','random_projection_blob_uploaded');}
 /**
  * Submits a Random Projection job using the supplied request, compute size and encryption keys.
  *
  * @param modelId - UUID of the ParallelModel model that owns the resource.
  * @param request - Typed request payload for the operation.
  * @param computeSize - Compute-size identifier used in the job request header.
  * @param inputEncryptionKey - Base64-encoded 32-byte key for the input blob or job artifact.
  * @param outputEncryptionKey - Base64-encoded 32-byte key for the output artifact.
  * @param timeout - HTTP request timeout in milliseconds; omit to use the transport default.
  * @param signal - Optional abort signal used to cancel local waiting or HTTP requests.
  * @returns Decoded job submission response; this does not wait for job completion.
  */
 sendAsync(modelId:string,request:M.IParallelModelRandomProjectionSendRequest,computeSize:string,inputEncryptionKey:string,outputEncryptionKey:string,timeout?:number,signal?:AbortSignal){return this.sendJob(modelId,request,computeSize,inputEncryptionKey,outputEncryptionKey,undefined,timeout,signal);}
}
/** Client for submitting Decomposition jobs and accessing their lifecycle operations and artifacts. */
export class ParallelModelDecompositionClient extends ArtifactJobClient {
 /**
  * Creates a ParallelModelDecompositionClient instance.
  *
  * @param transport - Shared HTTP transport and authentication context.
  */
 constructor(transport:Transport){super(transport,'decomposition','decomposition_blob_uploaded');}
 /**
  * Submits a Decomposition job using the supplied request, compute size and encryption keys.
  *
  * @param modelId - UUID of the ParallelModel model that owns the resource.
  * @param request - Typed request payload for the operation.
  * @param computeSize - Compute-size identifier used in the job request header.
  * @param inputEncryptionKey - Base64-encoded 32-byte key for the input blob or job artifact.
  * @param outputEncryptionKey - Base64-encoded 32-byte key for the output artifact.
  * @param timeout - HTTP request timeout in milliseconds; omit to use the transport default.
  * @param signal - Optional abort signal used to cancel local waiting or HTTP requests.
  * @returns Decoded job submission response; this does not wait for job completion.
  */
 sendAsync(modelId:string,request:M.IParallelModelDecompositionSendRequest,computeSize:string,inputEncryptionKey:string,outputEncryptionKey:string,timeout?:number,signal?:AbortSignal){return this.sendJob(modelId,request,computeSize,inputEncryptionKey,outputEncryptionKey,undefined,timeout,signal);}
}
/** Client for submitting Feature Selection jobs and accessing their lifecycle operations and artifacts. */
export class ParallelModelFeatureSelectionClient extends ArtifactJobClient<M.ParallelModelFeatureSelectionSendResponseModel,M.ParallelModelFeatureSelectionCancelResponseModel,Array<M.ParallelModelFeatureSelectionLogResponseModel>,M.ParallelModelFeatureSelectionResultResponseModel,M.ParallelModelFeatureSelectionExtractResponseModel,M.ParallelModelFeatureSelectionStatusResponseModel> {
 /**
  * Creates a ParallelModelFeatureSelectionClient instance.
  *
  * @param transport - Shared HTTP transport and authentication context.
  */
 constructor(transport:Transport){super(transport,'feature-selection','feature_selection_blob_uploaded',false,true);}
 /**
  * Submits a Feature Selection job using the supplied request, compute size and encryption keys.
  *
  * @param modelId - UUID of the ParallelModel model that owns the resource.
  * @param request - Typed request payload for the operation.
  * @param computeSize - Compute-size identifier used in the job request header.
  * @param inputEncryptionKey - Base64-encoded 32-byte key for the input blob or job artifact.
  * @param outputEncryptionKey - Base64-encoded 32-byte key for the output artifact.
  * @param timeout - HTTP request timeout in milliseconds; omit to use the transport default.
  * @param signal - Optional abort signal used to cancel local waiting or HTTP requests.
  * @returns Decoded job submission response; this does not wait for job completion.
  */
 sendAsync(modelId:string,request:M.IParallelModelFeatureSelectionSendRequest,computeSize:string,inputEncryptionKey:string,outputEncryptionKey:string,timeout?:number,signal?:AbortSignal){return this.sendJob(modelId,request,computeSize,inputEncryptionKey,outputEncryptionKey,undefined,timeout,signal);}
}
/** Client for submitting Impute jobs and accessing their lifecycle operations and artifacts. */
export class ParallelModelImputeClient extends ArtifactJobClient<M.ParallelModelImputeSendResponseModel,M.ParallelModelImputeCancelResponseModel,Array<M.ParallelModelImputeLogResponseModel>,M.ParallelModelImputeResultResponseModel,M.ParallelModelImputeExtractResponseModel,M.ParallelModelImputeStatusResponseModel> {
 /**
  * Creates a ParallelModelImputeClient instance.
  *
  * @param transport - Shared HTTP transport and authentication context.
  */
 constructor(transport:Transport){super(transport,'impute','impute_blob_uploaded',false,true);}
 /**
  * Submits a Impute job using the supplied request, compute size and encryption keys.
  *
  * @param modelId - UUID of the ParallelModel model that owns the resource.
  * @param request - Typed request payload for the operation.
  * @param computeSize - Compute-size identifier used in the job request header.
  * @param inputEncryptionKey - Base64-encoded 32-byte key for the input blob or job artifact.
  * @param outputEncryptionKey - Base64-encoded 32-byte key for the output artifact.
  * @param timeout - HTTP request timeout in milliseconds; omit to use the transport default.
  * @param signal - Optional abort signal used to cancel local waiting or HTTP requests.
  * @returns Decoded job submission response; this does not wait for job completion.
  */
 sendAsync(modelId:string,request:M.IParallelModelImputeSendRequest,computeSize:string,inputEncryptionKey:string,outputEncryptionKey:string,timeout?:number,signal?:AbortSignal){return this.sendJob(modelId,request,computeSize,inputEncryptionKey,outputEncryptionKey,undefined,timeout,signal);}
}
/** Client for submitting Linear Model jobs and accessing their lifecycle operations and artifacts. */
export class ParallelModelLinearModelClient extends ArtifactJobClient {
 /**
  * Creates a ParallelModelLinearModelClient instance.
  *
  * @param transport - Shared HTTP transport and authentication context.
  */
 constructor(transport:Transport){super(transport,'linear-model','linear_model_blob_uploaded');}
 /**
  * Submits a Linear Model job using the supplied request, compute size and encryption keys.
  *
  * @param modelId - UUID of the ParallelModel model that owns the resource.
  * @param request - Typed request payload for the operation.
  * @param computeSize - Compute-size identifier used in the job request header.
  * @param trainEncryptionKey - Base64-encoded 32-byte key for the training dataset.
  * @param testEncryptionKey - Base64-encoded 32-byte key for the test dataset.
  * @param outputEncryptionKey - Base64-encoded 32-byte key for the output artifact.
  * @param timeout - HTTP request timeout in milliseconds; omit to use the transport default.
  * @param signal - Optional abort signal used to cancel local waiting or HTTP requests.
  * @returns Decoded job submission response; this does not wait for job completion.
  */
 sendAsync(modelId:string,request:M.IParallelModelLinearModelSendRequest,computeSize:string,trainEncryptionKey:string,testEncryptionKey:string,outputEncryptionKey:string,timeout?:number,signal?:AbortSignal){return this.sendJob(modelId,request,computeSize,trainEncryptionKey,outputEncryptionKey,testEncryptionKey,timeout,signal);}
}
/** Client for submitting Feature Extraction jobs and accessing their lifecycle operations and artifacts. */
export class ParallelModelFeatureExtractionClient extends ArtifactJobClient {
 /**
  * Creates a ParallelModelFeatureExtractionClient instance.
  *
  * @param transport - Shared HTTP transport and authentication context.
  */
 constructor(transport:Transport){super(transport,'feature-extraction','feature_extraction_blob_uploaded');}
 /**
  * Submits a Feature Extraction job using the supplied request, compute size and encryption keys.
  *
  * @param modelId - UUID of the ParallelModel model that owns the resource.
  * @param request - Typed request payload for the operation.
  * @param computeSize - Compute-size identifier used in the job request header.
  * @param inputEncryptionKey - Base64-encoded 32-byte key for the input blob or job artifact.
  * @param outputEncryptionKey - Base64-encoded 32-byte key for the output artifact.
  * @param timeout - HTTP request timeout in milliseconds; omit to use the transport default.
  * @param signal - Optional abort signal used to cancel local waiting or HTTP requests.
  * @returns Decoded job submission response; this does not wait for job completion.
  */
 sendAsync(modelId:string,request:M.IParallelModelFeatureExtractionSendRequest,computeSize:string,inputEncryptionKey:string,outputEncryptionKey:string,timeout?:number,signal?:AbortSignal){return this.sendJob(modelId,request,computeSize,inputEncryptionKey,outputEncryptionKey,undefined,timeout,signal);}
}
/**
 * Client for submitting Cluster jobs and accessing their lifecycle operations and artifacts.
 *
 * @remarks Train-only overloads take a training and output key. Train/test overloads also require a test key.
 */
export class ParallelModelClusterClient extends ArtifactJobClient<
  Cluster.ParallelModelClusterJobSendResponseModel<unknown>, unknown,
  Cluster.ParallelModelClusterJobLogResponseModel[], unknown,
  Cluster.ParallelModelClusterJobExtractResponseModel, Cluster.ParallelModelClusterJobStatusResponseModel
> {
  /**
   * Creates a ParallelModelClusterClient instance.
   *
   * @param transport - Shared HTTP transport and authentication context.
   */
  constructor(transport: Transport) {
    super(transport, 'cluster', 'cluster_blob_uploaded');
  }
  /**
   * Submits a Agglomerative Clustering job using the supplied request, compute size and encryption keys.
   *
   * @param modelId - UUID of the ParallelModel model that owns the resource.
   * @param request - Typed request payload for the operation.
   * @param computeSize - Compute-size identifier used in the job request header.
   * @param trainEncryptionKey - Base64-encoded 32-byte key for the training dataset.
   * @param outputEncryptionKey - Base64-encoded 32-byte key for the output artifact.
   * @param timeout - HTTP request timeout in milliseconds; omit to use the transport default.
   * @param signal - Optional abort signal used to cancel local waiting or HTTP requests.
   * @returns Decoded job submission response; this does not wait for job completion.
   */
  sendAsync(modelId: string, request: M.AgglomerativeClusteringJobSendRequestModel, computeSize: string,
    trainEncryptionKey: string, outputEncryptionKey: string, timeout?: number, signal?: AbortSignal): Promise<Cluster.AgglomerativeClusteringJobSendResponseModel>;
  /**
   * Submits a DBSCAN job using the supplied request, compute size and encryption keys.
   *
   * @param modelId - UUID of the ParallelModel model that owns the resource.
   * @param request - Typed request payload for the operation.
   * @param computeSize - Compute-size identifier used in the job request header.
   * @param trainEncryptionKey - Base64-encoded 32-byte key for the training dataset.
   * @param outputEncryptionKey - Base64-encoded 32-byte key for the output artifact.
   * @param timeout - HTTP request timeout in milliseconds; omit to use the transport default.
   * @param signal - Optional abort signal used to cancel local waiting or HTTP requests.
   * @returns Decoded job submission response; this does not wait for job completion.
   */
  sendAsync(modelId: string, request: M.DBSCANJobSendRequestModel, computeSize: string,
    trainEncryptionKey: string, outputEncryptionKey: string, timeout?: number, signal?: AbortSignal): Promise<Cluster.DBSCANJobSendResponseModel>;
  /**
   * Submits a HDBSCAN job using the supplied request, compute size and encryption keys.
   *
   * @param modelId - UUID of the ParallelModel model that owns the resource.
   * @param request - Typed request payload for the operation.
   * @param computeSize - Compute-size identifier used in the job request header.
   * @param trainEncryptionKey - Base64-encoded 32-byte key for the training dataset.
   * @param outputEncryptionKey - Base64-encoded 32-byte key for the output artifact.
   * @param timeout - HTTP request timeout in milliseconds; omit to use the transport default.
   * @param signal - Optional abort signal used to cancel local waiting or HTTP requests.
   * @returns Decoded job submission response; this does not wait for job completion.
   */
  sendAsync(modelId: string, request: M.HDBSCANJobSendRequestModel, computeSize: string,
    trainEncryptionKey: string, outputEncryptionKey: string, timeout?: number, signal?: AbortSignal): Promise<Cluster.HDBSCANJobSendResponseModel>;
  /**
   * Submits a OPTICS job using the supplied request, compute size and encryption keys.
   *
   * @param modelId - UUID of the ParallelModel model that owns the resource.
   * @param request - Typed request payload for the operation.
   * @param computeSize - Compute-size identifier used in the job request header.
   * @param trainEncryptionKey - Base64-encoded 32-byte key for the training dataset.
   * @param outputEncryptionKey - Base64-encoded 32-byte key for the output artifact.
   * @param timeout - HTTP request timeout in milliseconds; omit to use the transport default.
   * @param signal - Optional abort signal used to cancel local waiting or HTTP requests.
   * @returns Decoded job submission response; this does not wait for job completion.
   */
  sendAsync(modelId: string, request: M.OPTICSJobSendRequestModel, computeSize: string,
    trainEncryptionKey: string, outputEncryptionKey: string, timeout?: number, signal?: AbortSignal): Promise<Cluster.OPTICSJobSendResponseModel>;
  /**
   * Submits a Spectral Clustering job using the supplied request, compute size and encryption keys.
   *
   * @param modelId - UUID of the ParallelModel model that owns the resource.
   * @param request - Typed request payload for the operation.
   * @param computeSize - Compute-size identifier used in the job request header.
   * @param trainEncryptionKey - Base64-encoded 32-byte key for the training dataset.
   * @param outputEncryptionKey - Base64-encoded 32-byte key for the output artifact.
   * @param timeout - HTTP request timeout in milliseconds; omit to use the transport default.
   * @param signal - Optional abort signal used to cancel local waiting or HTTP requests.
   * @returns Decoded job submission response; this does not wait for job completion.
   */
  sendAsync(modelId: string, request: M.SpectralClusteringJobSendRequestModel, computeSize: string,
    trainEncryptionKey: string, outputEncryptionKey: string, timeout?: number, signal?: AbortSignal): Promise<Cluster.SpectralClusteringJobSendResponseModel>;
  /**
   * Submits a Affinity Propagation job using the supplied request, compute size and encryption keys.
   *
   * @param modelId - UUID of the ParallelModel model that owns the resource.
   * @param request - Typed request payload for the operation.
   * @param computeSize - Compute-size identifier used in the job request header.
   * @param trainEncryptionKey - Base64-encoded 32-byte key for the training dataset.
   * @param testEncryptionKey - Base64-encoded 32-byte key for the test dataset.
   * @param outputEncryptionKey - Base64-encoded 32-byte key for the output artifact.
   * @param timeout - HTTP request timeout in milliseconds; omit to use the transport default.
   * @param signal - Optional abort signal used to cancel local waiting or HTTP requests.
   * @returns Decoded job submission response; this does not wait for job completion.
   */
  sendAsync(modelId: string, request: M.AffinityPropagationJobSendRequestModel, computeSize: string,
    trainEncryptionKey: string, testEncryptionKey: string, outputEncryptionKey: string, timeout?: number, signal?: AbortSignal): Promise<Cluster.AffinityPropagationJobSendResponseModel>;
  /**
   * Submits a Birch job using the supplied request, compute size and encryption keys.
   *
   * @param modelId - UUID of the ParallelModel model that owns the resource.
   * @param request - Typed request payload for the operation.
   * @param computeSize - Compute-size identifier used in the job request header.
   * @param trainEncryptionKey - Base64-encoded 32-byte key for the training dataset.
   * @param testEncryptionKey - Base64-encoded 32-byte key for the test dataset.
   * @param outputEncryptionKey - Base64-encoded 32-byte key for the output artifact.
   * @param timeout - HTTP request timeout in milliseconds; omit to use the transport default.
   * @param signal - Optional abort signal used to cancel local waiting or HTTP requests.
   * @returns Decoded job submission response; this does not wait for job completion.
   */
  sendAsync(modelId: string, request: M.BirchJobSendRequestModel, computeSize: string,
    trainEncryptionKey: string, testEncryptionKey: string, outputEncryptionKey: string, timeout?: number, signal?: AbortSignal): Promise<Cluster.BirchJobSendResponseModel>;
  /**
   * Submits a Bisecting K Means job using the supplied request, compute size and encryption keys.
   *
   * @param modelId - UUID of the ParallelModel model that owns the resource.
   * @param request - Typed request payload for the operation.
   * @param computeSize - Compute-size identifier used in the job request header.
   * @param trainEncryptionKey - Base64-encoded 32-byte key for the training dataset.
   * @param testEncryptionKey - Base64-encoded 32-byte key for the test dataset.
   * @param outputEncryptionKey - Base64-encoded 32-byte key for the output artifact.
   * @param timeout - HTTP request timeout in milliseconds; omit to use the transport default.
   * @param signal - Optional abort signal used to cancel local waiting or HTTP requests.
   * @returns Decoded job submission response; this does not wait for job completion.
   */
  sendAsync(modelId: string, request: M.BisectingKMeansJobSendRequestModel, computeSize: string,
    trainEncryptionKey: string, testEncryptionKey: string, outputEncryptionKey: string, timeout?: number, signal?: AbortSignal): Promise<Cluster.BisectingKMeansJobSendResponseModel>;
  /**
   * Submits a K Means job using the supplied request, compute size and encryption keys.
   *
   * @param modelId - UUID of the ParallelModel model that owns the resource.
   * @param request - Typed request payload for the operation.
   * @param computeSize - Compute-size identifier used in the job request header.
   * @param trainEncryptionKey - Base64-encoded 32-byte key for the training dataset.
   * @param testEncryptionKey - Base64-encoded 32-byte key for the test dataset.
   * @param outputEncryptionKey - Base64-encoded 32-byte key for the output artifact.
   * @param timeout - HTTP request timeout in milliseconds; omit to use the transport default.
   * @param signal - Optional abort signal used to cancel local waiting or HTTP requests.
   * @returns Decoded job submission response; this does not wait for job completion.
   */
  sendAsync(modelId: string, request: M.KMeansJobSendRequestModel, computeSize: string,
    trainEncryptionKey: string, testEncryptionKey: string, outputEncryptionKey: string, timeout?: number, signal?: AbortSignal): Promise<Cluster.KMeansJobSendResponseModel>;
  /**
   * Submits a Mean Shift job using the supplied request, compute size and encryption keys.
   *
   * @param modelId - UUID of the ParallelModel model that owns the resource.
   * @param request - Typed request payload for the operation.
   * @param computeSize - Compute-size identifier used in the job request header.
   * @param trainEncryptionKey - Base64-encoded 32-byte key for the training dataset.
   * @param testEncryptionKey - Base64-encoded 32-byte key for the test dataset.
   * @param outputEncryptionKey - Base64-encoded 32-byte key for the output artifact.
   * @param timeout - HTTP request timeout in milliseconds; omit to use the transport default.
   * @param signal - Optional abort signal used to cancel local waiting or HTTP requests.
   * @returns Decoded job submission response; this does not wait for job completion.
   */
  sendAsync(modelId: string, request: M.MeanShiftJobSendRequestModel, computeSize: string,
    trainEncryptionKey: string, testEncryptionKey: string, outputEncryptionKey: string, timeout?: number, signal?: AbortSignal): Promise<Cluster.MeanShiftJobSendResponseModel>;
  /**
   * Submits a Mini Batch K Means job using the supplied request, compute size and encryption keys.
   *
   * @param modelId - UUID of the ParallelModel model that owns the resource.
   * @param request - Typed request payload for the operation.
   * @param computeSize - Compute-size identifier used in the job request header.
   * @param trainEncryptionKey - Base64-encoded 32-byte key for the training dataset.
   * @param testEncryptionKey - Base64-encoded 32-byte key for the test dataset.
   * @param outputEncryptionKey - Base64-encoded 32-byte key for the output artifact.
   * @param timeout - HTTP request timeout in milliseconds; omit to use the transport default.
   * @param signal - Optional abort signal used to cancel local waiting or HTTP requests.
   * @returns Decoded job submission response; this does not wait for job completion.
   */
  sendAsync(modelId: string, request: M.MiniBatchKMeansJobSendRequestModel, computeSize: string,
    trainEncryptionKey: string, testEncryptionKey: string, outputEncryptionKey: string, timeout?: number, signal?: AbortSignal): Promise<Cluster.MiniBatchKMeansJobSendResponseModel>;
  /**
   * Submits a Cluster job using the supplied request, compute size and encryption keys.
   *
   * @param modelId - UUID of the ParallelModel model that owns the resource.
   * @param request - Typed request payload for the operation.
   * @param computeSize - Compute-size identifier used in the job request header.
   * @param trainEncryptionKey - Base64-encoded 32-byte key for the training dataset.
   * @param secondKey - Test key for train/test requests, otherwise the output key.
   * @param outputOrTimeout - Output key for train/test requests, otherwise the request timeout.
   * @param timeoutOrSignal - Request timeout for train/test requests, otherwise an abort signal.
   * @param signal - Optional abort signal used to cancel local waiting or HTTP requests.
   * @returns Decoded job submission response; this does not wait for job completion.
   */
  sendAsync(modelId: string, request: M.IParallelModelClusterSendRequest, computeSize: string,
    trainEncryptionKey: string, secondKey: string, outputOrTimeout?: string | number,
    timeoutOrSignal?: number | AbortSignal, signal?: AbortSignal) {
    const hasTestInput = 'test_blob_id' in request.input;
    if (hasTestInput !== (typeof outputOrTimeout === 'string')) {
      throw new TypeError('The encryption keys must match the cluster input partitions.');
    }
    if (typeof outputOrTimeout === 'string') {
      return this.sendJob(modelId, request, computeSize, trainEncryptionKey, outputOrTimeout,
        secondKey, timeoutOrSignal as number | undefined, signal);
    }
    return this.sendJob(modelId, request, computeSize, trainEncryptionKey, secondKey,
      undefined, outputOrTimeout, timeoutOrSignal as AbortSignal | undefined);
  }
}
/** Client for submitting Preprocessing jobs and accessing their lifecycle operations and artifacts. */
export class ParallelModelPreprocessingClient extends ArtifactJobClient<M.ParallelModelPreprocessingSendResponseModel,M.ParallelModelPreprocessingCancelResponseModel,Array<M.ParallelModelPreprocessingLogResponseModel>,M.ParallelModelPreprocessingResultResponseModel,M.ParallelModelPreprocessingExtractResponseModel,M.ParallelModelPreprocessingStatusResponseModel> {
 /**
  * Creates a ParallelModelPreprocessingClient instance.
  *
  * @param transport - Shared HTTP transport and authentication context.
  */
 constructor(transport:Transport){super(transport,'preprocessing','preprocessing_blob_uploaded',false,true);}
 /**
  * Submits a Preprocessing job using the supplied request, compute size and encryption keys.
  *
  * @param modelId - UUID of the ParallelModel model that owns the resource.
  * @param request - Typed request payload for the operation.
  * @param computeSize - Compute-size identifier used in the job request header.
  * @param inputEncryptionKey - Base64-encoded 32-byte key for the input blob or job artifact.
  * @param outputEncryptionKey - Base64-encoded 32-byte key for the output artifact.
  * @param timeout - HTTP request timeout in milliseconds; omit to use the transport default.
  * @param signal - Optional abort signal used to cancel local waiting or HTTP requests.
  * @returns Decoded job submission response; this does not wait for job completion.
  */
 sendAsync(modelId:string,request:M.IParallelModelPreprocessingSendRequest,computeSize:string,inputEncryptionKey:string,outputEncryptionKey:string,timeout?:number,signal?:AbortSignal){return this.sendJob(modelId,request,computeSize,inputEncryptionKey,outputEncryptionKey,undefined,timeout,signal);}
}
/** Client for submitting Svm jobs and accessing their lifecycle operations and artifacts. */
export class ParallelModelSvmClient extends ArtifactJobClient {
 /**
  * Creates a ParallelModelSvmClient instance.
  *
  * @param transport - Shared HTTP transport and authentication context.
  */
 constructor(transport:Transport){super(transport,'svm','svm_blob_uploaded');}
 /**
  * Submits a Svm job using the supplied request, compute size and encryption keys.
  *
  * @param modelId - UUID of the ParallelModel model that owns the resource.
  * @param request - Typed request payload for the operation.
  * @param computeSize - Compute-size identifier used in the job request header.
  * @param trainEncryptionKey - Base64-encoded 32-byte key for the training dataset.
  * @param testEncryptionKey - Base64-encoded 32-byte key for the test dataset.
  * @param outputEncryptionKey - Base64-encoded 32-byte key for the output artifact.
  * @param timeout - HTTP request timeout in milliseconds; omit to use the transport default.
  * @param signal - Optional abort signal used to cancel local waiting or HTTP requests.
  * @returns Decoded job submission response; this does not wait for job completion.
  */
 sendAsync(modelId:string,request:M.IParallelModelSvmSendRequest,computeSize:string,trainEncryptionKey:string,testEncryptionKey:string,outputEncryptionKey:string,timeout?:number,signal?:AbortSignal){return this.sendJob(modelId,request,computeSize,trainEncryptionKey,outputEncryptionKey,testEncryptionKey,timeout,signal);}
}
/** Client for submitting Model Selection jobs and accessing their lifecycle operations and artifacts. */
export class ParallelModelModelSelectionClient extends ArtifactJobClient<M.ParallelModelModelSelectionSendResponseModel,M.ParallelModelModelSelectionCancelResponseModel,Array<M.ParallelModelModelSelectionLogResponseModel>,M.ParallelModelModelSelectionResultResponseModel,M.ParallelModelModelSelectionExtractResponseModel,M.ParallelModelModelSelectionStatusResponseModel> {
 /**
  * Creates a ParallelModelModelSelectionClient instance.
  *
  * @param transport - Shared HTTP transport and authentication context.
  */
 constructor(transport:Transport){super(transport,'model-selection','model_selection_blob_uploaded',false,true);}
 /**
  * Submits a Model Selection job using the supplied request, compute size and encryption keys.
  *
  * @param modelId - UUID of the ParallelModel model that owns the resource.
  * @param request - Typed request payload for the operation.
  * @param computeSize - Compute-size identifier used in the job request header.
  * @param inputEncryptionKey - Base64-encoded 32-byte key for the input blob or job artifact.
  * @param outputEncryptionKey - Base64-encoded 32-byte key for the output artifact.
  * @param timeout - HTTP request timeout in milliseconds; omit to use the transport default.
  * @param signal - Optional abort signal used to cancel local waiting or HTTP requests.
  * @returns Decoded job submission response; this does not wait for job completion.
  */
 sendAsync(modelId:string,request:M.IParallelModelModelSelectionSendRequest,computeSize:string,inputEncryptionKey:string,outputEncryptionKey:string,timeout?:number,signal?:AbortSignal){return this.sendJob(modelId,request,computeSize,inputEncryptionKey,outputEncryptionKey,undefined,timeout,signal);}
}
/** Client for submitting Dataset jobs and accessing their lifecycle operations and artifacts. */
export class ParallelModelDatasetClient extends JobClient<M.ParallelModelDatasetSendResponseModel,M.ParallelModelDatasetCancelResponseModel,Array<M.ParallelModelDatasetLogResponseModel>,M.ParallelModelDatasetResultResponseModel,M.ParallelModelDatasetExtractResponseModel,M.ParallelModelDatasetStatusResponseModel> {
 /**
  * Creates a ParallelModelDatasetClient instance.
  *
  * @param transport - Shared HTTP transport and authentication context.
  */
 constructor(transport:Transport){super(transport,'dataset','',true,true);}
 /**
  * Submits a Dataset job using the supplied request, compute size and encryption keys.
  *
  * @typeParam T - Type of the decoded response or algorithm parameter object, as specified by the signature.
  * @param modelId - UUID of the ParallelModel model that owns the resource.
  * @param request - Typed request payload for the operation.
  * @param computeSize - Compute-size identifier used in the job request header.
  * @param outputEncryptionKey - Base64-encoded 32-byte key for the output artifact.
  * @param timeout - HTTP request timeout in milliseconds; omit to use the transport default.
  * @param signal - Optional abort signal used to cancel local waiting or HTTP requests.
  * @returns Decoded job submission response; this does not wait for job completion.
  */
 sendAsync<T>(modelId:string,request:M.ParallelModelDatasetSendRequestModel<T>,computeSize:string,outputEncryptionKey:string,timeout?:number,signal?:AbortSignal){return this.sendJob<M.ParallelModelDatasetSendResponseModel<T>>(modelId,request,computeSize,undefined,outputEncryptionKey,undefined,timeout,signal);}
 /**
  * Retrieves the result of a remote job.
  *
  * @param modelId - UUID of the ParallelModel model that owns the resource.
  * @param jobId - UUID of the remote job.
  * @param computeSize - Compute-size identifier used in the job request header.
  * @param inputEncryptionKey - Base64-encoded 32-byte key for the input blob or job artifact.
  * @param timeout - HTTP request timeout in milliseconds; omit to use the transport default.
  * @param signal - Optional abort signal used to cancel local waiting or HTTP requests.
  * @returns The decoded job result response data.
  */
 resultAsync(modelId:string,jobId:string,computeSize:string,inputEncryptionKey:string,timeout?:number,signal?:AbortSignal){return this.result(modelId,jobId,computeSize,inputEncryptionKey,'','',timeout,signal);}
 /**
  * Extracts a file from a job artifact into a separately accessible blob.
  *
  * @param modelId - UUID of the ParallelModel model that owns the resource.
  * @param jobId - UUID of the remote job.
  * @param filePath - Path of the file within the dataset artifact.
  * @param computeSize - Compute-size identifier used in the job request header.
  * @param inputEncryptionKey - Base64-encoded 32-byte key for the input blob or job artifact.
  * @param outputEncryptionKey - Base64-encoded 32-byte key for the output artifact.
  * @param timeout - HTTP request timeout in milliseconds; omit to use the transport default.
  * @param signal - Optional abort signal used to cancel local waiting or HTTP requests.
  * @returns The artifact extraction response data.
  */
 extractAsync(modelId:string,jobId:string,filePath:string,computeSize:string,inputEncryptionKey:string,outputEncryptionKey:string,timeout?:number,signal?:AbortSignal){return this.extract(modelId,jobId,filePath,computeSize,inputEncryptionKey,outputEncryptionKey,'',timeout,signal);}
}
/** Client for submitting Naive Bayes jobs and accessing their lifecycle operations and artifacts. */
export class ParallelModelNaiveBayesClient extends ArtifactJobClient {
 /**
  * Creates a ParallelModelNaiveBayesClient instance.
  *
  * @param transport - Shared HTTP transport and authentication context.
  */
 constructor(transport:Transport){super(transport,'naive-bayes','naive_bayes_blob_uploaded');}
 /**
  * Submits a Naive Bayes job using the supplied request, compute size and encryption keys.
  *
  * @param modelId - UUID of the ParallelModel model that owns the resource.
  * @param request - Typed request payload for the operation.
  * @param computeSize - Compute-size identifier used in the job request header.
  * @param trainEncryptionKey - Base64-encoded 32-byte key for the training dataset.
  * @param testEncryptionKey - Base64-encoded 32-byte key for the test dataset.
  * @param outputEncryptionKey - Base64-encoded 32-byte key for the output artifact.
  * @param timeout - HTTP request timeout in milliseconds; omit to use the transport default.
  * @param signal - Optional abort signal used to cancel local waiting or HTTP requests.
  * @returns Decoded job submission response; this does not wait for job completion.
  */
 sendAsync(modelId:string,request:M.IParallelModelNaiveBayesSendRequest,computeSize:string,trainEncryptionKey:string,testEncryptionKey:string,outputEncryptionKey:string,timeout?:number,signal?:AbortSignal){return this.sendJob(modelId,request,computeSize,trainEncryptionKey,outputEncryptionKey,testEncryptionKey,timeout,signal);}
}
/** Client for submitting Ensemble jobs and accessing their lifecycle operations and artifacts. */
export class ParallelModelEnsembleClient extends ArtifactJobClient {
 /**
  * Creates a ParallelModelEnsembleClient instance.
  *
  * @param transport - Shared HTTP transport and authentication context.
  */
 constructor(transport:Transport){super(transport,'ensemble','ensemble_blob_uploaded');}
 /**
  * Submits a Ensemble job using the supplied request, compute size and encryption keys.
  *
  * @param modelId - UUID of the ParallelModel model that owns the resource.
  * @param request - Typed request payload for the operation.
  * @param computeSize - Compute-size identifier used in the job request header.
  * @param trainEncryptionKey - Base64-encoded 32-byte key for the training dataset.
  * @param testEncryptionKey - Base64-encoded 32-byte key for the test dataset.
  * @param outputEncryptionKey - Base64-encoded 32-byte key for the output artifact.
  * @param timeout - HTTP request timeout in milliseconds; omit to use the transport default.
  * @param signal - Optional abort signal used to cancel local waiting or HTTP requests.
  * @returns Decoded job submission response; this does not wait for job completion.
  */
 sendAsync(modelId:string,request:M.IParallelModelEnsembleSendRequest,computeSize:string,trainEncryptionKey:string,testEncryptionKey:string,outputEncryptionKey:string,timeout?:number,signal?:AbortSignal){return this.sendJob(modelId,request,computeSize,trainEncryptionKey,outputEncryptionKey,testEncryptionKey,timeout,signal);}
}
/** Client for submitting Isotonic jobs and accessing their lifecycle operations and artifacts. */
export class ParallelModelIsotonicClient extends ArtifactJobClient {
 /**
  * Creates a ParallelModelIsotonicClient instance.
  *
  * @param transport - Shared HTTP transport and authentication context.
  */
 constructor(transport:Transport){super(transport,'isotonic','isotonic_blob_uploaded');}
 /**
  * Submits a Isotonic job using the supplied request, compute size and encryption keys.
  *
  * @param modelId - UUID of the ParallelModel model that owns the resource.
  * @param request - Typed request payload for the operation.
  * @param computeSize - Compute-size identifier used in the job request header.
  * @param trainEncryptionKey - Base64-encoded 32-byte key for the training dataset.
  * @param testEncryptionKey - Base64-encoded 32-byte key for the test dataset.
  * @param outputEncryptionKey - Base64-encoded 32-byte key for the output artifact.
  * @param timeout - HTTP request timeout in milliseconds; omit to use the transport default.
  * @param signal - Optional abort signal used to cancel local waiting or HTTP requests.
  * @returns Decoded job submission response; this does not wait for job completion.
  */
 sendAsync(modelId:string,request:M.IParallelModelIsotonicSendRequest,computeSize:string,trainEncryptionKey:string,testEncryptionKey:string,outputEncryptionKey:string,timeout?:number,signal?:AbortSignal){return this.sendJob(modelId,request,computeSize,trainEncryptionKey,outputEncryptionKey,testEncryptionKey,timeout,signal);}
}
/** Client for submitting Gaussian Process jobs and accessing their lifecycle operations and artifacts. */
export class ParallelModelGaussianProcessClient extends ArtifactJobClient {
 /**
  * Creates a ParallelModelGaussianProcessClient instance.
  *
  * @param transport - Shared HTTP transport and authentication context.
  */
 constructor(transport:Transport){super(transport,'gaussian-process','gaussian_process_blob_uploaded');}
 /**
  * Submits a Gaussian Process job using the supplied request, compute size and encryption keys.
  *
  * @param modelId - UUID of the ParallelModel model that owns the resource.
  * @param request - Typed request payload for the operation.
  * @param computeSize - Compute-size identifier used in the job request header.
  * @param trainEncryptionKey - Base64-encoded 32-byte key for the training dataset.
  * @param testEncryptionKey - Base64-encoded 32-byte key for the test dataset.
  * @param outputEncryptionKey - Base64-encoded 32-byte key for the output artifact.
  * @param timeout - HTTP request timeout in milliseconds; omit to use the transport default.
  * @param signal - Optional abort signal used to cancel local waiting or HTTP requests.
  * @returns Decoded job submission response; this does not wait for job completion.
  */
 sendAsync(modelId:string,request:M.IParallelModelGaussianProcessSendRequest,computeSize:string,trainEncryptionKey:string,testEncryptionKey:string,outputEncryptionKey:string,timeout?:number,signal?:AbortSignal){return this.sendJob(modelId,request,computeSize,trainEncryptionKey,outputEncryptionKey,testEncryptionKey,timeout,signal);}
}
/** Client for submitting Tree jobs and accessing their lifecycle operations and artifacts. */
export class ParallelModelTreeClient extends ArtifactJobClient {
 /**
  * Creates a ParallelModelTreeClient instance.
  *
  * @param transport - Shared HTTP transport and authentication context.
  */
 constructor(transport:Transport){super(transport,'tree','tree_blob_uploaded');}
 /**
  * Submits a Tree job using the supplied request, compute size and encryption keys.
  *
  * @param modelId - UUID of the ParallelModel model that owns the resource.
  * @param request - Typed request payload for the operation.
  * @param computeSize - Compute-size identifier used in the job request header.
  * @param trainEncryptionKey - Base64-encoded 32-byte key for the training dataset.
  * @param testEncryptionKey - Base64-encoded 32-byte key for the test dataset.
  * @param outputEncryptionKey - Base64-encoded 32-byte key for the output artifact.
  * @param timeout - HTTP request timeout in milliseconds; omit to use the transport default.
  * @param signal - Optional abort signal used to cancel local waiting or HTTP requests.
  * @returns Decoded job submission response; this does not wait for job completion.
  */
 sendAsync(modelId:string,request:M.IParallelModelTreeSendRequest,computeSize:string,trainEncryptionKey:string,testEncryptionKey:string,outputEncryptionKey:string,timeout?:number,signal?:AbortSignal){return this.sendJob(modelId,request,computeSize,trainEncryptionKey,outputEncryptionKey,testEncryptionKey,timeout,signal);}
}
/** Client for submitting Neural Network jobs and accessing their lifecycle operations and artifacts. */
export class ParallelModelNeuralNetworkClient extends ArtifactJobClient {
 /**
  * Creates a ParallelModelNeuralNetworkClient instance.
  *
  * @param transport - Shared HTTP transport and authentication context.
  */
 constructor(transport:Transport){super(transport,'neural-network','neural_network_blob_uploaded');}
 /**
  * Submits a Neural Network job using the supplied request, compute size and encryption keys.
  *
  * @param modelId - UUID of the ParallelModel model that owns the resource.
  * @param request - Typed request payload for the operation.
  * @param computeSize - Compute-size identifier used in the job request header.
  * @param trainEncryptionKey - Base64-encoded 32-byte key for the training dataset.
  * @param testEncryptionKey - Base64-encoded 32-byte key for the test dataset.
  * @param outputEncryptionKey - Base64-encoded 32-byte key for the output artifact.
  * @param timeout - HTTP request timeout in milliseconds; omit to use the transport default.
  * @param signal - Optional abort signal used to cancel local waiting or HTTP requests.
  * @returns Decoded job submission response; this does not wait for job completion.
  */
 sendAsync(modelId:string,request:M.IParallelModelNeuralNetworkSendRequest,computeSize:string,trainEncryptionKey:string,testEncryptionKey:string,outputEncryptionKey:string,timeout?:number,signal?:AbortSignal){return this.sendJob(modelId,request,computeSize,trainEncryptionKey,outputEncryptionKey,testEncryptionKey,timeout,signal);}
}
/** Client for submitting Kernel Ridge jobs and accessing their lifecycle operations and artifacts. */
export class ParallelModelKernelRidgeClient extends ArtifactJobClient {
 /**
  * Creates a ParallelModelKernelRidgeClient instance.
  *
  * @param transport - Shared HTTP transport and authentication context.
  */
 constructor(transport:Transport){super(transport,'kernel-ridge','kernel_ridge_blob_uploaded');}
 /**
  * Submits a Kernel Ridge job using the supplied request, compute size and encryption keys.
  *
  * @param modelId - UUID of the ParallelModel model that owns the resource.
  * @param request - Typed request payload for the operation.
  * @param computeSize - Compute-size identifier used in the job request header.
  * @param trainEncryptionKey - Base64-encoded 32-byte key for the training dataset.
  * @param testEncryptionKey - Base64-encoded 32-byte key for the test dataset.
  * @param outputEncryptionKey - Base64-encoded 32-byte key for the output artifact.
  * @param timeout - HTTP request timeout in milliseconds; omit to use the transport default.
  * @param signal - Optional abort signal used to cancel local waiting or HTTP requests.
  * @returns Decoded job submission response; this does not wait for job completion.
  */
 sendAsync(modelId:string,request:M.IParallelModelKernelRidgeSendRequest,computeSize:string,trainEncryptionKey:string,testEncryptionKey:string,outputEncryptionKey:string,timeout?:number,signal?:AbortSignal){return this.sendJob(modelId,request,computeSize,trainEncryptionKey,outputEncryptionKey,testEncryptionKey,timeout,signal);}
}
