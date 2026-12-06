/** Response returned when a Affinity Propagation job is submitted. */
export interface AffinityPropagationJobSendResponseModel extends ParallelModelClusterJobSendResponseModel<AffinityPropagationPublishedInputModel> {
}

/** Published Affinity Propagation input configuration returned in the cluster job submission response. */
export interface AffinityPropagationPublishedInputModel extends ParallelModelClusterPublishedTrainTestInputModel<AffinityPropagationPublishedClassifierParamsModel> {
}

/** Published Affinity Propagation algorithm parameters returned in the cluster job submission response. */
export interface AffinityPropagationPublishedClassifierParamsModel {
  /** Damping factor for affinity propagation updates. */
  damping: number;
  /** Maximum number of algorithm iterations. */
  max_iter: number;
}

/** Response returned when a Agglomerative Clustering job is submitted. */
export interface AgglomerativeClusteringJobSendResponseModel extends ParallelModelClusterJobSendResponseModel<AgglomerativeClusteringPublishedInputModel> {
}

/** Published Agglomerative Clustering input configuration returned in the cluster job submission response. */
export interface AgglomerativeClusteringPublishedInputModel extends ParallelModelClusterPublishedInputModel<AgglomerativeClusteringPublishedClassifierParamsModel> {
}

/** Published Agglomerative Clustering algorithm parameters returned in the cluster job submission response. */
export interface AgglomerativeClusteringPublishedClassifierParamsModel {
  /** Requested number of clusters. */
  n_clusters: number;
}

/** Response returned when a Birch job is submitted. */
export interface BirchJobSendResponseModel extends ParallelModelClusterJobSendResponseModel<BirchPublishedInputModel> {
}

/** Published Birch input configuration returned in the cluster job submission response. */
export interface BirchPublishedInputModel extends ParallelModelClusterPublishedTrainTestInputModel<BirchPublishedClassifierParamsModel> {
}

/** Published Birch algorithm parameters returned in the cluster job submission response. */
export interface BirchPublishedClassifierParamsModel {
  /** Requested number of clusters. */
  n_clusters: number;
}

/** Response returned when a Bisecting K Means job is submitted. */
export interface BisectingKMeansJobSendResponseModel extends ParallelModelClusterJobSendResponseModel<BisectingKMeansPublishedInputModel> {
}

/** Published Bisecting K Means input configuration returned in the cluster job submission response. */
export interface BisectingKMeansPublishedInputModel extends ParallelModelClusterPublishedTrainTestInputModel<BisectingKMeansPublishedClassifierParamsModel> {
}

/** Published Bisecting K Means algorithm parameters returned in the cluster job submission response. */
export interface BisectingKMeansPublishedClassifierParamsModel {
  /** Requested number of clusters. */
  n_clusters: number;
}

/** Response returned when a DBSCAN job is submitted. */
export interface DBSCANJobSendResponseModel extends ParallelModelClusterJobSendResponseModel<DBSCANPublishedInputModel> {
}

/** Published DBSCAN input configuration returned in the cluster job submission response. */
export interface DBSCANPublishedInputModel extends ParallelModelClusterPublishedInputModel<DBSCANPublishedClassifierParamsModel> {
}

/** Published DBSCAN algorithm parameters returned in the cluster job submission response. */
export interface DBSCANPublishedClassifierParamsModel {
  /** Neighborhood distance threshold for DBSCAN. */
  eps: number;
  /** Minimum sample count used by the clustering algorithm. */
  min_samples: number;
}

/** Response returned when a HDBSCAN job is submitted. */
export interface HDBSCANJobSendResponseModel extends ParallelModelClusterJobSendResponseModel<HDBSCANPublishedInputModel> {
}

/** Published HDBSCAN input configuration returned in the cluster job submission response. */
export interface HDBSCANPublishedInputModel extends ParallelModelClusterPublishedInputModel<HDBSCANPublishedClassifierParamsModel> {
}

/** Published HDBSCAN algorithm parameters returned in the cluster job submission response. */
export interface HDBSCANPublishedClassifierParamsModel {
  /** Minimum number of samples in a cluster. */
  min_cluster_size: number;
  /** Minimum sample count used by the clustering algorithm. */
  min_samples: number;
}

/** Response returned when a K Means job is submitted. */
export interface KMeansJobSendResponseModel extends ParallelModelClusterJobSendResponseModel<KMeansPublishedInputModel> {
}

/** Published K Means input configuration returned in the cluster job submission response. */
export interface KMeansPublishedInputModel extends ParallelModelClusterPublishedTrainTestInputModel<KMeansPublishedClassifierParamsModel> {
}

