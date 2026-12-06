import { Transport } from './transport.js';
import * as Jobs from './jobs.js';
import { ParallelModelBlobClient, ParallelModelModelClient, ParallelModelPredictClient } from './shared.js';
import { ParallelModelPipelineClient } from './pipeline.js';
export class ParallelModelClient {
    transport;
    defaultParallelModelAuthentication;
    modelClient;
    blobClient;
    predictClient;
    pipelineClient;
    neighborsClient;
    randomProjectionClient;
    decompositionClient;
    featureSelectionClient;
    imputeClient;
    linearModelClient;
    featureExtractionClient;
    clusterClient;
    preprocessingClient;
    svmClient;
    modelSelectionClient;
    datasetClient;
    naiveBayesClient;
    ensembleClient;
    isotonicClient;
    gaussianProcessClient;
    treeClient;
    neuralNetworkClient;
    kernelRidgeClient;
    constructor(options) {
        this.transport = new Transport(options);
        this.defaultParallelModelAuthentication = this.transport.authentication;
        this.modelClient = new ParallelModelModelClient(this.transport);
        this.blobClient = new ParallelModelBlobClient(this.transport);
        this.predictClient = new ParallelModelPredictClient(this.transport);
        this.pipelineClient = new ParallelModelPipelineClient(this);
        this.neighborsClient = new Jobs.ParallelModelNeighborsClient(this.transport);
        this.randomProjectionClient = new Jobs.ParallelModelRandomProjectionClient(this.transport);
        this.decompositionClient = new Jobs.ParallelModelDecompositionClient(this.transport);
        this.featureSelectionClient = new Jobs.ParallelModelFeatureSelectionClient(this.transport);
        this.imputeClient = new Jobs.ParallelModelImputeClient(this.transport);
        this.linearModelClient = new Jobs.ParallelModelLinearModelClient(this.transport);
        this.featureExtractionClient = new Jobs.ParallelModelFeatureExtractionClient(this.transport);
        this.clusterClient = new Jobs.ParallelModelClusterClient(this.transport);
        this.preprocessingClient = new Jobs.ParallelModelPreprocessingClient(this.transport);
        this.svmClient = new Jobs.ParallelModelSvmClient(this.transport);
        this.modelSelectionClient = new Jobs.ParallelModelModelSelectionClient(this.transport);
        this.datasetClient = new Jobs.ParallelModelDatasetClient(this.transport);
        this.naiveBayesClient = new Jobs.ParallelModelNaiveBayesClient(this.transport);
        this.ensembleClient = new Jobs.ParallelModelEnsembleClient(this.transport);
        this.isotonicClient = new Jobs.ParallelModelIsotonicClient(this.transport);
        this.gaussianProcessClient = new Jobs.ParallelModelGaussianProcessClient(this.transport);
        this.treeClient = new Jobs.ParallelModelTreeClient(this.transport);
        this.neuralNetworkClient = new Jobs.ParallelModelNeuralNetworkClient(this.transport);
        this.kernelRidgeClient = new Jobs.ParallelModelKernelRidgeClient(this.transport);
    }
    get region() { return this.transport.options.region; }
    authenticateAsync(signal) { return this.defaultParallelModelAuthentication.authenticateAsync(signal); }
    sendAsync(method, endpoint, payload, query, headers, timeout, signal) { return this.transport.send(method, endpoint, payload, query, headers, timeout, signal); }
    sendAuthApiAsync(method, endpoint, payload, query, timeout, signal) { return this.transport.send(method, endpoint, payload, query, undefined, timeout, signal, 'auth'); }
    getAsync(endpoint, query, headers, timeout, signal) { return this.sendAsync('GET', endpoint, undefined, query, headers, timeout, signal); }
    postAsync(endpoint, payload, query, headers, timeout, signal) { return this.sendAsync('POST', endpoint, payload, query, headers, timeout, signal); }
    putAsync(endpoint, payload, query, headers, timeout, signal) { return this.sendAsync('PUT', endpoint, payload, query, headers, timeout, signal); }
    deleteAsync(endpoint, query, headers, timeout, signal) { return this.sendAsync('DELETE', endpoint, undefined, query, headers, timeout, signal); }
}
//# sourceMappingURL=client.js.map