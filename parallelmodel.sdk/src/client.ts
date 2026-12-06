import {Transport,type DefaultParallelModelAuthenticationOptions,type Query} from './transport.js';
import * as Jobs from './jobs.js';
import {ParallelModelBlobClient,ParallelModelModelClient,ParallelModelPredictClient} from './shared.js';
import {ParallelModelPipelineClient} from './pipeline.js';
/**
 * Main SDK entry point providing authentication, model management, blob storage, machine learning job clients and pipeline orchestration.
 *
 * @example
 * ```ts
 * const client = new ParallelModelClient({
 *   region: "uk1",
 *   clientId: "<client-id>",
 *   clientSecret: "<client-secret>"
 * });
 * await client.authenticateAsync();
 * ```
 */
export class ParallelModelClient {
 /** Shared HTTP transport and authentication context. */
 readonly transport:Transport;
 /** Default Parallel Model Authentication value for this contract. */
 readonly defaultParallelModelAuthentication;
 /** SDK client for model operations. */
 readonly modelClient:ParallelModelModelClient;
 /** SDK client for blob operations. */
 readonly blobClient:ParallelModelBlobClient;
 /** SDK client for predict operations. */
 readonly predictClient:ParallelModelPredictClient;
 /** SDK client for pipeline operations. */
 readonly pipelineClient:ParallelModelPipelineClient;
 /** SDK client for neighbors operations. */
 readonly neighborsClient:Jobs.ParallelModelNeighborsClient;
 /** SDK client for random projection operations. */
 readonly randomProjectionClient:Jobs.ParallelModelRandomProjectionClient;
 /** SDK client for decomposition operations. */
 readonly decompositionClient:Jobs.ParallelModelDecompositionClient;
 /** SDK client for feature selection operations. */
 readonly featureSelectionClient:Jobs.ParallelModelFeatureSelectionClient;
 /** SDK client for impute operations. */
 readonly imputeClient:Jobs.ParallelModelImputeClient;
 /** SDK client for linear model operations. */
 readonly linearModelClient:Jobs.ParallelModelLinearModelClient;
 /** SDK client for feature extraction operations. */
 readonly featureExtractionClient:Jobs.ParallelModelFeatureExtractionClient;
 /** SDK client for cluster operations. */
 readonly clusterClient:Jobs.ParallelModelClusterClient;
 /** SDK client for preprocessing operations. */
 readonly preprocessingClient:Jobs.ParallelModelPreprocessingClient;
 /** SDK client for svm operations. */
 readonly svmClient:Jobs.ParallelModelSvmClient;
 /** SDK client for model selection operations. */
 readonly modelSelectionClient:Jobs.ParallelModelModelSelectionClient;
 /** SDK client for dataset operations. */
 readonly datasetClient:Jobs.ParallelModelDatasetClient;
 /** SDK client for naive bayes operations. */
 readonly naiveBayesClient:Jobs.ParallelModelNaiveBayesClient;
 /** SDK client for ensemble operations. */
 readonly ensembleClient:Jobs.ParallelModelEnsembleClient;
 /** SDK client for isotonic operations. */
 readonly isotonicClient:Jobs.ParallelModelIsotonicClient;
 /** SDK client for gaussian process operations. */
 readonly gaussianProcessClient:Jobs.ParallelModelGaussianProcessClient;
 /** SDK client for tree operations. */
 readonly treeClient:Jobs.ParallelModelTreeClient;
 /** SDK client for neural network operations. */
 readonly neuralNetworkClient:Jobs.ParallelModelNeuralNetworkClient;
 /** SDK client for kernel ridge operations. */
 readonly kernelRidgeClient:Jobs.ParallelModelKernelRidgeClient;
 /**
  * Creates a ParallelModelClient instance.
  *
  * @param options - OAuth credentials, region and optional transport configuration.
  */
 constructor(options:DefaultParallelModelAuthenticationOptions){this.transport=new Transport(options);this.defaultParallelModelAuthentication=this.transport.authentication;this.modelClient=new ParallelModelModelClient(this.transport);this.blobClient=new ParallelModelBlobClient(this.transport);this.predictClient=new ParallelModelPredictClient(this.transport);this.pipelineClient=new ParallelModelPipelineClient(this);
 this.neighborsClient=new Jobs.ParallelModelNeighborsClient(this.transport);
 this.randomProjectionClient=new Jobs.ParallelModelRandomProjectionClient(this.transport);
 this.decompositionClient=new Jobs.ParallelModelDecompositionClient(this.transport);
 this.featureSelectionClient=new Jobs.ParallelModelFeatureSelectionClient(this.transport);
 this.imputeClient=new Jobs.ParallelModelImputeClient(this.transport);
 this.linearModelClient=new Jobs.ParallelModelLinearModelClient(this.transport);
 this.featureExtractionClient=new Jobs.ParallelModelFeatureExtractionClient(this.transport);
 this.clusterClient=new Jobs.ParallelModelClusterClient(this.transport);
 this.preprocessingClient=new Jobs.ParallelModelPreprocessingClient(this.transport);
 this.svmClient=new Jobs.ParallelModelSvmClient(this.transport);
 this.modelSelectionClient=new Jobs.ParallelModelModelSelectionClient(this.transport);
 this.datasetClient=new Jobs.ParallelModelDatasetClient(this.transport);
 this.naiveBayesClient=new Jobs.ParallelModelNaiveBayesClient(this.transport);
 this.ensembleClient=new Jobs.ParallelModelEnsembleClient(this.transport);
 this.isotonicClient=new Jobs.ParallelModelIsotonicClient(this.transport);
 this.gaussianProcessClient=new Jobs.ParallelModelGaussianProcessClient(this.transport);
 this.treeClient=new Jobs.ParallelModelTreeClient(this.transport);
 this.neuralNetworkClient=new Jobs.ParallelModelNeuralNetworkClient(this.transport);
 this.kernelRidgeClient=new Jobs.ParallelModelKernelRidgeClient(this.transport);
 }
 /** Configured ParallelModel region. */
 get region(){return this.transport.options.region;}
 /**
  * Obtains an OAuth access token, reusing the cached token when valid.
  *
  * @param signal - Optional abort signal used to cancel local waiting or HTTP requests.
  * @returns The OAuth bearer access token.
  */
 authenticateAsync(signal?:AbortSignal){return this.defaultParallelModelAuthentication.authenticateAsync(signal);}
 /**
  * Sends an authenticated request to the core API and returns the decoded response envelope.
  *
  * @typeParam T - Type of the decoded response or algorithm parameter object, as specified by the signature.
  * @param method - HTTP method used for the request.
  * @param endpoint - Relative API endpoint path.
  * @param payload - Request data serialized as JSON unless it is FormData.
  * @param query - Optional query-string parameters appended to the endpoint.
  * @param headers - HTTP headers associated with the request or response.
  * @param timeout - HTTP request timeout in milliseconds; omit to use the transport default.
  * @param signal - Optional abort signal used to cancel local waiting or HTTP requests.
  * @returns The decoded HTTP response envelope.
  */
 sendAsync<T=unknown>(method:string,endpoint:string,payload?:unknown,query?:Query,headers?:HeadersInit,timeout?:number,signal?:AbortSignal){return this.transport.send<T>(method,endpoint,payload,query,headers,timeout,signal);}
 /**
  * Sends an authenticated request to the authentication API and returns the decoded response envelope.
  *
  * @typeParam T - Type of the decoded response or algorithm parameter object, as specified by the signature.
  * @param method - HTTP method used for the request.
  * @param endpoint - Relative API endpoint path.
  * @param payload - Request data serialized as JSON unless it is FormData.
  * @param query - Optional query-string parameters appended to the endpoint.
  * @param timeout - HTTP request timeout in milliseconds; omit to use the transport default.
  * @param signal - Optional abort signal used to cancel local waiting or HTTP requests.
  * @returns The decoded HTTP response envelope.
  */
 sendAuthApiAsync<T=unknown>(method:string,endpoint:string,payload?:unknown,query?:Query,timeout?:number,signal?:AbortSignal){return this.transport.send<T>(method,endpoint,payload,query,undefined,timeout,signal,'auth');}
 /**
  * Retrieves a resource with an HTTP GET request.
  *
  * @typeParam T - Type of the decoded response or algorithm parameter object, as specified by the signature.
  * @param endpoint - Relative API endpoint path.
  * @param query - Optional query-string parameters appended to the endpoint.
  * @param headers - HTTP headers associated with the request or response.
  * @param timeout - HTTP request timeout in milliseconds; omit to use the transport default.
  * @param signal - Optional abort signal used to cancel local waiting or HTTP requests.
  * @returns The decoded HTTP response envelope.
  */
 getAsync<T=unknown>(endpoint:string,query?:Query,headers?:HeadersInit,timeout?:number,signal?:AbortSignal){return this.sendAsync<T>('GET',endpoint,undefined,query,headers,timeout,signal);}
 /**
  * Sends an HTTP POST request to the core API.
  *
  * @typeParam T - Type of the decoded response or algorithm parameter object, as specified by the signature.
  * @param endpoint - Relative API endpoint path.
  * @param payload - Request data serialized as JSON unless it is FormData.
  * @param query - Optional query-string parameters appended to the endpoint.
  * @param headers - HTTP headers associated with the request or response.
  * @param timeout - HTTP request timeout in milliseconds; omit to use the transport default.
  * @param signal - Optional abort signal used to cancel local waiting or HTTP requests.
  * @returns The decoded HTTP response envelope.
  */
 postAsync<T=unknown>(endpoint:string,payload?:unknown,query?:Query,headers?:HeadersInit,timeout?:number,signal?:AbortSignal){return this.sendAsync<T>('POST',endpoint,payload,query,headers,timeout,signal);}
 /**
  * Sends an HTTP PUT request to the core API.
  *
  * @typeParam T - Type of the decoded response or algorithm parameter object, as specified by the signature.
  * @param endpoint - Relative API endpoint path.
  * @param payload - Request data serialized as JSON unless it is FormData.
  * @param query - Optional query-string parameters appended to the endpoint.
  * @param headers - HTTP headers associated with the request or response.
  * @param timeout - HTTP request timeout in milliseconds; omit to use the transport default.
  * @param signal - Optional abort signal used to cancel local waiting or HTTP requests.
  * @returns The decoded HTTP response envelope.
  */
 putAsync<T=unknown>(endpoint:string,payload?:unknown,query?:Query,headers?:HeadersInit,timeout?:number,signal?:AbortSignal){return this.sendAsync<T>('PUT',endpoint,payload,query,headers,timeout,signal);}
 /**
  * Sends an HTTP DELETE request.
  *
  * @typeParam T - Type of the decoded response or algorithm parameter object, as specified by the signature.
  * @param endpoint - Relative API endpoint path.
  * @param query - Optional query-string parameters appended to the endpoint.
  * @param headers - HTTP headers associated with the request or response.
  * @param timeout - HTTP request timeout in milliseconds; omit to use the transport default.
  * @param signal - Optional abort signal used to cancel local waiting or HTTP requests.
  * @returns The decoded HTTP response envelope.
  */
 deleteAsync<T=unknown>(endpoint:string,query?:Query,headers?:HeadersInit,timeout?:number,signal?:AbortSignal){return this.sendAsync<T>('DELETE',endpoint,undefined,query,headers,timeout,signal);}
}
