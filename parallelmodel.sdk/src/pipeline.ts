import type {ParallelModelClient} from './client.js';
import type {UploadSource} from './shared.js';
import type * as M from './models.js';
import {delay,requireId,timeoutSignal,ParallelModelApiException,ParallelModelTransportException} from './transport.js';
/** Execution modes governing allowed steps and evaluation readiness. */
export enum PipelineMode{
  /** Standard training mode; independent partition fitting is prohibited. */
  Training='Training',
  /** Dataset preparation without training or prediction; transformations require diagnostic opt-in. */
  PreparationOnly='PreparationOnly',
  /** Training mode intended for diagnostic runs, including explicitly enabled independent partition fitting. */
  DiagnosticTraining='DiagnosticTraining'}
/** Dataset partition associated with a pipeline operation. */
export enum PipelinePartition{
  /** The complete dataset before partitioning. */
  Dataset='Dataset',
  /** The training partition. */
  Train='Train',
  /** The test partition. */
  Test='Test',
  /** Both training and test partitions. */
  Both='Both'}
/** Data categories used to describe inspected datasets and trained models. */
export enum PipelineDataKind{
  /** Text value. */
  Text='Text',
  /** Numeric value. */
  Numeric='Numeric',
  /** Categorical value. */
  Categorical='Categorical',
  /** Mixed value. */
  Mixed='Mixed'}
/** Categories of pipeline steps used to validate execution order. */
export enum PipelineStepKind{
  /** Selection step kind. */
  Selection='Selection',
  /** Transformation step kind. */
  Transformation='Transformation',
  /** Standard training mode; independent partition fitting is prohibited. */
  Training='Training',
  /** The complete dataset before partitioning. */
  Dataset='Dataset',
  /** Prediction step kind. */
  Prediction='Prediction'}
/** API and local operations reported through pipeline callbacks. */
export enum PipelineOperation{
  /** Send operation. */
  Send='Send',
  /** Status operation. */
  Status='Status',
  /** Logs operation. */
  Logs='Logs',
  /** Result operation. */
  Result='Result',
  /** Extract operation. */
  Extract='Extract',
  /** Upload operation. */
  Upload='Upload',
  /** Download operation. */
  Download='Download',
  /** Inspect operation. */
  Inspect='Inspect',
  /** Predict operation. */
  Predict='Predict'}
/** Terminal outcome of a pipeline run, step or job. */
export enum PipelineExecutionStatus{
  /** Execution completed successfully. */
  Succeeded='Succeeded',
  /** Execution terminated with a failure. */
  Failed='Failed',
  /** Execution terminated after cancellation. */
  Cancelled='Cancelled'}
/** Indicates whether prediction inputs are raw or already transformed. */
export enum PipelinePredictionInputKind{
  /** Input values already expressed in the trained feature schema. */
  Transformed='Transformed',
  /** Raw feature values, allowed only when the trained model accepts them. */
  Raw='Raw'}
/** Stored dataset reference with schema, format and encryption-key reference. */
export interface PipelineDatasetReference{
  /** UUID of the stored blob. */
  blobId:string;
  /** Format of the dataset file, such as CSV or TSV for pipeline inspection. */
  fileFormat:string;
  /** Classification of the dataset's feature data. */
  dataKind:PipelineDataKind;
  /** Ordered names of input feature columns. */
  featureColumns:readonly string[];
  /** Name of the target or label column. */
  targetColumn?:string|null;
  /** Reference resolved to an encryption key at execution time. */
  encryptionKeyReference:string}
/** Model identifier and pre-existing dataset reference used to initialize a pipeline. */
export interface PipelineInput{
  /** UUID of the ParallelModel model that owns the resource. */
  modelId:string;
  /** Dataset value for this contract. */
  dataset:PipelineDatasetReference}
/** Dataset artifact reference augmented with its source job, path and partition. */
export interface PipelineArtifactReference extends PipelineDatasetReference{
  /** Path of a file within the job artifact. */
  artifactPath:string;
  /** Identifier of the job that produced the artifact. */
  sourceJobId:string;
  /** Dataset partition associated with this operation or artifact. */
  partition:PipelinePartition}
/** Pair of extracted training and test dataset references. */
export interface PipelinePartitionSet{
  /** Train value for this contract. */
  train:PipelineArtifactReference;
  /** Test value for this contract. */
  test:PipelineArtifactReference}
/** Reference to an artifact extracted from a remote job and uploaded as a blob. */
export interface PipelineExtractedArtifact{
  /** UUID of the stored blob. */
  blobId:string;
  /** Path of a file within the job artifact. */
  artifactPath:string;
  /** Role value for this contract. */
  role:string;
  /** Reference resolved to an encryption key at execution time. */
  encryptionKeyReference:string;
  /** Identifier of the job that produced the artifact. */
  sourceJobId:string;
  /** Dataset partition associated with this operation or artifact. */
  partition:PipelinePartition}
/** Reference and feature schema for a trained model.joblib artifact. */
export interface PipelineModelReference{
  /** Blob identifier of the extracted trained model. */
  modelBlobId:string;
  /** Path of a file within the job artifact. */
  artifactPath:string;
  /** API module or pipeline module identifier. */
  module:string;
  /** Algorithm identifier associated with this operation. */
  algorithm:string;
  /** Identifier of the job that trained the model. */
  trainingJobId:string;
  /** Ordered names of input feature columns. */
  featureColumns:readonly string[];
  /** Classification of the dataset's feature data. */
  dataKind:PipelineDataKind;
  /** Name of the target or label column. */
  targetColumn?:string|null;
  /** Reference resolved to an encryption key at execution time. */
  encryptionKeyReference:string;
  /** References to transformation artifacts associated with the model; currently empty for pipeline-trained models. */
  transformationArtifacts:readonly PipelineExtractedArtifact[];
  /** Whether raw input is accepted without replaying fitted transformations. */
  acceptsRawInput:boolean}
/** Overrides and exclusions used when inspecting dataset columns and format. */
export interface PipelineDatasetInspectionOptions{
  /** Name of the target or label column. */
  targetColumn?:string;
  /** Format of the dataset file, such as CSV or TSV for pipeline inspection. */
  fileFormat?:string;
  /** Classification of the dataset's feature data. */
  dataKind?:PipelineDataKind;
  /** Key reference used to download an existing dataset blob. */
  existingBlobEncryptionKeyReference?:string;
  /** Column names excluded from the detected feature list. */
  excludedColumns?:readonly string[]}
/** Metadata inferred from the downloaded CSV or TSV dataset. */
export interface PipelineDatasetMetadata{
  /** File name or artifact name, depending on the operation. */
  fileName?:string;
  /** Detected dataset file extension, including the leading dot. */
  fileExtension:string;
  /** Format of the dataset file, such as CSV or TSV for pipeline inspection. */
  fileFormat:string;
  /** Classification of the dataset's feature data. */
  dataKind:PipelineDataKind;
  /** Columns value for this contract. */
  columns:readonly string[];
  /** Ordered names of input feature columns. */
  featureColumns:readonly string[];
  /** Name of the target or label column. */
  targetColumn:string;
  /** Inferred data type for each inspected column. */
  columnDataTypes:Record<string,string>;
  /** Number of data rows, excluding the header. */
  rowCount:number;
  /** Number of columns in the dataset header. */
  columnCount:number;
  /** Size of the file in bytes. */
  fileSizeBytes:number}
/** Metadata reported by the pipeline after downloading a dataset. */
export interface PipelineDatasetDownloadResponse{
  /** UUID of the stored blob. */
  blobId:string;
  /** File name or artifact name, depending on the operation. */
  fileName?:string;
  /** Size of the file in bytes. */
  fileSizeBytes:number}