/** Published K Means algorithm parameters returned in the cluster job submission response. */
export interface KMeansPublishedClassifierParamsModel {
  /** Requested number of clusters. */
  n_clusters: number;
}

/** Response returned when a Mean Shift job is submitted. */
export interface MeanShiftJobSendResponseModel extends ParallelModelClusterJobSendResponseModel<MeanShiftPublishedInputModel> {
}

/** Published Mean Shift input configuration returned in the cluster job submission response. */
export interface MeanShiftPublishedInputModel extends ParallelModelClusterPublishedTrainTestInputModel<MeanShiftPublishedClassifierParamsModel> {
}

/** Published Mean Shift algorithm parameters returned in the cluster job submission response. */
export interface MeanShiftPublishedClassifierParamsModel {
  /** Bandwidth of the mean shift kernel. */
  bandwidth: number;
  /** Whether to assign all samples to clusters. */
  cluster_all: boolean;
}

/** Response returned when a Mini Batch K Means job is submitted. */
export interface MiniBatchKMeansJobSendResponseModel extends ParallelModelClusterJobSendResponseModel<MiniBatchKMeansPublishedInputModel> {
}

/** Published Mini Batch K Means input configuration returned in the cluster job submission response. */
export interface MiniBatchKMeansPublishedInputModel extends ParallelModelClusterPublishedTrainTestInputModel<MiniBatchKMeansPublishedClassifierParamsModel> {
}

/** Published Mini Batch K Means algorithm parameters returned in the cluster job submission response. */
export interface MiniBatchKMeansPublishedClassifierParamsModel {
  /** Requested number of clusters. */
  n_clusters: number;
}

/** Response returned when a OPTICS job is submitted. */
export interface OPTICSJobSendResponseModel extends ParallelModelClusterJobSendResponseModel<OPTICSPublishedInputModel> {
}

/** Published OPTICS input configuration returned in the cluster job submission response. */
export interface OPTICSPublishedInputModel extends ParallelModelClusterPublishedInputModel<OPTICSPublishedClassifierParamsModel> {
}

/** Published OPTICS algorithm parameters returned in the cluster job submission response. */
export interface OPTICSPublishedClassifierParamsModel {
  /** Minimum sample count used by the clustering algorithm. */
  min_samples: number;
  /** Minimum number of samples in a cluster. */
  min_cluster_size: number;
  /** Steepness threshold for OPTICS cluster extraction. */
  xi: number;
}

/** Cluster Job Extract Response contract used by the ParallelModel SDK. */
export interface ParallelModelClusterJobExtractResponseModel {
  /** Reported operation start timestamp. */
  start_time?: string | null;
  /** Reported operation end timestamp. */
  end_time?: string | null;
  /** Reported elapsed execution time in milliseconds. */
  elapsed_milliseconds?: number | null;
  /** Identifier of the remote job. */
  job_id?: string | null;
  /** Identifier of the stored blob. */
  blob_id?: string | null;
  /** Name of the extracted or stored file. */
  file_name?: string | null;
  /** Additional response fields not explicitly represented by this interface. */
  [field: string]: unknown;
}

/** Cluster Job Log Response contract used by the ParallelModel SDK. */
export interface ParallelModelClusterJobLogResponseModel extends ParallelModelClusterJobResponseModel {
  /** Timestamp associated with the log entry. */
  timestamp: string;
  /** Log content returned for the job. */
  log: string;
}

/** Cluster Job Response contract used by the ParallelModel SDK. */
export interface ParallelModelClusterJobResponseModel {
  /** Reported operation start timestamp. */
  start_time: string;
  /** Reported operation end timestamp. */
  end_time: string;
  /** Reported elapsed execution time in milliseconds. */
  elapsed_milliseconds: number;
}

/**
 * Response returned when a Parallel Model Cluster job is submitted.
 *
 * @typeParam TInput - Type of the published job input payload.
 */
export interface ParallelModelClusterJobSendResponseModel<TInput> extends ParallelModelClusterJobResponseModel {
  /** Identifier of the remote job. */
  job_id: string;
  /** Reported status of the resource, job, or operation. */
  status: string;
  /** Messaging topic associated with the job. */
  topic: string;
  /** Messaging subscription associated with the job. */
  subscription: string;
  /** Published job request returned by the API. */
  send_request_model: ParallelModelClusterPublishedRequestModel<TInput>;
}

/**
 * Request contract in the published clustering job request.
 *
 * @typeParam TInput - Type of the published job input payload.
 */
