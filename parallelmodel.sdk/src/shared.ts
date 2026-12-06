import {Transport, requireId, requireText, key, INPUT1, responseData, ParallelModelFileTransferException} from './transport.js';
import {ModelType,ModelEnvironment,ModelStatus,ModelAccessType} from './models.js';
import type {ParallelModelCreateRequestModel,ParallelModelModelResponseModel,ParallelModelGetAllResponseModel,ParallelModelBlobResponseModel,IParallelModelPredictSendRequest} from './models.js';
/** Manages model resources through the authentication API. */
export class ParallelModelModelClient {
 /**
  * Creates a ParallelModelModelClient instance.
  *
  * @param transport - Shared HTTP transport and authentication context.
  */
 constructor(private readonly transport:Transport){}
 /**
  * Creates a model with defaults for type, environment, status, live flag and access types, overridden by the request.
  *
  * @param request - Typed request payload for the operation.
  * @param timeout - HTTP request timeout in milliseconds; omit to use the transport default.
  * @param signal - Optional abort signal used to cancel local waiting or HTTP requests.
  * @returns The created model resource metadata.
  */
 async createAsync(request:ParallelModelCreateRequestModel,timeout?:number,signal?:AbortSignal){requireText(request.name??'','name');return responseData(await this.transport.send<ParallelModelModelResponseModel>('POST','api/v1/model/create',{modelType:ModelType.MachineLearning,environment:ModelEnvironment.Development,status:ModelStatus.Enabled,isLive:false,accessTypes:ModelAccessType.None,...request},undefined,undefined,timeout,signal,'auth'));}
 /**
  * Retrieves the specified model through the authentication API.
  *
  * @param modelId - UUID of the ParallelModel model that owns the resource.
  * @param timeout - HTTP request timeout in milliseconds; omit to use the transport default.
  * @param signal - Optional abort signal used to cancel local waiting or HTTP requests.
  * @returns The requested model metadata.
  */
 async getAsync(modelId:string,timeout?:number,signal?:AbortSignal){return responseData(await this.transport.send<ParallelModelModelResponseModel>('GET',`api/v1/model/get/${requireId(modelId)}`,undefined,undefined,undefined,timeout,signal,'auth'));}
 /**
  * Retrieves model resources, optionally including deleted entries.
  *
  * @param includeDeleted - Whether deleted models are included in the response.
  * @param timeout - HTTP request timeout in milliseconds; omit to use the transport default.
  * @param signal - Optional abort signal used to cancel local waiting or HTTP requests.
  * @returns The model collection returned by the API.
  */
 async getAllAsync(includeDeleted=false,timeout?:number,signal?:AbortSignal){return responseData(await this.transport.send<ParallelModelGetAllResponseModel>('GET','api/v1/model/get-all',undefined,{includeDeleted},undefined,timeout,signal,'auth'));}
 /**
  * Deletes the specified model through the authentication API.
  *
  * @param modelId - UUID of the ParallelModel model that owns the resource.
  * @param timeout - HTTP request timeout in milliseconds; omit to use the transport default.
  * @param signal - Optional abort signal used to cancel local waiting or HTTP requests.
  * @returns The decoded HTTP response envelope.
  */
 deleteAsync(modelId:string,timeout?:number,signal?:AbortSignal){return this.transport.send('DELETE',`api/v1/model/delete/${requireId(modelId)}`,undefined,undefined,undefined,timeout,signal,'auth');}
}
/** Supported upload inputs: a Node.js file path, a Blob, or a named byte array with an optional MIME type. */
export type UploadSource=string|Blob|{bytes:Uint8Array;fileName:string;contentType?:string};
// Dynamic import keeps Node file support optional; browser callers supply Blob or bytes.
async function fs(){const moduleName='node:fs/promises';return import(moduleName) as Promise<{readFile(path:string):Promise<Uint8Array>;writeFile(path:string,data:Uint8Array):Promise<void>;rename(from:string,to:string):Promise<void>;unlink(path:string):Promise<void>}>;}
const mime:Record<string,string>={csv:'text/csv',tsv:'text/tab-separated-values',json:'application/json',zip:'application/zip',txt:'text/plain',png:'image/png',jpg:'image/jpeg',pdf:'application/pdf'};
const basename=(p:string)=>p.replace(/\\/g,'/').split('/').pop()!;
async function uploadFile(source:UploadSource,name:string){if(typeof source==='string'){try{const fileName=basename(source),bytes=await(await fs()).readFile(source);return {blob:new Blob([new Uint8Array(bytes)],{type:mime[fileName.split('.').pop()!.toLowerCase()]??'application/octet-stream'}),fileName};}catch(e){throw new ParallelModelFileTransferException('Unable to read upload source.',{cause:e});}}if(source instanceof Blob)return {blob:source,fileName:'name' in source?String(source.name):name};return {blob:new Blob([new Uint8Array(source.bytes)],{type:source.contentType??'application/octet-stream'}),fileName:source.fileName};}
/** Uploads, updates, deletes and downloads model-scoped blobs through the core API. */
export class ParallelModelBlobClient {
 /**
  * Creates a ParallelModelBlobClient instance.
  *
  * @param transport - Shared HTTP transport and authentication context.
  */
 constructor(private readonly transport:Transport){}
 private endpoint(modelId:string,action:string,blobId?:string){return `api/v1/shared/model/${requireId(modelId)}/blob/${blobId?requireId(blobId)+'/':''}${action}`;}
 private async write(method:string,endpoint:string,source:UploadSource,encryptionKey:string,name:string,description='',recordType='Generic',accessTier='Hot',tags:readonly string[]=[],timeout?:number,signal?:AbortSignal){const encryption=key(encryptionKey);const f=await uploadFile(source,name);const form=new FormData();form.append('Name',requireText(name,'name'));form.append('Description',description);form.append('RecordType',requireText(recordType,'recordType'));form.append('AccessTier',requireText(accessTier,'accessTier'));for(const tag of tags)form.append('Tags',requireText(tag,'tag'));form.append('File',f.blob,f.fileName);return this.transport.send<ParallelModelBlobResponseModel>(method,endpoint,form,undefined,{[INPUT1]:encryption},timeout,signal);}
 /**
  * Uploads a file as a model-scoped blob using multipart form data.
  *
  * @param modelId - UUID of the ParallelModel model that owns the resource.
  * @param source - Upload source: Node.js file path, Blob, or named byte array.
  * @param encryptionKey - Base64-encoded 32-byte encryption key for the blob.
  * @param name - Name of the resource or output artifact.
  * @param description - Human-readable description of the resource.
  * @param recordType - Storage record classification; defaults to Generic for blob writes.
  * @param accessTier - Storage access tier; defaults to Hot for blob writes.
  * @param tags - Metadata tags associated with the resource.
  * @param timeout - HTTP request timeout in milliseconds; omit to use the transport default.
  * @param signal - Optional abort signal used to cancel local waiting or HTTP requests.
  * @returns The decoded HTTP response envelope.
  */
 uploadAsync(modelId:string,source:UploadSource,encryptionKey:string,name:string,description='',recordType='Generic',accessTier='Hot',tags:readonly string[]=[],timeout?:number,signal?:AbortSignal){return this.write('POST',this.endpoint(modelId,'upload'),source,encryptionKey,name,description,recordType,accessTier,tags,timeout,signal);}
 /**
  * Updates an existing model-scoped blob using multipart form data.
  *
  * @param modelId - UUID of the ParallelModel model that owns the resource.
  * @param blobId - UUID of the stored blob.
  * @param source - Upload source: Node.js file path, Blob, or named byte array.
  * @param encryptionKey - Base64-encoded 32-byte encryption key for the blob.
  * @param name - Name of the resource or output artifact.
  * @param description - Human-readable description of the resource.
  * @param recordType - Storage record classification; defaults to Generic for blob writes.
  * @param accessTier - Storage access tier; defaults to Hot for blob writes.
  * @param tags - Metadata tags associated with the resource.
  * @param timeout - HTTP request timeout in milliseconds; omit to use the transport default.
  * @param signal - Optional abort signal used to cancel local waiting or HTTP requests.
  * @returns The decoded HTTP response envelope.
  */
 updateAsync(modelId:string,blobId:string,source:UploadSource,encryptionKey:string,name:string,description='',recordType='Generic',accessTier='Hot',tags:readonly string[]=[],timeout?:number,signal?:AbortSignal){return this.write('PUT',this.endpoint(modelId,'update',blobId),source,encryptionKey,name,description,recordType,accessTier,tags,timeout,signal);}
 /**
  * Deletes the specified model-scoped blob using its encryption key.
  *
  * @param modelId - UUID of the ParallelModel model that owns the resource.
  * @param blobId - UUID of the stored blob.
  * @param encryptionKey - Base64-encoded 32-byte encryption key for the blob.
  * @param timeout - HTTP request timeout in milliseconds; omit to use the transport default.
  * @param signal - Optional abort signal used to cancel local waiting or HTTP requests.
  * @returns The decoded HTTP response envelope.
  */
 deleteAsync(modelId:string,blobId:string,encryptionKey:string,timeout?:number,signal?:AbortSignal){return this.transport.send('DELETE',this.endpoint(modelId,'delete',blobId),undefined,undefined,{[INPUT1]:key(encryptionKey)},timeout,signal);}
 /**
  * Downloads a blob and returns its bytes and the file name from the Content-Disposition header, when available.
  *
  * @param modelId - UUID of the ParallelModel model that owns the resource.
  * @param blobId - UUID of the stored blob.
  * @param encryptionKey - Base64-encoded 32-byte encryption key for the blob.
  * @param timeout - HTTP request timeout in milliseconds; omit to use the transport default.
  * @param signal - Optional abort signal used to cancel local waiting or HTTP requests.
  * @returns The downloaded bytes and optional file name.
  */
 async downloadWithMetadataAsync(modelId:string,blobId:string,encryptionKey:string,timeout?:number,signal?:AbortSignal){const r=await this.transport.raw('GET',this.endpoint(modelId,'download',blobId),undefined,undefined,{[INPUT1]:key(encryptionKey),Accept:'*/*'},timeout,signal);const disposition=r.headers.get('content-disposition')??'';const extended=/filename\*=UTF-8''([^;]+)/i.exec(disposition)?.[1];const normal=/filename="?([^";]+)"?/i.exec(disposition)?.[1];let fileName=normal;try{if(extended)fileName=decodeURIComponent(extended);}catch{}return {bytes:new Uint8Array(await r.arrayBuffer()),fileName};}
 /**
  * Downloads a stored artifact or blob as a Uint8Array.
  *
  * @param modelId - UUID of the ParallelModel model that owns the resource.
  * @param blobId - UUID of the stored blob.
  * @param encryptionKey - Base64-encoded 32-byte encryption key for the blob.
  * @param timeout - HTTP request timeout in milliseconds; omit to use the transport default.
  * @param signal - Optional abort signal used to cancel local waiting or HTTP requests.
  * @returns The downloaded file contents as bytes.
  */
 async downloadBytesAsync(modelId:string,blobId:string,encryptionKey:string,timeout?:number,signal?:AbortSignal){return (await this.downloadWithMetadataAsync(modelId,blobId,encryptionKey,timeout,signal)).bytes;}
 /**
  * Downloads a blob to a temporary local file and renames it to the destination in Node.js.
  *
  * @param modelId - UUID of the ParallelModel model that owns the resource.
  * @param blobId - UUID of the stored blob.
  * @param encryptionKey - Base64-encoded 32-byte encryption key for the blob.
  * @param destinationPath - Local file path at which the downloaded blob is saved in Node.js.
  * @param timeout - HTTP request timeout in milliseconds; omit to use the transport default.
  * @param signal - Optional abort signal used to cancel local waiting or HTTP requests.
  * @returns The destination file path after the write succeeds.
  */
 async downloadToFileAsync(modelId:string,blobId:string,encryptionKey:string,destinationPath:string,timeout?:number,signal?:AbortSignal){const bytes=await this.downloadBytesAsync(modelId,blobId,encryptionKey,timeout,signal);const file=await fs(),temp=destinationPath+'.'+crypto.randomUUID()+'.part';try{await file.writeFile(temp,bytes);await file.rename(temp,destinationPath);return destinationPath;}catch(e){try{await file.unlink(temp);}catch{}throw new ParallelModelFileTransferException('Unable to write downloaded blob.',{cause:e});}}
}
/** Submits inference requests against stored model artifacts. */
export class ParallelModelPredictClient{
  /**
   * Creates a ParallelModelPredictClient instance.
   *
   * @param transport - Shared HTTP transport and authentication context.
   */
  constructor(private readonly transport:Transport){}
  /**
   * Submits an inference request using the trained model encryption key; defaults to automatic input layout and a 200-second request timeout.
   *
   * @param modelId - UUID of the ParallelModel model that owns the resource.
   * @param request - Typed request payload for the operation.
   * @param modelEncryptionKey - Base64-encoded 32-byte key for the trained model blob.
   * @param timeout - HTTP request timeout in milliseconds; omit to use the transport default.
   * @param signal - Optional abort signal used to cancel local waiting or HTTP requests.
   * @returns Decoded inference response data.
   */
  async sendAsync(modelId:string,request:IParallelModelPredictSendRequest,modelEncryptionKey:string,timeout?:number,signal?:AbortSignal){return responseData(await this.transport.send('POST',`api/v1/ml/model/${requireId(modelId)}/predict`,{request_timeout_seconds:200,...request,input:{input_layout:'auto',...request.input}},undefined,{[INPUT1]:key(modelEncryptionKey)},timeout,signal));}}