/** Execution, polling, timeout, encryption-key resolution and diagnostic settings for a pipeline. */
export interface PipelineOptions{
  /** Pipeline execution mode; defaults to Training. */
  mode?:PipelineMode;
  /** Settings for inspecting the dataset after acquisition. */
  datasetInspection?:PipelineDatasetInspectionOptions;
  /** Compute-size identifier used in the job request header. */
  computeSize:string;
  /** Callback that resolves a key reference to the actual encryption key. */
  resolveEncryptionKey:(reference:string)=>string;
  /** Default encryption-key reference for output artifacts. */
  defaultOutputKeyReference:string;
  /** Optional output key references indexed by generated step name. */
  stepOutputKeyReferences?:Record<string,string>;
  /** Timeout for individual API calls in milliseconds; defaults to 300000. */
  apiTimeout?:number;
  /** Delay between job-status polls in milliseconds; defaults to 30000. */
  pollingInterval?:number;
  /** Job-status waiting budget in milliseconds; defaults to 600000. */
  statusTimeout?:number;
  /** Log retrieval retry budget in milliseconds; defaults to 300000. */
  logTimeout?:number;
  /** Result retrieval retry budget in milliseconds; defaults to 300000. */
  resultTimeout?:number;
  /** Artifact extraction retry budget in milliseconds; defaults to 300000. */
  extractTimeout?:number;
  /** Optional overall pipeline timeout in milliseconds. */
  overallTimeout?:number;
  /** Minimum spacing between submissions on the pipeline client in milliseconds; defaults to 12000. */
  minSendInterval?:number;
  /** Maximum attempts to retrieve logs; defaults to 10. */
  logMaxAttempts?:number;
  /** Explicitly permits separate fitting of train and test transformations in non-Training modes. */
  allowIndependentPartitionFitForDiagnostics?:boolean;
  /** Explicit confirmation required before a Training-mode result is marked evaluation-ready. */
  confirmTrainingEvaluationContract?:boolean}
/** Context and response payload recorded for an individual pipeline operation. */
export interface PipelineResponseEvent{
  /** Unique identifier of the pipeline run. */
  runId:string;
  /** Index of the pipeline step associated with the event. */
  stepIndex:number;
  /** Generated name of the pipeline step. */
  stepName:string;
  /** API module or pipeline module identifier. */
  module:string;
  /** Algorithm identifier associated with this operation. */
  algorithm:string;
  /** Dataset partition associated with this operation or artifact. */
  partition:PipelinePartition;
  /** UUID of the ParallelModel model that owns the resource. */
  modelId:string;
  /** UUID of the remote job. */
  jobId?:string;
  /** Operation reported by the API or worker. */
  operation:PipelineOperation;
  /** Sequence number of the response event in the run. */
  sequence:number;
  /** Attempt number associated with the operation. */
  attempt:number;
  /** Status poll number, when available. */
  pollNumber?:number;
  /** Path of a file within the job artifact. */
  artifactPath?:string;
  /** Timestamp at which the SDK recorded the response. */
  receivedAt:string;
  /** Response reported by the API or worker. */
  response:unknown}
/** Callback invoked with a pipeline response event and the active cancellation signal. */
export type PipelineResponseHandler=(event:PipelineResponseEvent,signal:AbortSignal)=>void|Promise<void>;
/** Optional global or step-specific hooks for responses, lifecycle completion and errors. */
export interface PipelineCallbacks{
  /** Callback invoked for every recorded response. */
  onResponse?:PipelineResponseHandler;
  /** Callback invoked for send responses. */
  onSend?:PipelineResponseHandler;
  /** Callback invoked for status responses. */
  onStatus?:PipelineResponseHandler;
  /** Callback invoked for logs responses. */
  onLogs?:PipelineResponseHandler;
  /** Callback invoked for result responses. */
  onResult?:PipelineResponseHandler;
  /** Callback invoked for extract responses. */
  onExtract?:PipelineResponseHandler;
  /** Callback invoked for upload responses. */
  onUpload?:PipelineResponseHandler;
  /** Callback invoked for download responses. */
  onDownload?:PipelineResponseHandler;
  /** Callback invoked for inspect responses. */
  onInspect?:PipelineResponseHandler;
  /** Callback invoked for predict responses. */
  onPredict?:PipelineResponseHandler;
  /** Callback invoked after a step completes. */
  onStepCompleted?:(step:PipelineStepResult,signal:AbortSignal)=>void|Promise<void>;
  /** Callback invoked when a pipeline failure is reported. */
  onError?:(failure:PipelineFailure,signal:AbortSignal)=>void|Promise<void>}
/** Context describing an error during a pipeline operation. */
export interface PipelineFailure{
  /** Unique identifier of the pipeline run. */
  runId:string;
  /** Index of the pipeline step associated with the event. */
  stepIndex:number;
  /** API module or pipeline module identifier. */
  module:string;
  /** Dataset partition associated with this operation or artifact. */
  partition:PipelinePartition;
  /** Operation value for this contract. */
  operation?:PipelineOperation;
  /** UUID of the remote job. */
  jobId?:string;
  /** Attempt number associated with the operation. */
  attempt:number;
  /** Whether the failed operation is scheduled for another attempt. */
  willRetry:boolean;
  /** Error or rejection value associated with the failure. */
  exception:unknown}
/** Remote job outcome, collected API responses, extracted artifacts and failures. */
export interface PipelineJobResult{
  /** UUID of the remote job. */
  jobId?:string;
  /** Dataset partition associated with this operation or artifact. */
  partition:PipelinePartition;
  /** Identifiers of the input blobs supplied to this job. */
  inputBlobIds:readonly string[];
  /** Reported status of the resource, job, or operation. */
  status:PipelineExecutionStatus;
  /** Response events captured for this job. */
  responses:PipelineResponseEvent[];
  /** Artifacts value for this contract. */
  artifacts:PipelineExtractedArtifact[];
  /** Failures recorded for this job. */
  failures:PipelineFailure[];
  /** Response returned by the job submission operation. */
  sendResponse?:unknown;
  /** Responses collected during job-status polling. */
  statusResponses:unknown[];
  /** Responses collected from job-log retrieval. */
  logResponses:unknown[];
  /** Response returned by the result operation. */
  resultResponse?:unknown;
  /** Responses returned by artifact extraction operations. */
  extractResponses:unknown[]}
/** Outcome and artifacts of an individual pipeline step. */
export interface PipelineStepResult{
  /** Index value for this contract. */
  index:number;
  /** Name of the resource or output artifact. */
  name:string;
  /** API module or pipeline module identifier. */
  module:string;
  /** Algorithm identifier associated with this operation. */
  algorithm:string;
  /** Reported status of the resource, job, or operation. */
  status:PipelineExecutionStatus;
  /** Jobs value for this contract. */
  jobs:PipelineJobResult[];
  /** Partitions value for this contract. */
  partitions?:PipelinePartitionSet;
  /** Model value for this contract. */
  model?:PipelineModelReference;
  /** Whether the run marks the model ready for evaluation under the confirmed Training-mode contract. */
  evaluationReady:boolean;
  /** Dataset value for this contract. */
  dataset?:PipelineDatasetReference;
  /** Dataset Metadata value for this contract. */
  datasetMetadata?:PipelineDatasetMetadata;
  /** Prediction value for this contract. */
  prediction?:unknown}