export interface ParallelModelClusterPublishedRequestModel<TInput> {
  /** Identifier of the remote job. */
  job_id: string;
  /** JSON payload of the published job request. */
  json: ParallelModelClusterPublishedPayloadModel<TInput>;
  /** Messaging topic associated with the job. */
  topic: string;
  /** Messaging subscription associated with the job. */
  subscription: string;
}

/**
 * Payload contract in the published clustering job request.
 *
 * @typeParam TInput - Type of the published job input payload.
 */
export interface ParallelModelClusterPublishedPayloadModel<TInput> {
  /** Identifier of the remote job. */
  job_id: string;
  /** Identifier of the ParallelModel model that owns the resource. */
  model_id: string;
  /** Input data and configuration for the operation. */
  input: TInput;
  /** Requested server-side execution timeout, in seconds. */
  request_timeout_seconds: number;
  /** Output artifact configuration and storage metadata. */
  output: ParallelModelClusterPublishedOutputModel;
  /** Evaluation value for this contract. */
  evaluation?: unknown | null;
  /** Whether graph artifacts are requested. */
  generate_graphs: boolean;
}

/** Cluster Job Status Response contract used by the ParallelModel SDK. */
export interface ParallelModelClusterJobStatusResponseModel extends ParallelModelClusterJobResponseModel {
  /** Identifier of the remote job. */
  job_id: string;
  /** Reported status of the resource, job, or operation. */
  status: string;
  /** Messaging topic associated with the job. */
  topic: string;
  /** Messaging subscription associated with the job. */
  subscription: string;
  /** Reported reason the job message was dead-lettered. */
  dead_letter_reason?: string | null;
  /** Additional error description for a dead-lettered job message. */
  dead_letter_error_description?: string | null;
}

/**
 * Published Parallel Model Cluster input configuration returned in the cluster job submission response.
 *
 * @typeParam TClassifierParams - Type of the clustering algorithm parameters.
 */
export interface ParallelModelClusterPublishedInputModel<TClassifierParams> {
  /** Blob identifier of the training dataset. */
  train_blob_id: string;
  /** Encryption key associated with the training blob. */
  train_encryption_key: string;
  /** Algorithm identifier supplied to the worker. */
  classifier_type: string;
  /** Algorithm-specific parameter values supplied to the worker. */
  classifier_params: TClassifierParams;
  /** Name of the input text column. */
  text_column: string;
  /** Format of the input dataset file. */
  file_format: string;
  /** Parameters used for text vectorization. */
  vectorizer_params: ParallelModelClusterPublishedVectorizerParamsModel;
  /** Requested number of singular value decomposition components. */
  svd_components: number;
}

/**
 * Train Test Input contract in the published clustering job request.
 *
 * @typeParam TClassifierParams - Type of the clustering algorithm parameters.
 */
export interface ParallelModelClusterPublishedTrainTestInputModel<TClassifierParams> extends ParallelModelClusterPublishedInputModel<TClassifierParams> {
  /** Blob identifier of the test dataset. */
  test_blob_id: string;
  /** Encryption key associated with the test blob. */
  test_encryption_key: string;
}

/** Vectorizer Params contract in the published clustering job request. */
export interface ParallelModelClusterPublishedVectorizerParamsModel {
  /** Lower and upper bounds of the n-gram lengths. */
  ngram_range: number[];
  /** Minimum document-frequency threshold for retaining terms. */
  min_df: number;
  /** Maximum number or selection rule for features, as accepted by the algorithm. */
  max_features: number;
}

/** Output contract in the published clustering job request. */
export interface ParallelModelClusterPublishedOutputModel {
  /** Name of the resource or output artifact. */
  name: string;
  /** Human-readable description of the resource. */
  description?: string | null;
  /** Storage record classification for the blob or artifact. */
  record_type: string;
  /** Storage access tier for the blob or artifact. */
  access_tier: string;
  /** Metadata tags associated with the resource. */
  tags: string[];
  /** Encryption key associated with the output or stored resource. */
  encryption_key: string;
  /** Version identifier of the output artifact contract. */
  artifact_contract_version: string;
}

/** Response returned when a Spectral Clustering job is submitted. */
export interface SpectralClusteringJobSendResponseModel extends ParallelModelClusterJobSendResponseModel<SpectralClusteringPublishedInputModel> {
}

/** Published Spectral Clustering input configuration returned in the cluster job submission response. */
export interface SpectralClusteringPublishedInputModel extends ParallelModelClusterPublishedInputModel<SpectralClusteringPublishedClassifierParamsModel> {
}

/** Published Spectral Clustering algorithm parameters returned in the cluster job submission response. */
export interface SpectralClusteringPublishedClassifierParamsModel {
  /** Requested number of clusters. */
  n_clusters: number;
}