/** Overall run outcome, completed step results, model and dataset references, and failure details when applicable. */
export interface PipelineRunResult{
  /** Unique identifier of the pipeline run. */
  runId:string;
  /** UUID of the ParallelModel model that owns the resource. */
  modelId:string;
  /** Inspected dataset used as the input of the run. */
  input?:PipelineDatasetReference;
  /** Dataset value for this contract. */
  dataset?:PipelineDatasetReference;
  /** Reported status of the resource, job, or operation. */
  status:PipelineExecutionStatus;
  /** Ordered pipeline steps or their execution results. */
  steps:PipelineStepResult[];
  /** Latest train and test artifact references after completed steps. */
  finalPartitions?:PipelinePartitionSet;
  /** Model value for this contract. */
  model?:PipelineModelReference;
  /** Whether the run marks the model ready for evaluation under the confirmed Training-mode contract. */
  evaluationReady:boolean;
  /** Failure value for this contract. */
  failure?:PipelineFailure;
  /** Dataset Metadata value for this contract. */
  datasetMetadata?:PipelineDatasetMetadata;
  /** Prediction value for this contract. */
  prediction?:unknown}
type Factory<T,R=unknown>=(input:T,outputName:string)=>R;
type Schema=Pick<PipelineDatasetReference,'featureColumns'|'targetColumn'|'dataKind'>;
type SchemaResolver=(result:PipelineJobResult)=>Schema;
/** Descriptor defining a pipeline step and its request factory, artifact selection and optional callbacks. */
export interface IPipelineStep{
  /** Kind value for this contract. */
  kind:PipelineStepKind;
  /** API module or pipeline module identifier. */
  module:string;
  /** Algorithm identifier associated with this operation. */
  algorithm:string;
  /** Optional pipeline lifecycle and operation-specific callbacks. */
  callbacks?:PipelineCallbacks;
  /** Callback that builds the request from the current input reference and generated output name, or output name alone for dataset generation. */
  factory?:(...args:any[])=>unknown;
  /** Expected output artifact file name or path used for selection. */
  outputArtifact?:string;
  /** Callback that resolves the feature schema from a transformation job result. */
  resolveSchema?:SchemaResolver;
  /** Upload source: Node.js file path, Blob, or named byte array. */
  source?:UploadSource;
  /** UUID of the stored blob. */
  blobId?:string;
  /** Dataset value for this contract. */
  dataset?:PipelineDatasetReference;
  /** Name of the target or label column. */
  targetColumn?:string;
  /** Classification of the dataset's feature data. */
  dataKind?:PipelineDataKind;
  /** Prediction rows in the same feature order as the trained model. */
  rows?:readonly (readonly unknown[])[];
  /** Whether prediction rows represent raw or already transformed input. */
  inputKind?:PipelinePredictionInputKind;
  /** Requested server-side execution timeout, in seconds. */
  requestTimeoutSeconds?:number}
/** Alias for the pipeline step descriptor contract. */
export type StepDescriptor=IPipelineStep;
const D=PipelineStepKind, P=PipelinePartition,O=PipelineOperation,S=PipelineExecutionStatus;
const basename=(p:string)=>p.replace(/\\/g,'/').split('/').pop()!;
const format=(p:string)=>basename(p).split('.').pop()!.toLowerCase();
function object(v:unknown):Record<string,unknown>{return v!==null&&typeof v==='object'&&!Array.isArray(v)?v as Record<string,unknown>:{};}
function prop(v:unknown,...names:string[]){return Object.entries(object(v)).find(([k])=>names.some(n=>n.toLowerCase()===k.toLowerCase()))?.[1];}
function payload(v:unknown):unknown{for(let i=0;i<4;i++){if(prop(v,'ok')===false||Number(prop(v,'status_code','statusCode'))>=400)throw Error('API reported failure.');const n=prop(v,'response','data');if(!n||typeof n!=='object'||Array.isArray(n))break;v=n;}return v;}
function id(v:unknown,...names:string[]){return requireId(String(prop(payload(v),...names)??''));}
function paths(v:unknown):string[]{const found=new Set<string>();function visit(x:unknown){if(Array.isArray(x)){x.forEach(visit);return;}for(const [k,val] of Object.entries(object(x))){if(['artifact_files','artifactfiles'].includes(k.toLowerCase())){if(!Array.isArray(val)||val.some(p=>typeof p!=='string'||!p.trim()))throw Error('Invalid artifact_files');val.forEach(p=>found.add(p));}else visit(val);}}payload(v);visit(v);return [...found];}
function algorithm(request:unknown,fallback:string){const input=object(prop(request,'input'));for(const [k,v] of Object.entries(input))if(k.endsWith('_type')&&typeof v==='string'&&!['package_type','data_type','record_type'].includes(k))return v;return fallback;}
function parseTable(text:string,delimiter:string):string[][]{const rows:string[][]=[];let row:string[]=[],field='',quoted=false;for(let i=0;i<text.length;i++){const c=text[i];if(c==='"'){if(quoted&&text[i+1]==='"'){field+='"';i++;}else if(quoted||!field)quoted=!quoted;else throw Error('Invalid quoted CSV field.');}else if(!quoted&&c===delimiter){row.push(field);field='';}else if(!quoted&&(c==='\n'||c==='\r')){if(c==='\r'&&text[i+1]==='\n')i++;row.push(field);if(row.some(x=>x!==''))rows.push(row);row=[];field='';}else field+=c;}if(quoted)throw Error('Unclosed quoted CSV field.');if(field||row.length){row.push(field);rows.push(row);}return rows;}
/**
 * Parses a CSV or TSV dataset, validates its schema and infers column types and feature metadata.
 *
 * @param bytes - Raw file or dataset bytes.
 * @param fileName - File name or artifact name, depending on the operation.
 * @param options - Dataset schema, format and feature selection overrides.
 * @param features - Optional feature names used to restrict dataset inspection.
 * @param targets - Optional target names used to identify and exclude labels during inspection.
 * @returns The detected file format, schema, column types and dataset dimensions.
 *
 * @throws Error if the format, columns, target or rows are invalid.
 */
export function inspectDataset(bytes:Uint8Array,fileName:string|undefined,options:PipelineDatasetInspectionOptions={},features?:readonly string[],targets?:readonly string[]):PipelineDatasetMetadata{const utf16=bytes[0]===255&&bytes[1]===254?'utf-16le':bytes[0]===254&&bytes[1]===255?'utf-16be':'utf-8';const text=new TextDecoder(utf16,{fatal:true}).decode(bytes);if(!text||text.includes('\0'))throw Error('Dataset is not a supported text table.');const ext=fileName?.includes('.')?format(fileName):undefined;let fmt=options.fileFormat?.toLowerCase().replace(/^\./,'')??ext;if(ext&&['csv','tsv'].includes(ext)&&fmt!==ext)throw Error('Dataset format conflicts with extension.');if(!fmt){const c=parseTable(text,',')[0]?.length??0,t=parseTable(text,'\t')[0]?.length??0;if(c>1&&t<=1)fmt='csv';else if(t>1&&c<=1)fmt='tsv';else throw Error('Ambiguous dataset format.');}if(!['csv','tsv'].includes(fmt))throw Error('Only CSV and TSV are supported.');const [columns,...rows]=parseTable(text,fmt==='csv'?',':'\t');if(!columns||columns.length<2||columns.some(c=>!c.trim())||new Set(columns).size!==columns.length)throw Error('Invalid dataset columns.');const target=options.targetColumn??(targets?.length===1?targets[0]:undefined);if(!target||!columns.includes(target))throw Error('Specify a valid target column.');if(features?.some(f=>!columns.includes(f)))throw Error('Dataset metadata contains missing features.');const excluded=new Set([target,...(targets??[]),...(options.excludedColumns??[])]);const featureColumns=columns.filter(c=>!excluded.has(c)&&(!features?.length||features.includes(c)));if(!featureColumns.length||!rows.length||rows.some(r=>r.length!==columns.length))throw Error('Invalid dataset rows or features.');const columnDataTypes=Object.fromEntries(columns.map((c,i)=>{const vals=rows.map(r=>r[i].trim()).filter(v=>!['','NA','NaN','nan','null','?'].includes(v));return [c,!vals.length?'unknown':vals.every(v=>Number.isFinite(Number(v)))?'numeric':vals.every(v=>/^(true|false)$/i.test(v))?'boolean':'string'];}));const types=new Set(featureColumns.map(c=>columnDataTypes[c]).filter(t=>t!=='unknown'));const dataKind=options.dataKind??(types.size===1?(types.has('numeric')?PipelineDataKind.Numeric:types.has('boolean')?PipelineDataKind.Categorical:PipelineDataKind.Text):PipelineDataKind.Mixed);return {fileName,fileExtension:'.'+fmt,fileFormat:fmt,dataKind,columns,featureColumns,targetColumn:target,columnDataTypes,rowCount:rows.length,columnCount:columns.length,fileSizeBytes:bytes.length};}
/** Factory methods for creating dataset, selection, transformation, training and prediction step descriptors. */
export class PipelineSteps{
 /**
  * Creates a dataset generation step from a package, algorithm and parameter object.
  *
  * @typeParam T - Type of the dataset algorithm parameters.
  * @param packageType - Dataset provider package identifier.
  * @param algorithmType - Dataset algorithm identifier.
  * @param algorithmParams - Parameters supplied to the dataset algorithm.
  * @param callbacks - Optional pipeline lifecycle and operation-specific callbacks.
  * @param targetColumn - Name of the target or label column.
  * @param dataKind - Classification of the dataset's feature data.
  * @param artifactPath - Path of a file within the job artifact.
  * @returns A step descriptor to supply to pipeline.configure().
  */
 static datasetGenerate<T>(packageType:string,algorithmType:string,algorithmParams:T,callbacks?:PipelineCallbacks,targetColumn?:string,dataKind?:PipelineDataKind,artifactPath?:string):IPipelineStep{const params=structuredClone(algorithmParams);return {kind:D.Dataset,module:'Dataset',algorithm:algorithmType,callbacks,targetColumn,dataKind,outputArtifact:artifactPath,factory:(name:string):M.ParallelModelDatasetSendRequestModel<T>=>({input:{package_type:packageType,algorithm_type:algorithmType,algorithm_params:structuredClone(params)},output:{name,record_type:'Generic',access_tier:'Hot',tags:['datasets','pipeline',algorithmType]},request_timeout_seconds:300})};}
 /**
  * Creates a dataset generation step using a caller-provided request factory.
  *
  * @typeParam T - Type of the dataset algorithm parameters.
  * @param algorithmType - Dataset algorithm identifier.
  * @param factory - Callback that builds the request from the current input reference and generated output name, or output name alone for dataset generation.
  * @param callbacks - Optional pipeline lifecycle and operation-specific callbacks.
  * @param targetColumn - Name of the target or label column.
  * @param dataKind - Classification of the dataset's feature data.
  * @param artifactPath - Path of a file within the job artifact.
  * @returns A step descriptor to supply to pipeline.configure().
  */
 static datasetGenerateRequest<T>(algorithmType:string,factory:(name:string)=>M.ParallelModelDatasetSendRequestModel<T>,callbacks?:PipelineCallbacks,targetColumn?:string,dataKind?:PipelineDataKind,artifactPath?:string):IPipelineStep{return {kind:D.Dataset,module:'Dataset',algorithm:algorithmType,factory,callbacks,targetColumn,dataKind,outputArtifact:artifactPath};}
 /**
  * Creates a step that uploads a dataset before downloading and inspecting it.
  *
  * @param source - Upload source: Node.js file path, Blob, or named byte array.
  * @param targetColumn - Name of the target or label column.
  * @param callbacks - Optional pipeline lifecycle and operation-specific callbacks.
  * @param dataKind - Classification of the dataset's feature data.
  * @returns A step descriptor to supply to pipeline.configure().
  */
 static datasetUpload(source:UploadSource,targetColumn?:string,callbacks?:PipelineCallbacks,dataKind?:PipelineDataKind):IPipelineStep{return {kind:D.Dataset,module:'Dataset',algorithm:'Upload',source,targetColumn,callbacks,dataKind};}
 /**
  * Creates a step that reuses an existing dataset blob without uploading it again.
  *
  * @param blobId - UUID of the stored blob.
  * @param callbacks - Optional pipeline lifecycle and operation-specific callbacks.
  * @returns A step descriptor to supply to pipeline.configure().
  */
 static datasetExisting(blobId:string|PipelineDatasetReference,callbacks?:PipelineCallbacks):IPipelineStep{return {kind:D.Dataset,module:'Dataset',algorithm:'Existing',blobId:typeof blobId==='string'?requireId(blobId):requireId(blobId.blobId),dataset:typeof blobId==='string'?undefined:blobId,callbacks};}
 /**
  * Creates the required train/test split step from a request factory.
  *
  * @param factory - Callback that builds the request from the current input reference and generated output name, or output name alone for dataset generation.
  * @param callbacks - Optional pipeline lifecycle and operation-specific callbacks.
  * @returns A step descriptor to supply to pipeline.configure().
  */
 static modelSelection(factory:Factory<PipelineDatasetReference,M.TrainTestSplitJobSendRequestModel>,callbacks?:PipelineCallbacks):IPipelineStep{return {kind:D.Selection,module:'ModelSelection',algorithm:'TrainTestSplit',factory,callbacks};}
 private static transform(module:string,factory:Factory<PipelineArtifactReference>,outputArtifact:string,resolveSchema?:SchemaResolver,callbacks?:PipelineCallbacks):IPipelineStep{return {kind:D.Transformation,module,algorithm:module,factory,outputArtifact,resolveSchema,callbacks};}
 private static train(module:string,factory:Factory<PipelinePartitionSet>,callbacks?:PipelineCallbacks):IPipelineStep{return {kind:D.Training,module,algorithm:module,factory,callbacks};}
 /**
  * Creates a final inference step for a single numeric row.
  *
  * @param inferenceType - Inference operation: Auto, Predict, PredictProba, DecisionFunction or Transform.
  * @param inputValues - One numeric prediction row in the trained model's feature order.
  * @param inputKind - Whether prediction rows represent raw or already transformed input.
  * @param callbacks - Optional pipeline lifecycle and operation-specific callbacks.
  * @param requestTimeoutSeconds - Requested server-side execution timeout, in seconds.
  * @returns A step descriptor to supply to pipeline.configure().
  */
 static predict(inferenceType:string,inputValues:readonly number[],inputKind=PipelinePredictionInputKind.Transformed,callbacks?:PipelineCallbacks,requestTimeoutSeconds=200){return this.predictRows(inferenceType,[inputValues],inputKind,callbacks,requestTimeoutSeconds);}
 /**
  * Creates a final inference step for one or more rows; raw input requires a model that accepts raw features.
  *
  * @param inferenceType - Inference operation: Auto, Predict, PredictProba, DecisionFunction or Transform.
  * @param rows - Prediction rows in the same feature order as the trained model.
  * @param inputKind - Whether prediction rows represent raw or already transformed input.
  * @param callbacks - Optional pipeline lifecycle and operation-specific callbacks.
  * @param requestTimeoutSeconds - Requested server-side execution timeout, in seconds.
  * @returns A step descriptor to supply to pipeline.configure().
  */
 static predictRows(inferenceType:string,rows:readonly (readonly unknown[])[],inputKind=PipelinePredictionInputKind.Transformed,callbacks?:PipelineCallbacks,requestTimeoutSeconds=200):IPipelineStep{if(!['Auto','Predict','PredictProba','DecisionFunction','Transform'].includes(inferenceType)||!rows.length||requestTimeoutSeconds<1||requestTimeoutSeconds>3600)throw Error('Invalid prediction settings.');return {kind:D.Prediction,module:'Predict',algorithm:inferenceType,rows:structuredClone(rows),inputKind,callbacks,requestTimeoutSeconds};}
 /**
  * Creates a impute transformation step using the supplied request factory.
  *
  * @param factory - Callback that builds the request from the current input reference and generated output name, or output name alone for dataset generation.
  * @param callbacks - Optional pipeline lifecycle and operation-specific callbacks.
  * @param outputArtifact - Expected output artifact file name or path used for selection.
  * @param resolveSchema - Callback that resolves the feature schema from a transformation job result.
  * @returns A step descriptor to supply to pipeline.configure().
  */
 static impute(factory:Factory<PipelineArtifactReference,M.IParallelModelImputeSendRequest>,callbacks?:PipelineCallbacks,outputArtifact='imputed.csv',resolveSchema?:SchemaResolver){return this.transform('Impute',factory,outputArtifact,resolveSchema,callbacks);}
 /**
  * Creates a preprocessing transformation step using the supplied request factory.
  *
  * @param factory - Callback that builds the request from the current input reference and generated output name, or output name alone for dataset generation.
  * @param callbacks - Optional pipeline lifecycle and operation-specific callbacks.
  * @param outputArtifact - Expected output artifact file name or path used for selection.
  * @param resolveSchema - Callback that resolves the feature schema from a transformation job result.
  * @returns A step descriptor to supply to pipeline.configure().
  */
 static preprocessing(factory:Factory<PipelineArtifactReference,M.IParallelModelPreprocessingSendRequest>,callbacks?:PipelineCallbacks,outputArtifact='transformed.csv',resolveSchema?:SchemaResolver){return this.transform('Preprocessing',factory,outputArtifact,resolveSchema,callbacks);}
 /**
  * Creates a feature extraction transformation step using the supplied request factory.
  *
  * @param factory - Callback that builds the request from the current input reference and generated output name, or output name alone for dataset generation.
  * @param outputArtifact - Expected output artifact file name or path used for selection.
  * @param resolveSchema - Callback that resolves the feature schema from a transformation job result.
  * @param callbacks - Optional pipeline lifecycle and operation-specific callbacks.
  * @returns A step descriptor to supply to pipeline.configure().
  */
 static featureExtraction(factory:Factory<PipelineArtifactReference,M.IParallelModelFeatureExtractionSendRequest>,outputArtifact:string,resolveSchema:SchemaResolver,callbacks?:PipelineCallbacks){return this.transform('FeatureExtraction',factory,outputArtifact,resolveSchema,callbacks);}
 /**
  * Creates a random projection transformation step using the supplied request factory.
  *
  * @param factory - Callback that builds the request from the current input reference and generated output name, or output name alone for dataset generation.
  * @param outputArtifact - Expected output artifact file name or path used for selection.
  * @param resolveSchema - Callback that resolves the feature schema from a transformation job result.
  * @param callbacks - Optional pipeline lifecycle and operation-specific callbacks.
  * @returns A step descriptor to supply to pipeline.configure().
  */
 static randomProjection(factory:Factory<PipelineArtifactReference,M.IParallelModelRandomProjectionSendRequest>,outputArtifact:string,resolveSchema:SchemaResolver,callbacks?:PipelineCallbacks){return this.transform('RandomProjection',factory,outputArtifact,resolveSchema,callbacks);}
 /**
  * Creates a feature selection transformation step using the supplied request factory.
  *
  * @param factory - Callback that builds the request from the current input reference and generated output name, or output name alone for dataset generation.
  * @param outputArtifact - Expected output artifact file name or path used for selection.
  * @param resolveSchema - Callback that resolves the feature schema from a transformation job result.
  * @param callbacks - Optional pipeline lifecycle and operation-specific callbacks.
  * @returns A step descriptor to supply to pipeline.configure().
  */
 static featureSelection(factory:Factory<PipelineArtifactReference,M.IParallelModelFeatureSelectionSendRequest>,outputArtifact:string,resolveSchema:SchemaResolver,callbacks?:PipelineCallbacks){return this.transform('FeatureSelection',factory,outputArtifact,resolveSchema,callbacks);}
 /**
  * Creates a decomposition transformation step using the supplied request factory.
  *
  * @param factory - Callback that builds the request from the current input reference and generated output name, or output name alone for dataset generation.
  * @param outputArtifact - Expected output artifact file name or path used for selection.
  * @param resolveSchema - Callback that resolves the feature schema from a transformation job result.
  * @param callbacks - Optional pipeline lifecycle and operation-specific callbacks.
  * @returns A step descriptor to supply to pipeline.configure().
  */
 static decomposition(factory:Factory<PipelineArtifactReference,M.IParallelModelDecompositionSendRequest>,outputArtifact:string,resolveSchema:SchemaResolver,callbacks?:PipelineCallbacks){return this.transform('Decomposition',factory,outputArtifact,resolveSchema,callbacks);}
 /**
  * Creates a tree training step using the supplied request factory.
  *
  * @param factory - Callback that builds the request from the current input reference and generated output name, or output name alone for dataset generation.
  * @param callbacks - Optional pipeline lifecycle and operation-specific callbacks.
  * @returns A step descriptor to supply to pipeline.configure().
  */
 static tree(factory:Factory<PipelinePartitionSet,M.IParallelModelTreeSendRequest>,callbacks?:PipelineCallbacks){return this.train('Tree',factory,callbacks);}
 /**
  * Creates a svm training step using the supplied request factory.
  *
  * @param factory - Callback that builds the request from the current input reference and generated output name, or output name alone for dataset generation.
  * @param callbacks - Optional pipeline lifecycle and operation-specific callbacks.
  * @returns A step descriptor to supply to pipeline.configure().
  */
 static svm(factory:Factory<PipelinePartitionSet,M.IParallelModelSvmSendRequest>,callbacks?:PipelineCallbacks){return this.train('Svm',factory,callbacks);}
 /**
  * Creates a neural network training step using the supplied request factory.
  *
  * @param factory - Callback that builds the request from the current input reference and generated output name, or output name alone for dataset generation.
  * @param callbacks - Optional pipeline lifecycle and operation-specific callbacks.
  * @returns A step descriptor to supply to pipeline.configure().
  */
 static neuralNetwork(factory:Factory<PipelinePartitionSet,M.IParallelModelNeuralNetworkSendRequest>,callbacks?:PipelineCallbacks){return this.train('NeuralNetwork',factory,callbacks);}
 /**
  * Creates a linear model training step using the supplied request factory.
  *
  * @param factory - Callback that builds the request from the current input reference and generated output name, or output name alone for dataset generation.
  * @param callbacks - Optional pipeline lifecycle and operation-specific callbacks.
  * @returns A step descriptor to supply to pipeline.configure().
  */
 static linearModel(factory:Factory<PipelinePartitionSet,M.IParallelModelLinearModelSendRequest>,callbacks?:PipelineCallbacks){return this.train('LinearModel',factory,callbacks);}
 /**
  * Creates a ensemble training step using the supplied request factory.
  *
  * @param factory - Callback that builds the request from the current input reference and generated output name, or output name alone for dataset generation.
  * @param callbacks - Optional pipeline lifecycle and operation-specific callbacks.
  * @returns A step descriptor to supply to pipeline.configure().
  */
 static ensemble(factory:Factory<PipelinePartitionSet,M.IParallelModelEnsembleSendRequest>,callbacks?:PipelineCallbacks){return this.train('Ensemble',factory,callbacks);}
 /**
  * Creates a naive bayes training step using the supplied request factory.
  *
  * @param factory - Callback that builds the request from the current input reference and generated output name, or output name alone for dataset generation.
  * @param callbacks - Optional pipeline lifecycle and operation-specific callbacks.
  * @returns A step descriptor to supply to pipeline.configure().
  */
 static naiveBayes(factory:Factory<PipelinePartitionSet,M.IParallelModelNaiveBayesSendRequest>,callbacks?:PipelineCallbacks){return this.train('NaiveBayes',factory,callbacks);}
 /**
  * Creates a neighbors training step using the supplied request factory.
  *
  * @param factory - Callback that builds the request from the current input reference and generated output name, or output name alone for dataset generation.
  * @param callbacks - Optional pipeline lifecycle and operation-specific callbacks.
  * @returns A step descriptor to supply to pipeline.configure().
  */
 static neighbors(factory:Factory<PipelinePartitionSet,M.IParallelModelNeighborsSendRequest>,callbacks?:PipelineCallbacks){return this.train('Neighbors',factory,callbacks);}
 /**
  * Creates a gaussian process training step using the supplied request factory.
  *
  * @param factory - Callback that builds the request from the current input reference and generated output name, or output name alone for dataset generation.
  * @param callbacks - Optional pipeline lifecycle and operation-specific callbacks.
  * @returns A step descriptor to supply to pipeline.configure().
  */
 static gaussianProcess(factory:Factory<PipelinePartitionSet,M.IParallelModelGaussianProcessSendRequest>,callbacks?:PipelineCallbacks){return this.train('GaussianProcess',factory,callbacks);}
 /**
  * Creates a kernel ridge training step using the supplied request factory.
  *
  * @param factory - Callback that builds the request from the current input reference and generated output name, or output name alone for dataset generation.
  * @param callbacks - Optional pipeline lifecycle and operation-specific callbacks.
  * @returns A step descriptor to supply to pipeline.configure().
  */
 static kernelRidge(factory:Factory<PipelinePartitionSet,M.IParallelModelKernelRidgeSendRequest>,callbacks?:PipelineCallbacks){return this.train('KernelRidge',factory,callbacks);}
 /**
  * Creates a isotonic training step using the supplied request factory.
  *
  * @param factory - Callback that builds the request from the current input reference and generated output name, or output name alone for dataset generation.
  * @param callbacks - Optional pipeline lifecycle and operation-specific callbacks.
  * @returns A step descriptor to supply to pipeline.configure().
  */
 static isotonic(factory:Factory<PipelinePartitionSet,M.IParallelModelIsotonicSendRequest>,callbacks?:PipelineCallbacks){return this.train('Isotonic',factory,callbacks);}
}
/** Creates configurable pipelines and coordinates submission spacing across runs on this client. */
export class ParallelModelPipelineClient{private next=Promise.resolve();private last=0;
  /**
   * Creates a ParallelModelPipelineClient instance.
   *
   * @param client - Parent ParallelModel SDK client.
   */
  constructor(private readonly client:ParallelModelClient){}
  /**
   * Creates a pipeline for a model identifier or a model with an existing dataset reference.
   *
   * @param input - Model UUID or a model and existing dataset reference.
   * @param options - Execution settings and encryption-key resolver.
   * @returns A new pipeline instance ready for configuration.
   */
  create(input:string|PipelineInput,options:PipelineOptions){return new ParallelModelPipeline(this.client,this,typeof input==='string'?input:input.modelId,options,typeof input==='string'?undefined:input.dataset);}
  /**
   * Serializes submission timing and waits until the minimum send interval has elapsed.
   *
   * @param interval - Minimum time between submissions in milliseconds.
   * @param signal - Optional abort signal used to cancel local waiting or HTTP requests.
   * @returns A promise that resolves when the next submission may proceed.
   */
  async waitForSend(interval:number,signal:AbortSignal){const task=this.next.then(async()=>{const ms=this.last+interval-Date.now();if(ms>0)await delay(ms,signal);signal.throwIfAborted();this.last=Date.now();});this.next=task.catch(()=>{});await task;}}
type EffectiveOptions=PipelineOptions & {mode:PipelineMode;apiTimeout:number;pollingInterval:number;statusTimeout:number;logTimeout:number;resultTimeout:number;extractTimeout:number;minSendInterval:number;logMaxAttempts:number};
interface JobApi{sendAsync:(...args:any[])=>Promise<unknown>;statusAsync:(...args:any[])=>Promise<unknown>;logAsync:(...args:any[])=>Promise<unknown>;resultAsync:(...args:any[])=>Promise<unknown>;extractAsync:(...args:any[])=>Promise<unknown>}
/**
 * Executes ordered dataset acquisition, selection, optional diagnostic transformations, training and optional inference.
 *
 * @remarks Transformations currently fit train and test partitions separately and are restricted to explicitly enabled diagnostic execution.
 */
export class ParallelModelPipeline{
 private steps:IPipelineStep[]=[];private running=false;private readonly options:EffectiveOptions;
 /**
  * Creates a ParallelModelPipeline instance.
  *
  * @param client - Parent ParallelModel SDK client.
  * @param owner - Pipeline client coordinating submission spacing.
  * @param modelId - UUID of the ParallelModel model that owns the resource.
  * @param options - Execution settings and encryption-key resolver.
  * @param initial - Optional existing dataset reference.
  */
 constructor(private readonly client:ParallelModelClient,private readonly owner:ParallelModelPipelineClient,private readonly modelId:string,options:PipelineOptions,private readonly initial?:PipelineDatasetReference){requireId(modelId);this.options={mode:PipelineMode.Training,apiTimeout:300000,pollingInterval:30000,statusTimeout:600000,logTimeout:300000,resultTimeout:300000,extractTimeout:300000,minSendInterval:12000,logMaxAttempts:10,...options};}
 /**
  * Validates and sets the ordered pipeline steps, prepending the supplied initial dataset when present.
  *
  * @param steps - Ordered pipeline steps or their execution results.
  * @returns The same pipeline instance for fluent configuration.
  *
  * @remarks Exactly one dataset and selection step must come first. Training modes require a trainer; prediction, if present, must be last.
  */
 configure(...steps:IPipelineStep[]){if(this.running)throw Error('Cannot configure a running pipeline.');if(this.initial&&steps.some(s=>s.kind===D.Dataset))throw Error('Dataset already supplied.');const all=this.initial?[PipelineSteps.datasetExisting(this.initial),...steps]:steps;this.validate(all);this.steps=all;return this;}
 private validate(steps:IPipelineStep[]){if(steps[0]?.kind!==D.Dataset||steps.filter(s=>s.kind===D.Dataset).length!==1||steps[1]?.kind!==D.Selection||steps.filter(s=>s.kind===D.Selection).length!==1)throw Error('Exactly one dataset and model selection must be first.');const o=this.options;const predictions=steps.filter(s=>s.kind===D.Prediction).length;if(predictions>1||(predictions&&steps.at(-1)?.kind!==D.Prediction))throw Error('Optional prediction must be last.');const remaining=steps.slice(2,predictions?-1:undefined);if(o.mode===PipelineMode.PreparationOnly){if(predictions||remaining.some(s=>s.kind!==D.Transformation))throw Error('PreparationOnly accepts transformations only.');}else if(remaining.at(-1)?.kind!==D.Training||remaining.slice(0,-1).some(s=>s.kind!==D.Transformation))throw Error('Exactly one trainer is required after transformations.');if(steps.some(s=>s.kind===D.Transformation)&&(o.mode===PipelineMode.Training||!o.allowIndependentPartitionFitForDiagnostics))throw Error('Independent partition fitting is diagnostic only.');}
 /**
  * Executes the configured steps, polls remote jobs, extracts artifacts and reports the outcome through results and optional callbacks.
  *
  * @param callbacks - Optional pipeline lifecycle and operation-specific callbacks.
  * @param signal - Optional abort signal used to cancel local waiting or HTTP requests.
  * @returns The run result, including terminal status, step results and any recorded failure.
  *
  * @remarks A remote failure is recorded in the run result. Invalid configuration or callback failures may reject. Aborting local execution does not itself cancel a remote job.
  */
 async runAsync(callbacks?:PipelineCallbacks,signal?:AbortSignal):Promise<PipelineRunResult>{if(this.running)throw Error('A run is already active.');this.validate(this.steps);this.running=true;const o=this.options;const token=o.overallTimeout?timeoutSignal(o.overallTimeout,signal):signal??new AbortController().signal;const runId=crypto.randomUUID();const result:PipelineRunResult={runId,modelId:this.modelId,status:S.Succeeded,steps:[],evaluationReady:false};let sequence=0;let current:PipelineStepResult|undefined;let currentStep:IPipelineStep|undefined;let activeJob:PipelineJobResult|undefined;let activeOperation:PipelineOperation|undefined;const modelId=this.modelId,compute=o.computeSize,timeout=o.apiTimeout;
 const emit=async(operation:PipelineOperation,response:unknown,partition:PipelinePartition,job?:PipelineJobResult,artifactPath?:string,attempt=1,pollNumber?:number)=>{const ev:PipelineResponseEvent={runId,stepIndex:current!.index,stepName:current!.name,module:current!.module,algorithm:current!.algorithm,partition,modelId,jobId:job?.jobId,operation,sequence:++sequence,attempt,pollNumber,artifactPath,receivedAt:new Date().toISOString(),response};job?.responses.push(ev);const handler=('on'+operation) as keyof PipelineCallbacks;for(const cb of [callbacks,currentStep?.callbacks]){await cb?.onResponse?.(ev,token);const fn=cb?.[handler] as PipelineResponseHandler|undefined;await fn?.(ev,token);}};
 const request=async<T>(operation:PipelineOperation,call:()=>Promise<T>,partition:PipelinePartition,job?:PipelineJobResult,path?:string,attempt=1,poll?:number)=>{activeOperation=operation;token.throwIfAborted();const response=await call();await emit(operation,response,partition,job,path,attempt,poll);return response;};
 const retry=async<T>(operation:PipelineOperation,call:()=>Promise<T>,partition:PipelinePartition,job:PipelineJobResult,ms:number,max=Infinity,poll?:number)=>{const end=Date.now()+ms;for(let i=1;;i++){try{return await request(operation,call,partition,job,undefined,i,poll);}catch(e){const transient=e instanceof ParallelModelTransportException||e instanceof ParallelModelApiException&&([408,409,429,404].includes(e.statusCode)||e.statusCode>=500);if(!transient||i>=max||Date.now()+o.pollingInterval>=end)throw e;await delay(o.pollingInterval,token);}}};
 const jobRun=async(api:JobApi,send:()=>Promise<unknown>,partition:PipelinePartition,inputs:string[],keyRef:string,roleFor:(p:string)=>string,required:string[],dataset=false)=>{const job:PipelineJobResult={partition,inputBlobIds:inputs,status:S.Succeeded,responses:[],artifacts:[],failures:[],statusResponses:[],logResponses:[],extractResponses:[]};current!.jobs.push(job);activeJob=job;const key=o.resolveEncryptionKey(keyRef);try{await this.owner.waitForSend(o.minSendInterval,token);job.sendResponse=await request(O.Send,send,partition,job);job.jobId=id(job.sendResponse,'job_id','jobId');const jid=job.jobId;const deadline=Date.now()+o.statusTimeout;for(let poll=1;;poll++){if(Date.now()>=deadline)throw Error('Job status timeout.');const response=await retry(O.Status,()=>api.statusAsync(modelId,jid,compute,timeout,token),partition,job,Math.max(1,deadline-Date.now()),Infinity,poll);job.statusResponses.push(response);const status=String(prop(payload(response),'status')??'').toLowerCase();if(['success','succeeded','completed'].includes(status))break;if(!status||['error','failed','cancelled','canceled','deadletter','dead-letter','dead-lettered','deadlettered','dead_letter','dead_lettered'].includes(status))throw Error(`Remote job ended with status ${status}.`);await delay(o.pollingInterval,token);}
 job.logResponses.push(await retry(O.Logs,()=>api.logAsync(modelId,jid,compute,timeout,token),partition,job,o.logTimeout,o.logMaxAttempts));job.resultResponse=await retry(O.Result,()=>dataset?api.resultAsync(modelId,jid,compute,key,timeout,token):api.resultAsync(modelId,jid,compute,key,undefined,undefined,timeout,token),partition,job,o.resultTimeout);const files=paths(job.resultResponse);for(const role of required)if(files.filter(p=>roleFor(p)===role).length!==1)throw Error(`Expected exactly one ${role} artifact.`);for(const path of files){const role=roleFor(path);if(dataset&&role==='auxiliary')continue;const response=await request(O.Extract,()=>dataset?api.extractAsync(modelId,jid,path,compute,key,key,timeout,token):api.extractAsync(modelId,jid,path,compute,key,key,undefined,timeout,token),partition,job,path);if(Number(prop(payload(response),'upload_status_code','uploadStatusCode'))>=400||['failed','error','cancelled','canceled'].includes(String(prop(payload(response),'status')).toLowerCase()))throw Error('Artifact extraction failed.');job.extractResponses.push(response);job.artifacts.push({blobId:id(response,'uploaded_blob_id','uploadedBlobId'),artifactPath:path,role,encryptionKeyReference:keyRef,sourceJobId:jid,partition:role==='train'?P.Train:role==='test'?P.Test:partition});}return job;}catch(e){job.status=token.aborted?S.Cancelled:S.Failed;throw e;}};
 const ref=(a:PipelineExtractedArtifact,schema:Schema):PipelineArtifactReference=>({...schema,blobId:a.blobId,artifactPath:a.artifactPath,fileFormat:format(a.artifactPath),sourceJobId:a.sourceJobId,partition:a.partition,encryptionKeyReference:a.encryptionKeyReference});const getArtifact=(job:PipelineJobResult,role:string)=>job.artifacts.find(a=>a.role===role)!;
 try{for(let i=0;i<this.steps.length;i++){token.throwIfAborted();const step=this.steps[i];currentStep=step;activeJob=undefined;const index=i+1,name=`${String(index).padStart(2,'0')}-${step.module}`;current={index,name,module:step.module,algorithm:step.algorithm,status:S.Succeeded,jobs:[],evaluationReady:false};result.steps.push(current);const legacyName=`${String(index-1).padStart(2,'0')}-${step.module}`;const keyRef=o.stepOutputKeyReferences?.[name]??(this.initial?o.stepOutputKeyReferences?.[legacyName]:undefined)??o.defaultOutputKeyReference,key=o.resolveEncryptionKey(keyRef);const outName=(part:PipelinePartition)=>`pipeline-${runId.replace(/-/g,'')}-${name}-${part}.zip`;const api=(this.client as unknown as Record<string,JobApi>)[step.module[0].toLowerCase()+step.module.slice(1)+'Client'];
 if(step.kind===D.Dataset){let blobId=step.blobId,refKey=step.dataset?.encryptionKeyReference??o.datasetInspection?.existingBlobEncryptionKeyReference??keyRef,fileName:string|undefined,features:readonly string[]|undefined=step.dataset?.featureColumns,targets:readonly string[]|undefined;if(step.factory){const req=step.factory(outName(P.Dataset));const job=await jobRun(api,()=>api.sendAsync(modelId,req,compute,key,timeout,token),P.Dataset,[],keyRef,p=>step.outputArtifact?(p.replace(/\\/g,'/')===step.outputArtifact.replace(/\\/g,'/')?'dataset':'auxiliary'):/^dataset\.(csv|tsv)$/i.test(basename(p))?'dataset':'auxiliary',['dataset'],true);const artifact=getArtifact(job,'dataset');blobId=artifact.blobId;fileName=basename(artifact.artifactPath);refKey=keyRef;const stats=prop(payload(job.resultResponse),'stats');features=prop(stats,'feature_columns','featureColumns') as string[]|undefined;targets=prop(stats,'target_columns','targetColumns') as string[]|undefined;}else if(step.source){const source=step.source;fileName=typeof source==='string'?basename(source):source instanceof Blob?('name' in source?String(source.name):'dataset.csv'):source.fileName;await this.owner.waitForSend(o.minSendInterval,token);const upload=await request(O.Upload,()=>this.client.blobClient.uploadAsync(modelId,source,key,fileName!,'','Generic','Hot',['datasets','pipeline'],timeout,token),P.Dataset);blobId=id(upload,'id','blob_id','blobId','uploaded_blob_id','uploadedBlobId');refKey=keyRef;}if(!blobId)throw Error('Missing dataset blob.');const download=await this.client.blobClient.downloadWithMetadataAsync(modelId,blobId,o.resolveEncryptionKey(refKey),timeout,token);fileName??=download.fileName;await emit(O.Download,{blobId,fileName,fileSizeBytes:download.bytes.length},P.Dataset);const metadata=inspectDataset(download.bytes,fileName,{...o.datasetInspection,targetColumn:step.targetColumn??step.dataset?.targetColumn??o.datasetInspection?.targetColumn,dataKind:step.dataKind??step.dataset?.dataKind??o.datasetInspection?.dataKind,fileFormat:step.dataset?.fileFormat??o.datasetInspection?.fileFormat},features,targets);await emit(O.Inspect,metadata,P.Dataset);result.datasetMetadata=metadata;result.dataset=result.input={blobId,fileFormat:metadata.fileFormat,dataKind:metadata.dataKind,featureColumns:metadata.featureColumns,targetColumn:metadata.targetColumn,encryptionKeyReference:refKey};}
 else if(step.kind===D.Selection){const dataset=result.dataset!;const req=step.factory!(dataset,outName(P.Dataset));const job=await jobRun(api,()=>api.sendAsync(modelId,req,compute,o.resolveEncryptionKey(dataset.encryptionKeyReference),key,timeout,token),P.Dataset,[dataset.blobId],keyRef,p=>/^train\.(csv|tsv)$/i.test(basename(p))?'train':/^test\.(csv|tsv)$/i.test(basename(p))?'test':'auxiliary',['train','test']);result.finalPartitions={train:ref(getArtifact(job,'train'),dataset),test:ref(getArtifact(job,'test'),dataset)};}
 else if(step.kind===D.Transformation){const prior=result.finalPartitions!;const transform=async(part:PipelineArtifactReference)=>{const req=step.factory!(part,outName(part.partition));current!.algorithm=algorithm(req,step.algorithm);const job=await jobRun(api,()=>api.sendAsync(modelId,req,compute,o.resolveEncryptionKey(part.encryptionKeyReference),key,timeout,token),part.partition,[part.blobId],keyRef,p=>basename(p).toLowerCase()===step.outputArtifact!.toLowerCase()?'dataset':'auxiliary',['dataset']);return ref(getArtifact(job,'dataset'),step.resolveSchema?.(job)??part);};result.finalPartitions={train:await transform(prior.train),test:await transform(prior.test)};}
 else if(step.kind===D.Training){const parts=result.finalPartitions!,{train,test}=parts;if(train.blobId===test.blobId||train.fileFormat!==test.fileFormat||JSON.stringify(train.featureColumns)!==JSON.stringify(test.featureColumns)||train.targetColumn!==test.targetColumn)throw Error('Training requires distinct partitions with matching ordered schema.');const req=step.factory!(parts,outName(P.Both));current.algorithm=algorithm(req,step.algorithm);const job=await jobRun(api,()=>api.sendAsync(modelId,req,compute,o.resolveEncryptionKey(train.encryptionKeyReference),o.resolveEncryptionKey(test.encryptionKeyReference),key,timeout,token),P.Both,[train.blobId,test.blobId],keyRef,p=>basename(p).toLowerCase()==='model.joblib'?'model':'auxiliary',['model']);const artifact=getArtifact(job,'model');result.model={modelBlobId:artifact.blobId,artifactPath:artifact.artifactPath,module:step.module,algorithm:current.algorithm,trainingJobId:artifact.sourceJobId,featureColumns:train.featureColumns,dataKind:train.dataKind,targetColumn:train.targetColumn,encryptionKeyReference:keyRef,transformationArtifacts:[],acceptsRawInput:!this.steps.some(s=>s.kind===D.Transformation)};}
 else if(step.kind===D.Prediction){const model=result.model!;if(step.inputKind===PipelinePredictionInputKind.Raw&&!model.acceptsRawInput)throw Error('Raw prediction requires fitted transformation replay.');if(![PipelineDataKind.Numeric,PipelineDataKind.Text].includes(model.dataKind))throw Error('Predict supports numeric and text only.');const rows=step.rows!.map(row=>{if(row.length!==model.featureColumns.length)throw Error('Prediction input width mismatch.');return Object.fromEntries(model.featureColumns.map((c,i)=>[c,row[i]]));});const req:M.PredictJobSendRequestModel={model_id:modelId,request_id:crypto.randomUUID(),input:{model_blob_id:model.modelBlobId,model_file_path:null,input_values:rows,feature_columns:[...model.featureColumns],inference_type:step.algorithm,data_type:model.dataKind.toLowerCase(),input_layout:'auto'},request_timeout_seconds:step.requestTimeoutSeconds};result.prediction=await request(O.Predict,()=>this.client.predictClient.sendAsync(modelId,req,o.resolveEncryptionKey(model.encryptionKeyReference),timeout,token),P.Both);payload(result.prediction);}
 Object.assign(current,{dataset:result.dataset,datasetMetadata:result.datasetMetadata,partitions:result.finalPartitions,model:result.model,prediction:result.prediction,evaluationReady:!!result.model&&o.mode===PipelineMode.Training&&!!o.confirmTrainingEvaluationContract});for(const cb of [callbacks,step.callbacks])await cb?.onStepCompleted?.(current,token);
 }result.evaluationReady=!!result.model&&o.mode===PipelineMode.Training&&!!o.confirmTrainingEvaluationContract;}catch(exception){result.status=token.aborted?S.Cancelled:S.Failed;if(current)current.status=result.status;result.failure={runId,stepIndex:current?.index??0,module:current?.module??'',partition:activeJob?.partition??P.Dataset,jobId:activeJob?.jobId,operation:activeOperation,attempt:1,willRetry:false,exception};activeJob?.failures.push(result.failure);for(const cb of [callbacks,currentStep?.callbacks])await cb?.onError?.(result.failure,token);}finally{this.running=false;}return result;}
}
