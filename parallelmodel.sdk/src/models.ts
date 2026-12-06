// Generated from the C# wire contracts. JSON property names are preserved.

/** Metadata returned for a model-scoped blob resource. */
export interface ParallelModelBlobResponseModel {
  /** Identifier of the blob. */
  id?: string;
  /** Identifier of the ParallelModel model that owns the resource. */
  model_id?: string;
  /** Application id reported by the API or worker. */
  application_id?: string;
  /** Name of the resource or output artifact. */
  name?: string | null;
  /** Human-readable description of the resource. */
  description?: string | null;
  /** Blob name reported by the API or worker. */
  blob_name?: string | null;
  /** Container name reported by the API or worker. */
  container_name?: string | null;
  /** Storage account name reported by the API or worker. */
  storage_account_name?: string | null;
  /** Blob version id reported by the API or worker. */
  blob_version_id?: string | null;
  /** Size of the stored file in bytes. */
  file_size_bytes?: number;
  /** Record status reported by the API or worker. */
  record_status?: string | null;
  /** Storage record classification for the blob or artifact. */
  record_type?: string | null;
  /** Extension type reported by the API or worker. */
  extension_type?: string | null;
  /** Storage access tier for the blob or artifact. */
  access_tier?: string | null;
  /** Indicates whether the resource is encrypted. */
  is_encrypted?: boolean | null;
  /** Encryption algorithm name reported by the API or worker. */
  encryption_algorithm_name?: string | null;
  /** Created by reported by the API or worker. */
  created_by?: string | null;
  /** Created at reported by the API or worker. */
  created_at?: string;
  /** Modified by reported by the API or worker. */
  modified_by?: string | null;
  /** Modified at reported by the API or worker. */
  modified_at?: string;
  /** Indicates whether the resource is deleted. */
  is_deleted?: boolean;
  /** Deleted by reported by the API or worker. */
  deleted_by?: string | null;
  /** Deleted at reported by the API or worker. */
  deleted_at?: string | null;
  /** Last access by reported by the API or worker. */
  last_access_by?: string | null;
  /** Last access at reported by the API or worker. */
  last_access_at?: string | null;
  /** Metadata tags associated with the resource. */
  tags?: Array<string> | null;
}
/** Numeric status values used in model resource contracts. */
export enum ModelStatus { 
  /** Enabled value. */
  Enabled = 1, 
  /** Disabled value. */
  Disabled = 2 }
/** Numeric model category values used by the authentication API. */
export enum ModelType { 
  /** Artificial Intelligence value. */
  ArtificialIntelligence = 1, 
  /** Machine Learning value. */
  MachineLearning = 2 }
/** Request contract for creating a model through the authentication API. */
export interface ParallelModelCreateRequestModel {
  /** Name of the resource or output artifact. */
  name: string;
  /** Human-readable description of the resource. */
  description?: string | null;
  /** Model Type value for this contract. */
  modelType?: ModelType;
  /** Environment value for this contract. */
  environment?: ModelEnvironment;
  /** Reported status of the resource, job, or operation. */
  status?: ModelStatus;
  /** Indicates whether the resource is live. */
  isLive?: boolean;
  /** Access Types value for this contract. */
  accessTypes?: ModelAccessType;
}
/** Response containing the collection of model resources. */
export interface ParallelModelGetAllResponseModel {
  /** Models reported by the API or worker. */
  models?: Array<ParallelModelModelResponseModel>;
}
/** Numeric environment values for model resources. */
export enum ModelEnvironment { 
  /** Development value. */
  Development = 1, 
  /** Testing value. */
  Testing = 2, 
  /** Staging value. */
  Staging = 3, 
  /** Production value. */
  Production = 4 }
/** Model resource metadata returned by the authentication API. */
export interface ParallelModelModelResponseModel {
  /** Identifier of the resource. */
  id?: string;
  /** Subscription Id reported by the API or worker. */
  subscriptionId?: string;
  /** Name of the resource or output artifact. */
  name?: string;
  /** Human-readable description of the resource. */
  description?: string | null;
  /** Model Type reported by the API or worker. */
  modelType?: ModelType;
  /** Environment reported by the API or worker. */
  environment?: ModelEnvironment;
  /** Reported status of the resource, job, or operation. */
  status?: ModelStatus;
  /** Indicates whether the resource is live. */
  isLive?: boolean;
  /** Indicates whether the resource is connected. */
  isConnected?: boolean;
  /** Access Types reported by the API or worker. */
  accessTypes?: ModelAccessType;
  /** Last Accessed At reported by the API or worker. */
  lastAccessedAt?: string | null;
  /** Last Accessed By reported by the API or worker. */
  lastAccessedBy?: string | null;
  /** Last Access Type reported by the API or worker. */
  lastAccessType?: ModelAccessType | null;
  /** Last Connected At reported by the API or worker. */
  lastConnectedAt?: string | null;
  /** Created At reported by the API or worker. */
  createdAt?: string;
  /** Last Modified At reported by the API or worker. */
  lastModifiedAt?: string;
  /** Indicates whether the resource is deleted. */
  isDeleted?: boolean;
  /** Deleted At reported by the API or worker. */
  deletedAt?: string | null;
  /** Deleted By User Id reported by the API or worker. */
  deletedByUserId?: string | null;
}
/** Bit flags representing SDK access types; values may be combined using bitwise OR. */
export enum ModelAccessType { 
  /** None access flag. */
  None = 0, 
  /** Dot Net access flag. */
  DotNet = 1 << 0, 
  /** Java access flag. */
  Java = 1 << 1, 
  /** Type Script access flag. */
  TypeScript = 1 << 2, 
  /** Python access flag. */
  Python = 1 << 3, 
  /** PHP access flag. */
  PHP = 1 << 4 }
/** OAuth access-token response contract. */
export interface AccessTokenResponseModel {
  /** OAuth access token returned by the authentication service. */
  access_token?: string;
  /** Type of OAuth access token returned by the service. */
  token_type?: string;
  /** Token lifetime in seconds. */
  expires_in?: number;
}
/** OAuth scope metadata returned by the authentication service. */
export interface ScopeModel {
  /** Identifier of the OAuth scope. */
  id?: string;
  /** Name of the resource or output artifact. */
  name?: string;
  /** Display Name value for this contract. */
  displayName?: string;
  /** Human-readable description of the resource. */
  description?: string | null;
  /** Resources value for this contract. */
  resources?: Array<unknown>;
}
/** Request contract for submitting a Kernel Ridge job. */
export interface KernelRidgeJobSendRequestModel {
  /** Input data and configuration for the operation. */
  input: KernelRidgeJobSendRequestModel_KernelRidgeInputModel;
  /** Output artifact configuration and storage metadata. */
  output: ParallelModelKernelRidgeOutputModel;
  /** Requested server-side execution timeout, in seconds. */
  request_timeout_seconds?: number;
}
/** Kernel Ridge input configuration supplied in the job request. */
export interface KernelRidgeJobSendRequestModel_KernelRidgeInputModel {
  /** Blob identifier of the training dataset. */
  train_blob_id: string;
  /** Blob identifier of the test dataset. */
  test_blob_id: string;
  /** Algorithm identifier supplied to the worker. */
  classifier_type: string;
  /** Algorithm-specific parameter values supplied to the worker. */
  classifier_params: KernelRidgeJobSendRequestModel_KernelRidgeParamsModel;
  /** Ordered names of input feature columns. */
  feature_columns: Array<string>;
  /** Format of the input dataset file. */
  file_format: string;
  /** Name of the target or label column. */
  target_column: string;
}
/** Kernel Ridge params configuration supplied in the job request. */
export interface KernelRidgeJobSendRequestModel_KernelRidgeParamsModel {
  /** Algorithm-specific regularization or weighting parameter. */
  alpha: number;
  /** Kernel identifier used by the algorithm. */
  kernel: string;
  /** Kernel coefficient or algorithm-specific gamma parameter. */
  gamma: number;
}
/** Output artifact and storage configuration for Kernel Ridge jobs. */
export interface ParallelModelKernelRidgeOutputModel {
  /** Name of the resource or output artifact. */
  name: string;
  /** Human-readable description of the resource. */
  description?: string | null;
  /** Storage record classification for the blob or artifact. */
  record_type?: string;
  /** Storage access tier for the blob or artifact. */
  access_tier?: string;
  /** Metadata tags associated with the resource. */
  tags?: Array<string>;
  /** Version identifier of the output artifact contract. */
  artifact_contract_version?: string;
}
/** Supported request contract for Kernel Ridge job submission. */
export type IParallelModelKernelRidgeSendRequest = KernelRidgeJobSendRequestModel;
/** Output artifact and storage configuration for Neural Network jobs. */
export interface ParallelModelNeuralNetworkOutputModel {
  /** Name of the resource or output artifact. */
  name: string;
  /** Human-readable description of the resource. */
  description?: string | null;
  /** Storage record classification for the blob or artifact. */
  record_type?: string;
  /** Storage access tier for the blob or artifact. */
  access_tier?: string;
  /** Metadata tags associated with the resource. */
  tags?: Array<string>;
  /** Version identifier of the output artifact contract. */
  artifact_contract_version?: string;
}
/** Supported request contracts for Neural Network job submission. */
export type IParallelModelNeuralNetworkSendRequest = MLPClassifierJobSendRequestModel | BernoulliRBMJobSendRequestModel | MLPRegressorJobSendRequestModel;
/** Request contract for submitting a MLP Classifier job. */
export interface MLPClassifierJobSendRequestModel {
  /** Input data and configuration for the operation. */
  input: MLPClassifierJobSendRequestModel_MLPClassifierInputModel;
  /** Output artifact configuration and storage metadata. */
  output: ParallelModelNeuralNetworkOutputModel;
  /** Requested server-side execution timeout, in seconds. */
  request_timeout_seconds?: number;
}
/** MLP Classifier input configuration supplied in the job request. */
export interface MLPClassifierJobSendRequestModel_MLPClassifierInputModel {
  /** Blob identifier of the training dataset. */
  train_blob_id: string;
  /** Blob identifier of the test dataset. */
  test_blob_id: string;
  /** Algorithm identifier supplied to the worker. */
  classifier_type: string;
  /** Algorithm-specific parameter values supplied to the worker. */
  classifier_params: MLPClassifierJobSendRequestModel_MLPClassifierParamsModel;
  /** Ordered names of input feature columns. */
  feature_columns: Array<string>;
  /** Format of the input dataset file. */
  file_format: string;
  /** Name of the target or label column. */
  target_column: string;
}
/** MLP Classifier params configuration supplied in the job request. */
export interface MLPClassifierJobSendRequestModel_MLPClassifierParamsModel {
  /** Number of neurons in each hidden layer. */
  hidden_layer_sizes: Array<number>;
  /** Optimization solver identifier. */
  solver: string;
  /** Maximum number of algorithm iterations. */
  max_iter: number;
  /** Random seed used to control reproducibility. */
  random_state: number;
}
/** Request contract for submitting a Bernoulli RBM job. */
export interface BernoulliRBMJobSendRequestModel {
  /** Input data and configuration for the operation. */
  input: BernoulliRBMJobSendRequestModel_BernoulliRBMInputModel;
  /** Output artifact configuration and storage metadata. */
  output: ParallelModelNeuralNetworkOutputModel;
  /** Requested server-side execution timeout, in seconds. */
  request_timeout_seconds?: number;
}
/** Bernoulli RBM input configuration supplied in the job request. */
export interface BernoulliRBMJobSendRequestModel_BernoulliRBMInputModel {
  /** Blob identifier of the training dataset. */
  train_blob_id: string;
  /** Blob identifier of the test dataset. */
  test_blob_id: string;
  /** Algorithm identifier supplied to the worker. */
  classifier_type: string;
  /** Algorithm-specific parameter values supplied to the worker. */
  classifier_params: BernoulliRBMJobSendRequestModel_BernoulliRBMParamsModel;
  /** Ordered names of input feature columns. */
  feature_columns: Array<string>;
  /** Format of the input dataset file. */
  file_format: string;
}
/** Bernoulli RBM params configuration supplied in the job request. */
export interface BernoulliRBMJobSendRequestModel_BernoulliRBMParamsModel {
  /** Requested number of components. */
  n_components: number;
  /** Learning-rate value or schedule supported by the algorithm. */
  learning_rate: number;
  /** Number of samples processed in a batch. */
  batch_size: number;
  /** Number of algorithm iterations. */
  n_iter: number;
  /** Random seed used to control reproducibility. */
  random_state: number;
}
/** Request contract for submitting a MLP Regressor job. */
export interface MLPRegressorJobSendRequestModel {
  /** Input data and configuration for the operation. */
  input: MLPRegressorJobSendRequestModel_MLPRegressorInputModel;
  /** Output artifact configuration and storage metadata. */
  output: ParallelModelNeuralNetworkOutputModel;
  /** Requested server-side execution timeout, in seconds. */
  request_timeout_seconds?: number;
}
/** MLP Regressor input configuration supplied in the job request. */
export interface MLPRegressorJobSendRequestModel_MLPRegressorInputModel {
  /** Blob identifier of the training dataset. */
  train_blob_id: string;
  /** Blob identifier of the test dataset. */
  test_blob_id: string;
  /** Algorithm identifier supplied to the worker. */
  classifier_type: string;
  /** Algorithm-specific parameter values supplied to the worker. */
  classifier_params: MLPRegressorJobSendRequestModel_MLPRegressorParamsModel;
  /** Ordered names of input feature columns. */
  feature_columns: Array<string>;
  /** Format of the input dataset file. */
  file_format: string;
  /** Name of the target or label column. */
  target_column: string;
}
/** MLP Regressor params configuration supplied in the job request. */
export interface MLPRegressorJobSendRequestModel_MLPRegressorParamsModel {
  /** Number of neurons in each hidden layer. */
  hidden_layer_sizes: Array<number>;
  /** Optimization solver identifier. */
  solver: string;
  /** Maximum number of algorithm iterations. */
  max_iter: number;
  /** Random seed used to control reproducibility. */
  random_state: number;
}
/** Request contract for submitting a Extra Tree Classifier job. */
export interface ExtraTreeClassifierJobSendRequestModel {
  /** Input data and configuration for the operation. */
  input: ExtraTreeClassifierJobSendRequestModel_ExtraTreeClassifierInputModel;
  /** Output artifact configuration and storage metadata. */
  output: ParallelModelTreeOutputModel;
  /** Requested server-side execution timeout, in seconds. */
  request_timeout_seconds?: number;
}
/** Extra Tree Classifier input configuration supplied in the job request. */
export interface ExtraTreeClassifierJobSendRequestModel_ExtraTreeClassifierInputModel {
  /** Blob identifier of the training dataset. */
  train_blob_id: string;
  /** Blob identifier of the test dataset. */
  test_blob_id: string;
  /** Algorithm identifier supplied to the worker. */
  classifier_type: string;
  /** Algorithm-specific parameter values supplied to the worker. */
  classifier_params: ExtraTreeClassifierJobSendRequestModel_ExtraTreeClassifierParamsModel;
  /** Ordered names of input feature columns. */
  feature_columns: Array<string>;
  /** Format of the input dataset file. */
  file_format: string;
  /** Name of the target or label column. */
  target_column: string;
  /** Tree artifacts value for this contract. */
  tree_artifacts: ExtraTreeClassifierJobSendRequestModel_ExtraTreeClassifierTreeArtifactsModel;
}
/** Extra Tree Classifier params configuration supplied in the job request. */
export interface ExtraTreeClassifierJobSendRequestModel_ExtraTreeClassifierParamsModel {
  /** Criterion used to evaluate candidate splits or model quality. */
  criterion: string;
  /** Strategy used to choose tree splits. */
  splitter: string;
  /** Maximum number or selection rule for features, as accepted by the algorithm. */
  max_features: string;
  /** Random seed used to control reproducibility. */
  random_state: number;
}
/** Extra Tree Classifier tree artifacts configuration supplied in the job request. */
export interface ExtraTreeClassifierJobSendRequestModel_ExtraTreeClassifierTreeArtifactsModel {
  /** Plot max depth value for this contract. */
  plot_max_depth: number;
  /** Text max depth value for this contract. */
  text_max_depth: number;
  /** Dot max depth value for this contract. */
  dot_max_depth: number | null;
  /** Precision value for this contract. */
  precision: number;
  /** Filled value for this contract. */
  filled: boolean;
  /** Rounded value for this contract. */
  rounded: boolean;
  /** Node ids value for this contract. */
  node_ids: boolean;
  /** Proportion value for this contract. */
  proportion: boolean;
  /** Fontsize value for this contract. */
  fontsize: number;
}
/** Supported request contracts for Tree job submission. */
export type IParallelModelTreeSendRequest = ExtraTreeClassifierJobSendRequestModel | DecisionTreeRegressorJobSendRequestModel | ExtraTreeRegressorJobSendRequestModel | DecisionTreeClassifierJobSendRequestModel;
/** Request contract for submitting a Decision Tree Regressor job. */
export interface DecisionTreeRegressorJobSendRequestModel {
  /** Input data and configuration for the operation. */
  input: DecisionTreeRegressorJobSendRequestModel_DecisionTreeRegressorInputModel;
  /** Output artifact configuration and storage metadata. */
  output: ParallelModelTreeOutputModel;
  /** Requested server-side execution timeout, in seconds. */
  request_timeout_seconds?: number;
}
/** Decision Tree Regressor input configuration supplied in the job request. */
export interface DecisionTreeRegressorJobSendRequestModel_DecisionTreeRegressorInputModel {
  /** Blob identifier of the training dataset. */
  train_blob_id: string;
  /** Blob identifier of the test dataset. */
  test_blob_id: string;
  /** Algorithm identifier supplied to the worker. */
  classifier_type: string;
  /** Algorithm-specific parameter values supplied to the worker. */
  classifier_params: DecisionTreeRegressorJobSendRequestModel_DecisionTreeRegressorParamsModel;
  /** Ordered names of input feature columns. */
  feature_columns: Array<string>;
  /** Format of the input dataset file. */
  file_format: string;
  /** Name of the target or label column. */
  target_column: string;
  /** Tree artifacts value for this contract. */
  tree_artifacts: DecisionTreeRegressorJobSendRequestModel_DecisionTreeRegressorTreeArtifactsModel;
}
/** Decision Tree Regressor params configuration supplied in the job request. */
export interface DecisionTreeRegressorJobSendRequestModel_DecisionTreeRegressorParamsModel {
  /** Criterion used to evaluate candidate splits or model quality. */
  criterion: string;
  /** Strategy used to choose tree splits. */
  splitter: string;
  /** Random seed used to control reproducibility. */
  random_state: number;
}
/** Decision Tree Regressor tree artifacts configuration supplied in the job request. */
export interface DecisionTreeRegressorJobSendRequestModel_DecisionTreeRegressorTreeArtifactsModel {
  /** Plot max depth value for this contract. */
  plot_max_depth: number;
  /** Text max depth value for this contract. */
  text_max_depth: number;
  /** Dot max depth value for this contract. */
  dot_max_depth: number | null;
  /** Precision value for this contract. */
  precision: number;
  /** Filled value for this contract. */
  filled: boolean;
  /** Rounded value for this contract. */
  rounded: boolean;
  /** Node ids value for this contract. */
  node_ids: boolean;
  /** Proportion value for this contract. */
  proportion: boolean;
  /** Fontsize value for this contract. */
  fontsize: number;
}
/** Output artifact and storage configuration for Tree jobs. */
export interface ParallelModelTreeOutputModel {
  /** Name of the resource or output artifact. */
  name: string;
  /** Human-readable description of the resource. */
  description?: string | null;
  /** Storage record classification for the blob or artifact. */
  record_type?: string;
  /** Storage access tier for the blob or artifact. */
  access_tier?: string;
  /** Metadata tags associated with the resource. */
  tags?: Array<string>;
  /** Version identifier of the output artifact contract. */
  artifact_contract_version?: string;
}
/** Request contract for submitting a Extra Tree Regressor job. */
export interface ExtraTreeRegressorJobSendRequestModel {
  /** Input data and configuration for the operation. */
  input: ExtraTreeRegressorJobSendRequestModel_ExtraTreeRegressorInputModel;
  /** Output artifact configuration and storage metadata. */
  output: ParallelModelTreeOutputModel;
  /** Requested server-side execution timeout, in seconds. */
  request_timeout_seconds?: number;
}
/** Extra Tree Regressor input configuration supplied in the job request. */
export interface ExtraTreeRegressorJobSendRequestModel_ExtraTreeRegressorInputModel {
  /** Blob identifier of the training dataset. */
  train_blob_id: string;
  /** Blob identifier of the test dataset. */
  test_blob_id: string;
  /** Algorithm identifier supplied to the worker. */
  classifier_type: string;
  /** Algorithm-specific parameter values supplied to the worker. */
  classifier_params: ExtraTreeRegressorJobSendRequestModel_ExtraTreeRegressorParamsModel;
  /** Ordered names of input feature columns. */
  feature_columns: Array<string>;
  /** Format of the input dataset file. */
  file_format: string;
  /** Name of the target or label column. */
  target_column: string;
  /** Tree artifacts value for this contract. */
  tree_artifacts: ExtraTreeRegressorJobSendRequestModel_ExtraTreeRegressorTreeArtifactsModel;
}
/** Extra Tree Regressor params configuration supplied in the job request. */
export interface ExtraTreeRegressorJobSendRequestModel_ExtraTreeRegressorParamsModel {
  /** Criterion used to evaluate candidate splits or model quality. */
  criterion: string;
  /** Strategy used to choose tree splits. */
  splitter: string;
  /** Maximum number or selection rule for features, as accepted by the algorithm. */
  max_features: number;
  /** Random seed used to control reproducibility. */
  random_state: number;
}
/** Extra Tree Regressor tree artifacts configuration supplied in the job request. */
export interface ExtraTreeRegressorJobSendRequestModel_ExtraTreeRegressorTreeArtifactsModel {
  /** Plot max depth value for this contract. */
  plot_max_depth: number;
  /** Text max depth value for this contract. */
  text_max_depth: number;
  /** Dot max depth value for this contract. */
  dot_max_depth: number | null;
  /** Precision value for this contract. */
  precision: number;
  /** Filled value for this contract. */
  filled: boolean;
  /** Rounded value for this contract. */
  rounded: boolean;
  /** Node ids value for this contract. */
  node_ids: boolean;
  /** Proportion value for this contract. */
  proportion: boolean;
  /** Fontsize value for this contract. */
  fontsize: number;
}
/** Request contract for submitting a Decision Tree Classifier job. */
export interface DecisionTreeClassifierJobSendRequestModel {
  /** Input data and configuration for the operation. */
  input: DecisionTreeClassifierJobSendRequestModel_DecisionTreeClassifierInputModel;
  /** Output artifact configuration and storage metadata. */
  output: ParallelModelTreeOutputModel;
  /** Requested server-side execution timeout, in seconds. */
  request_timeout_seconds?: number;
}
/** Decision Tree Classifier input configuration supplied in the job request. */
export interface DecisionTreeClassifierJobSendRequestModel_DecisionTreeClassifierInputModel {
  /** Blob identifier of the training dataset. */
  train_blob_id: string;
  /** Blob identifier of the test dataset. */
  test_blob_id: string;
  /** Algorithm identifier supplied to the worker. */
  classifier_type: string;
  /** Algorithm-specific parameter values supplied to the worker. */
  classifier_params: DecisionTreeClassifierJobSendRequestModel_DecisionTreeClassifierParamsModel;
  /** Ordered names of input feature columns. */
  feature_columns: Array<string>;
  /** Format of the input dataset file. */
  file_format: string;
  /** Name of the target or label column. */
  target_column: string;
  /** Tree artifacts value for this contract. */
  tree_artifacts: DecisionTreeClassifierJobSendRequestModel_DecisionTreeClassifierTreeArtifactsModel;
}
/** Decision Tree Classifier params configuration supplied in the job request. */
export interface DecisionTreeClassifierJobSendRequestModel_DecisionTreeClassifierParamsModel {
  /** Criterion used to evaluate candidate splits or model quality. */
  criterion: string;
  /** Strategy used to choose tree splits. */
  splitter: string;
  /** Random seed used to control reproducibility. */
  random_state: number;
}
/** Decision Tree Classifier tree artifacts configuration supplied in the job request. */
export interface DecisionTreeClassifierJobSendRequestModel_DecisionTreeClassifierTreeArtifactsModel {
  /** Plot max depth value for this contract. */
  plot_max_depth: number;
  /** Text max depth value for this contract. */
  text_max_depth: number;
  /** Dot max depth value for this contract. */
  dot_max_depth: number | null;
  /** Precision value for this contract. */
  precision: number;
  /** Filled value for this contract. */
  filled: boolean;
  /** Rounded value for this contract. */
  rounded: boolean;
  /** Node ids value for this contract. */
  node_ids: boolean;
  /** Proportion value for this contract. */
  proportion: boolean;
  /** Fontsize value for this contract. */
  fontsize: number;
}
/** Request contract for submitting a Predict job. */
export interface PredictJobSendRequestModel {
  /** Identifier of the ParallelModel model that owns the resource. */
  model_id?: string | null;
  /** Identifier used to correlate an inference request. */
  request_id?: string | null;
  /** Input data and configuration for the operation. */
  input: PredictJobSendRequestModel_PredictInputModel;
  /** Requested server-side execution timeout, in seconds. */
  request_timeout_seconds?: number;
}
/** Predict input configuration supplied in the job request. */
export interface PredictJobSendRequestModel_PredictInputModel {
  /** Blob identifier of the trained model. */
  model_blob_id: string;
  /** Optional model file path in the prediction request contract. */
  model_file_path?: string | null;
  /** Values supplied for inference. */
  input_values: Array<Record<string, unknown>>;
  /** Requested prediction, probability, decision-function or transformation operation. */
  inference_type: string;
  /** Ordered names of input feature columns. */
  feature_columns: Array<string>;
  /** Data type identifier supplied to the worker. */
  data_type: string;
  /** Layout identifier describing how inference input is arranged. */
  input_layout?: string;
}
/** Supported request contracts for Predict job submission. */
export type IParallelModelPredictSendRequest = PredictJobSendRequestModel;
/** Supported request contracts for Gaussian Process job submission. */
export type IParallelModelGaussianProcessSendRequest = GaussianProcessRegressorJobSendRequestModel | GaussianProcessClassifierJobSendRequestModel;
/** Request contract for submitting a Gaussian Process Regressor job. */
export interface GaussianProcessRegressorJobSendRequestModel {
  /** Input data and configuration for the operation. */
  input: GaussianProcessRegressorJobSendRequestModel_GaussianProcessRegressorInputModel;
  /** Output artifact configuration and storage metadata. */
  output: ParallelModelGaussianProcessOutputModel;
  /** Requested server-side execution timeout, in seconds. */
  request_timeout_seconds?: number;
}
/** Gaussian Process Regressor input configuration supplied in the job request. */
export interface GaussianProcessRegressorJobSendRequestModel_GaussianProcessRegressorInputModel {
  /** Blob identifier of the training dataset. */
  train_blob_id: string;
  /** Blob identifier of the test dataset. */
  test_blob_id: string;
  /** Algorithm identifier supplied to the worker. */
  classifier_type: string;
  /** Algorithm-specific parameter values supplied to the worker. */
  classifier_params: GaussianProcessRegressorJobSendRequestModel_GaussianProcessRegressorParamsModel;
  /** Ordered names of input feature columns. */
  feature_columns: Array<string>;
  /** Format of the input dataset file. */
  file_format: string;
  /** Name of the target or label column. */
  target_column: string;
  /** Whether graph artifacts are requested. */
  generate_graphs: boolean;
}
/** Gaussian Process Regressor params configuration supplied in the job request. */
export interface GaussianProcessRegressorJobSendRequestModel_GaussianProcessRegressorParamsModel {
  /** Kernel identifier used by the algorithm. */
  kernel: GaussianProcessRegressorJobSendRequestModel_GaussianProcessRegressorKernelModel;
  /** Algorithm-specific regularization or weighting parameter. */
  alpha: number;
  /** Normalize y parameter. */
  normalize_y: boolean;
  /** Random seed used to control reproducibility. */
  random_state: number;
}
/** Gaussian Process Regressor kernel configuration supplied in the job request. */
export interface GaussianProcessRegressorJobSendRequestModel_GaussianProcessRegressorKernelModel {
  /** Name of the resource or output artifact. */
  name: string;
  /** Params value for this contract. */
  params: GaussianProcessRegressorJobSendRequestModel_GaussianProcessRegressorKernelParamsModel;
}
/** Gaussian Process Regressor kernel params configuration supplied in the job request. */
export interface GaussianProcessRegressorJobSendRequestModel_GaussianProcessRegressorKernelParamsModel {
  /** Length scale parameter. */
  length_scale: number;
}
/** Request contract for submitting a Gaussian Process Classifier job. */
export interface GaussianProcessClassifierJobSendRequestModel {
  /** Input data and configuration for the operation. */
  input: GaussianProcessClassifierJobSendRequestModel_GaussianProcessClassifierInputModel;
  /** Output artifact configuration and storage metadata. */
  output: ParallelModelGaussianProcessOutputModel;
  /** Requested server-side execution timeout, in seconds. */
  request_timeout_seconds?: number;
}
/** Gaussian Process Classifier input configuration supplied in the job request. */
export interface GaussianProcessClassifierJobSendRequestModel_GaussianProcessClassifierInputModel {
  /** Blob identifier of the training dataset. */
  train_blob_id: string;
  /** Blob identifier of the test dataset. */
  test_blob_id: string;
  /** Algorithm identifier supplied to the worker. */
  classifier_type: string;
  /** Algorithm-specific parameter values supplied to the worker. */
  classifier_params: GaussianProcessClassifierJobSendRequestModel_GaussianProcessClassifierParamsModel;
  /** Ordered names of input feature columns. */
  feature_columns: Array<string>;
  /** Format of the input dataset file. */
  file_format: string;
  /** Name of the target or label column. */
  target_column: string;
  /** Whether graph artifacts are requested. */
  generate_graphs: boolean;
}
/** Gaussian Process Classifier params configuration supplied in the job request. */
export interface GaussianProcessClassifierJobSendRequestModel_GaussianProcessClassifierParamsModel {
  /** Kernel identifier used by the algorithm. */
  kernel: GaussianProcessClassifierJobSendRequestModel_GaussianProcessClassifierKernelModel;
  /** Maximum iter predict setting. */
  max_iter_predict: number;
  /** Random seed used to control reproducibility. */
  random_state: number;
}
/** Gaussian Process Classifier kernel configuration supplied in the job request. */
export interface GaussianProcessClassifierJobSendRequestModel_GaussianProcessClassifierKernelModel {
  /** Name of the resource or output artifact. */
  name: string;
  /** Params value for this contract. */
  params: GaussianProcessClassifierJobSendRequestModel_GaussianProcessClassifierKernelParamsModel;
}
/** Gaussian Process Classifier kernel params configuration supplied in the job request. */
export interface GaussianProcessClassifierJobSendRequestModel_GaussianProcessClassifierKernelParamsModel {
  /** Length scale parameter. */
  length_scale: number;
}
/** Output artifact and storage configuration for Gaussian Process jobs. */
export interface ParallelModelGaussianProcessOutputModel {
  /** Name of the resource or output artifact. */
  name: string;
  /** Human-readable description of the resource. */
  description?: string | null;
  /** Storage record classification for the blob or artifact. */
  record_type?: string;
  /** Storage access tier for the blob or artifact. */
  access_tier?: string;
  /** Metadata tags associated with the resource. */
  tags?: Array<string>;
  /** Version identifier of the output artifact contract. */
  artifact_contract_version?: string;
}
/** Request contract for submitting a Isotonic Regression job. */
export interface IsotonicRegressionJobSendRequestModel {
  /** Input data and configuration for the operation. */
  input: IsotonicRegressionJobSendRequestModel_IsotonicRegressionInputModel;
  /** Output artifact configuration and storage metadata. */
  output: ParallelModelIsotonicOutputModel;
  /** Requested server-side execution timeout, in seconds. */
  request_timeout_seconds?: number;
}
/** Isotonic Regression input configuration supplied in the job request. */
export interface IsotonicRegressionJobSendRequestModel_IsotonicRegressionInputModel {
  /** Blob identifier of the training dataset. */
  train_blob_id: string;
  /** Blob identifier of the test dataset. */
  test_blob_id: string;
  /** Algorithm identifier supplied to the worker. */
  classifier_type: string;
  /** Algorithm-specific parameter values supplied to the worker. */
  classifier_params: IsotonicRegressionJobSendRequestModel_IsotonicRegressionClassifierParamsModel;
  /** Ordered names of input feature columns. */
  feature_columns: Array<string>;
  /** Format of the input dataset file. */
  file_format: string;
  /** Name of the target or label column. */
  target_column: string;
}
/** Isotonic Regression classifier params configuration supplied in the job request. */
export interface IsotonicRegressionJobSendRequestModel_IsotonicRegressionClassifierParamsModel {
  /** Increasing parameter. */
  increasing?: boolean;
  /** Out of bounds parameter. */
  out_of_bounds: string;
}
/** Supported request contracts for Isotonic job submission. */
export type IParallelModelIsotonicSendRequest = IsotonicRegressionJobSendRequestModel;
/** Output artifact and storage configuration for Isotonic jobs. */
export interface ParallelModelIsotonicOutputModel {
  /** Name of the resource or output artifact. */
  name: string;
  /** Human-readable description of the resource. */
  description?: string | null;
  /** Storage record classification for the blob or artifact. */
  record_type?: string;
  /** Storage access tier for the blob or artifact. */
  access_tier?: string;
  /** Metadata tags associated with the resource. */
  tags?: Array<string>;
  /** Version identifier of the output artifact contract. */
  artifact_contract_version?: string;
}
/** Request contract for submitting a Random Forest Regressor job. */
export interface RandomForestRegressorJobSendRequestModel {
  /** Input data and configuration for the operation. */
  input: RandomForestRegressorJobSendRequestModel_RandomForestRegressorInputModel;
  /** Output artifact configuration and storage metadata. */
  output: ParallelModelEnsembleOutputModel;
  /** Requested server-side execution timeout, in seconds. */
  request_timeout_seconds?: number;
}
/** Random Forest Regressor input configuration supplied in the job request. */
export interface RandomForestRegressorJobSendRequestModel_RandomForestRegressorInputModel {
  /** Blob identifier of the training dataset. */
  train_blob_id: string;
  /** Blob identifier of the test dataset. */
  test_blob_id: string;
  /** Format of the input dataset file. */
  file_format: string;
  /** Data type identifier supplied to the worker. */
  data_type: string;
  /** Ordered names of input feature columns. */
  feature_columns: Array<string>;
  /** Algorithm identifier supplied to the worker. */
  classifier_type: string;
  /** Algorithm-specific parameter values supplied to the worker. */
  classifier_params: RandomForestRegressorJobSendRequestModel_RandomForestRegressorClassifierParamsModel;
  /** Whether graph artifacts are requested. */
  generate_graphs: boolean;
  /** Name of the target or label column. */
  target_column: string;
}
/** Random Forest Regressor classifier params configuration supplied in the job request. */
export interface RandomForestRegressorJobSendRequestModel_RandomForestRegressorClassifierParamsModel {
  /** Number of estimators in the ensemble. */
  n_estimators: number;
  /** Minimum samples leaf setting. */
  min_samples_leaf: number;
}
/** Request contract for submitting a Bagging Classifier job. */
export interface BaggingClassifierJobSendRequestModel {
  /** Input data and configuration for the operation. */
  input: BaggingClassifierJobSendRequestModel_BaggingClassifierInputModel;
  /** Output artifact configuration and storage metadata. */
  output: ParallelModelEnsembleOutputModel;
  /** Requested server-side execution timeout, in seconds. */
  request_timeout_seconds?: number;
}
/** Bagging Classifier input configuration supplied in the job request. */
export interface BaggingClassifierJobSendRequestModel_BaggingClassifierInputModel {
  /** Blob identifier of the training dataset. */
  train_blob_id: string;
  /** Blob identifier of the test dataset. */
  test_blob_id: string;
  /** Format of the input dataset file. */
  file_format: string;
  /** Data type identifier supplied to the worker. */
  data_type: string;
  /** Ordered names of input feature columns. */
  feature_columns: Array<string>;
  /** Algorithm identifier supplied to the worker. */
  classifier_type: string;
  /** Algorithm-specific parameter values supplied to the worker. */
  classifier_params: BaggingClassifierJobSendRequestModel_BaggingClassifierClassifierParamsModel;
  /** Whether graph artifacts are requested. */
  generate_graphs: boolean;
  /** Name of the target or label column. */
  target_column: string;
}
/** Bagging Classifier classifier params configuration supplied in the job request. */
export interface BaggingClassifierJobSendRequestModel_BaggingClassifierClassifierParamsModel {
  /** Number of estimators in the ensemble. */
  n_estimators: number;
  /** Maximum samples setting. */
  max_samples: number;
  /** Estimator parameter. */
  estimator: BaggingClassifierJobSendRequestModel_BaggingClassifierClassifierParamsEstimatorModel;
}
/** Bagging Classifier classifier params estimator configuration supplied in the job request. */
export interface BaggingClassifierJobSendRequestModel_BaggingClassifierClassifierParamsEstimatorModel {
  /** Name of the resource or output artifact. */
  name: string;
  /** Estimator type parameter. */
  estimator_type: string;
  /** Estimator params parameter. */
  estimator_params: BaggingClassifierJobSendRequestModel_BaggingClassifierClassifierParamsEstimatorEstimatorParamsModel;
}
/** Bagging Classifier classifier params estimator estimator params configuration supplied in the job request. */
export interface BaggingClassifierJobSendRequestModel_BaggingClassifierClassifierParamsEstimatorEstimatorParamsModel {
  /** Maximum permitted tree depth. */
  max_depth: number;
}
/** Supported request contracts for Ensemble job submission. */
export type IParallelModelEnsembleSendRequest = RandomForestRegressorJobSendRequestModel | BaggingClassifierJobSendRequestModel | IsolationForestJobSendRequestModel | StackingClassifierJobSendRequestModel | VotingRegressorJobSendRequestModel | StackingRegressorJobSendRequestModel | VotingClassifierJobSendRequestModel | BaggingRegressorJobSendRequestModel | GradientBoostingRegressorJobSendRequestModel | RandomTreesEmbeddingJobSendRequestModel | RandomForestClassifierJobSendRequestModel | AdaBoostRegressorJobSendRequestModel | HistGradientBoostingRegressorJobSendRequestModel | HistGradientBoostingClassifierJobSendRequestModel | ExtraTreesRegressorJobSendRequestModel | GradientBoostingClassifierJobSendRequestModel | AdaBoostClassifierJobSendRequestModel | ExtraTreesClassifierJobSendRequestModel;
/** Request contract for submitting a Isolation Forest job. */
export interface IsolationForestJobSendRequestModel {
  /** Input data and configuration for the operation. */
  input: IsolationForestJobSendRequestModel_IsolationForestInputModel;
  /** Output artifact configuration and storage metadata. */
  output: ParallelModelEnsembleOutputModel;
  /** Requested server-side execution timeout, in seconds. */
  request_timeout_seconds?: number;
}
/** Isolation Forest input configuration supplied in the job request. */
export interface IsolationForestJobSendRequestModel_IsolationForestInputModel {
  /** Blob identifier of the training dataset. */
  train_blob_id: string;
  /** Blob identifier of the test dataset. */
  test_blob_id: string;
  /** Format of the input dataset file. */
  file_format: string;
  /** Data type identifier supplied to the worker. */
  data_type: string;
  /** Ordered names of input feature columns. */
  feature_columns: Array<string>;
  /** Algorithm identifier supplied to the worker. */
  classifier_type: string;
  /** Algorithm-specific parameter values supplied to the worker. */
  classifier_params: IsolationForestJobSendRequestModel_IsolationForestClassifierParamsModel;
  /** Whether graph artifacts are requested. */
  generate_graphs: boolean;
  /** Name of the target or label column. */
  target_column: string;
}
/** Isolation Forest classifier params configuration supplied in the job request. */
export interface IsolationForestJobSendRequestModel_IsolationForestClassifierParamsModel {
  /** Number of estimators in the ensemble. */
  n_estimators: number;
  /** Contamination parameter. */
  contamination: number;
  /** Maximum samples setting. */
  max_samples: number;
}
/** Request contract for submitting a Stacking Classifier job. */
export interface StackingClassifierJobSendRequestModel {
  /** Input data and configuration for the operation. */
  input: StackingClassifierJobSendRequestModel_StackingClassifierInputModel;
  /** Output artifact configuration and storage metadata. */
  output: ParallelModelEnsembleOutputModel;
  /** Requested server-side execution timeout, in seconds. */
  request_timeout_seconds?: number;
}
/** Stacking Classifier input configuration supplied in the job request. */
export interface StackingClassifierJobSendRequestModel_StackingClassifierInputModel {
  /** Blob identifier of the training dataset. */
  train_blob_id: string;
  /** Blob identifier of the test dataset. */
  test_blob_id: string;
  /** Format of the input dataset file. */
  file_format: string;
  /** Data type identifier supplied to the worker. */
  data_type: string;
  /** Ordered names of input feature columns. */
  feature_columns: Array<string>;
  /** Algorithm identifier supplied to the worker. */
  classifier_type: string;
  /** Algorithm-specific parameter values supplied to the worker. */
  classifier_params: StackingClassifierJobSendRequestModel_StackingClassifierClassifierParamsModel;
  /** Whether graph artifacts are requested. */
  generate_graphs: boolean;
  /** Name of the target or label column. */
  target_column: string;
}
/** Stacking Classifier classifier params configuration supplied in the job request. */
export interface StackingClassifierJobSendRequestModel_StackingClassifierClassifierParamsModel {
  /** Estimators parameter. */
  estimators: Array<StackingClassifierJobSendRequestModel_StackingClassifierClassifierParamsEstimatorModel>;
  /** Final estimator parameter. */
  final_estimator: StackingClassifierJobSendRequestModel_StackingClassifierClassifierParamsEstimatorModel;
  /** Cross-validation configuration or number of folds. */
  cv: number;
  /** Passthrough parameter. */
  passthrough: boolean;
}
/** Stacking Classifier classifier params estimator configuration supplied in the job request. */
export interface StackingClassifierJobSendRequestModel_StackingClassifierClassifierParamsEstimatorModel {
  /** Name of the resource or output artifact. */
  name: string;
  /** Estimator type parameter. */
  estimator_type: string;
  /** Estimator params parameter. */
  estimator_params: StackingClassifierJobSendRequestModel_StackingClassifierClassifierParamsEstimatorParamsModel;
}
/** Stacking Classifier classifier params estimator params configuration supplied in the job request. */
export interface StackingClassifierJobSendRequestModel_StackingClassifierClassifierParamsEstimatorParamsModel {
  /** Maximum permitted tree depth. */
  max_depth?: number | null;
}
/** Request contract for submitting a Voting Regressor job. */
export interface VotingRegressorJobSendRequestModel {
  /** Input data and configuration for the operation. */
  input: VotingRegressorJobSendRequestModel_VotingRegressorInputModel;
  /** Output artifact configuration and storage metadata. */
  output: ParallelModelEnsembleOutputModel;
  /** Requested server-side execution timeout, in seconds. */
  request_timeout_seconds?: number;
}
/** Voting Regressor input configuration supplied in the job request. */
export interface VotingRegressorJobSendRequestModel_VotingRegressorInputModel {
  /** Blob identifier of the training dataset. */
  train_blob_id: string;
  /** Blob identifier of the test dataset. */
  test_blob_id: string;
  /** Format of the input dataset file. */
  file_format: string;
  /** Data type identifier supplied to the worker. */
  data_type: string;
  /** Ordered names of input feature columns. */
  feature_columns: Array<string>;
  /** Algorithm identifier supplied to the worker. */
  classifier_type: string;
  /** Algorithm-specific parameter values supplied to the worker. */
  classifier_params: VotingRegressorJobSendRequestModel_VotingRegressorClassifierParamsModel;
  /** Whether graph artifacts are requested. */
  generate_graphs: boolean;
  /** Name of the target or label column. */
  target_column: string;
}
/** Voting Regressor classifier params configuration supplied in the job request. */
export interface VotingRegressorJobSendRequestModel_VotingRegressorClassifierParamsModel {
  /** Estimators parameter. */
  estimators: Array<VotingRegressorJobSendRequestModel_VotingRegressorClassifierParamsEstimatorModel>;
  /** Weighting strategy or weights used by the estimator. */
  weights: Array<number>;
}
/** Voting Regressor classifier params estimator configuration supplied in the job request. */
export interface VotingRegressorJobSendRequestModel_VotingRegressorClassifierParamsEstimatorModel {
  /** Name of the resource or output artifact. */
  name: string;
  /** Estimator type parameter. */
  estimator_type: string;
  /** Estimator params parameter. */
  estimator_params: VotingRegressorJobSendRequestModel_VotingRegressorClassifierParamsEstimatorParamsModel;
}
/** Voting Regressor classifier params estimator params configuration supplied in the job request. */
export interface VotingRegressorJobSendRequestModel_VotingRegressorClassifierParamsEstimatorParamsModel {
  /** Algorithm-specific regularization or weighting parameter. */
  alpha?: number | null;
  /** Number of estimators in the ensemble. */
  n_estimators?: number | null;
  /** Maximum permitted tree depth. */
  max_depth?: number | null;
}
/** Request contract for submitting a Stacking Regressor job. */
export interface StackingRegressorJobSendRequestModel {
  /** Input data and configuration for the operation. */
  input: StackingRegressorJobSendRequestModel_StackingRegressorInputModel;
  /** Output artifact configuration and storage metadata. */
  output: ParallelModelEnsembleOutputModel;
  /** Requested server-side execution timeout, in seconds. */
  request_timeout_seconds?: number;
}
/** Stacking Regressor input configuration supplied in the job request. */
export interface StackingRegressorJobSendRequestModel_StackingRegressorInputModel {
  /** Blob identifier of the training dataset. */
  train_blob_id: string;
  /** Blob identifier of the test dataset. */
  test_blob_id: string;
  /** Format of the input dataset file. */
  file_format: string;
  /** Data type identifier supplied to the worker. */
  data_type: string;
  /** Ordered names of input feature columns. */
  feature_columns: Array<string>;
  /** Algorithm identifier supplied to the worker. */
  classifier_type: string;
  /** Algorithm-specific parameter values supplied to the worker. */
  classifier_params: StackingRegressorJobSendRequestModel_StackingRegressorClassifierParamsModel;
  /** Whether graph artifacts are requested. */
  generate_graphs: boolean;
  /** Name of the target or label column. */
  target_column: string;
}
/** Stacking Regressor classifier params configuration supplied in the job request. */
export interface StackingRegressorJobSendRequestModel_StackingRegressorClassifierParamsModel {
  /** Estimators parameter. */
  estimators: Array<StackingRegressorJobSendRequestModel_StackingRegressorClassifierParamsEstimatorModel>;
  /** Final estimator parameter. */
  final_estimator: StackingRegressorJobSendRequestModel_StackingRegressorClassifierParamsEstimatorModel;
  /** Cross-validation configuration or number of folds. */
  cv: number;
  /** Passthrough parameter. */
  passthrough: boolean;
}
/** Stacking Regressor classifier params estimator configuration supplied in the job request. */
export interface StackingRegressorJobSendRequestModel_StackingRegressorClassifierParamsEstimatorModel {
  /** Name of the resource or output artifact. */
  name: string;
  /** Estimator type parameter. */
  estimator_type: string;
  /** Estimator params parameter. */
  estimator_params: StackingRegressorJobSendRequestModel_StackingRegressorClassifierParamsEstimatorParamsModel;
}
/** Stacking Regressor classifier params estimator params configuration supplied in the job request. */
export interface StackingRegressorJobSendRequestModel_StackingRegressorClassifierParamsEstimatorParamsModel {
  /** Maximum permitted tree depth. */
  max_depth?: number | null;
  /** Algorithm-specific regularization or weighting parameter. */
  alpha?: number | null;
}
/** Request contract for submitting a Voting Classifier job. */
export interface VotingClassifierJobSendRequestModel {
  /** Input data and configuration for the operation. */
  input: VotingClassifierJobSendRequestModel_VotingClassifierInputModel;
  /** Output artifact configuration and storage metadata. */
  output: ParallelModelEnsembleOutputModel;
  /** Requested server-side execution timeout, in seconds. */
  request_timeout_seconds?: number;
}
/** Voting Classifier input configuration supplied in the job request. */
export interface VotingClassifierJobSendRequestModel_VotingClassifierInputModel {
  /** Blob identifier of the training dataset. */
  train_blob_id: string;
  /** Blob identifier of the test dataset. */
  test_blob_id: string;
  /** Format of the input dataset file. */
  file_format: string;
  /** Data type identifier supplied to the worker. */
  data_type: string;
  /** Ordered names of input feature columns. */
  feature_columns: Array<string>;
  /** Algorithm identifier supplied to the worker. */
  classifier_type: string;
  /** Algorithm-specific parameter values supplied to the worker. */
  classifier_params: VotingClassifierJobSendRequestModel_VotingClassifierClassifierParamsModel;
  /** Whether graph artifacts are requested. */
  generate_graphs: boolean;
  /** Name of the target or label column. */
  target_column: string;
}
/** Voting Classifier classifier params configuration supplied in the job request. */
export interface VotingClassifierJobSendRequestModel_VotingClassifierClassifierParamsModel {
  /** Estimators parameter. */
  estimators: Array<VotingClassifierJobSendRequestModel_VotingClassifierClassifierParamsEstimatorModel>;
  /** Voting parameter. */
  voting: string;
  /** Weighting strategy or weights used by the estimator. */
  weights: Array<number>;
}
/** Voting Classifier classifier params estimator configuration supplied in the job request. */
export interface VotingClassifierJobSendRequestModel_VotingClassifierClassifierParamsEstimatorModel {
  /** Name of the resource or output artifact. */
  name: string;
  /** Estimator type parameter. */
  estimator_type: string;
  /** Estimator params parameter. */
  estimator_params: VotingClassifierJobSendRequestModel_VotingClassifierClassifierParamsEstimatorParamsModel;
}
/** Voting Classifier classifier params estimator params configuration supplied in the job request. */
export interface VotingClassifierJobSendRequestModel_VotingClassifierClassifierParamsEstimatorParamsModel {
  /** Number of estimators in the ensemble. */
  n_estimators?: number | null;
  /** Maximum permitted tree depth. */
  max_depth?: number | null;
}
/** Request contract for submitting a Bagging Regressor job. */
export interface BaggingRegressorJobSendRequestModel {
  /** Input data and configuration for the operation. */
  input: BaggingRegressorJobSendRequestModel_BaggingRegressorInputModel;
  /** Output artifact configuration and storage metadata. */
  output: ParallelModelEnsembleOutputModel;
  /** Requested server-side execution timeout, in seconds. */
  request_timeout_seconds?: number;
}
/** Bagging Regressor input configuration supplied in the job request. */
export interface BaggingRegressorJobSendRequestModel_BaggingRegressorInputModel {
  /** Blob identifier of the training dataset. */
  train_blob_id: string;
  /** Blob identifier of the test dataset. */
  test_blob_id: string;
  /** Format of the input dataset file. */
  file_format: string;
  /** Data type identifier supplied to the worker. */
  data_type: string;
  /** Ordered names of input feature columns. */
  feature_columns: Array<string>;
  /** Algorithm identifier supplied to the worker. */
  classifier_type: string;
  /** Algorithm-specific parameter values supplied to the worker. */
  classifier_params: BaggingRegressorJobSendRequestModel_BaggingRegressorClassifierParamsModel;
  /** Whether graph artifacts are requested. */
  generate_graphs: boolean;
  /** Name of the target or label column. */
  target_column: string;
}
/** Bagging Regressor classifier params configuration supplied in the job request. */
export interface BaggingRegressorJobSendRequestModel_BaggingRegressorClassifierParamsModel {
  /** Number of estimators in the ensemble. */
  n_estimators: number;
  /** Maximum samples setting. */
  max_samples: number;
  /** Estimator parameter. */
  estimator: BaggingRegressorJobSendRequestModel_BaggingRegressorClassifierParamsEstimatorModel;
}
/** Bagging Regressor classifier params estimator configuration supplied in the job request. */
export interface BaggingRegressorJobSendRequestModel_BaggingRegressorClassifierParamsEstimatorModel {
  /** Name of the resource or output artifact. */
  name: string;
  /** Estimator type parameter. */
  estimator_type: string;
  /** Estimator params parameter. */
  estimator_params: BaggingRegressorJobSendRequestModel_BaggingRegressorClassifierParamsEstimatorEstimatorParamsModel;
}
/** Bagging Regressor classifier params estimator estimator params configuration supplied in the job request. */
export interface BaggingRegressorJobSendRequestModel_BaggingRegressorClassifierParamsEstimatorEstimatorParamsModel {
  /** Maximum permitted tree depth. */
  max_depth: number;
}
/** Request contract for submitting a Gradient Boosting Regressor job. */
export interface GradientBoostingRegressorJobSendRequestModel {
  /** Input data and configuration for the operation. */
  input: GradientBoostingRegressorJobSendRequestModel_GradientBoostingRegressorInputModel;
  /** Output artifact configuration and storage metadata. */
  output: ParallelModelEnsembleOutputModel;
  /** Requested server-side execution timeout, in seconds. */
  request_timeout_seconds?: number;
}
/** Gradient Boosting Regressor input configuration supplied in the job request. */
export interface GradientBoostingRegressorJobSendRequestModel_GradientBoostingRegressorInputModel {
  /** Blob identifier of the training dataset. */
  train_blob_id: string;
  /** Blob identifier of the test dataset. */
  test_blob_id: string;
  /** Format of the input dataset file. */
  file_format: string;
  /** Data type identifier supplied to the worker. */
  data_type: string;
  /** Ordered names of input feature columns. */
  feature_columns: Array<string>;
  /** Algorithm identifier supplied to the worker. */
  classifier_type: string;
  /** Algorithm-specific parameter values supplied to the worker. */
  classifier_params: GradientBoostingRegressorJobSendRequestModel_GradientBoostingRegressorClassifierParamsModel;
  /** Whether graph artifacts are requested. */
  generate_graphs: boolean;
  /** Name of the target or label column. */
  target_column: string;
}
/** Gradient Boosting Regressor classifier params configuration supplied in the job request. */
export interface GradientBoostingRegressorJobSendRequestModel_GradientBoostingRegressorClassifierParamsModel {
  /** Number of estimators in the ensemble. */
  n_estimators: number;
  /** Learning-rate value or schedule supported by the algorithm. */
  learning_rate: number;
  /** Maximum permitted tree depth. */
  max_depth: number;
  /** Subsample parameter. */
  subsample: number;
}
/** Output artifact and storage configuration for Ensemble jobs. */
export interface ParallelModelEnsembleOutputModel {
  /** Name of the resource or output artifact. */
  name: string;
  /** Human-readable description of the resource. */
  description?: string | null;
  /** Storage record classification for the blob or artifact. */
  record_type?: string;
  /** Storage access tier for the blob or artifact. */
  access_tier?: string;
  /** Metadata tags associated with the resource. */
  tags?: Array<string>;
  /** Version identifier of the output artifact contract. */
  artifact_contract_version?: string;
}
/** Request contract for submitting a Random Trees Embedding job. */
export interface RandomTreesEmbeddingJobSendRequestModel {
  /** Input data and configuration for the operation. */
  input: RandomTreesEmbeddingJobSendRequestModel_RandomTreesEmbeddingInputModel;
  /** Output artifact configuration and storage metadata. */
  output: ParallelModelEnsembleOutputModel;
  /** Requested server-side execution timeout, in seconds. */
  request_timeout_seconds?: number;
}
/** Random Trees Embedding input configuration supplied in the job request. */
export interface RandomTreesEmbeddingJobSendRequestModel_RandomTreesEmbeddingInputModel {
  /** Blob identifier of the training dataset. */
  train_blob_id: string;
  /** Blob identifier of the test dataset. */
  test_blob_id: string;
  /** Format of the input dataset file. */
  file_format: string;
  /** Data type identifier supplied to the worker. */
  data_type: string;
  /** Ordered names of input feature columns. */
  feature_columns: Array<string>;
  /** Algorithm identifier supplied to the worker. */
  classifier_type: string;
  /** Algorithm-specific parameter values supplied to the worker. */
  classifier_params: RandomTreesEmbeddingJobSendRequestModel_RandomTreesEmbeddingClassifierParamsModel;
  /** Whether graph artifacts are requested. */
  generate_graphs: boolean;
}
/** Random Trees Embedding classifier params configuration supplied in the job request. */
export interface RandomTreesEmbeddingJobSendRequestModel_RandomTreesEmbeddingClassifierParamsModel {
  /** Number of estimators in the ensemble. */
  n_estimators: number;
  /** Maximum permitted tree depth. */
  max_depth: number;
  /** Sparse output parameter. */
  sparse_output: boolean;
}
/** Request contract for submitting a Random Forest Classifier job. */
export interface RandomForestClassifierJobSendRequestModel {
  /** Input data and configuration for the operation. */
  input: RandomForestClassifierJobSendRequestModel_RandomForestClassifierInputModel;
  /** Output artifact configuration and storage metadata. */
  output: ParallelModelEnsembleOutputModel;
  /** Requested server-side execution timeout, in seconds. */
  request_timeout_seconds?: number;
}
/** Random Forest Classifier input configuration supplied in the job request. */
export interface RandomForestClassifierJobSendRequestModel_RandomForestClassifierInputModel {
  /** Blob identifier of the training dataset. */
  train_blob_id: string;
  /** Blob identifier of the test dataset. */
  test_blob_id: string;
  /** Format of the input dataset file. */
  file_format: string;
  /** Data type identifier supplied to the worker. */
  data_type: string;
  /** Ordered names of input feature columns. */
  feature_columns: Array<string>;
  /** Algorithm identifier supplied to the worker. */
  classifier_type: string;
  /** Algorithm-specific parameter values supplied to the worker. */
  classifier_params: RandomForestClassifierJobSendRequestModel_RandomForestClassifierClassifierParamsModel;
  /** Whether graph artifacts are requested. */
  generate_graphs: boolean;
  /** Name of the target or label column. */
  target_column: string;
  /** Sample weight column value for this contract. */
  sample_weight_column: string;
}
/** Random Forest Classifier classifier params configuration supplied in the job request. */
export interface RandomForestClassifierJobSendRequestModel_RandomForestClassifierClassifierParamsModel {
  /** Number of estimators in the ensemble. */
  n_estimators: number;
  /** Minimum samples leaf setting. */
  min_samples_leaf: number;
}
/** Request contract for submitting a Ada Boost Regressor job. */
export interface AdaBoostRegressorJobSendRequestModel {
  /** Input data and configuration for the operation. */
  input: AdaBoostRegressorJobSendRequestModel_AdaBoostRegressorInputModel;
  /** Output artifact configuration and storage metadata. */
  output: ParallelModelEnsembleOutputModel;
  /** Requested server-side execution timeout, in seconds. */
  request_timeout_seconds?: number;
}
/** Ada Boost Regressor input configuration supplied in the job request. */
export interface AdaBoostRegressorJobSendRequestModel_AdaBoostRegressorInputModel {
  /** Blob identifier of the training dataset. */
  train_blob_id: string;
  /** Blob identifier of the test dataset. */
  test_blob_id: string;
  /** Format of the input dataset file. */
  file_format: string;
  /** Data type identifier supplied to the worker. */
  data_type: string;
  /** Ordered names of input feature columns. */
  feature_columns: Array<string>;
  /** Algorithm identifier supplied to the worker. */
  classifier_type: string;
  /** Algorithm-specific parameter values supplied to the worker. */
  classifier_params: AdaBoostRegressorJobSendRequestModel_AdaBoostRegressorClassifierParamsModel;
  /** Whether graph artifacts are requested. */
  generate_graphs: boolean;
  /** Name of the target or label column. */
  target_column: string;
}
/** Ada Boost Regressor classifier params configuration supplied in the job request. */
export interface AdaBoostRegressorJobSendRequestModel_AdaBoostRegressorClassifierParamsModel {
  /** Number of estimators in the ensemble. */
  n_estimators: number;
  /** Learning-rate value or schedule supported by the algorithm. */
  learning_rate: number;
  /** Estimator parameter. */
  estimator: AdaBoostRegressorJobSendRequestModel_AdaBoostRegressorClassifierParamsEstimatorModel;
}
/** Ada Boost Regressor classifier params estimator configuration supplied in the job request. */
export interface AdaBoostRegressorJobSendRequestModel_AdaBoostRegressorClassifierParamsEstimatorModel {
  /** Name of the resource or output artifact. */
  name: string;
  /** Estimator type parameter. */
  estimator_type: string;
  /** Estimator params parameter. */
  estimator_params: AdaBoostRegressorJobSendRequestModel_AdaBoostRegressorClassifierParamsEstimatorEstimatorParamsModel;
}
/** Ada Boost Regressor classifier params estimator estimator params configuration supplied in the job request. */
export interface AdaBoostRegressorJobSendRequestModel_AdaBoostRegressorClassifierParamsEstimatorEstimatorParamsModel {
  /** Maximum permitted tree depth. */
  max_depth: number;
}
/** Request contract for submitting a Hist Gradient Boosting Regressor job. */
export interface HistGradientBoostingRegressorJobSendRequestModel {
  /** Input data and configuration for the operation. */
  input: HistGradientBoostingRegressorJobSendRequestModel_HistGradientBoostingRegressorInputModel;
  /** Output artifact configuration and storage metadata. */
  output: ParallelModelEnsembleOutputModel;
  /** Requested server-side execution timeout, in seconds. */
  request_timeout_seconds?: number;
}
/** Hist Gradient Boosting Regressor input configuration supplied in the job request. */
export interface HistGradientBoostingRegressorJobSendRequestModel_HistGradientBoostingRegressorInputModel {
  /** Blob identifier of the training dataset. */
  train_blob_id: string;
  /** Blob identifier of the test dataset. */
  test_blob_id: string;
  /** Format of the input dataset file. */
  file_format: string;
  /** Data type identifier supplied to the worker. */
  data_type: string;
  /** Ordered names of input feature columns. */
  feature_columns: Array<string>;
  /** Algorithm identifier supplied to the worker. */
  classifier_type: string;
  /** Algorithm-specific parameter values supplied to the worker. */
  classifier_params: HistGradientBoostingRegressorJobSendRequestModel_HistGradientBoostingRegressorClassifierParamsModel;
  /** Whether graph artifacts are requested. */
  generate_graphs: boolean;
  /** Name of the target or label column. */
  target_column: string;
}
/** Hist Gradient Boosting Regressor classifier params configuration supplied in the job request. */
export interface HistGradientBoostingRegressorJobSendRequestModel_HistGradientBoostingRegressorClassifierParamsModel {
  /** Maximum number of algorithm iterations. */
  max_iter: number;
  /** Learning-rate value or schedule supported by the algorithm. */
  learning_rate: number;
  /** Maximum leaf nodes setting. */
  max_leaf_nodes: number;
  /** Maximum bins setting. */
  max_bins: number;
  /** Early stopping parameter. */
  early_stopping: boolean;
}
/** Request contract for submitting a Hist Gradient Boosting Classifier job. */
export interface HistGradientBoostingClassifierJobSendRequestModel {
  /** Input data and configuration for the operation. */
  input: HistGradientBoostingClassifierJobSendRequestModel_HistGradientBoostingClassifierInputModel;
  /** Output artifact configuration and storage metadata. */
  output: ParallelModelEnsembleOutputModel;
  /** Requested server-side execution timeout, in seconds. */
  request_timeout_seconds?: number;
}
/** Hist Gradient Boosting Classifier input configuration supplied in the job request. */
export interface HistGradientBoostingClassifierJobSendRequestModel_HistGradientBoostingClassifierInputModel {
  /** Blob identifier of the training dataset. */
  train_blob_id: string;
  /** Blob identifier of the test dataset. */
  test_blob_id: string;
  /** Format of the input dataset file. */
  file_format: string;
  /** Data type identifier supplied to the worker. */
  data_type: string;
  /** Ordered names of input feature columns. */
  feature_columns: Array<string>;
  /** Algorithm identifier supplied to the worker. */
  classifier_type: string;
  /** Algorithm-specific parameter values supplied to the worker. */
  classifier_params: HistGradientBoostingClassifierJobSendRequestModel_HistGradientBoostingClassifierClassifierParamsModel;
  /** Whether graph artifacts are requested. */
  generate_graphs: boolean;
  /** Name of the target or label column. */
  target_column: string;
}
/** Hist Gradient Boosting Classifier classifier params configuration supplied in the job request. */
export interface HistGradientBoostingClassifierJobSendRequestModel_HistGradientBoostingClassifierClassifierParamsModel {
  /** Maximum number of algorithm iterations. */
  max_iter: number;
  /** Learning-rate value or schedule supported by the algorithm. */
  learning_rate: number;
  /** Maximum leaf nodes setting. */
  max_leaf_nodes: number;
  /** Maximum bins setting. */
  max_bins: number;
  /** Early stopping parameter. */
  early_stopping: boolean;
}
/** Request contract for submitting a Extra Trees Regressor job. */
export interface ExtraTreesRegressorJobSendRequestModel {
  /** Input data and configuration for the operation. */
  input: ExtraTreesRegressorJobSendRequestModel_ExtraTreesRegressorInputModel;
  /** Output artifact configuration and storage metadata. */
  output: ParallelModelEnsembleOutputModel;
  /** Requested server-side execution timeout, in seconds. */
  request_timeout_seconds?: number;
}
/** Extra Trees Regressor input configuration supplied in the job request. */
export interface ExtraTreesRegressorJobSendRequestModel_ExtraTreesRegressorInputModel {
  /** Blob identifier of the training dataset. */
  train_blob_id: string;
  /** Blob identifier of the test dataset. */
  test_blob_id: string;
  /** Format of the input dataset file. */
  file_format: string;
  /** Data type identifier supplied to the worker. */
  data_type: string;
  /** Ordered names of input feature columns. */
  feature_columns: Array<string>;
  /** Algorithm identifier supplied to the worker. */
  classifier_type: string;
  /** Algorithm-specific parameter values supplied to the worker. */
  classifier_params: ExtraTreesRegressorJobSendRequestModel_ExtraTreesRegressorClassifierParamsModel;
  /** Whether graph artifacts are requested. */
  generate_graphs: boolean;
  /** Name of the target or label column. */
  target_column: string;
}
/** Extra Trees Regressor classifier params configuration supplied in the job request. */
export interface ExtraTreesRegressorJobSendRequestModel_ExtraTreesRegressorClassifierParamsModel {
  /** Number of estimators in the ensemble. */
  n_estimators: number;
  /** Maximum permitted tree depth. */
  max_depth: number;
  /** Minimum samples leaf setting. */
  min_samples_leaf: number;
}
/** Request contract for submitting a Gradient Boosting Classifier job. */
export interface GradientBoostingClassifierJobSendRequestModel {
  /** Input data and configuration for the operation. */
  input: GradientBoostingClassifierJobSendRequestModel_GradientBoostingClassifierInputModel;
  /** Output artifact configuration and storage metadata. */
  output: ParallelModelEnsembleOutputModel;
  /** Requested server-side execution timeout, in seconds. */
  request_timeout_seconds?: number;
}
/** Gradient Boosting Classifier input configuration supplied in the job request. */
export interface GradientBoostingClassifierJobSendRequestModel_GradientBoostingClassifierInputModel {
  /** Blob identifier of the training dataset. */
  train_blob_id: string;
  /** Blob identifier of the test dataset. */
  test_blob_id: string;
  /** Format of the input dataset file. */
  file_format: string;
  /** Data type identifier supplied to the worker. */
  data_type: string;
  /** Ordered names of input feature columns. */
  feature_columns: Array<string>;
  /** Algorithm identifier supplied to the worker. */
  classifier_type: string;
  /** Algorithm-specific parameter values supplied to the worker. */
  classifier_params: GradientBoostingClassifierJobSendRequestModel_GradientBoostingClassifierClassifierParamsModel;
  /** Whether graph artifacts are requested. */
  generate_graphs: boolean;
  /** Name of the target or label column. */
  target_column: string;
}
/** Gradient Boosting Classifier classifier params configuration supplied in the job request. */
export interface GradientBoostingClassifierJobSendRequestModel_GradientBoostingClassifierClassifierParamsModel {
  /** Number of estimators in the ensemble. */
  n_estimators: number;
  /** Learning-rate value or schedule supported by the algorithm. */
  learning_rate: number;
  /** Maximum permitted tree depth. */
  max_depth: number;
  /** Subsample parameter. */
  subsample: number;
}
/** Request contract for submitting a Ada Boost Classifier job. */
export interface AdaBoostClassifierJobSendRequestModel {
  /** Input data and configuration for the operation. */
  input: AdaBoostClassifierJobSendRequestModel_AdaBoostClassifierInputModel;
  /** Output artifact configuration and storage metadata. */
  output: ParallelModelEnsembleOutputModel;
  /** Requested server-side execution timeout, in seconds. */
  request_timeout_seconds?: number;
}
/** Ada Boost Classifier input configuration supplied in the job request. */
export interface AdaBoostClassifierJobSendRequestModel_AdaBoostClassifierInputModel {
  /** Blob identifier of the training dataset. */
  train_blob_id: string;
  /** Blob identifier of the test dataset. */
  test_blob_id: string;
  /** Format of the input dataset file. */
  file_format: string;
  /** Data type identifier supplied to the worker. */
  data_type: string;
  /** Ordered names of input feature columns. */
  feature_columns: Array<string>;
  /** Algorithm identifier supplied to the worker. */
  classifier_type: string;
  /** Algorithm-specific parameter values supplied to the worker. */
  classifier_params: AdaBoostClassifierJobSendRequestModel_AdaBoostClassifierClassifierParamsModel;
  /** Whether graph artifacts are requested. */
  generate_graphs: boolean;
  /** Name of the target or label column. */
  target_column: string;
}
/** Ada Boost Classifier classifier params configuration supplied in the job request. */
export interface AdaBoostClassifierJobSendRequestModel_AdaBoostClassifierClassifierParamsModel {
  /** Number of estimators in the ensemble. */
  n_estimators: number;
  /** Learning-rate value or schedule supported by the algorithm. */
  learning_rate: number;
  /** Estimator parameter. */
  estimator: AdaBoostClassifierJobSendRequestModel_AdaBoostClassifierClassifierParamsEstimatorModel;
}
/** Ada Boost Classifier classifier params estimator configuration supplied in the job request. */
export interface AdaBoostClassifierJobSendRequestModel_AdaBoostClassifierClassifierParamsEstimatorModel {
  /** Name of the resource or output artifact. */
  name: string;
  /** Estimator type parameter. */
  estimator_type: string;
  /** Estimator params parameter. */
  estimator_params: AdaBoostClassifierJobSendRequestModel_AdaBoostClassifierClassifierParamsEstimatorEstimatorParamsModel;
}
/** Ada Boost Classifier classifier params estimator estimator params configuration supplied in the job request. */
export interface AdaBoostClassifierJobSendRequestModel_AdaBoostClassifierClassifierParamsEstimatorEstimatorParamsModel {
  /** Maximum permitted tree depth. */
  max_depth: number;
}
/** Request contract for submitting a Extra Trees Classifier job. */
export interface ExtraTreesClassifierJobSendRequestModel {
  /** Input data and configuration for the operation. */
  input: ExtraTreesClassifierJobSendRequestModel_ExtraTreesClassifierInputModel;
  /** Output artifact configuration and storage metadata. */
  output: ParallelModelEnsembleOutputModel;
  /** Requested server-side execution timeout, in seconds. */
  request_timeout_seconds?: number;
}
/** Extra Trees Classifier input configuration supplied in the job request. */
export interface ExtraTreesClassifierJobSendRequestModel_ExtraTreesClassifierInputModel {
  /** Blob identifier of the training dataset. */
  train_blob_id: string;
  /** Blob identifier of the test dataset. */
  test_blob_id: string;
  /** Format of the input dataset file. */
  file_format: string;
  /** Data type identifier supplied to the worker. */
  data_type: string;
  /** Ordered names of input feature columns. */
  feature_columns: Array<string>;
  /** Algorithm identifier supplied to the worker. */
  classifier_type: string;
  /** Algorithm-specific parameter values supplied to the worker. */
  classifier_params: ExtraTreesClassifierJobSendRequestModel_ExtraTreesClassifierClassifierParamsModel;
  /** Whether graph artifacts are requested. */
  generate_graphs: boolean;
  /** Name of the target or label column. */
  target_column: string;
}
/** Extra Trees Classifier classifier params configuration supplied in the job request. */
export interface ExtraTreesClassifierJobSendRequestModel_ExtraTreesClassifierClassifierParamsModel {
  /** Number of estimators in the ensemble. */
  n_estimators: number;
  /** Maximum permitted tree depth. */
  max_depth: number;
  /** Minimum samples leaf setting. */
  min_samples_leaf: number;
}
/** Request contract for submitting a Bernoulli NB job. */
export interface BernoulliNBJobSendRequestModel {
  /** Input data and configuration for the operation. */
  input: BernoulliNBJobSendRequestModel_BernoulliNBInputModel;
  /** Output artifact configuration and storage metadata. */
  output: ParallelModelNaiveBayesOutputModel;
  /** Requested server-side execution timeout, in seconds. */
  request_timeout_seconds?: number;
}
/** Bernoulli NB input configuration supplied in the job request. */
export interface BernoulliNBJobSendRequestModel_BernoulliNBInputModel {
  /** Blob identifier of the training dataset. */
  train_blob_id: string;
  /** Blob identifier of the test dataset. */
  test_blob_id: string;
  /** Name of the target or label column. */
  target_column: string;
  /** Algorithm identifier supplied to the worker. */
  classifier_type: string;
  /** Algorithm-specific parameter values supplied to the worker. */
  classifier_params: BernoulliNBJobSendRequestModel_BernoulliNBParamsModel;
  /** Ordered names of input feature columns. */
  feature_columns: Array<string>;
  /** Format of the input dataset file. */
  file_format: string;
}
/** Bernoulli NB params configuration supplied in the job request. */
export interface BernoulliNBJobSendRequestModel_BernoulliNBParamsModel {
  /** Algorithm-specific regularization or weighting parameter. */
  alpha: number;
  /** Binarize parameter. */
  binarize: number;
}
/** Request contract for submitting a Complement NB job. */
export interface ComplementNBJobSendRequestModel {
  /** Input data and configuration for the operation. */
  input: ComplementNBJobSendRequestModel_ComplementNBInputModel;
  /** Output artifact configuration and storage metadata. */
  output: ParallelModelNaiveBayesOutputModel;
  /** Requested server-side execution timeout, in seconds. */
  request_timeout_seconds?: number;
}
/** Complement NB input configuration supplied in the job request. */
export interface ComplementNBJobSendRequestModel_ComplementNBInputModel {
  /** Blob identifier of the training dataset. */
  train_blob_id: string;
  /** Blob identifier of the test dataset. */
  test_blob_id: string;
  /** Name of the target or label column. */
  target_column: string;
  /** Algorithm identifier supplied to the worker. */
  classifier_type: string;
  /** Algorithm-specific parameter values supplied to the worker. */
  classifier_params: ComplementNBJobSendRequestModel_ComplementNBParamsModel;
  /** Ordered names of input feature columns. */
  feature_columns: Array<string>;
  /** Format of the input dataset file. */
  file_format: string;
}
/** Complement NB params configuration supplied in the job request. */
export interface ComplementNBJobSendRequestModel_ComplementNBParamsModel {
  /** Algorithm-specific regularization or weighting parameter. */
  alpha: number;
  /** Norm parameter. */
  norm: boolean;
}
/** Request contract for submitting a Multinomial NB job. */
export interface MultinomialNBJobSendRequestModel {
  /** Input data and configuration for the operation. */
  input: MultinomialNBJobSendRequestModel_MultinomialNBInputModel;
  /** Output artifact configuration and storage metadata. */
  output: ParallelModelNaiveBayesOutputModel;
  /** Requested server-side execution timeout, in seconds. */
  request_timeout_seconds?: number;
}
/** Multinomial NB input configuration supplied in the job request. */
export interface MultinomialNBJobSendRequestModel_MultinomialNBInputModel {
  /** Blob identifier of the training dataset. */
  train_blob_id: string;
  /** Blob identifier of the test dataset. */
  test_blob_id: string;
  /** Name of the target or label column. */
  target_column: string;
  /** Algorithm identifier supplied to the worker. */
  classifier_type: string;
  /** Algorithm-specific parameter values supplied to the worker. */
  classifier_params: MultinomialNBJobSendRequestModel_MultinomialNBParamsModel;
  /** Ordered names of input feature columns. */
  feature_columns: Array<string>;
  /** Format of the input dataset file. */
  file_format: string;
}
/** Multinomial NB params configuration supplied in the job request. */
export interface MultinomialNBJobSendRequestModel_MultinomialNBParamsModel {
  /** Algorithm-specific regularization or weighting parameter. */
  alpha: number;
}
/** Request contract for submitting a Categorical NB job. */
export interface CategoricalNBJobSendRequestModel {
  /** Input data and configuration for the operation. */
  input: CategoricalNBJobSendRequestModel_CategoricalNBInputModel;
  /** Output artifact configuration and storage metadata. */
  output: ParallelModelNaiveBayesOutputModel;
  /** Requested server-side execution timeout, in seconds. */
  request_timeout_seconds?: number;
}
/** Categorical NB input configuration supplied in the job request. */
export interface CategoricalNBJobSendRequestModel_CategoricalNBInputModel {
  /** Blob identifier of the training dataset. */
  train_blob_id: string;
  /** Blob identifier of the test dataset. */
  test_blob_id: string;
  /** Name of the target or label column. */
  target_column: string;
  /** Algorithm identifier supplied to the worker. */
  classifier_type: string;
  /** Algorithm-specific parameter values supplied to the worker. */
  classifier_params: CategoricalNBJobSendRequestModel_CategoricalNBParamsModel;
  /** Ordered names of input feature columns. */
  feature_columns: Array<string>;
  /** Format of the input dataset file. */
  file_format: string;
}
/** Categorical NB params configuration supplied in the job request. */
export interface CategoricalNBJobSendRequestModel_CategoricalNBParamsModel {
  /** Algorithm-specific regularization or weighting parameter. */
  alpha: number;
}
/** Supported request contracts for Naive Bayes job submission. */
export type IParallelModelNaiveBayesSendRequest = BernoulliNBJobSendRequestModel | ComplementNBJobSendRequestModel | MultinomialNBJobSendRequestModel | CategoricalNBJobSendRequestModel | GaussianNBJobSendRequestModel;
/** Request contract for submitting a Gaussian NB job. */
export interface GaussianNBJobSendRequestModel {
  /** Input data and configuration for the operation. */
  input: GaussianNBJobSendRequestModel_GaussianNBInputModel;
  /** Output artifact configuration and storage metadata. */
  output: ParallelModelNaiveBayesOutputModel;
  /** Requested server-side execution timeout, in seconds. */
  request_timeout_seconds?: number;
}
/** Gaussian NB input configuration supplied in the job request. */
export interface GaussianNBJobSendRequestModel_GaussianNBInputModel {
  /** Blob identifier of the training dataset. */
  train_blob_id: string;
  /** Blob identifier of the test dataset. */
  test_blob_id: string;
  /** Name of the target or label column. */
  target_column: string;
  /** Algorithm identifier supplied to the worker. */
  classifier_type: string;
  /** Algorithm-specific parameter values supplied to the worker. */
  classifier_params: GaussianNBJobSendRequestModel_GaussianNBParamsModel;
  /** Ordered names of input feature columns. */
  feature_columns: Array<string>;
  /** Format of the input dataset file. */
  file_format: string;
}
/** Gaussian NB params configuration supplied in the job request. */
export interface GaussianNBJobSendRequestModel_GaussianNBParamsModel {
  /** Var smoothing parameter. */
  var_smoothing: number;
}
/** Output artifact and storage configuration for Naive Bayes jobs. */
export interface ParallelModelNaiveBayesOutputModel {
  /** Version identifier of the output artifact contract. */
  artifact_contract_version?: string;
  /** Name of the resource or output artifact. */
  name: string;
  /** Human-readable description of the resource. */
  description?: string | null;
  /** Storage record classification for the blob or artifact. */
  record_type?: string;
  /** Storage access tier for the blob or artifact. */
  access_tier?: string;
  /** Metadata tags associated with the resource. */
  tags?: Array<string>;
}
/** Dataset Status Response contract used by the ParallelModel SDK. */
export type ParallelModelDatasetStatusResponseModel = ParallelModelDatasetStatusResponseModel_Success | ParallelModelDatasetStatusResponseModel_Error;
/** Success variant of the Dataset Status Response contract. */
export interface ParallelModelDatasetStatusResponseModel_Success {
  /** Reported operation start timestamp. */
  start_time?: string;
  /** Reported operation end timestamp. */
  end_time?: string;
  /** Reported elapsed execution time in milliseconds. */
  elapsed_milliseconds?: number;
  /** Identifier of the remote job. */
  job_id?: string;
  /** Reported status of the resource, job, or operation. */
  status?: string;
  /** Messaging topic associated with the job. */
  topic?: string;
  /** Messaging subscription associated with the job. */
  subscription?: string;
}
/** Error variant of the Dataset Status Response contract. */
export interface ParallelModelDatasetStatusResponseModel_Error {
  /** Status code reported by the API or worker. */
  status_code?: number;
  /** Whether the operation or HTTP response indicates success. */
  ok?: boolean;
  /** Error code reported by the API or worker. */
  error_code?: string | null;
  /** Detail reported by the API or worker. */
  detail?: string;
  /** Trace id reported by the API or worker. */
  trace_id?: string | null;
}
/** Dataset Cancel Response contract used by the ParallelModel SDK. */
export type ParallelModelDatasetCancelResponseModel = ParallelModelDatasetCancelResponseModel_Success | ParallelModelDatasetCancelResponseModel_Error;
/** Success variant of the Dataset Cancel Response contract. */
export interface ParallelModelDatasetCancelResponseModel_Success {
  /** Reported operation start timestamp. */
  start_time?: string;
  /** Reported operation end timestamp. */
  end_time?: string;
  /** Reported elapsed execution time in milliseconds. */
  elapsed_milliseconds?: number;
  /** Identifier of the remote job. */
  job_id?: string;
  /** Reported status of the resource, job, or operation. */
  status?: string;
  /** Messaging topic associated with the job. */
  topic?: string;
  /** Messaging subscription associated with the job. */
  subscription?: string;
}
/** Error variant of the Dataset Cancel Response contract. */
export interface ParallelModelDatasetCancelResponseModel_Error {
  /** Status code reported by the API or worker. */
  status_code?: number;
  /** Whether the operation or HTTP response indicates success. */
  ok?: boolean;
  /** Error code reported by the API or worker. */
  error_code?: string | null;
  /** Detail reported by the API or worker. */
  detail?: string;
  /** Trace id reported by the API or worker. */
  trace_id?: string | null;
}
/** Dataset Result Response contract used by the ParallelModel SDK. */
export interface ParallelModelDatasetResultResponseModel {
  /** UUID of the remote job. */
  jobId?: string;
  /** Execution reported by the API or worker. */
  execution?: ParallelModelDatasetResultResponseModel_ExecutionModel | null;
  /** Identifier of the package providing the dataset algorithm. */
  package_type?: string | null;
  /** Identifier of the dataset generation or loading algorithm. */
  algorithm_type?: string | null;
  /** Stats reported by the API or worker. */
  stats?: ParallelModelDatasetResultResponseModel_StatsModel | null;
  /** Effective params reported by the API or worker. */
  effective_params?: Record<string, unknown> | null;
  /** Metadata reported by the API or worker. */
  metadata?: ParallelModelDatasetResultResponseModel_MetadataModel | null;
  /** Warnings reported by the API or worker. */
  warnings?: Array<unknown> | null;
  /** Runtime reported by the API or worker. */
  runtime?: ParallelModelDatasetResultResponseModel_RuntimeModel | null;
  /** Format of the generated artifact. */
  artifact_format?: string | null;
  /** Archive information reported for the job artifacts. */
  artifact_archive?: string | null;
  /** Paths of the files included in the generated artifact. */
  artifact_files?: Array<string> | null;
}
/** Dataset Result Response Model Execution contract used by the ParallelModel SDK. */
export interface ParallelModelDatasetResultResponseModel_ExecutionModel {
  /** Execution Name reported by the API or worker. */
  executionName?: string | null;
  /** Job Name reported by the API or worker. */
  jobName?: string | null;
  /** Container reported by the API or worker. */
  container?: ParallelModelDatasetResultResponseModel_ContainerModel | null;
}
/** Dataset Result Response Model Container contract used by the ParallelModel SDK. */
export interface ParallelModelDatasetResultResponseModel_ContainerModel {
  /** Hostname reported by the API or worker. */
  hostname?: string | null;
  /** Replica Name reported by the API or worker. */
  replicaName?: string | null;
  /** Process Id reported by the API or worker. */
  processId?: number | null;
}
/** Dataset Result Response Model Stats contract used by the ParallelModel SDK. */
export interface ParallelModelDatasetResultResponseModel_StatsModel {
  /** Number of dataset rows reported. */
  row_count?: number | null;
  /** Number of dataset columns reported. */
  column_count?: number | null;
  /** Number of feature columns reported. */
  feature_count?: number | null;
  /** Number of target columns reported. */
  target_count?: number | null;
  /** Ordered names of input feature columns. */
  feature_columns?: Array<string> | null;
  /** Names of target or label columns. */
  target_columns?: Array<string> | null;
  /** Number of missing dataset cells reported. */
  missing_cell_count?: number | null;
  /** Format of the input dataset file. */
  file_format?: string | null;
  /** Task type reported by the API or worker. */
  task_type?: string | null;
  /** Source kind reported by the API or worker. */
  source_kind?: string | null;
}
/** Dataset Result Response Model Metadata contract used by the ParallelModel SDK. */
export interface ParallelModelDatasetResultResponseModel_MetadataModel {
  /** Dataset name reported by the API or worker. */
  dataset_name?: string | null;
  /** Sklearn version reported by the API or worker. */
  sklearn_version?: string | null;
  /** Description excerpt reported by the API or worker. */
  description_excerpt?: string | null;
  /** Target names reported by the API or worker. */
  target_names?: Array<string> | null;
  /** Storage reported by the API or worker. */
  storage?: string | null;
  /** Nonzero count reported by the API or worker. */
  nonzero_count?: number | null;
  /** Matrix shape reported by the API or worker. */
  matrix_shape?: Array<number> | null;
}
/** Dataset Result Response Model Runtime contract used by the ParallelModel SDK. */
export interface ParallelModelDatasetResultResponseModel_RuntimeModel {
  /** Captured at utc reported by the API or worker. */
  captured_at_utc?: string | null;
  /** Python reported by the API or worker. */
  python?: ParallelModelDatasetResultResponseModel_PythonModel | null;
  /** Packages reported by the API or worker. */
  packages?: Record<string, string> | null;
  /** Environment reported by the API or worker. */
  environment?: ParallelModelDatasetResultResponseModel_EnvironmentModel | null;
}
/** Dataset Result Response Model Python contract used by the ParallelModel SDK. */
export interface ParallelModelDatasetResultResponseModel_PythonModel {
  /** Version reported by the API or worker. */
  version?: string | null;
  /** Implementation reported by the API or worker. */
  implementation?: string | null;
}
/** Dataset Result Response Model Environment contract used by the ParallelModel SDK. */
export interface ParallelModelDatasetResultResponseModel_EnvironmentModel {
  /** Os reported by the API or worker. */
  os?: string | null;
  /** Os release reported by the API or worker. */
  os_release?: string | null;
  /** Architecture reported by the API or worker. */
  architecture?: string | null;
  /** ParallelModel region identifier sent with API requests. */
  region?: string | null;
}
/** Dataset Extract Response contract used by the ParallelModel SDK. */
export interface ParallelModelDatasetExtractResponseModel {
  /** Reported operation start timestamp. */
  start_time?: string;
  /** Reported operation end timestamp. */
  end_time?: string;
  /** Reported elapsed execution time in milliseconds. */
  elapsed_milliseconds?: number;
  /** Reported status of the resource, job, or operation. */
  status?: string;
  /** Identifier of the ParallelModel model that owns the resource. */
  model_id?: string;
  /** Identifier of the blob from which the artifact was extracted. */
  source_blob_id?: string;
  /** Identifier of the newly uploaded extracted artifact. */
  uploaded_blob_id?: string;
  /** Name of the file reported by the worker. */
  filename?: string;
  /** Path of the source file within the artifact. */
  source_path?: string;
  /** Format of the source file. */
  source_format?: string;
  /** Size of the reported file or artifact in bytes. */
  size_bytes?: number;
  /** Status code reported for the artifact upload. */
  upload_status_code?: number;
}
/**
 * Dataset Send Request contract used by the ParallelModel SDK.
 *
 * @typeParam TAlgorithmParams - Type of the dataset algorithm parameters.
 */
export interface ParallelModelDatasetSendRequestModel<TAlgorithmParams = unknown> {
  /** Input data and configuration for the operation. */
  input?: ParallelModelDatasetSendRequestModel_InputModel<TAlgorithmParams> | null;
  /** Requested server-side execution timeout, in seconds. */
  request_timeout_seconds?: number | null;
  /** Output artifact configuration and storage metadata. */
  output?: ParallelModelDatasetSendRequestModel_OutputModel<TAlgorithmParams> | null;
}
/**
 * Dataset Send Request Model Input contract used by the ParallelModel SDK.
 *
 * @typeParam TAlgorithmParams - Type of the dataset algorithm parameters.
 */
export interface ParallelModelDatasetSendRequestModel_InputModel<TAlgorithmParams = unknown> {
  /** Identifier of the dataset generation or loading algorithm. */
  algorithm_type?: string | null;
  /** Identifier of the package providing the dataset algorithm. */
  package_type?: string | null;
  /** Parameters supplied to the dataset algorithm. */
  algorithm_params?: TAlgorithmParams | null;
  /** Allow network value for this contract. */
  allow_network?: boolean | null;
  /** Blob identifier of the input dataset. */
  input_blob_id?: string | null;
  /** Encryption key associated with the input blob. */
  input_encryption_key?: string | null;
}
/**
 * Output artifact and storage configuration for Dataset Send Request Model jobs.
 *
 * @typeParam TAlgorithmParams - Type of the dataset algorithm parameters.
 */
export interface ParallelModelDatasetSendRequestModel_OutputModel<TAlgorithmParams = unknown> {
  /** Name of the resource or output artifact. */
  name?: string | null;
  /** Human-readable description of the resource. */
  description?: string | null;
  /** Storage record classification for the blob or artifact. */
  record_type?: string | null;
  /** Storage access tier for the blob or artifact. */
  access_tier?: string | null;
  /** Metadata tags associated with the resource. */
  tags?: Array<string> | null;
}
/** Dataset Log Response contract used by the ParallelModel SDK. */
export interface ParallelModelDatasetLogResponseModel {
  /** Timestamp associated with the log entry. */
  timestamp?: string;
  /** Log content returned for the job. */
  log?: unknown;
}
/** Scikit Learn Dataset Algorithm Params contract used by the ParallelModel SDK. */
export interface ScikitLearnDatasetAlgorithmParams {
  /** Allow unlabeled parameter. */
  allow_unlabeled?: boolean | null;
  /** Algorithm-specific regularization or weighting parameter. */
  alpha?: number | null;
  /** Centers parameter. */
  centers?: number | null;
  /** Cluster std parameter. */
  cluster_std?: number | null;
  /** Coef parameter. */
  coef?: boolean | null;
  /** Data id parameter. */
  data_id?: number | null;
  /** Delay parameter. */
  delay?: number | null;
  /** Effective rank parameter. */
  effective_rank?: number | null;
  /** Factor parameter. */
  factor?: number | null;
  /** Flip y parameter. */
  flip_y?: number | null;
  /** Requested or reported number of classes. */
  n_classes?: number | null;
  /** Requested number of clusters. */
  n_clusters?: unknown | null;
  /** Requested or reported number of clusters per class. */
  n_clusters_per_class?: number | null;
  /** Requested number of components. */
  n_components?: number | null;
  /** Requested or reported number of dim. */
  n_dim?: number | null;
  /** Requested or reported number of features. */
  n_features?: number | null;
  /** Requested or reported number of informative. */
  n_informative?: number | null;
  /** Requested or reported number of labels. */
  n_labels?: number | null;
  /** Requested or reported number of nonzero coefs. */
  n_nonzero_coefs?: number | null;
  /** Requested or reported number of redundant. */
  n_redundant?: number | null;
  /** Requested or reported number of repeated. */
  n_repeated?: number | null;
  /** Requested or reported number of retries. */
  n_retries?: number | null;
  /** Requested or reported number of samples. */
  n_samples?: number | null;
  /** Requested or reported number of targets. */
  n_targets?: number | null;
  /** Noise parameter. */
  noise?: number | null;
  /** Normalize parameter. */
  normalize?: boolean | null;
  /** Percent10 parameter. */
  percent10?: boolean | null;
  /** Random seed used to control reproducibility. */
  random_state?: number | null;
  /** Remove parameter. */
  remove?: Array<string> | null;
  /** Return centers parameter. */
  return_centers?: boolean | null;
  /** Scaled parameter. */
  scaled?: boolean | null;
  /** Shape parameter. */
  shape?: Array<number> | null;
  /** Subset parameter. */
  subset?: string | null;
  /** Tail strength parameter. */
  tail_strength?: number | null;
}
/** Predefined identifiers for dataset algorithms, packages, record types and access tiers. */
export interface DatasetPredefinedValues {
}
/** Dataset Predefined Values Dataset Algorithm Types contract used by the ParallelModel SDK. */
export interface DatasetPredefinedValues_DatasetAlgorithmTypes {
}
/** Dataset Predefined Values Dataset Package Types contract used by the ParallelModel SDK. */
export interface DatasetPredefinedValues_DatasetPackageTypes {
}
/** Dataset Predefined Values Dataset Record Types contract used by the ParallelModel SDK. */
export interface DatasetPredefinedValues_DatasetRecordTypes {
}
/** Dataset Predefined Values Dataset Access Tiers contract used by the ParallelModel SDK. */
export interface DatasetPredefinedValues_DatasetAccessTiers {
}
/** Torch Geometric Dataset Algorithm Params contract used by the ParallelModel SDK. */
export interface TorchGeometricDatasetAlgorithmParams {
  /** Augmented parameter. */
  augmented?: boolean | null;
  /** Average degree parameter. */
  average_degree?: number | null;
  /** Avg degree parameter. */
  avg_degree?: number | null;
  /** Avg num channels parameter. */
  avg_num_channels?: number | null;
  /** Avg num nodes parameter. */
  avg_num_nodes?: number | null;
  /** Block sizes parameter. */
  block_sizes?: Array<number> | null;
  /** Case name parameter. */
  case_name?: string | null;
  /** Categories parameter. */
  categories?: string | null;
  /** Category parameter. */
  category?: string | null;
  /** Dataset parameter. */
  dataset?: string | null;
  /** Depth parameter. */
  depth?: number | null;
  /** Edge prob parameter. */
  edge_prob?: number | null;
  /** Edge probs parameter. */
  edge_probs?: Array<Array<number>> | null;
  /** Feature parameter. */
  feature?: string | null;
  /** Graph generator parameter. */
  graph_generator?: string | null;
  /** Graph generator kwargs parameter. */
  graph_generator_kwargs?: DatasetGraphGeneratorKwargs | null;
  /** Group parameter. */
  group?: string | null;
  /** Height parameter. */
  height?: number | null;
  /** Hetero parameter. */
  hetero?: boolean | null;
  /** Homophily parameter. */
  homophily?: number | null;
  /** Maximum path length setting. */
  max_path_length?: number | null;
  /** Motif generator parameter. */
  motif_generator?: string | null;
  /** Name of the resource or output artifact. */
  name?: string | null;
  /** Node homophily ratio parameter. */
  node_homophily_ratio?: number | null;
  /** Requested or reported number of channels. */
  num_channels?: number | null;
  /** Requested or reported number of classes. */
  num_classes?: number | null;
  /** Requested or reported number of edge types. */
  num_edge_types?: number | null;
  /** Requested or reported number of edges. */
  num_edges?: number | null;
  /** Requested or reported number of graphs. */
  num_graphs?: number | null;
  /** Requested or reported number of groups. */
  num_groups?: number | null;
  /** Requested or reported number of infected nodes. */
  num_infected_nodes?: number | null;
  /** Requested or reported number of motifs. */
  num_motifs?: number | null;
  /** Requested or reported number of node types. */
  num_node_types?: number | null;
  /** Requested or reported number of nodes. */
  num_nodes?: number | null;
  /** Requested or reported number of nodes per class. */
  num_nodes_per_class?: number | null;
  /** Pair parameter. */
  pair?: string | null;
  /** Partiality parameter. */
  partiality?: string | null;
  /** Preprocess parameter. */
  preprocess?: string | null;
  /** Root parameter. */
  root?: string | null;
  /** Setting parameter. */
  setting?: string | null;
  /** Size parameter. */
  size?: string | null;
  /** Split parameter. */
  split?: unknown | null;
  /** Subset parameter. */
  subset?: boolean | null;
  /** Task parameter. */
  task?: string | null;
  /** Test area parameter. */
  test_area?: number | null;
  /** Tokenizer name parameter. */
  tokenizer_name?: string | null;
  /** Train parameter. */
  train?: boolean | null;
  /** Use node attr parameter. */
  use_node_attr?: boolean | null;
  /** Use pcst parameter. */
  use_pcst?: boolean | null;
  /** Width parameter. */
  width?: number | null;
}
/**
 * Dataset Send Response contract used by the ParallelModel SDK.
 *
 * @typeParam TAlgorithmParams - Type of the dataset algorithm parameters.
 */
export interface ParallelModelDatasetSendResponseModel<TAlgorithmParams = unknown> {
  /** Reported operation start timestamp. */
  start_time?: string;
  /** Reported operation end timestamp. */
  end_time?: string;
  /** Reported elapsed execution time in milliseconds. */
  elapsed_milliseconds?: number;
  /** Reported status of the resource, job, or operation. */
  status?: string | null;
  /** Identifier of the remote job. */
  job_id?: string;
  /** Messaging topic associated with the job. */
  topic?: string | null;
  /** Messaging subscription associated with the job. */
  subscription?: string | null;
  /** Published job request returned by the API. */
  send_request_model?: ParallelModelDatasetSendResponseModel_SendRequestResponse<TAlgorithmParams> | null;
}
/**
 * Dataset Send Response Model Send Request Response contract used by the ParallelModel SDK.
 *
 * @typeParam TAlgorithmParams - Type of the dataset algorithm parameters.
 */
export interface ParallelModelDatasetSendResponseModel_SendRequestResponse<TAlgorithmParams = unknown> {
  /** Identifier of the remote job. */
  job_id?: string;
  /** JSON payload of the published job request. */
  json?: ParallelModelDatasetSendResponseModel_SendRequestJson<TAlgorithmParams> | null;
  /** Messaging topic associated with the job. */
  topic?: string | null;
  /** Messaging subscription associated with the job. */
  subscription?: string | null;
}
/**
 * Dataset Send Response Model Send Request Json contract used by the ParallelModel SDK.
 *
 * @typeParam TAlgorithmParams - Type of the dataset algorithm parameters.
 */
export interface ParallelModelDatasetSendResponseModel_SendRequestJson<TAlgorithmParams = unknown> {
  /** Identifier of the remote job. */
  job_id?: string;
  /** Identifier of the ParallelModel model that owns the resource. */
  model_id?: string;
  /** Input data and configuration for the operation. */
  input?: ParallelModelDatasetSendRequestModel_InputModel<TAlgorithmParams> | null;
  /** Requested server-side execution timeout, in seconds. */
  request_timeout_seconds?: number | null;
  /** Output artifact configuration and storage metadata. */
  output?: ParallelModelDatasetSendResponseModel_OutputResponse<TAlgorithmParams> | null;
}
/**
 * Dataset Send Response Model Output Response contract used by the ParallelModel SDK.
 *
 * @typeParam TAlgorithmParams - Type of the dataset algorithm parameters.
 */
export interface ParallelModelDatasetSendResponseModel_OutputResponse<TAlgorithmParams = unknown> {
  /** Name of the resource or output artifact. */
  name?: string | null;
  /** Human-readable description of the resource. */
  description?: string | null;
  /** Storage record classification for the blob or artifact. */
  record_type?: string | null;
  /** Storage access tier for the blob or artifact. */
  access_tier?: string | null;
  /** Metadata tags associated with the resource. */
  tags?: Array<string> | null;
  /** Encryption key associated with the output or stored resource. */
  encryption_key?: string | null;
}
/** Dataset Graph Generator Kwargs contract used by the ParallelModel SDK. */
export interface DatasetGraphGeneratorKwargs {
  /** Edge prob value for this contract. */
  edge_prob?: number | null;
  /** Requested or reported number of edges. */
  num_edges?: number | null;
  /** Requested or reported number of nodes. */
  num_nodes?: number | null;
}
/** Dataset Cancel Request contract used by the ParallelModel SDK. */
export type ParallelModelDatasetCancelRequestModel = ParallelModelDatasetCancelRequestModel_Success | ParallelModelDatasetCancelRequestModel_Error;
/** Success variant of the Dataset Cancel Request contract. */
export interface ParallelModelDatasetCancelRequestModel_Success {
  /** Reported operation start timestamp. */
  start_time?: string;
  /** Reported operation end timestamp. */
  end_time?: string;
  /** Reported elapsed execution time in milliseconds. */
  elapsed_milliseconds?: number;
  /** Identifier of the remote job. */
  job_id?: string;
  /** Reported status of the resource, job, or operation. */
  status?: string;
  /** Messaging topic associated with the job. */
  topic?: string;
  /** Messaging subscription associated with the job. */
  subscription?: string;
}
/** Error variant of the Dataset Cancel Request contract. */
export interface ParallelModelDatasetCancelRequestModel_Error {
  /** Status code reported by the API or worker. */
  status_code?: number;
  /** Whether the operation or HTTP response indicates success. */
  ok?: boolean;
  /** Error code value for this contract. */
  error_code?: string | null;
  /** Detail value for this contract. */
  detail?: string;
  /** Trace id value for this contract. */
  trace_id?: string | null;
}
/** Model Selection Cancel Response contract used by the ParallelModel SDK. */
export type ParallelModelModelSelectionCancelResponseModel = ParallelModelModelSelectionCancelResponseModel_Success | ParallelModelModelSelectionCancelResponseModel_Error;
/** Success variant of the Model Selection Cancel Response contract. */
export interface ParallelModelModelSelectionCancelResponseModel_Success {
  /** Reported operation start timestamp. */
  start_time?: string;
  /** Reported operation end timestamp. */
  end_time?: string;
  /** Reported elapsed execution time in milliseconds. */
  elapsed_milliseconds?: number;
  /** Identifier of the remote job. */
  job_id?: string;
  /** Reported status of the resource, job, or operation. */
  status?: string;
  /** Messaging topic associated with the job. */
  topic?: string;
  /** Messaging subscription associated with the job. */
  subscription?: string;
}
/** Error variant of the Model Selection Cancel Response contract. */
export interface ParallelModelModelSelectionCancelResponseModel_Error {
  /** Status code reported by the API or worker. */
  status_code?: number;
  /** Whether the operation or HTTP response indicates success. */
  ok?: boolean;
  /** Error code reported by the API or worker. */
  error_code?: string | null;
  /** Detail reported by the API or worker. */
  detail?: string;
  /** Trace id reported by the API or worker. */
  trace_id?: string | null;
}
/** Model Selection Status Response contract used by the ParallelModel SDK. */
export type ParallelModelModelSelectionStatusResponseModel = ParallelModelModelSelectionStatusResponseModel_Success | ParallelModelModelSelectionStatusResponseModel_Error;
/** Success variant of the Model Selection Status Response contract. */
export interface ParallelModelModelSelectionStatusResponseModel_Success {
  /** Reported operation start timestamp. */
  start_time?: string;
  /** Reported operation end timestamp. */
  end_time?: string;
  /** Reported elapsed execution time in milliseconds. */
  elapsed_milliseconds?: number;
  /** Identifier of the remote job. */
  job_id?: string;
  /** Reported status of the resource, job, or operation. */
  status?: string;
  /** Messaging topic associated with the job. */
  topic?: string;
  /** Messaging subscription associated with the job. */
  subscription?: string;
  /** Reported reason the job message was dead-lettered. */
  dead_letter_reason?: string | null;
  /** Additional error description for a dead-lettered job message. */
  dead_letter_error_description?: string | null;
}
/** Error variant of the Model Selection Status Response contract. */
export interface ParallelModelModelSelectionStatusResponseModel_Error {
  /** Status code reported by the API or worker. */
  status_code?: number;
  /** Whether the operation or HTTP response indicates success. */
  ok?: boolean;
  /** Error code reported by the API or worker. */
  error_code?: string | null;
  /** Detail reported by the API or worker. */
  detail?: string;
  /** Trace id reported by the API or worker. */
  trace_id?: string | null;
}
/** Model Selection Extract Response contract used by the ParallelModel SDK. */
export interface ParallelModelModelSelectionExtractResponseModel {
  /** Reported operation start timestamp. */
  start_time?: string;
  /** Reported operation end timestamp. */
  end_time?: string;
  /** Reported elapsed execution time in milliseconds. */
  elapsed_milliseconds?: number;
  /** Reported status of the resource, job, or operation. */
  status?: string;
  /** Identifier of the ParallelModel model that owns the resource. */
  model_id?: string;
  /** Identifier of the blob from which the artifact was extracted. */
  source_blob_id?: string;
  /** Identifier of the newly uploaded extracted artifact. */
  uploaded_blob_id?: string;
  /** Name of the file reported by the worker. */
  filename?: string;
  /** Path of the source file within the artifact. */
  source_path?: string;
  /** Format of the source file. */
  source_format?: string;
  /** Size of the reported file or artifact in bytes. */
  size_bytes?: number;
  /** Status code reported for the artifact upload. */
  upload_status_code?: number;
}
/** Model Selection Send Response contract used by the ParallelModel SDK. */
export interface ParallelModelModelSelectionSendResponseModel {
  /** Reported operation start timestamp. */
  start_time?: string;
  /** Reported operation end timestamp. */
  end_time?: string;
  /** Reported elapsed execution time in milliseconds. */
  elapsed_milliseconds?: number;
  /** Reported status of the resource, job, or operation. */
  status?: string | null;
  /** Identifier of the remote job. */
  job_id?: string;
  /** Messaging topic associated with the job. */
  topic?: string | null;
  /** Messaging subscription associated with the job. */
  subscription?: string | null;
  /** Published job request returned by the API. */
  send_request_model?: unknown | null;
}
/** Model Selection Log Response contract used by the ParallelModel SDK. */
export interface ParallelModelModelSelectionLogResponseModel {
  /** Timestamp associated with the log entry. */
  timestamp?: string;
  /** Log content returned for the job. */
  log?: unknown;
}
/** Model Selection Result Response contract used by the ParallelModel SDK. */
export interface ParallelModelModelSelectionResultResponseModel {
  /** UUID of the remote job. */
  jobId?: string;
  /** Execution reported by the API or worker. */
  execution?: ParallelModelModelSelectionResultExecutionModel;
  /** Identifier of the dataset generation or loading algorithm. */
  algorithm_type?: string;
  /** Stats reported by the API or worker. */
  stats?: ParallelModelModelSelectionResultStatsModel;
  /** Effective params reported by the API or worker. */
  effective_params?: ParallelModelModelSelectionResultEffectiveParamsModel;
  /** Learned reported by the API or worker. */
  learned?: ParallelModelModelSelectionResultLearnedModel;
  /** Warnings reported by the API or worker. */
  warnings?: Array<unknown>;
  /** Runtime reported by the API or worker. */
  runtime?: ParallelModelModelSelectionResultRuntimeModel;
  /** Format of the generated artifact. */
  artifact_format?: string;
  /** Archive information reported for the job artifacts. */
  artifact_archive?: string;
  /** Paths of the files included in the generated artifact. */
  artifact_files?: Array<string>;
}
/** Model Selection Result Execution contract used by the ParallelModel SDK. */
export interface ParallelModelModelSelectionResultExecutionModel {
  /** Execution Name value for this contract. */
  executionName?: string;
  /** Job Name value for this contract. */
  jobName?: string;
  /** Container value for this contract. */
  container?: ParallelModelModelSelectionResultContainerModel;
}
/** Model Selection Result Container contract used by the ParallelModel SDK. */
export interface ParallelModelModelSelectionResultContainerModel {
  /** Hostname value for this contract. */
  hostname?: string;
  /** Replica Name value for this contract. */
  replicaName?: string;
  /** Process Id value for this contract. */
  processId?: number;
}
/** Model Selection Result Stats contract used by the ParallelModel SDK. */
export interface ParallelModelModelSelectionResultStatsModel {
  /** Number of dataset rows reported. */
  row_count?: number;
  /** Number of dataset columns reported. */
  column_count?: number;
  /** Number of feature columns reported. */
  feature_count?: number;
  /** Training row count value for this contract. */
  training_row_count?: number;
  /** Test row count value for this contract. */
  test_row_count?: number;
  /** Ordered names of input feature columns. */
  feature_columns?: Array<string>;
  /** Names of target or label columns. */
  target_columns?: Array<string>;
  /** Format of the input dataset file. */
  file_format?: string;
  /** Task type value for this contract. */
  task_type?: string;
  /** Evaluation metrics reported by the worker. */
  metrics?: ParallelModelModelSelectionResultMetricsModel;
}
/** Model Selection Result Metrics contract used by the ParallelModel SDK. */
export interface ParallelModelModelSelectionResultMetricsModel {
  /** Artifact count value for this contract. */
  artifact_count?: number;
}
/** Model Selection Result Effective Params contract used by the ParallelModel SDK. */
export interface ParallelModelModelSelectionResultEffectiveParamsModel {
  /** Estimator parameter. */
  estimator?: ParallelModelModelSelectionResultEstimatorModel | null;
  /** Cross-validation configuration or number of folds. */
  cv?: number | null;
  /** Requested or reported number of jobs. */
  n_jobs?: number | null;
  /** Param name parameter. */
  param_name?: string | null;
  /** Param range parameter. */
  param_range?: Array<number> | null;
  /** Classifier parameter. */
  classifier?: boolean | null;
  /** HTTP method used for the request. */
  method?: string | null;
  /** Threshold parameter. */
  threshold?: number | null;
  /** Response method parameter. */
  response_method?: string | null;
  /** Param grid parameter. */
  param_grid?: Record<string, unknown> | null;
  /** Param distributions parameter. */
  param_distributions?: Record<string, unknown> | null;
  /** Number of algorithm iterations. */
  n_iter?: number | null;
  /** Random seed used to control reproducibility. */
  random_state?: number | null;
  /** Number of cross-validation splits. */
  n_splits?: number | null;
  /** Whether samples are shuffled before splitting. */
  shuffle?: boolean | null;
  /** Train sizes parameter. */
  train_sizes?: Array<number> | null;
  /** P parameter. */
  p?: number | null;
  /** Requested or reported number of permutations. */
  n_permutations?: number | null;
  /** Requested or reported number of repeats. */
  n_repeats?: number | null;
  /** Requested size or proportion of the test partition. */
  test_size?: number | null;
  /** Whether or how the split is stratified, as specified by this contract. */
  stratify?: boolean | null;
  /** Thresholds parameter. */
  thresholds?: number | null;
  /** Store cv results parameter. */
  store_cv_results?: boolean | null;
}
/** Model Selection Result Estimator contract used by the ParallelModel SDK. */
export interface ParallelModelModelSelectionResultEstimatorModel {
  /** Type value for this contract. */
  type?: string;
  /** Params value for this contract. */
  params?: Record<string, unknown>;
}
/** Model Selection Result Learned contract used by the ParallelModel SDK. */
export interface ParallelModelModelSelectionResultLearnedModel {
  /** Estimator value for this contract. */
  estimator?: string | null;
  /** Mean validation scores value for this contract. */
  mean_validation_scores?: Array<number> | null;
  /** Fold count value for this contract. */
  fold_count?: number | null;
  /** Fold sizes value for this contract. */
  fold_sizes?: Array<ParallelModelModelSelectionResultFoldSizeModel> | null;
  /** Fit time value for this contract. */
  fit_time?: number | null;
  /** Score time value for this contract. */
  score_time?: number | null;
  /** Test score value for this contract. */
  test_score?: number | null;
  /** Prediction count value for this contract. */
  prediction_count?: number | null;
  /** Scores value for this contract. */
  scores?: Array<number> | null;
  /** Mean score value for this contract. */
  mean_score?: number | null;
  /** Std score value for this contract. */
  std_score?: number | null;
  /** Threshold value for this contract. */
  threshold?: number | null;
  /** Best score value for this contract. */
  best_score?: number | null;
  /** Best index value for this contract. */
  best_index?: number | null;
  /** Best params value for this contract. */
  best_params?: Record<string, unknown> | null;
  /** Best estimator value for this contract. */
  best_estimator?: string | null;
  /** Train sizes value for this contract. */
  train_sizes?: Array<number> | null;
  /** Candidate count value for this contract. */
  candidate_count?: number | null;
  /** Score value for this contract. */
  score?: number | null;
  /** P value value for this contract. */
  p_value?: number | null;
}
/** Model Selection Result Fold Size contract used by the ParallelModel SDK. */
export interface ParallelModelModelSelectionResultFoldSizeModel {
  /** Train value for this contract. */
  train?: number;
  /** Test value for this contract. */
  test?: number;
}
/** Model Selection Result Runtime contract used by the ParallelModel SDK. */
export interface ParallelModelModelSelectionResultRuntimeModel {
  /** Captured at utc value for this contract. */
  captured_at_utc?: string;
  /** Python value for this contract. */
  python?: ParallelModelModelSelectionResultPythonModel;
  /** Packages value for this contract. */
  packages?: Record<string, string>;
  /** Environment value for this contract. */
  environment?: ParallelModelModelSelectionResultEnvironmentModel;
}
/** Model Selection Result Python contract used by the ParallelModel SDK. */
export interface ParallelModelModelSelectionResultPythonModel {
  /** Version value for this contract. */
  version?: string;
  /** Implementation value for this contract. */
  implementation?: string;
}
/** Model Selection Result Environment contract used by the ParallelModel SDK. */
export interface ParallelModelModelSelectionResultEnvironmentModel {
  /** Os value for this contract. */
  os?: string;
  /** Os release value for this contract. */
  os_release?: string;
  /** Architecture value for this contract. */
  architecture?: string;
  /** ParallelModel region identifier sent with API requests. */
  region?: string;
}
/** Request contract for submitting a Grid Search CV job. */
export interface GridSearchCVJobSendRequestModel {
  /** Input data and configuration for the operation. */
  input: GridSearchCVJobSendRequestModel_GridSearchCVInputModel;
  /** Output artifact configuration and storage metadata. */
  output: ParallelModelModelSelectionOutputModel;
  /** Requested server-side execution timeout, in seconds. */
  request_timeout_seconds?: number;
}
/** Grid Search CV input configuration supplied in the job request. */
export interface GridSearchCVJobSendRequestModel_GridSearchCVInputModel {
  /** Blob identifier of the input dataset. */
  input_blob_id: string;
  /** Ordered names of input feature columns. */
  feature_columns: Array<string>;
  /** Format of the input dataset file. */
  file_format: string;
  /** Identifier of the dataset generation or loading algorithm. */
  algorithm_type: string;
  /** Parameters supplied to the dataset algorithm. */
  algorithm_params: GridSearchCVJobSendRequestModel_GridSearchCVAlgorithmParamsModel;
  /** Evaluation value for this contract. */
  evaluation?: unknown | null;
  /** Whether graph artifacts are requested. */
  generate_graphs: boolean;
  /** Name of the target or label column. */
  target_column: string;
}
/** Grid Search CV algorithm params configuration supplied in the job request. */
export interface GridSearchCVJobSendRequestModel_GridSearchCVAlgorithmParamsModel {
  /** Estimator parameter. */
  estimator: GridSearchCVJobSendRequestModel_GridSearchCVAlgorithmParamsEstimatorModel;
  /** Cross-validation configuration or number of folds. */
  cv: number;
  /** Requested or reported number of jobs. */
  n_jobs: number;
  /** Param grid parameter. */
  param_grid: GridSearchCVJobSendRequestModel_GridSearchCVAlgorithmParamsParamGridModel;
}
/** Grid Search CV algorithm params estimator configuration supplied in the job request. */
export interface GridSearchCVJobSendRequestModel_GridSearchCVAlgorithmParamsEstimatorModel {
  /** Type parameter. */
  type: string;
  /** Params parameter. */
  params: GridSearchCVJobSendRequestModel_GridSearchCVAlgorithmParamsEstimatorModelParamsModel;
}
/** Grid Search CV algorithm params param grid configuration supplied in the job request. */
export interface GridSearchCVJobSendRequestModel_GridSearchCVAlgorithmParamsParamGridModel {
  /** C parameter. */
  C: Array<number>;
}
/** Grid Search CV algorithm params estimator model params configuration supplied in the job request. */
export interface GridSearchCVJobSendRequestModel_GridSearchCVAlgorithmParamsEstimatorModelParamsModel {
  /** Maximum number of algorithm iterations. */
  max_iter: number;
}
/** Request contract for submitting a K Fold job. */
export interface KFoldJobSendRequestModel {
  /** Input data and configuration for the operation. */
  input: KFoldJobSendRequestModel_KFoldInputModel;
  /** Output artifact configuration and storage metadata. */
  output: ParallelModelModelSelectionOutputModel;
  /** Requested server-side execution timeout, in seconds. */
  request_timeout_seconds?: number;
}
/** K Fold input configuration supplied in the job request. */
export interface KFoldJobSendRequestModel_KFoldInputModel {
  /** Blob identifier of the input dataset. */
  input_blob_id: string;
  /** Ordered names of input feature columns. */
  feature_columns: Array<string>;
  /** Format of the input dataset file. */
  file_format: string;
  /** Identifier of the dataset generation or loading algorithm. */
  algorithm_type: string;
  /** Parameters supplied to the dataset algorithm. */
  algorithm_params: KFoldJobSendRequestModel_KFoldAlgorithmParamsModel;
  /** Evaluation value for this contract. */
  evaluation?: unknown | null;
  /** Whether graph artifacts are requested. */
  generate_graphs: boolean;
  /** Name of the target or label column. */
  target_column: string;
}
/** K Fold algorithm params configuration supplied in the job request. */
export interface KFoldJobSendRequestModel_KFoldAlgorithmParamsModel {
  /** Number of cross-validation splits. */
  n_splits: number;
  /** Whether samples are shuffled before splitting. */
  shuffle: boolean;
  /** Random seed used to control reproducibility. */
  random_state: number;
}
/** Request contract for submitting a Parameter Grid job. */
export interface ParameterGridJobSendRequestModel {
  /** Input data and configuration for the operation. */
  input: ParameterGridJobSendRequestModel_ParameterGridInputModel;
  /** Output artifact configuration and storage metadata. */
  output: ParallelModelModelSelectionOutputModel;
  /** Requested server-side execution timeout, in seconds. */
  request_timeout_seconds?: number;
}
/** Parameter Grid input configuration supplied in the job request. */
export interface ParameterGridJobSendRequestModel_ParameterGridInputModel {
  /** Blob identifier of the input dataset. */
  input_blob_id: string;
  /** Ordered names of input feature columns. */
  feature_columns: Array<string>;
  /** Format of the input dataset file. */
  file_format: string;
  /** Identifier of the dataset generation or loading algorithm. */
  algorithm_type: string;
  /** Parameters supplied to the dataset algorithm. */
  algorithm_params: ParameterGridJobSendRequestModel_ParameterGridAlgorithmParamsModel;
  /** Evaluation value for this contract. */
  evaluation?: unknown | null;
  /** Whether graph artifacts are requested. */
  generate_graphs: boolean;
  /** Name of the target or label column. */
  target_column?: unknown | null;
}
/** Parameter Grid algorithm params configuration supplied in the job request. */
export interface ParameterGridJobSendRequestModel_ParameterGridAlgorithmParamsModel {
  /** Param grid parameter. */
  param_grid: ParameterGridJobSendRequestModel_ParameterGridAlgorithmParamsParamGridModel;
}
/** Parameter Grid algorithm params param grid configuration supplied in the job request. */
export interface ParameterGridJobSendRequestModel_ParameterGridAlgorithmParamsParamGridModel {
  /** C parameter. */
  C: Array<number>;
}
/** Request contract for submitting a Stratified Shuffle Split job. */
export interface StratifiedShuffleSplitJobSendRequestModel {
  /** Input data and configuration for the operation. */
  input: StratifiedShuffleSplitJobSendRequestModel_StratifiedShuffleSplitInputModel;
  /** Output artifact configuration and storage metadata. */
  output: ParallelModelModelSelectionOutputModel;
  /** Requested server-side execution timeout, in seconds. */
  request_timeout_seconds?: number;
}
/** Stratified Shuffle Split input configuration supplied in the job request. */
export interface StratifiedShuffleSplitJobSendRequestModel_StratifiedShuffleSplitInputModel {
  /** Blob identifier of the input dataset. */
  input_blob_id: string;
  /** Ordered names of input feature columns. */
  feature_columns: Array<string>;
  /** Format of the input dataset file. */
  file_format: string;
  /** Identifier of the dataset generation or loading algorithm. */
  algorithm_type: string;
  /** Parameters supplied to the dataset algorithm. */
  algorithm_params: StratifiedShuffleSplitJobSendRequestModel_StratifiedShuffleSplitAlgorithmParamsModel;
  /** Evaluation value for this contract. */
  evaluation?: unknown | null;
  /** Whether graph artifacts are requested. */
  generate_graphs: boolean;
  /** Name of the target or label column. */
  target_column: string;
}
/** Stratified Shuffle Split algorithm params configuration supplied in the job request. */
export interface StratifiedShuffleSplitJobSendRequestModel_StratifiedShuffleSplitAlgorithmParamsModel {
  /** Number of cross-validation splits. */
  n_splits: number;
  /** Requested size or proportion of the test partition. */
  test_size: number;
  /** Random seed used to control reproducibility. */
  random_state: number;
}
/** Request contract for submitting a Repeated K Fold job. */
export interface RepeatedKFoldJobSendRequestModel {
  /** Input data and configuration for the operation. */
  input: RepeatedKFoldJobSendRequestModel_RepeatedKFoldInputModel;
  /** Output artifact configuration and storage metadata. */
  output: ParallelModelModelSelectionOutputModel;
  /** Requested server-side execution timeout, in seconds. */
  request_timeout_seconds?: number;
}
/** Repeated K Fold input configuration supplied in the job request. */
export interface RepeatedKFoldJobSendRequestModel_RepeatedKFoldInputModel {
  /** Blob identifier of the input dataset. */
  input_blob_id: string;
  /** Ordered names of input feature columns. */
  feature_columns: Array<string>;
  /** Format of the input dataset file. */
  file_format: string;
  /** Identifier of the dataset generation or loading algorithm. */
  algorithm_type: string;
  /** Parameters supplied to the dataset algorithm. */
  algorithm_params: RepeatedKFoldJobSendRequestModel_RepeatedKFoldAlgorithmParamsModel;
  /** Evaluation value for this contract. */
  evaluation?: unknown | null;
  /** Whether graph artifacts are requested. */
  generate_graphs: boolean;
  /** Name of the target or label column. */
  target_column: string;
}
/** Repeated K Fold algorithm params configuration supplied in the job request. */
export interface RepeatedKFoldJobSendRequestModel_RepeatedKFoldAlgorithmParamsModel {
  /** Number of cross-validation splits. */
  n_splits: number;
  /** Requested or reported number of repeats. */
  n_repeats: number;
  /** Random seed used to control reproducibility. */
  random_state: number;
}
/** Output artifact and storage configuration for Model Selection jobs. */
export interface ParallelModelModelSelectionOutputModel {
  /** Name of the resource or output artifact. */
  name: string;
  /** Human-readable description of the resource. */
  description?: string | null;
  /** Storage record classification for the blob or artifact. */
  record_type?: string;
  /** Storage access tier for the blob or artifact. */
  access_tier?: string;
  /** Metadata tags associated with the resource. */
  tags?: Array<string>;
}
/** Request contract for submitting a Tuned Threshold Classifier CV job. */
export interface TunedThresholdClassifierCVJobSendRequestModel {
  /** Input data and configuration for the operation. */
  input: TunedThresholdClassifierCVJobSendRequestModel_TunedThresholdClassifierCVInputModel;
  /** Output artifact configuration and storage metadata. */
  output: ParallelModelModelSelectionOutputModel;
  /** Requested server-side execution timeout, in seconds. */
  request_timeout_seconds?: number;
}
/** Tuned Threshold Classifier CV input configuration supplied in the job request. */
export interface TunedThresholdClassifierCVJobSendRequestModel_TunedThresholdClassifierCVInputModel {
  /** Blob identifier of the input dataset. */
  input_blob_id: string;
  /** Ordered names of input feature columns. */
  feature_columns: Array<string>;
  /** Format of the input dataset file. */
  file_format: string;
  /** Identifier of the dataset generation or loading algorithm. */
  algorithm_type: string;
  /** Parameters supplied to the dataset algorithm. */
  algorithm_params: TunedThresholdClassifierCVJobSendRequestModel_TunedThresholdClassifierCVAlgorithmParamsModel;
  /** Evaluation value for this contract. */
  evaluation?: unknown | null;
  /** Whether graph artifacts are requested. */
  generate_graphs: boolean;
  /** Name of the target or label column. */
  target_column: string;
}
/** Tuned Threshold Classifier CV algorithm params configuration supplied in the job request. */
export interface TunedThresholdClassifierCVJobSendRequestModel_TunedThresholdClassifierCVAlgorithmParamsModel {
  /** Estimator parameter. */
  estimator: TunedThresholdClassifierCVJobSendRequestModel_TunedThresholdClassifierCVAlgorithmParamsEstimatorModel;
  /** Cross-validation configuration or number of folds. */
  cv: number;
  /** Requested or reported number of jobs. */
  n_jobs: number;
  /** Thresholds parameter. */
  thresholds: number;
  /** Store cv results parameter. */
  store_cv_results: boolean;
  /** Response method parameter. */
  response_method: string;
}
/** Tuned Threshold Classifier CV algorithm params estimator configuration supplied in the job request. */
export interface TunedThresholdClassifierCVJobSendRequestModel_TunedThresholdClassifierCVAlgorithmParamsEstimatorModel {
  /** Type parameter. */
  type: string;
  /** Params parameter. */
  params: TunedThresholdClassifierCVJobSendRequestModel_TunedThresholdClassifierCVAlgorithmParamsEstimatorModelParamsModel;
}
/** Tuned Threshold Classifier CV algorithm params estimator model params configuration supplied in the job request. */
export interface TunedThresholdClassifierCVJobSendRequestModel_TunedThresholdClassifierCVAlgorithmParamsEstimatorModelParamsModel {
  /** Maximum number of algorithm iterations. */
  max_iter: number;
}
/** Supported request contracts for Model Selection job submission. */
export type IParallelModelModelSelectionSendRequest = GridSearchCVJobSendRequestModel | KFoldJobSendRequestModel | ParameterGridJobSendRequestModel | StratifiedShuffleSplitJobSendRequestModel | RepeatedKFoldJobSendRequestModel | TunedThresholdClassifierCVJobSendRequestModel | LeaveOneOutJobSendRequestModel | LeavePOutJobSendRequestModel | HalvingRandomSearchCVJobSendRequestModel | CheckCvJobSendRequestModel | GroupKFoldJobSendRequestModel | TrainTestSplitJobSendRequestModel | PermutationTestScoreJobSendRequestModel | LeaveOneGroupOutJobSendRequestModel | ValidationCurveJobSendRequestModel | ParameterSamplerJobSendRequestModel | LeavePGroupsOutJobSendRequestModel | RandomizedSearchCVJobSendRequestModel | CrossValidateJobSendRequestModel | TimeSeriesSplitJobSendRequestModel | PredefinedSplitJobSendRequestModel | LearningCurveJobSendRequestModel | LearningCurveDisplayJobSendRequestModel | CrossValScoreJobSendRequestModel | ShuffleSplitJobSendRequestModel | GroupShuffleSplitJobSendRequestModel | HalvingGridSearchCVJobSendRequestModel | FixedThresholdClassifierJobSendRequestModel | StratifiedKFoldJobSendRequestModel | RepeatedStratifiedKFoldJobSendRequestModel | ValidationCurveDisplayJobSendRequestModel | StratifiedGroupKFoldJobSendRequestModel | CrossValPredictJobSendRequestModel;
/** Request contract for submitting a Leave One Out job. */
export interface LeaveOneOutJobSendRequestModel {
  /** Input data and configuration for the operation. */
  input: LeaveOneOutJobSendRequestModel_LeaveOneOutInputModel;
  /** Output artifact configuration and storage metadata. */
  output: ParallelModelModelSelectionOutputModel;
  /** Requested server-side execution timeout, in seconds. */
  request_timeout_seconds?: number;
}
/** Leave One Out input configuration supplied in the job request. */
export interface LeaveOneOutJobSendRequestModel_LeaveOneOutInputModel {
  /** Blob identifier of the input dataset. */
  input_blob_id: string;
  /** Ordered names of input feature columns. */
  feature_columns: Array<string>;
  /** Format of the input dataset file. */
  file_format: string;
  /** Identifier of the dataset generation or loading algorithm. */
  algorithm_type: string;
  /** Parameters supplied to the dataset algorithm. */
  algorithm_params: LeaveOneOutJobSendRequestModel_LeaveOneOutAlgorithmParamsModel;
  /** Evaluation value for this contract. */
  evaluation?: unknown | null;
  /** Whether graph artifacts are requested. */
  generate_graphs: boolean;
  /** Name of the target or label column. */
  target_column: string;
}
/** Leave One Out algorithm params configuration supplied in the job request. */
export interface LeaveOneOutJobSendRequestModel_LeaveOneOutAlgorithmParamsModel {
}
/** Request contract for submitting a Leave P Out job. */
export interface LeavePOutJobSendRequestModel {
  /** Input data and configuration for the operation. */
  input: LeavePOutJobSendRequestModel_LeavePOutInputModel;
  /** Output artifact configuration and storage metadata. */
  output: ParallelModelModelSelectionOutputModel;
  /** Requested server-side execution timeout, in seconds. */
  request_timeout_seconds?: number;
}
/** Leave P Out input configuration supplied in the job request. */
export interface LeavePOutJobSendRequestModel_LeavePOutInputModel {
  /** Blob identifier of the input dataset. */
  input_blob_id: string;
  /** Ordered names of input feature columns. */
  feature_columns: Array<string>;
  /** Format of the input dataset file. */
  file_format: string;
  /** Identifier of the dataset generation or loading algorithm. */
  algorithm_type: string;
  /** Parameters supplied to the dataset algorithm. */
  algorithm_params: LeavePOutJobSendRequestModel_LeavePOutAlgorithmParamsModel;
  /** Evaluation value for this contract. */
  evaluation?: unknown | null;
  /** Whether graph artifacts are requested. */
  generate_graphs: boolean;
  /** Name of the target or label column. */
  target_column: string;
}
/** Leave P Out algorithm params configuration supplied in the job request. */
export interface LeavePOutJobSendRequestModel_LeavePOutAlgorithmParamsModel {
  /** P parameter. */
  p: number;
}
/** Request contract for submitting a Halving Random Search CV job. */
export interface HalvingRandomSearchCVJobSendRequestModel {
  /** Input data and configuration for the operation. */
  input: HalvingRandomSearchCVJobSendRequestModel_HalvingRandomSearchCVInputModel;
  /** Output artifact configuration and storage metadata. */
  output: ParallelModelModelSelectionOutputModel;
  /** Requested server-side execution timeout, in seconds. */
  request_timeout_seconds?: number;
}
/** Halving Random Search CV input configuration supplied in the job request. */
export interface HalvingRandomSearchCVJobSendRequestModel_HalvingRandomSearchCVInputModel {
  /** Blob identifier of the input dataset. */
  input_blob_id: string;
  /** Ordered names of input feature columns. */
  feature_columns: Array<string>;
  /** Format of the input dataset file. */
  file_format: string;
  /** Identifier of the dataset generation or loading algorithm. */
  algorithm_type: string;
  /** Parameters supplied to the dataset algorithm. */
  algorithm_params: HalvingRandomSearchCVJobSendRequestModel_HalvingRandomSearchCVAlgorithmParamsModel;
  /** Evaluation value for this contract. */
  evaluation?: unknown | null;
  /** Whether graph artifacts are requested. */
  generate_graphs: boolean;
  /** Name of the target or label column. */
  target_column: string;
}
/** Halving Random Search CV algorithm params configuration supplied in the job request. */
export interface HalvingRandomSearchCVJobSendRequestModel_HalvingRandomSearchCVAlgorithmParamsModel {
  /** Estimator parameter. */
  estimator: HalvingRandomSearchCVJobSendRequestModel_HalvingRandomSearchCVAlgorithmParamsEstimatorModel;
  /** Cross-validation configuration or number of folds. */
  cv: number;
  /** Requested or reported number of jobs. */
  n_jobs: number;
  /** Param distributions parameter. */
  param_distributions: HalvingRandomSearchCVJobSendRequestModel_HalvingRandomSearchCVAlgorithmParamsParamDistributionsModel;
  /** Number of algorithm iterations. */
  n_iter: number;
  /** Random seed used to control reproducibility. */
  random_state: number;
}
/** Halving Random Search CV algorithm params estimator configuration supplied in the job request. */
export interface HalvingRandomSearchCVJobSendRequestModel_HalvingRandomSearchCVAlgorithmParamsEstimatorModel {
  /** Type parameter. */
  type: string;
  /** Params parameter. */
  params: HalvingRandomSearchCVJobSendRequestModel_HalvingRandomSearchCVAlgorithmParamsEstimatorModelParamsModel;
}
/** Halving Random Search CV algorithm params param distributions configuration supplied in the job request. */
export interface HalvingRandomSearchCVJobSendRequestModel_HalvingRandomSearchCVAlgorithmParamsParamDistributionsModel {
  /** C parameter. */
  C: Array<number>;
}
/** Halving Random Search CV algorithm params estimator model params configuration supplied in the job request. */
export interface HalvingRandomSearchCVJobSendRequestModel_HalvingRandomSearchCVAlgorithmParamsEstimatorModelParamsModel {
  /** Maximum number of algorithm iterations. */
  max_iter: number;
}
/** Request contract for submitting a Check Cv job. */
export interface CheckCvJobSendRequestModel {
  /** Input data and configuration for the operation. */
  input: CheckCvJobSendRequestModel_CheckCvInputModel;
  /** Output artifact configuration and storage metadata. */
  output: ParallelModelModelSelectionOutputModel;
  /** Requested server-side execution timeout, in seconds. */
  request_timeout_seconds?: number;
}
/** Check Cv input configuration supplied in the job request. */
export interface CheckCvJobSendRequestModel_CheckCvInputModel {
  /** Blob identifier of the input dataset. */
  input_blob_id: string;
  /** Ordered names of input feature columns. */
  feature_columns: Array<string>;
  /** Format of the input dataset file. */
  file_format: string;
  /** Identifier of the dataset generation or loading algorithm. */
  algorithm_type: string;
  /** Parameters supplied to the dataset algorithm. */
  algorithm_params: CheckCvJobSendRequestModel_CheckCvAlgorithmParamsModel;
  /** Evaluation value for this contract. */
  evaluation?: unknown | null;
  /** Whether graph artifacts are requested. */
  generate_graphs: boolean;
  /** Name of the target or label column. */
  target_column: string;
}
/** Check Cv algorithm params configuration supplied in the job request. */
export interface CheckCvJobSendRequestModel_CheckCvAlgorithmParamsModel {
  /** Cross-validation configuration or number of folds. */
  cv: number;
  /** Classifier parameter. */
  classifier: boolean;
}
/** Request contract for submitting a Group K Fold job. */
export interface GroupKFoldJobSendRequestModel {
  /** Input data and configuration for the operation. */
  input: GroupKFoldJobSendRequestModel_GroupKFoldInputModel;
  /** Output artifact configuration and storage metadata. */
  output: ParallelModelModelSelectionOutputModel;
  /** Requested server-side execution timeout, in seconds. */
  request_timeout_seconds?: number;
}
/** Group K Fold input configuration supplied in the job request. */
export interface GroupKFoldJobSendRequestModel_GroupKFoldInputModel {
  /** Blob identifier of the input dataset. */
  input_blob_id: string;
  /** Ordered names of input feature columns. */
  feature_columns: Array<string>;
  /** Format of the input dataset file. */
  file_format: string;
  /** Identifier of the dataset generation or loading algorithm. */
  algorithm_type: string;
  /** Parameters supplied to the dataset algorithm. */
  algorithm_params: GroupKFoldJobSendRequestModel_GroupKFoldAlgorithmParamsModel;
  /** Group column value for this contract. */
  group_column: string;
  /** Evaluation value for this contract. */
  evaluation?: unknown | null;
  /** Whether graph artifacts are requested. */
  generate_graphs: boolean;
  /** Name of the target or label column. */
  target_column: string;
}
/** Group K Fold algorithm params configuration supplied in the job request. */
export interface GroupKFoldJobSendRequestModel_GroupKFoldAlgorithmParamsModel {
  /** Number of cross-validation splits. */
  n_splits: number;
}
/** Request contract for submitting a Train Test Split job. */
export interface TrainTestSplitJobSendRequestModel {
  /** Input data and configuration for the operation. */
  input: TrainTestSplitJobSendRequestModel_TrainTestSplitInputModel;
  /** Output artifact configuration and storage metadata. */
  output: ParallelModelModelSelectionOutputModel;
  /** Requested server-side execution timeout, in seconds. */
  request_timeout_seconds?: number;
}
/** Train Test Split input configuration supplied in the job request. */
export interface TrainTestSplitJobSendRequestModel_TrainTestSplitInputModel {
  /** Blob identifier of the input dataset. */
  input_blob_id: string;
  /** Ordered names of input feature columns. */
  feature_columns: Array<string>;
  /** Format of the input dataset file. */
  file_format: string;
  /** Identifier of the dataset generation or loading algorithm. */
  algorithm_type: string;
  /** Parameters supplied to the dataset algorithm. */
  algorithm_params: TrainTestSplitJobSendRequestModel_TrainTestSplitAlgorithmParamsModel;
  /** Evaluation value for this contract. */
  evaluation: TrainTestSplitJobSendRequestModel_TrainTestSplitInputEvaluationModel;
  /** Whether graph artifacts are requested. */
  generate_graphs: boolean;
  /** Name of the target or label column. */
  target_column: string;
}
/** Train Test Split algorithm params configuration supplied in the job request. */
export interface TrainTestSplitJobSendRequestModel_TrainTestSplitAlgorithmParamsModel {
  /** Requested size or proportion of the test partition. */
  test_size: number;
  /** Random seed used to control reproducibility. */
  random_state: number;
  /** Whether samples are shuffled before splitting. */
  shuffle: boolean;
  /** Whether or how the split is stratified, as specified by this contract. */
  stratify: boolean;
}
/** Train Test Split input evaluation configuration supplied in the job request. */
export interface TrainTestSplitJobSendRequestModel_TrainTestSplitInputEvaluationModel {
  /** Requested size or proportion of the test partition. */
  test_size: number;
  /** Random seed used to control reproducibility. */
  random_state: number;
  /** Whether samples are shuffled before splitting. */
  shuffle: boolean;
  /** Whether or how the split is stratified, as specified by this contract. */
  stratify: boolean;
}
/** Request contract for submitting a Permutation Test Score job. */
export interface PermutationTestScoreJobSendRequestModel {
  /** Input data and configuration for the operation. */
  input: PermutationTestScoreJobSendRequestModel_PermutationTestScoreInputModel;
  /** Output artifact configuration and storage metadata. */
  output: ParallelModelModelSelectionOutputModel;
  /** Requested server-side execution timeout, in seconds. */
  request_timeout_seconds?: number;
}
/** Permutation Test Score input configuration supplied in the job request. */
export interface PermutationTestScoreJobSendRequestModel_PermutationTestScoreInputModel {
  /** Blob identifier of the input dataset. */
  input_blob_id: string;
  /** Ordered names of input feature columns. */
  feature_columns: Array<string>;
  /** Format of the input dataset file. */
  file_format: string;
  /** Identifier of the dataset generation or loading algorithm. */
  algorithm_type: string;
  /** Parameters supplied to the dataset algorithm. */
  algorithm_params: PermutationTestScoreJobSendRequestModel_PermutationTestScoreAlgorithmParamsModel;
  /** Evaluation value for this contract. */
  evaluation?: unknown | null;
  /** Whether graph artifacts are requested. */
  generate_graphs: boolean;
  /** Name of the target or label column. */
  target_column: string;
}
/** Permutation Test Score algorithm params configuration supplied in the job request. */
export interface PermutationTestScoreJobSendRequestModel_PermutationTestScoreAlgorithmParamsModel {
  /** Estimator parameter. */
  estimator: PermutationTestScoreJobSendRequestModel_PermutationTestScoreAlgorithmParamsEstimatorModel;
  /** Cross-validation configuration or number of folds. */
  cv: number;
  /** Requested or reported number of jobs. */
  n_jobs: number;
  /** Requested or reported number of permutations. */
  n_permutations: number;
  /** Random seed used to control reproducibility. */
  random_state: number;
}
/** Permutation Test Score algorithm params estimator configuration supplied in the job request. */
export interface PermutationTestScoreJobSendRequestModel_PermutationTestScoreAlgorithmParamsEstimatorModel {
  /** Type parameter. */
  type: string;
  /** Params parameter. */
  params: PermutationTestScoreJobSendRequestModel_PermutationTestScoreAlgorithmParamsEstimatorModelParamsModel;
}
/** Permutation Test Score algorithm params estimator model params configuration supplied in the job request. */
export interface PermutationTestScoreJobSendRequestModel_PermutationTestScoreAlgorithmParamsEstimatorModelParamsModel {
  /** Maximum number of algorithm iterations. */
  max_iter: number;
}
/** Request contract for submitting a Leave One Group Out job. */
export interface LeaveOneGroupOutJobSendRequestModel {
  /** Input data and configuration for the operation. */
  input: LeaveOneGroupOutJobSendRequestModel_LeaveOneGroupOutInputModel;
  /** Output artifact configuration and storage metadata. */
  output: ParallelModelModelSelectionOutputModel;
  /** Requested server-side execution timeout, in seconds. */
  request_timeout_seconds?: number;
}
/** Leave One Group Out input configuration supplied in the job request. */
export interface LeaveOneGroupOutJobSendRequestModel_LeaveOneGroupOutInputModel {
  /** Blob identifier of the input dataset. */
  input_blob_id: string;
  /** Ordered names of input feature columns. */
  feature_columns: Array<string>;
  /** Format of the input dataset file. */
  file_format: string;
  /** Identifier of the dataset generation or loading algorithm. */
  algorithm_type: string;
  /** Parameters supplied to the dataset algorithm. */
  algorithm_params: LeaveOneGroupOutJobSendRequestModel_LeaveOneGroupOutAlgorithmParamsModel;
  /** Group column value for this contract. */
  group_column: string;
  /** Evaluation value for this contract. */
  evaluation?: unknown | null;
  /** Whether graph artifacts are requested. */
  generate_graphs: boolean;
  /** Name of the target or label column. */
  target_column: string;
}
/** Leave One Group Out algorithm params configuration supplied in the job request. */
export interface LeaveOneGroupOutJobSendRequestModel_LeaveOneGroupOutAlgorithmParamsModel {
}
/** Request contract for submitting a Validation Curve job. */
export interface ValidationCurveJobSendRequestModel {
  /** Input data and configuration for the operation. */
  input: ValidationCurveJobSendRequestModel_ValidationCurveInputModel;
  /** Output artifact configuration and storage metadata. */
  output: ParallelModelModelSelectionOutputModel;
  /** Requested server-side execution timeout, in seconds. */
  request_timeout_seconds?: number;
}
/** Validation Curve input configuration supplied in the job request. */
export interface ValidationCurveJobSendRequestModel_ValidationCurveInputModel {
  /** Blob identifier of the input dataset. */
  input_blob_id: string;
  /** Ordered names of input feature columns. */
  feature_columns: Array<string>;
  /** Format of the input dataset file. */
  file_format: string;
  /** Identifier of the dataset generation or loading algorithm. */
  algorithm_type: string;
  /** Parameters supplied to the dataset algorithm. */
  algorithm_params: ValidationCurveJobSendRequestModel_ValidationCurveAlgorithmParamsModel;
  /** Evaluation value for this contract. */
  evaluation?: unknown | null;
  /** Whether graph artifacts are requested. */
  generate_graphs: boolean;
  /** Name of the target or label column. */
  target_column: string;
}
/** Validation Curve algorithm params configuration supplied in the job request. */
export interface ValidationCurveJobSendRequestModel_ValidationCurveAlgorithmParamsModel {
  /** Estimator parameter. */
  estimator: ValidationCurveJobSendRequestModel_ValidationCurveAlgorithmParamsEstimatorModel;
  /** Cross-validation configuration or number of folds. */
  cv: number;
  /** Requested or reported number of jobs. */
  n_jobs: number;
  /** Param name parameter. */
  param_name: string;
  /** Param range parameter. */
  param_range: Array<number>;
}
/** Validation Curve algorithm params estimator configuration supplied in the job request. */
export interface ValidationCurveJobSendRequestModel_ValidationCurveAlgorithmParamsEstimatorModel {
  /** Type parameter. */
  type: string;
  /** Params parameter. */
  params: ValidationCurveJobSendRequestModel_ValidationCurveAlgorithmParamsEstimatorModelParamsModel;
}
/** Validation Curve algorithm params estimator model params configuration supplied in the job request. */
export interface ValidationCurveJobSendRequestModel_ValidationCurveAlgorithmParamsEstimatorModelParamsModel {
  /** Maximum number of algorithm iterations. */
  max_iter: number;
}
/** Request contract for submitting a Parameter Sampler job. */
export interface ParameterSamplerJobSendRequestModel {
  /** Input data and configuration for the operation. */
  input: ParameterSamplerJobSendRequestModel_ParameterSamplerInputModel;
  /** Output artifact configuration and storage metadata. */
  output: ParallelModelModelSelectionOutputModel;
  /** Requested server-side execution timeout, in seconds. */
  request_timeout_seconds?: number;
}
/** Parameter Sampler input configuration supplied in the job request. */
export interface ParameterSamplerJobSendRequestModel_ParameterSamplerInputModel {
  /** Blob identifier of the input dataset. */
  input_blob_id: string;
  /** Ordered names of input feature columns. */
  feature_columns: Array<string>;
  /** Format of the input dataset file. */
  file_format: string;
  /** Identifier of the dataset generation or loading algorithm. */
  algorithm_type: string;
  /** Parameters supplied to the dataset algorithm. */
  algorithm_params: ParameterSamplerJobSendRequestModel_ParameterSamplerAlgorithmParamsModel;
  /** Evaluation value for this contract. */
  evaluation?: unknown | null;
  /** Whether graph artifacts are requested. */
  generate_graphs: boolean;
  /** Name of the target or label column. */
  target_column?: unknown | null;
}
/** Parameter Sampler algorithm params configuration supplied in the job request. */
export interface ParameterSamplerJobSendRequestModel_ParameterSamplerAlgorithmParamsModel {
  /** Param distributions parameter. */
  param_distributions: ParameterSamplerJobSendRequestModel_ParameterSamplerAlgorithmParamsParamDistributionsModel;
  /** Number of algorithm iterations. */
  n_iter: number;
  /** Random seed used to control reproducibility. */
  random_state: number;
}
/** Parameter Sampler algorithm params param distributions configuration supplied in the job request. */
export interface ParameterSamplerJobSendRequestModel_ParameterSamplerAlgorithmParamsParamDistributionsModel {
  /** C parameter. */
  C: Array<number>;
}
/** Request contract for submitting a Leave P Groups Out job. */
export interface LeavePGroupsOutJobSendRequestModel {
  /** Input data and configuration for the operation. */
  input: LeavePGroupsOutJobSendRequestModel_LeavePGroupsOutInputModel;
  /** Output artifact configuration and storage metadata. */
  output: ParallelModelModelSelectionOutputModel;
  /** Requested server-side execution timeout, in seconds. */
  request_timeout_seconds?: number;
}
/** Leave P Groups Out input configuration supplied in the job request. */
export interface LeavePGroupsOutJobSendRequestModel_LeavePGroupsOutInputModel {
  /** Blob identifier of the input dataset. */
  input_blob_id: string;
  /** Ordered names of input feature columns. */
  feature_columns: Array<string>;
  /** Format of the input dataset file. */
  file_format: string;
  /** Identifier of the dataset generation or loading algorithm. */
  algorithm_type: string;
  /** Parameters supplied to the dataset algorithm. */
  algorithm_params: LeavePGroupsOutJobSendRequestModel_LeavePGroupsOutAlgorithmParamsModel;
  /** Group column value for this contract. */
  group_column: string;
  /** Evaluation value for this contract. */
  evaluation?: unknown | null;
  /** Whether graph artifacts are requested. */
  generate_graphs: boolean;
  /** Name of the target or label column. */
  target_column: string;
}
/** Leave P Groups Out algorithm params configuration supplied in the job request. */
export interface LeavePGroupsOutJobSendRequestModel_LeavePGroupsOutAlgorithmParamsModel {
  /** Requested or reported number of groups. */
  n_groups: number;
}
/** Request contract for submitting a Randomized Search CV job. */
export interface RandomizedSearchCVJobSendRequestModel {
  /** Input data and configuration for the operation. */
  input: RandomizedSearchCVJobSendRequestModel_RandomizedSearchCVInputModel;
  /** Output artifact configuration and storage metadata. */
  output: ParallelModelModelSelectionOutputModel;
  /** Requested server-side execution timeout, in seconds. */
  request_timeout_seconds?: number;
}
/** Randomized Search CV input configuration supplied in the job request. */
export interface RandomizedSearchCVJobSendRequestModel_RandomizedSearchCVInputModel {
  /** Blob identifier of the input dataset. */
  input_blob_id: string;
  /** Ordered names of input feature columns. */
  feature_columns: Array<string>;
  /** Format of the input dataset file. */
  file_format: string;
  /** Identifier of the dataset generation or loading algorithm. */
  algorithm_type: string;
  /** Parameters supplied to the dataset algorithm. */
  algorithm_params: RandomizedSearchCVJobSendRequestModel_RandomizedSearchCVAlgorithmParamsModel;
  /** Evaluation value for this contract. */
  evaluation?: unknown | null;
  /** Whether graph artifacts are requested. */
  generate_graphs: boolean;
  /** Name of the target or label column. */
  target_column: string;
}
/** Randomized Search CV algorithm params configuration supplied in the job request. */
export interface RandomizedSearchCVJobSendRequestModel_RandomizedSearchCVAlgorithmParamsModel {
  /** Estimator parameter. */
  estimator: RandomizedSearchCVJobSendRequestModel_RandomizedSearchCVAlgorithmParamsEstimatorModel;
  /** Cross-validation configuration or number of folds. */
  cv: number;
  /** Requested or reported number of jobs. */
  n_jobs: number;
  /** Param distributions parameter. */
  param_distributions: RandomizedSearchCVJobSendRequestModel_RandomizedSearchCVAlgorithmParamsParamDistributionsModel;
  /** Number of algorithm iterations. */
  n_iter: number;
  /** Random seed used to control reproducibility. */
  random_state: number;
}
/** Randomized Search CV algorithm params estimator configuration supplied in the job request. */
export interface RandomizedSearchCVJobSendRequestModel_RandomizedSearchCVAlgorithmParamsEstimatorModel {
  /** Type parameter. */
  type: string;
  /** Params parameter. */
  params: RandomizedSearchCVJobSendRequestModel_RandomizedSearchCVAlgorithmParamsEstimatorModelParamsModel;
}
/** Randomized Search CV algorithm params param distributions configuration supplied in the job request. */
export interface RandomizedSearchCVJobSendRequestModel_RandomizedSearchCVAlgorithmParamsParamDistributionsModel {
  /** C parameter. */
  C: Array<number>;
}
/** Randomized Search CV algorithm params estimator model params configuration supplied in the job request. */
export interface RandomizedSearchCVJobSendRequestModel_RandomizedSearchCVAlgorithmParamsEstimatorModelParamsModel {
  /** Maximum number of algorithm iterations. */
  max_iter: number;
}
/** Request contract for submitting a Cross Validate job. */
export interface CrossValidateJobSendRequestModel {
  /** Input data and configuration for the operation. */
  input: CrossValidateJobSendRequestModel_CrossValidateInputModel;
  /** Output artifact configuration and storage metadata. */
  output: ParallelModelModelSelectionOutputModel;
  /** Requested server-side execution timeout, in seconds. */
  request_timeout_seconds?: number;
}
/** Cross Validate input configuration supplied in the job request. */
export interface CrossValidateJobSendRequestModel_CrossValidateInputModel {
  /** Blob identifier of the input dataset. */
  input_blob_id: string;
  /** Ordered names of input feature columns. */
  feature_columns: Array<string>;
  /** Format of the input dataset file. */
  file_format: string;
  /** Identifier of the dataset generation or loading algorithm. */
  algorithm_type: string;
  /** Parameters supplied to the dataset algorithm. */
  algorithm_params: CrossValidateJobSendRequestModel_CrossValidateAlgorithmParamsModel;
  /** Evaluation value for this contract. */
  evaluation?: unknown | null;
  /** Whether graph artifacts are requested. */
  generate_graphs: boolean;
  /** Name of the target or label column. */
  target_column: string;
}
/** Cross Validate algorithm params configuration supplied in the job request. */
export interface CrossValidateJobSendRequestModel_CrossValidateAlgorithmParamsModel {
  /** Estimator parameter. */
  estimator: CrossValidateJobSendRequestModel_CrossValidateAlgorithmParamsEstimatorModel;
  /** Cross-validation configuration or number of folds. */
  cv: number;
  /** Requested or reported number of jobs. */
  n_jobs: number;
}
/** Cross Validate algorithm params estimator configuration supplied in the job request. */
export interface CrossValidateJobSendRequestModel_CrossValidateAlgorithmParamsEstimatorModel {
  /** Type parameter. */
  type: string;
  /** Params parameter. */
  params: CrossValidateJobSendRequestModel_CrossValidateAlgorithmParamsEstimatorModelParamsModel;
}
/** Cross Validate algorithm params estimator model params configuration supplied in the job request. */
export interface CrossValidateJobSendRequestModel_CrossValidateAlgorithmParamsEstimatorModelParamsModel {
  /** Maximum number of algorithm iterations. */
  max_iter: number;
}
/** Request contract for submitting a Time Series Split job. */
export interface TimeSeriesSplitJobSendRequestModel {
  /** Input data and configuration for the operation. */
  input: TimeSeriesSplitJobSendRequestModel_TimeSeriesSplitInputModel;
  /** Output artifact configuration and storage metadata. */
  output: ParallelModelModelSelectionOutputModel;
  /** Requested server-side execution timeout, in seconds. */
  request_timeout_seconds?: number;
}
/** Time Series Split input configuration supplied in the job request. */
export interface TimeSeriesSplitJobSendRequestModel_TimeSeriesSplitInputModel {
  /** Blob identifier of the input dataset. */
  input_blob_id: string;
  /** Ordered names of input feature columns. */
  feature_columns: Array<string>;
  /** Format of the input dataset file. */
  file_format: string;
  /** Identifier of the dataset generation or loading algorithm. */
  algorithm_type: string;
  /** Parameters supplied to the dataset algorithm. */
  algorithm_params: TimeSeriesSplitJobSendRequestModel_TimeSeriesSplitAlgorithmParamsModel;
  /** Evaluation value for this contract. */
  evaluation?: unknown | null;
  /** Whether graph artifacts are requested. */
  generate_graphs: boolean;
  /** Name of the target or label column. */
  target_column: string;
}
/** Time Series Split algorithm params configuration supplied in the job request. */
export interface TimeSeriesSplitJobSendRequestModel_TimeSeriesSplitAlgorithmParamsModel {
  /** Number of cross-validation splits. */
  n_splits: number;
}
/** Request contract for submitting a Predefined Split job. */
export interface PredefinedSplitJobSendRequestModel {
  /** Input data and configuration for the operation. */
  input: PredefinedSplitJobSendRequestModel_PredefinedSplitInputModel;
  /** Output artifact configuration and storage metadata. */
  output: ParallelModelModelSelectionOutputModel;
  /** Requested server-side execution timeout, in seconds. */
  request_timeout_seconds?: number;
}
/** Predefined Split input configuration supplied in the job request. */
export interface PredefinedSplitJobSendRequestModel_PredefinedSplitInputModel {
  /** Blob identifier of the input dataset. */
  input_blob_id: string;
  /** Ordered names of input feature columns. */
  feature_columns: Array<string>;
  /** Format of the input dataset file. */
  file_format: string;
  /** Identifier of the dataset generation or loading algorithm. */
  algorithm_type: string;
  /** Parameters supplied to the dataset algorithm. */
  algorithm_params: PredefinedSplitJobSendRequestModel_PredefinedSplitAlgorithmParamsModel;
  /** Fold column value for this contract. */
  fold_column: string;
  /** Evaluation value for this contract. */
  evaluation?: unknown | null;
  /** Whether graph artifacts are requested. */
  generate_graphs: boolean;
  /** Name of the target or label column. */
  target_column: string;
}
/** Predefined Split algorithm params configuration supplied in the job request. */
export interface PredefinedSplitJobSendRequestModel_PredefinedSplitAlgorithmParamsModel {
}
/** Request contract for submitting a Learning Curve job. */
export interface LearningCurveJobSendRequestModel {
  /** Input data and configuration for the operation. */
  input: LearningCurveJobSendRequestModel_LearningCurveInputModel;
  /** Output artifact configuration and storage metadata. */
  output: ParallelModelModelSelectionOutputModel;
  /** Requested server-side execution timeout, in seconds. */
  request_timeout_seconds?: number;
}
/** Learning Curve input configuration supplied in the job request. */
export interface LearningCurveJobSendRequestModel_LearningCurveInputModel {
  /** Blob identifier of the input dataset. */
  input_blob_id: string;
  /** Ordered names of input feature columns. */
  feature_columns: Array<string>;
  /** Format of the input dataset file. */
  file_format: string;
  /** Identifier of the dataset generation or loading algorithm. */
  algorithm_type: string;
  /** Parameters supplied to the dataset algorithm. */
  algorithm_params: LearningCurveJobSendRequestModel_LearningCurveAlgorithmParamsModel;
  /** Evaluation value for this contract. */
  evaluation?: unknown | null;
  /** Whether graph artifacts are requested. */
  generate_graphs: boolean;
  /** Name of the target or label column. */
  target_column: string;
}
/** Learning Curve algorithm params configuration supplied in the job request. */
export interface LearningCurveJobSendRequestModel_LearningCurveAlgorithmParamsModel {
  /** Estimator parameter. */
  estimator: LearningCurveJobSendRequestModel_LearningCurveAlgorithmParamsEstimatorModel;
  /** Cross-validation configuration or number of folds. */
  cv: number;
  /** Requested or reported number of jobs. */
  n_jobs: number;
  /** Train sizes parameter. */
  train_sizes: Array<number>;
  /** Whether samples are shuffled before splitting. */
  shuffle: boolean;
  /** Random seed used to control reproducibility. */
  random_state: number;
}
/** Learning Curve algorithm params estimator configuration supplied in the job request. */
export interface LearningCurveJobSendRequestModel_LearningCurveAlgorithmParamsEstimatorModel {
  /** Type parameter. */
  type: string;
  /** Params parameter. */
  params: LearningCurveJobSendRequestModel_LearningCurveAlgorithmParamsEstimatorModelParamsModel;
}
/** Learning Curve algorithm params estimator model params configuration supplied in the job request. */
export interface LearningCurveJobSendRequestModel_LearningCurveAlgorithmParamsEstimatorModelParamsModel {
  /** Maximum number of algorithm iterations. */
  max_iter: number;
}
/** Request contract for submitting a Learning Curve Display job. */
export interface LearningCurveDisplayJobSendRequestModel {
  /** Input data and configuration for the operation. */
  input: LearningCurveDisplayJobSendRequestModel_LearningCurveDisplayInputModel;
  /** Output artifact configuration and storage metadata. */
  output: ParallelModelModelSelectionOutputModel;
  /** Requested server-side execution timeout, in seconds. */
  request_timeout_seconds?: number;
}
/** Learning Curve Display input configuration supplied in the job request. */
export interface LearningCurveDisplayJobSendRequestModel_LearningCurveDisplayInputModel {
  /** Blob identifier of the input dataset. */
  input_blob_id: string;
  /** Ordered names of input feature columns. */
  feature_columns: Array<string>;
  /** Format of the input dataset file. */
  file_format: string;
  /** Identifier of the dataset generation or loading algorithm. */
  algorithm_type: string;
  /** Parameters supplied to the dataset algorithm. */
  algorithm_params: LearningCurveDisplayJobSendRequestModel_LearningCurveDisplayAlgorithmParamsModel;
  /** Evaluation value for this contract. */
  evaluation?: unknown | null;
  /** Whether graph artifacts are requested. */
  generate_graphs: boolean;
  /** Name of the target or label column. */
  target_column: string;
}
/** Learning Curve Display algorithm params configuration supplied in the job request. */
export interface LearningCurveDisplayJobSendRequestModel_LearningCurveDisplayAlgorithmParamsModel {
  /** Estimator parameter. */
  estimator: LearningCurveDisplayJobSendRequestModel_LearningCurveDisplayAlgorithmParamsEstimatorModel;
  /** Cross-validation configuration or number of folds. */
  cv: number;
  /** Requested or reported number of jobs. */
  n_jobs: number;
  /** Train sizes parameter. */
  train_sizes: Array<number>;
  /** Whether samples are shuffled before splitting. */
  shuffle: boolean;
  /** Random seed used to control reproducibility. */
  random_state: number;
}
/** Learning Curve Display algorithm params estimator configuration supplied in the job request. */
export interface LearningCurveDisplayJobSendRequestModel_LearningCurveDisplayAlgorithmParamsEstimatorModel {
  /** Type parameter. */
  type: string;
  /** Params parameter. */
  params: LearningCurveDisplayJobSendRequestModel_LearningCurveDisplayAlgorithmParamsEstimatorModelParamsModel;
}
/** Learning Curve Display algorithm params estimator model params configuration supplied in the job request. */
export interface LearningCurveDisplayJobSendRequestModel_LearningCurveDisplayAlgorithmParamsEstimatorModelParamsModel {
  /** Maximum number of algorithm iterations. */
  max_iter: number;
}
/** Request contract for submitting a Cross Val Score job. */
export interface CrossValScoreJobSendRequestModel {
  /** Input data and configuration for the operation. */
  input: CrossValScoreJobSendRequestModel_CrossValScoreInputModel;
  /** Output artifact configuration and storage metadata. */
  output: ParallelModelModelSelectionOutputModel;
  /** Requested server-side execution timeout, in seconds. */
  request_timeout_seconds?: number;
}
/** Cross Val Score input configuration supplied in the job request. */
export interface CrossValScoreJobSendRequestModel_CrossValScoreInputModel {
  /** Blob identifier of the input dataset. */
  input_blob_id: string;
  /** Ordered names of input feature columns. */
  feature_columns: Array<string>;
  /** Format of the input dataset file. */
  file_format: string;
  /** Identifier of the dataset generation or loading algorithm. */
  algorithm_type: string;
  /** Parameters supplied to the dataset algorithm. */
  algorithm_params: CrossValScoreJobSendRequestModel_CrossValScoreAlgorithmParamsModel;
  /** Evaluation value for this contract. */
  evaluation?: unknown | null;
  /** Whether graph artifacts are requested. */
  generate_graphs: boolean;
  /** Name of the target or label column. */
  target_column: string;
}
/** Cross Val Score algorithm params configuration supplied in the job request. */
export interface CrossValScoreJobSendRequestModel_CrossValScoreAlgorithmParamsModel {
  /** Estimator parameter. */
  estimator: CrossValScoreJobSendRequestModel_CrossValScoreAlgorithmParamsEstimatorModel;
  /** Cross-validation configuration or number of folds. */
  cv: number;
  /** Requested or reported number of jobs. */
  n_jobs: number;
}
/** Cross Val Score algorithm params estimator configuration supplied in the job request. */
export interface CrossValScoreJobSendRequestModel_CrossValScoreAlgorithmParamsEstimatorModel {
  /** Type parameter. */
  type: string;
  /** Params parameter. */
  params: CrossValScoreJobSendRequestModel_CrossValScoreAlgorithmParamsEstimatorModelParamsModel;
}
/** Cross Val Score algorithm params estimator model params configuration supplied in the job request. */
export interface CrossValScoreJobSendRequestModel_CrossValScoreAlgorithmParamsEstimatorModelParamsModel {
  /** Maximum number of algorithm iterations. */
  max_iter: number;
}
/** Request contract for submitting a Shuffle Split job. */
export interface ShuffleSplitJobSendRequestModel {
  /** Input data and configuration for the operation. */
  input: ShuffleSplitJobSendRequestModel_ShuffleSplitInputModel;
  /** Output artifact configuration and storage metadata. */
  output: ParallelModelModelSelectionOutputModel;
  /** Requested server-side execution timeout, in seconds. */
  request_timeout_seconds?: number;
}
/** Shuffle Split input configuration supplied in the job request. */
export interface ShuffleSplitJobSendRequestModel_ShuffleSplitInputModel {
  /** Blob identifier of the input dataset. */
  input_blob_id: string;
  /** Ordered names of input feature columns. */
  feature_columns: Array<string>;
  /** Format of the input dataset file. */
  file_format: string;
  /** Identifier of the dataset generation or loading algorithm. */
  algorithm_type: string;
  /** Parameters supplied to the dataset algorithm. */
  algorithm_params: ShuffleSplitJobSendRequestModel_ShuffleSplitAlgorithmParamsModel;
  /** Evaluation value for this contract. */
  evaluation?: unknown | null;
  /** Whether graph artifacts are requested. */
  generate_graphs: boolean;
  /** Name of the target or label column. */
  target_column: string;
}
/** Shuffle Split algorithm params configuration supplied in the job request. */
export interface ShuffleSplitJobSendRequestModel_ShuffleSplitAlgorithmParamsModel {
  /** Number of cross-validation splits. */
  n_splits: number;
  /** Requested size or proportion of the test partition. */
  test_size: number;
  /** Random seed used to control reproducibility. */
  random_state: number;
}
/** Request contract for submitting a Group Shuffle Split job. */
export interface GroupShuffleSplitJobSendRequestModel {
  /** Input data and configuration for the operation. */
  input: GroupShuffleSplitJobSendRequestModel_GroupShuffleSplitInputModel;
  /** Output artifact configuration and storage metadata. */
  output: ParallelModelModelSelectionOutputModel;
  /** Requested server-side execution timeout, in seconds. */
  request_timeout_seconds?: number;
}
/** Group Shuffle Split input configuration supplied in the job request. */
export interface GroupShuffleSplitJobSendRequestModel_GroupShuffleSplitInputModel {
  /** Blob identifier of the input dataset. */
  input_blob_id: string;
  /** Ordered names of input feature columns. */
  feature_columns: Array<string>;
  /** Format of the input dataset file. */
  file_format: string;
  /** Identifier of the dataset generation or loading algorithm. */
  algorithm_type: string;
  /** Parameters supplied to the dataset algorithm. */
  algorithm_params: GroupShuffleSplitJobSendRequestModel_GroupShuffleSplitAlgorithmParamsModel;
  /** Group column value for this contract. */
  group_column: string;
  /** Evaluation value for this contract. */
  evaluation?: unknown | null;
  /** Whether graph artifacts are requested. */
  generate_graphs: boolean;
  /** Name of the target or label column. */
  target_column: string;
}
/** Group Shuffle Split algorithm params configuration supplied in the job request. */
export interface GroupShuffleSplitJobSendRequestModel_GroupShuffleSplitAlgorithmParamsModel {
  /** Number of cross-validation splits. */
  n_splits: number;
  /** Requested size or proportion of the test partition. */
  test_size: number;
  /** Random seed used to control reproducibility. */
  random_state: number;
}
/** Request contract for submitting a Halving Grid Search CV job. */
export interface HalvingGridSearchCVJobSendRequestModel {
  /** Input data and configuration for the operation. */
  input: HalvingGridSearchCVJobSendRequestModel_HalvingGridSearchCVInputModel;
  /** Output artifact configuration and storage metadata. */
  output: ParallelModelModelSelectionOutputModel;
  /** Requested server-side execution timeout, in seconds. */
  request_timeout_seconds?: number;
}
/** Halving Grid Search CV input configuration supplied in the job request. */
export interface HalvingGridSearchCVJobSendRequestModel_HalvingGridSearchCVInputModel {
  /** Blob identifier of the input dataset. */
  input_blob_id: string;
  /** Ordered names of input feature columns. */
  feature_columns: Array<string>;
  /** Format of the input dataset file. */
  file_format: string;
  /** Identifier of the dataset generation or loading algorithm. */
  algorithm_type: string;
  /** Parameters supplied to the dataset algorithm. */
  algorithm_params: HalvingGridSearchCVJobSendRequestModel_HalvingGridSearchCVAlgorithmParamsModel;
  /** Evaluation value for this contract. */
  evaluation?: unknown | null;
  /** Whether graph artifacts are requested. */
  generate_graphs: boolean;
  /** Name of the target or label column. */
  target_column: string;
}
/** Halving Grid Search CV algorithm params configuration supplied in the job request. */
export interface HalvingGridSearchCVJobSendRequestModel_HalvingGridSearchCVAlgorithmParamsModel {
  /** Estimator parameter. */
  estimator: HalvingGridSearchCVJobSendRequestModel_HalvingGridSearchCVAlgorithmParamsEstimatorModel;
  /** Cross-validation configuration or number of folds. */
  cv: number;
  /** Requested or reported number of jobs. */
  n_jobs: number;
  /** Param grid parameter. */
  param_grid: HalvingGridSearchCVJobSendRequestModel_HalvingGridSearchCVAlgorithmParamsParamGridModel;
}
/** Halving Grid Search CV algorithm params estimator configuration supplied in the job request. */
export interface HalvingGridSearchCVJobSendRequestModel_HalvingGridSearchCVAlgorithmParamsEstimatorModel {
  /** Type parameter. */
  type: string;
  /** Params parameter. */
  params: HalvingGridSearchCVJobSendRequestModel_HalvingGridSearchCVAlgorithmParamsEstimatorModelParamsModel;
}
/** Halving Grid Search CV algorithm params param grid configuration supplied in the job request. */
export interface HalvingGridSearchCVJobSendRequestModel_HalvingGridSearchCVAlgorithmParamsParamGridModel {
  /** C parameter. */
  C: Array<number>;
}
/** Halving Grid Search CV algorithm params estimator model params configuration supplied in the job request. */
export interface HalvingGridSearchCVJobSendRequestModel_HalvingGridSearchCVAlgorithmParamsEstimatorModelParamsModel {
  /** Maximum number of algorithm iterations. */
  max_iter: number;
}
/** Request contract for submitting a Fixed Threshold Classifier job. */
export interface FixedThresholdClassifierJobSendRequestModel {
  /** Input data and configuration for the operation. */
  input: FixedThresholdClassifierJobSendRequestModel_FixedThresholdClassifierInputModel;
  /** Output artifact configuration and storage metadata. */
  output: ParallelModelModelSelectionOutputModel;
  /** Requested server-side execution timeout, in seconds. */
  request_timeout_seconds?: number;
}
/** Fixed Threshold Classifier input configuration supplied in the job request. */
export interface FixedThresholdClassifierJobSendRequestModel_FixedThresholdClassifierInputModel {
  /** Blob identifier of the input dataset. */
  input_blob_id: string;
  /** Ordered names of input feature columns. */
  feature_columns: Array<string>;
  /** Format of the input dataset file. */
  file_format: string;
  /** Identifier of the dataset generation or loading algorithm. */
  algorithm_type: string;
  /** Parameters supplied to the dataset algorithm. */
  algorithm_params: FixedThresholdClassifierJobSendRequestModel_FixedThresholdClassifierAlgorithmParamsModel;
  /** Evaluation value for this contract. */
  evaluation?: unknown | null;
  /** Whether graph artifacts are requested. */
  generate_graphs: boolean;
  /** Name of the target or label column. */
  target_column: string;
}
/** Fixed Threshold Classifier algorithm params configuration supplied in the job request. */
export interface FixedThresholdClassifierJobSendRequestModel_FixedThresholdClassifierAlgorithmParamsModel {
  /** Estimator parameter. */
  estimator: FixedThresholdClassifierJobSendRequestModel_FixedThresholdClassifierAlgorithmParamsEstimatorModel;
  /** Cross-validation configuration or number of folds. */
  cv: number;
  /** Requested or reported number of jobs. */
  n_jobs: number;
  /** Threshold parameter. */
  threshold: number;
  /** Response method parameter. */
  response_method: string;
}
/** Fixed Threshold Classifier algorithm params estimator configuration supplied in the job request. */
export interface FixedThresholdClassifierJobSendRequestModel_FixedThresholdClassifierAlgorithmParamsEstimatorModel {
  /** Type parameter. */
  type: string;
  /** Params parameter. */
  params: FixedThresholdClassifierJobSendRequestModel_FixedThresholdClassifierAlgorithmParamsEstimatorModelParamsModel;
}
/** Fixed Threshold Classifier algorithm params estimator model params configuration supplied in the job request. */
export interface FixedThresholdClassifierJobSendRequestModel_FixedThresholdClassifierAlgorithmParamsEstimatorModelParamsModel {
  /** Maximum number of algorithm iterations. */
  max_iter: number;
}
/** Request contract for submitting a Stratified K Fold job. */
export interface StratifiedKFoldJobSendRequestModel {
  /** Input data and configuration for the operation. */
  input: StratifiedKFoldJobSendRequestModel_StratifiedKFoldInputModel;
  /** Output artifact configuration and storage metadata. */
  output: ParallelModelModelSelectionOutputModel;
  /** Requested server-side execution timeout, in seconds. */
  request_timeout_seconds?: number;
}
/** Stratified K Fold input configuration supplied in the job request. */
export interface StratifiedKFoldJobSendRequestModel_StratifiedKFoldInputModel {
  /** Blob identifier of the input dataset. */
  input_blob_id: string;
  /** Ordered names of input feature columns. */
  feature_columns: Array<string>;
  /** Format of the input dataset file. */
  file_format: string;
  /** Identifier of the dataset generation or loading algorithm. */
  algorithm_type: string;
  /** Parameters supplied to the dataset algorithm. */
  algorithm_params: StratifiedKFoldJobSendRequestModel_StratifiedKFoldAlgorithmParamsModel;
  /** Evaluation value for this contract. */
  evaluation?: unknown | null;
  /** Whether graph artifacts are requested. */
  generate_graphs: boolean;
  /** Name of the target or label column. */
  target_column: string;
}
/** Stratified K Fold algorithm params configuration supplied in the job request. */
export interface StratifiedKFoldJobSendRequestModel_StratifiedKFoldAlgorithmParamsModel {
  /** Number of cross-validation splits. */
  n_splits: number;
  /** Whether samples are shuffled before splitting. */
  shuffle: boolean;
  /** Random seed used to control reproducibility. */
  random_state: number;
}
/** Request contract for submitting a Repeated Stratified K Fold job. */
export interface RepeatedStratifiedKFoldJobSendRequestModel {
  /** Input data and configuration for the operation. */
  input: RepeatedStratifiedKFoldJobSendRequestModel_RepeatedStratifiedKFoldInputModel;
  /** Output artifact configuration and storage metadata. */
  output: ParallelModelModelSelectionOutputModel;
  /** Requested server-side execution timeout, in seconds. */
  request_timeout_seconds?: number;
}
/** Repeated Stratified K Fold input configuration supplied in the job request. */
export interface RepeatedStratifiedKFoldJobSendRequestModel_RepeatedStratifiedKFoldInputModel {
  /** Blob identifier of the input dataset. */
  input_blob_id: string;
  /** Ordered names of input feature columns. */
  feature_columns: Array<string>;
  /** Format of the input dataset file. */
  file_format: string;
  /** Identifier of the dataset generation or loading algorithm. */
  algorithm_type: string;
  /** Parameters supplied to the dataset algorithm. */
  algorithm_params: RepeatedStratifiedKFoldJobSendRequestModel_RepeatedStratifiedKFoldAlgorithmParamsModel;
  /** Evaluation value for this contract. */
  evaluation?: unknown | null;
  /** Whether graph artifacts are requested. */
  generate_graphs: boolean;
  /** Name of the target or label column. */
  target_column: string;
}
/** Repeated Stratified K Fold algorithm params configuration supplied in the job request. */
export interface RepeatedStratifiedKFoldJobSendRequestModel_RepeatedStratifiedKFoldAlgorithmParamsModel {
  /** Number of cross-validation splits. */
  n_splits: number;
  /** Requested or reported number of repeats. */
  n_repeats: number;
  /** Random seed used to control reproducibility. */
  random_state: number;
}
/** Request contract for submitting a Validation Curve Display job. */
export interface ValidationCurveDisplayJobSendRequestModel {
  /** Input data and configuration for the operation. */
  input: ValidationCurveDisplayJobSendRequestModel_ValidationCurveDisplayInputModel;
  /** Output artifact configuration and storage metadata. */
  output: ParallelModelModelSelectionOutputModel;
  /** Requested server-side execution timeout, in seconds. */
  request_timeout_seconds?: number;
}
/** Validation Curve Display input configuration supplied in the job request. */
export interface ValidationCurveDisplayJobSendRequestModel_ValidationCurveDisplayInputModel {
  /** Blob identifier of the input dataset. */
  input_blob_id: string;
  /** Ordered names of input feature columns. */
  feature_columns: Array<string>;
  /** Format of the input dataset file. */
  file_format: string;
  /** Identifier of the dataset generation or loading algorithm. */
  algorithm_type: string;
  /** Parameters supplied to the dataset algorithm. */
  algorithm_params: ValidationCurveDisplayJobSendRequestModel_ValidationCurveDisplayAlgorithmParamsModel;
  /** Evaluation value for this contract. */
  evaluation?: unknown | null;
  /** Whether graph artifacts are requested. */
  generate_graphs: boolean;
  /** Name of the target or label column. */
  target_column: string;
}
/** Validation Curve Display algorithm params configuration supplied in the job request. */
export interface ValidationCurveDisplayJobSendRequestModel_ValidationCurveDisplayAlgorithmParamsModel {
  /** Estimator parameter. */
  estimator: ValidationCurveDisplayJobSendRequestModel_ValidationCurveDisplayAlgorithmParamsEstimatorModel;
  /** Cross-validation configuration or number of folds. */
  cv: number;
  /** Requested or reported number of jobs. */
  n_jobs: number;
  /** Param name parameter. */
  param_name: string;
  /** Param range parameter. */
  param_range: Array<number>;
}
/** Validation Curve Display algorithm params estimator configuration supplied in the job request. */
export interface ValidationCurveDisplayJobSendRequestModel_ValidationCurveDisplayAlgorithmParamsEstimatorModel {
  /** Type parameter. */
  type: string;
  /** Params parameter. */
  params: ValidationCurveDisplayJobSendRequestModel_ValidationCurveDisplayAlgorithmParamsEstimatorModelParamsModel;
}
/** Validation Curve Display algorithm params estimator model params configuration supplied in the job request. */
export interface ValidationCurveDisplayJobSendRequestModel_ValidationCurveDisplayAlgorithmParamsEstimatorModelParamsModel {
  /** Maximum number of algorithm iterations. */
  max_iter: number;
}
/** Request contract for submitting a Stratified Group K Fold job. */
export interface StratifiedGroupKFoldJobSendRequestModel {
  /** Input data and configuration for the operation. */
  input: StratifiedGroupKFoldJobSendRequestModel_StratifiedGroupKFoldInputModel;
  /** Output artifact configuration and storage metadata. */
  output: ParallelModelModelSelectionOutputModel;
  /** Requested server-side execution timeout, in seconds. */
  request_timeout_seconds?: number;
}
/** Stratified Group K Fold input configuration supplied in the job request. */
export interface StratifiedGroupKFoldJobSendRequestModel_StratifiedGroupKFoldInputModel {
  /** Blob identifier of the input dataset. */
  input_blob_id: string;
  /** Ordered names of input feature columns. */
  feature_columns: Array<string>;
  /** Format of the input dataset file. */
  file_format: string;
  /** Identifier of the dataset generation or loading algorithm. */
  algorithm_type: string;
  /** Parameters supplied to the dataset algorithm. */
  algorithm_params: StratifiedGroupKFoldJobSendRequestModel_StratifiedGroupKFoldAlgorithmParamsModel;
  /** Group column value for this contract. */
  group_column: string;
  /** Evaluation value for this contract. */
  evaluation?: unknown | null;
  /** Whether graph artifacts are requested. */
  generate_graphs: boolean;
  /** Name of the target or label column. */
  target_column: string;
}
/** Stratified Group K Fold algorithm params configuration supplied in the job request. */
export interface StratifiedGroupKFoldJobSendRequestModel_StratifiedGroupKFoldAlgorithmParamsModel {
  /** Number of cross-validation splits. */
  n_splits: number;
  /** Whether samples are shuffled before splitting. */
  shuffle: boolean;
  /** Random seed used to control reproducibility. */
  random_state: number;
}
/** Request contract for submitting a Cross Val Predict job. */
export interface CrossValPredictJobSendRequestModel {
  /** Input data and configuration for the operation. */
  input: CrossValPredictJobSendRequestModel_CrossValPredictInputModel;
  /** Output artifact configuration and storage metadata. */
  output: ParallelModelModelSelectionOutputModel;
  /** Requested server-side execution timeout, in seconds. */
  request_timeout_seconds?: number;
}
/** Cross Val Predict input configuration supplied in the job request. */
export interface CrossValPredictJobSendRequestModel_CrossValPredictInputModel {
  /** Blob identifier of the input dataset. */
  input_blob_id: string;
  /** Ordered names of input feature columns. */
  feature_columns: Array<string>;
  /** Format of the input dataset file. */
  file_format: string;
  /** Identifier of the dataset generation or loading algorithm. */
  algorithm_type: string;
  /** Parameters supplied to the dataset algorithm. */
  algorithm_params: CrossValPredictJobSendRequestModel_CrossValPredictAlgorithmParamsModel;
  /** Evaluation value for this contract. */
  evaluation?: unknown | null;
  /** Whether graph artifacts are requested. */
  generate_graphs: boolean;
  /** Name of the target or label column. */
  target_column: string;
}
/** Cross Val Predict algorithm params configuration supplied in the job request. */
export interface CrossValPredictJobSendRequestModel_CrossValPredictAlgorithmParamsModel {
  /** Estimator parameter. */
  estimator: CrossValPredictJobSendRequestModel_CrossValPredictAlgorithmParamsEstimatorModel;
  /** Cross-validation configuration or number of folds. */
  cv: number;
  /** Requested or reported number of jobs. */
  n_jobs: number;
  /** HTTP method used for the request. */
  method: string;
}
/** Cross Val Predict algorithm params estimator configuration supplied in the job request. */
export interface CrossValPredictJobSendRequestModel_CrossValPredictAlgorithmParamsEstimatorModel {
  /** Type parameter. */
  type: string;
  /** Params parameter. */
  params: CrossValPredictJobSendRequestModel_CrossValPredictAlgorithmParamsEstimatorModelParamsModel;
}
/** Cross Val Predict algorithm params estimator model params configuration supplied in the job request. */
export interface CrossValPredictJobSendRequestModel_CrossValPredictAlgorithmParamsEstimatorModelParamsModel {
  /** Maximum number of algorithm iterations. */
  max_iter: number;
}
/** Request contract for submitting a Linear SVC job. */
export interface LinearSVCJobSendRequestModel {
  /** Input data and configuration for the operation. */
  input: LinearSVCJobSendRequestModel_LinearSVCInputModel;
  /** Output artifact configuration and storage metadata. */
  output: ParallelModelSvmOutputModel;
  /** Requested server-side execution timeout, in seconds. */
  request_timeout_seconds?: number;
}
/** Linear SVC input configuration supplied in the job request. */
export interface LinearSVCJobSendRequestModel_LinearSVCInputModel {
  /** Blob identifier of the training dataset. */
  train_blob_id: string;
  /** Blob identifier of the test dataset. */
  test_blob_id: string;
  /** Algorithm identifier supplied to the worker. */
  classifier_type: string;
  /** Algorithm-specific parameter values supplied to the worker. */
  classifier_params: unknown;
  /** Ordered names of input feature columns. */
  feature_columns: Array<string>;
  /** Format of the input dataset file. */
  file_format: string;
  /** Name of the target or label column. */
  target_column: string;
  /** Whether graph artifacts are requested. */
  generate_graphs: boolean;
}
/** Request contract for submitting a Nu SVR job. */
export interface NuSVRJobSendRequestModel {
  /** Input data and configuration for the operation. */
  input: NuSVRJobSendRequestModel_NuSVRInputModel;
  /** Output artifact configuration and storage metadata. */
  output: ParallelModelSvmOutputModel;
  /** Requested server-side execution timeout, in seconds. */
  request_timeout_seconds?: number;
}
/** Nu SVR input configuration supplied in the job request. */
export interface NuSVRJobSendRequestModel_NuSVRInputModel {
  /** Blob identifier of the training dataset. */
  train_blob_id: string;
  /** Blob identifier of the test dataset. */
  test_blob_id: string;
  /** Algorithm identifier supplied to the worker. */
  classifier_type: string;
  /** Algorithm-specific parameter values supplied to the worker. */
  classifier_params: unknown;
  /** Ordered names of input feature columns. */
  feature_columns: Array<string>;
  /** Format of the input dataset file. */
  file_format: string;
  /** Name of the target or label column. */
  target_column: string;
  /** Whether graph artifacts are requested. */
  generate_graphs: boolean;
}
/** Request contract for submitting a One Class SVM job. */
export interface OneClassSVMJobSendRequestModel {
  /** Input data and configuration for the operation. */
  input: OneClassSVMJobSendRequestModel_OneClassSVMInputModel;
  /** Output artifact configuration and storage metadata. */
  output: ParallelModelSvmOutputModel;
  /** Requested server-side execution timeout, in seconds. */
  request_timeout_seconds?: number;
}
/** One Class SVM input configuration supplied in the job request. */
export interface OneClassSVMJobSendRequestModel_OneClassSVMInputModel {
  /** Blob identifier of the training dataset. */
  train_blob_id: string;
  /** Blob identifier of the test dataset. */
  test_blob_id: string;
  /** Algorithm identifier supplied to the worker. */
  classifier_type: string;
  /** Algorithm-specific parameter values supplied to the worker. */
  classifier_params: unknown;
  /** Ordered names of input feature columns. */
  feature_columns: Array<string>;
  /** Format of the input dataset file. */
  file_format: string;
  /** Name of the target or label column. */
  target_column?: string | null;
  /** Whether graph artifacts are requested. */
  generate_graphs: boolean;
}
/** Output artifact and storage configuration for Svm jobs. */
export interface ParallelModelSvmOutputModel {
  /** Name of the resource or output artifact. */
  name: string;
  /** Human-readable description of the resource. */
  description?: string | null;
  /** Storage record classification for the blob or artifact. */
  record_type?: string;
  /** Storage access tier for the blob or artifact. */
  access_tier?: string;
  /** Metadata tags associated with the resource. */
  tags?: Array<string>;
  /** Version identifier of the output artifact contract. */
  artifact_contract_version?: string;
}
/** Request contract for submitting a Linear SVR job. */
export interface LinearSVRJobSendRequestModel {
  /** Input data and configuration for the operation. */
  input: LinearSVRJobSendRequestModel_LinearSVRInputModel;
  /** Output artifact configuration and storage metadata. */
  output: ParallelModelSvmOutputModel;
  /** Requested server-side execution timeout, in seconds. */
  request_timeout_seconds?: number;
}
/** Linear SVR input configuration supplied in the job request. */
export interface LinearSVRJobSendRequestModel_LinearSVRInputModel {
  /** Blob identifier of the training dataset. */
  train_blob_id: string;
  /** Blob identifier of the test dataset. */
  test_blob_id: string;
  /** Algorithm identifier supplied to the worker. */
  classifier_type: string;
  /** Algorithm-specific parameter values supplied to the worker. */
  classifier_params: unknown;
  /** Ordered names of input feature columns. */
  feature_columns: Array<string>;
  /** Format of the input dataset file. */
  file_format: string;
  /** Name of the target or label column. */
  target_column: string;
  /** Whether graph artifacts are requested. */
  generate_graphs: boolean;
}
/** Supported request contracts for Svm job submission. */
export type IParallelModelSvmSendRequest = LinearSVCJobSendRequestModel | NuSVRJobSendRequestModel | OneClassSVMJobSendRequestModel | LinearSVRJobSendRequestModel | SVRJobSendRequestModel | SVCJobSendRequestModel | NuSVCJobSendRequestModel | L1MinCJobSendRequestModel;
/** Request contract for submitting a SVR job. */
export interface SVRJobSendRequestModel {
  /** Input data and configuration for the operation. */
  input: SVRJobSendRequestModel_SVRInputModel;
  /** Output artifact configuration and storage metadata. */
  output: ParallelModelSvmOutputModel;
  /** Requested server-side execution timeout, in seconds. */
  request_timeout_seconds?: number;
}
/** SVR input configuration supplied in the job request. */
export interface SVRJobSendRequestModel_SVRInputModel {
  /** Blob identifier of the training dataset. */
  train_blob_id: string;
  /** Blob identifier of the test dataset. */
  test_blob_id: string;
  /** Algorithm identifier supplied to the worker. */
  classifier_type: string;
  /** Algorithm-specific parameter values supplied to the worker. */
  classifier_params: unknown;
  /** Ordered names of input feature columns. */
  feature_columns: Array<string>;
  /** Format of the input dataset file. */
  file_format: string;
  /** Name of the target or label column. */
  target_column: string;
  /** Whether graph artifacts are requested. */
  generate_graphs: boolean;
}
/** Request contract for submitting a SVC job. */
export interface SVCJobSendRequestModel {
  /** Input data and configuration for the operation. */
  input: SVCJobSendRequestModel_SVCInputModel;
  /** Output artifact configuration and storage metadata. */
  output: ParallelModelSvmOutputModel;
  /** Requested server-side execution timeout, in seconds. */
  request_timeout_seconds?: number;
}
/** SVC input configuration supplied in the job request. */
export interface SVCJobSendRequestModel_SVCInputModel {
  /** Blob identifier of the training dataset. */
  train_blob_id: string;
  /** Blob identifier of the test dataset. */
  test_blob_id: string;
  /** Algorithm identifier supplied to the worker. */
  classifier_type: string;
  /** Algorithm-specific parameter values supplied to the worker. */
  classifier_params: unknown;
  /** Ordered names of input feature columns. */
  feature_columns: Array<string>;
  /** Format of the input dataset file. */
  file_format: string;
  /** Name of the target or label column. */
  target_column: string;
  /** Whether graph artifacts are requested. */
  generate_graphs: boolean;
}
/** Request contract for submitting a Nu SVC job. */
export interface NuSVCJobSendRequestModel {
  /** Input data and configuration for the operation. */
  input: NuSVCJobSendRequestModel_NuSVCInputModel;
  /** Output artifact configuration and storage metadata. */
  output: ParallelModelSvmOutputModel;
  /** Requested server-side execution timeout, in seconds. */
  request_timeout_seconds?: number;
}
/** Nu SVC input configuration supplied in the job request. */
export interface NuSVCJobSendRequestModel_NuSVCInputModel {
  /** Blob identifier of the training dataset. */
  train_blob_id: string;
  /** Blob identifier of the test dataset. */
  test_blob_id: string;
  /** Algorithm identifier supplied to the worker. */
  classifier_type: string;
  /** Algorithm-specific parameter values supplied to the worker. */
  classifier_params: unknown;
  /** Ordered names of input feature columns. */
  feature_columns: Array<string>;
  /** Format of the input dataset file. */
  file_format: string;
  /** Name of the target or label column. */
  target_column: string;
  /** Whether graph artifacts are requested. */
  generate_graphs: boolean;
}
/** Request contract for submitting a L1 Min C job. */
export interface L1MinCJobSendRequestModel {
  /** Input data and configuration for the operation. */
  input: L1MinCJobSendRequestModel_L1MinCInputModel;
  /** Output artifact configuration and storage metadata. */
  output: ParallelModelSvmOutputModel;
  /** Requested server-side execution timeout, in seconds. */
  request_timeout_seconds?: number;
}
/** L1 Min C input configuration supplied in the job request. */
export interface L1MinCJobSendRequestModel_L1MinCInputModel {
  /** Blob identifier of the training dataset. */
  train_blob_id: string;
  /** Blob identifier of the test dataset. */
  test_blob_id: string;
  /** Algorithm identifier supplied to the worker. */
  classifier_type: string;
  /** Algorithm-specific parameter values supplied to the worker. */
  classifier_params: unknown;
  /** Ordered names of input feature columns. */
  feature_columns: Array<string>;
  /** Format of the input dataset file. */
  file_format: string;
  /** Name of the target or label column. */
  target_column: string;
  /** Whether graph artifacts are requested. */
  generate_graphs: boolean;
}
/** Preprocessing Status Response contract used by the ParallelModel SDK. */
export type ParallelModelPreprocessingStatusResponseModel = ParallelModelPreprocessingStatusResponseModel_Success | ParallelModelPreprocessingStatusResponseModel_Error;
/** Success variant of the Preprocessing Status Response contract. */
export interface ParallelModelPreprocessingStatusResponseModel_Success {
  /** Reported operation start timestamp. */
  start_time?: string;
  /** Reported operation end timestamp. */
  end_time?: string;
  /** Reported elapsed execution time in milliseconds. */
  elapsed_milliseconds?: number;
  /** Identifier of the remote job. */
  job_id?: string;
  /** Reported status of the resource, job, or operation. */
  status?: string;
  /** Messaging topic associated with the job. */
  topic?: string;
  /** Messaging subscription associated with the job. */
  subscription?: string;
  /** Reported reason the job message was dead-lettered. */
  dead_letter_reason?: string | null;
  /** Additional error description for a dead-lettered job message. */
  dead_letter_error_description?: string | null;
}
/** Error variant of the Preprocessing Status Response contract. */
export interface ParallelModelPreprocessingStatusResponseModel_Error {
  /** Status code reported by the API or worker. */
  status_code?: number;
  /** Whether the operation or HTTP response indicates success. */
  ok?: boolean;
  /** Error code reported by the API or worker. */
  error_code?: string | null;
  /** Detail reported by the API or worker. */
  detail?: string;
  /** Trace id reported by the API or worker. */
  trace_id?: string | null;
}
/** Preprocessing Cancel Response contract used by the ParallelModel SDK. */
export type ParallelModelPreprocessingCancelResponseModel = ParallelModelPreprocessingCancelResponseModel_Success | ParallelModelPreprocessingCancelResponseModel_Error;
/** Success variant of the Preprocessing Cancel Response contract. */
export interface ParallelModelPreprocessingCancelResponseModel_Success {
  /** Reported operation start timestamp. */
  start_time?: string;
  /** Reported operation end timestamp. */
  end_time?: string;
  /** Reported elapsed execution time in milliseconds. */
  elapsed_milliseconds?: number;
  /** Identifier of the remote job. */
  job_id?: string;
  /** Reported status of the resource, job, or operation. */
  status?: string;
  /** Messaging topic associated with the job. */
  topic?: string;
  /** Messaging subscription associated with the job. */
  subscription?: string;
}
/** Error variant of the Preprocessing Cancel Response contract. */
export interface ParallelModelPreprocessingCancelResponseModel_Error {
  /** Status code reported by the API or worker. */
  status_code?: number;
  /** Whether the operation or HTTP response indicates success. */
  ok?: boolean;
  /** Error code reported by the API or worker. */
  error_code?: string | null;
  /** Detail reported by the API or worker. */
  detail?: string;
  /** Trace id reported by the API or worker. */
  trace_id?: string | null;
}
/** Preprocessing Extract Response contract used by the ParallelModel SDK. */
export interface ParallelModelPreprocessingExtractResponseModel {
  /** Reported operation start timestamp. */
  start_time?: string;
  /** Reported operation end timestamp. */
  end_time?: string;
  /** Reported elapsed execution time in milliseconds. */
  elapsed_milliseconds?: number;
  /** Reported status of the resource, job, or operation. */
  status?: string;
  /** Identifier of the ParallelModel model that owns the resource. */
  model_id?: string;
  /** Identifier of the blob from which the artifact was extracted. */
  source_blob_id?: string;
  /** Identifier of the newly uploaded extracted artifact. */
  uploaded_blob_id?: string;
  /** Name of the file reported by the worker. */
  filename?: string;
  /** Path of the source file within the artifact. */
  source_path?: string;
  /** Format of the source file. */
  source_format?: string;
  /** Size of the reported file or artifact in bytes. */
  size_bytes?: number;
  /** Status code reported for the artifact upload. */
  upload_status_code?: number;
}
/** Preprocessing Result Response contract used by the ParallelModel SDK. */
export interface ParallelModelPreprocessingResultResponseModel {
  /** Properties reported by the API or worker. */
  properties?: Record<string, unknown>;
}
/** Preprocessing Log Response contract used by the ParallelModel SDK. */
export interface ParallelModelPreprocessingLogResponseModel {
  /** Timestamp associated with the log entry. */
  timestamp?: string;
  /** Log content returned for the job. */
  log?: unknown;
}
/** Preprocessing Send Response contract used by the ParallelModel SDK. */
export interface ParallelModelPreprocessingSendResponseModel {
  /** Reported operation start timestamp. */
  start_time?: string;
  /** Reported operation end timestamp. */
  end_time?: string;
  /** Reported elapsed execution time in milliseconds. */
  elapsed_milliseconds?: number;
  /** Reported status of the resource, job, or operation. */
  status?: string | null;
  /** Identifier of the remote job. */
  job_id?: string;
  /** Messaging topic associated with the job. */
  topic?: string | null;
  /** Messaging subscription associated with the job. */
  subscription?: string | null;
  /** Published job request returned by the API. */
  send_request_model?: unknown | null;
}
/** Request contract for submitting a Normalize job. */
export interface NormalizeJobSendRequestModel {
  /** Input data and configuration for the operation. */
  input: NormalizeJobSendRequestModel_NormalizeInputModel;
  /** Output artifact configuration and storage metadata. */
  output: ParallelModelPreprocessingOutputModel;
  /** Requested server-side execution timeout, in seconds. */
  request_timeout_seconds?: number;
}
/** Normalize input configuration supplied in the job request. */
export interface NormalizeJobSendRequestModel_NormalizeInputModel {
  /** Blob identifier of the input dataset. */
  input_blob_id: string;
  /** Preprocessor type value for this contract. */
  preprocessor_type: string;
  /** Preprocessor params value for this contract. */
  preprocessor_params: NormalizeJobSendRequestModel_NormalizeParams;
  /** Ordered names of input feature columns. */
  feature_columns: Array<string>;
  /** Format of the input dataset file. */
  file_format: string;
  /** Name of the target or label column. */
  target_column?: string | null;
  /** Keep other columns value for this contract. */
  keep_other_columns: boolean;
  /** Whether graph artifacts are requested. */
  generate_graphs: boolean;
}
/** Normalize params configuration supplied in the job request. */
export interface NormalizeJobSendRequestModel_NormalizeParams {
  /** Return norm parameter. */
  return_norm: boolean;
}
/** Request contract for submitting a Quantile Transformer job. */
export interface QuantileTransformerJobSendRequestModel {
  /** Input data and configuration for the operation. */
  input: QuantileTransformerJobSendRequestModel_QuantileTransformerInputModel;
  /** Output artifact configuration and storage metadata. */
  output: ParallelModelPreprocessingOutputModel;
  /** Requested server-side execution timeout, in seconds. */
  request_timeout_seconds?: number;
}
/** Quantile Transformer input configuration supplied in the job request. */
export interface QuantileTransformerJobSendRequestModel_QuantileTransformerInputModel {
  /** Blob identifier of the input dataset. */
  input_blob_id: string;
  /** Preprocessor type value for this contract. */
  preprocessor_type: string;
  /** Preprocessor params value for this contract. */
  preprocessor_params: QuantileTransformerJobSendRequestModel_QuantileTransformerParams;
  /** Ordered names of input feature columns. */
  feature_columns: Array<string>;
  /** Format of the input dataset file. */
  file_format: string;
  /** Name of the target or label column. */
  target_column?: string | null;
  /** Keep other columns value for this contract. */
  keep_other_columns: boolean;
  /** Whether graph artifacts are requested. */
  generate_graphs: boolean;
}
/** Quantile Transformer params configuration supplied in the job request. */
export interface QuantileTransformerJobSendRequestModel_QuantileTransformerParams {
  /** Requested or reported number of quantiles. */
  n_quantiles: number;
  /** Random seed used to control reproducibility. */
  random_state?: number | null;
}
/** Request contract for submitting a Label Binarize job. */
export interface LabelBinarizeJobSendRequestModel {
  /** Input data and configuration for the operation. */
  input: LabelBinarizeJobSendRequestModel_LabelBinarizeInputModel;
  /** Output artifact configuration and storage metadata. */
  output: ParallelModelPreprocessingOutputModel;
  /** Requested server-side execution timeout, in seconds. */
  request_timeout_seconds?: number;
}
/** Label Binarize input configuration supplied in the job request. */
export interface LabelBinarizeJobSendRequestModel_LabelBinarizeInputModel {
  /** Blob identifier of the input dataset. */
  input_blob_id: string;
  /** Preprocessor type value for this contract. */
  preprocessor_type: string;
  /** Preprocessor params value for this contract. */
  preprocessor_params: LabelBinarizeJobSendRequestModel_LabelBinarizeParams;
  /** Ordered names of input feature columns. */
  feature_columns: Array<string>;
  /** Format of the input dataset file. */
  file_format: string;
  /** Name of the target or label column. */
  target_column: string;
  /** Keep other columns value for this contract. */
  keep_other_columns: boolean;
  /** Whether graph artifacts are requested. */
  generate_graphs: boolean;
}
/** Label Binarize params configuration supplied in the job request. */
export interface LabelBinarizeJobSendRequestModel_LabelBinarizeParams {
  /** Classes parameter. */
  classes: Array<number>;
}
/** Supported request contracts for Preprocessing job submission. */
export type IParallelModelPreprocessingSendRequest = NormalizeJobSendRequestModel | QuantileTransformerJobSendRequestModel | LabelBinarizeJobSendRequestModel | OneHotEncoderJobSendRequestModel | FunctionTransformerJobSendRequestModel | StandardScalerJobSendRequestModel | KBinsDiscretizerJobSendRequestModel;
/** Request contract for submitting a One Hot Encoder job. */
export interface OneHotEncoderJobSendRequestModel {
  /** Input data and configuration for the operation. */
  input: OneHotEncoderJobSendRequestModel_OneHotEncoderInputModel;
  /** Output artifact configuration and storage metadata. */
  output: ParallelModelPreprocessingOutputModel;
  /** Requested server-side execution timeout, in seconds. */
  request_timeout_seconds?: number;
}
/** One Hot Encoder input configuration supplied in the job request. */
export interface OneHotEncoderJobSendRequestModel_OneHotEncoderInputModel {
  /** Blob identifier of the input dataset. */
  input_blob_id: string;
  /** Preprocessor type value for this contract. */
  preprocessor_type: string;
  /** Preprocessor params value for this contract. */
  preprocessor_params: OneHotEncoderJobSendRequestModel_OneHotEncoderParams;
  /** Ordered names of input feature columns. */
  feature_columns: Array<string>;
  /** Format of the input dataset file. */
  file_format: string;
  /** Name of the target or label column. */
  target_column?: string | null;
  /** Keep other columns value for this contract. */
  keep_other_columns: boolean;
  /** Whether graph artifacts are requested. */
  generate_graphs: boolean;
}
/** One Hot Encoder params configuration supplied in the job request. */
export interface OneHotEncoderJobSendRequestModel_OneHotEncoderParams {
  /** Handle unknown parameter. */
  handle_unknown: string;
}
/** Request contract for submitting a Function Transformer job. */
export interface FunctionTransformerJobSendRequestModel {
  /** Input data and configuration for the operation. */
  input: FunctionTransformerJobSendRequestModel_FunctionTransformerInputModel;
  /** Output artifact configuration and storage metadata. */
  output: ParallelModelPreprocessingOutputModel;
  /** Requested server-side execution timeout, in seconds. */
  request_timeout_seconds?: number;
}
/** Function Transformer input configuration supplied in the job request. */
export interface FunctionTransformerJobSendRequestModel_FunctionTransformerInputModel {
  /** Blob identifier of the input dataset. */
  input_blob_id: string;
  /** Preprocessor type value for this contract. */
  preprocessor_type: string;
  /** Preprocessor params value for this contract. */
  preprocessor_params: FunctionTransformerJobSendRequestModel_FunctionTransformerParams;
  /** Ordered names of input feature columns. */
  feature_columns: Array<string>;
  /** Format of the input dataset file. */
  file_format: string;
  /** Name of the target or label column. */
  target_column?: string | null;
  /** Keep other columns value for this contract. */
  keep_other_columns: boolean;
  /** Whether graph artifacts are requested. */
  generate_graphs: boolean;
}
/** Function Transformer params configuration supplied in the job request. */
export interface FunctionTransformerJobSendRequestModel_FunctionTransformerParams {
  /** Func parameter. */
  func?: string | null;
  /** Inverse func parameter. */
  inverse_func?: string | null;
}
/** Request contract for submitting a Standard Scaler job. */
export interface StandardScalerJobSendRequestModel {
  /** Input data and configuration for the operation. */
  input: StandardScalerJobSendRequestModel_StandardScalerInputModel;
  /** Output artifact configuration and storage metadata. */
  output: ParallelModelPreprocessingOutputModel;
  /** Requested server-side execution timeout, in seconds. */
  request_timeout_seconds?: number;
}
/** Standard Scaler input configuration supplied in the job request. */
export interface StandardScalerJobSendRequestModel_StandardScalerInputModel {
  /** Blob identifier of the input dataset. */
  input_blob_id: string;
  /** Preprocessor type value for this contract. */
  preprocessor_type: string;
  /** Preprocessor params value for this contract. */
  preprocessor_params: StandardScalerJobSendRequestModel_StandardScalerParams;
  /** Ordered names of input feature columns. */
  feature_columns: Array<string>;
  /** Format of the input dataset file. */
  file_format: string;
  /** Name of the target or label column. */
  target_column?: string | null;
  /** Keep other columns value for this contract. */
  keep_other_columns: boolean;
  /** Whether graph artifacts are requested. */
  generate_graphs: boolean;
}
/** Standard Scaler params configuration supplied in the job request. */
export interface StandardScalerJobSendRequestModel_StandardScalerParams {
}
/** Output artifact and storage configuration for Preprocessing jobs. */
export interface ParallelModelPreprocessingOutputModel {
  /** Name of the resource or output artifact. */
  name: string;
  /** Human-readable description of the resource. */
  description?: string | null;
  /** Storage record classification for the blob or artifact. */
  record_type?: string;
  /** Storage access tier for the blob or artifact. */
  access_tier?: string;
  /** Metadata tags associated with the resource. */
  tags?: Array<string>;
}
/** Request contract for submitting a K Bins Discretizer job. */
export interface KBinsDiscretizerJobSendRequestModel {
  /** Input data and configuration for the operation. */
  input: KBinsDiscretizerJobSendRequestModel_KBinsDiscretizerInputModel;
  /** Output artifact configuration and storage metadata. */
  output: ParallelModelPreprocessingOutputModel;
  /** Requested server-side execution timeout, in seconds. */
  request_timeout_seconds?: number;
}
/** K Bins Discretizer input configuration supplied in the job request. */
export interface KBinsDiscretizerJobSendRequestModel_KBinsDiscretizerInputModel {
  /** Blob identifier of the input dataset. */
  input_blob_id: string;
  /** Preprocessor type value for this contract. */
  preprocessor_type: string;
  /** Preprocessor params value for this contract. */
  preprocessor_params: KBinsDiscretizerJobSendRequestModel_KBinsDiscretizerParams;
  /** Ordered names of input feature columns. */
  feature_columns: Array<string>;
  /** Format of the input dataset file. */
  file_format: string;
  /** Name of the target or label column. */
  target_column?: string | null;
  /** Keep other columns value for this contract. */
  keep_other_columns: boolean;
  /** Whether graph artifacts are requested. */
  generate_graphs: boolean;
}
/** K Bins Discretizer params configuration supplied in the job request. */
export interface KBinsDiscretizerJobSendRequestModel_KBinsDiscretizerParams {
  /** Requested or reported number of bins. */
  n_bins: number;
  /** Random seed used to control reproducibility. */
  random_state?: number | null;
}
/** Request contract for submitting a Mean Shift job. */
export interface MeanShiftJobSendRequestModel {
  /** Input data and configuration for the operation. */
  input: MeanShiftJobSendRequestModel_MeanShiftInputModel;
  /** Output artifact configuration and storage metadata. */
  output: ParallelModelClusterOutputModel;
  /** Requested server-side execution timeout, in seconds. */
  request_timeout_seconds?: number;
}
/** Mean Shift input configuration supplied in the job request. */
export interface MeanShiftJobSendRequestModel_MeanShiftInputModel {
  /** Blob identifier of the training dataset. */
  train_blob_id: string;
  /** Blob identifier of the test dataset. */
  test_blob_id: string;
  /** Algorithm identifier supplied to the worker. */
  classifier_type: "MeanShift";
  /** Algorithm-specific parameter values supplied to the worker. */
  classifier_params: MeanShiftJobSendRequestModel_MeanShiftClassifierParamsModel;
  /** Name of the input text column. */
  text_column: string;
  /** Format of the input dataset file. */
  file_format: string;
  /** Parameters used for text vectorization. */
  vectorizer_params: MeanShiftJobSendRequestModel_MeanShiftVectorizerParamsModel;
  /** Requested number of singular value decomposition components. */
  svd_components: number;
  /** Whether graph artifacts are requested. */
  generate_graphs: boolean;
}
/** Mean Shift classifier params configuration supplied in the job request. */
export interface MeanShiftJobSendRequestModel_MeanShiftClassifierParamsModel {
  /** Bandwidth of the mean shift kernel. */
  bandwidth: number;
  /** Whether to assign all samples to clusters. */
  cluster_all: boolean;
}
/** Mean Shift vectorizer params configuration supplied in the job request. */
export interface MeanShiftJobSendRequestModel_MeanShiftVectorizerParamsModel {
  /** Lower and upper bounds of the n-gram lengths. */
  ngram_range: Array<number>;
  /** Minimum document-frequency threshold for retaining terms. */
  min_df: number;
  /** Maximum number or selection rule for features, as accepted by the algorithm. */
  max_features: number;
}
/** Request contract for submitting a OPTICS job. */
export interface OPTICSJobSendRequestModel {
  /** Input data and configuration for the operation. */
  input: OPTICSJobSendRequestModel_OPTICSInputModel;
  /** Output artifact configuration and storage metadata. */
  output: ParallelModelClusterOutputModel;
  /** Requested server-side execution timeout, in seconds. */
  request_timeout_seconds?: number;
}
/** OPTICS input configuration supplied in the job request. */
export interface OPTICSJobSendRequestModel_OPTICSInputModel {
  /** Blob identifier of the training dataset. */
  train_blob_id: string;
  /** Algorithm identifier supplied to the worker. */
  classifier_type: "OPTICS";
  /** Algorithm-specific parameter values supplied to the worker. */
  classifier_params: OPTICSJobSendRequestModel_OPTICSClassifierParamsModel;
  /** Name of the input text column. */
  text_column: string;
  /** Format of the input dataset file. */
  file_format: string;
  /** Parameters used for text vectorization. */
  vectorizer_params: OPTICSJobSendRequestModel_OPTICSVectorizerParamsModel;
  /** Requested number of singular value decomposition components. */
  svd_components: number;
  /** Whether graph artifacts are requested. */
  generate_graphs: boolean;
}
/** OPTICS classifier params configuration supplied in the job request. */
export interface OPTICSJobSendRequestModel_OPTICSClassifierParamsModel {
  /** Minimum sample count used by the clustering algorithm. */
  min_samples: number;
  /** Minimum number of samples in a cluster. */
  min_cluster_size: number;
  /** Steepness threshold for OPTICS cluster extraction. */
  xi: number;
}
/** OPTICS vectorizer params configuration supplied in the job request. */
export interface OPTICSJobSendRequestModel_OPTICSVectorizerParamsModel {
  /** Lower and upper bounds of the n-gram lengths. */
  ngram_range: Array<number>;
  /** Minimum document-frequency threshold for retaining terms. */
  min_df: number;
  /** Maximum number or selection rule for features, as accepted by the algorithm. */
  max_features: number;
}
/** Request contract for submitting a Spectral Clustering job. */
export interface SpectralClusteringJobSendRequestModel {
  /** Input data and configuration for the operation. */
  input: SpectralClusteringJobSendRequestModel_SpectralClusteringInputModel;
  /** Output artifact configuration and storage metadata. */
  output: ParallelModelClusterOutputModel;
  /** Requested server-side execution timeout, in seconds. */
  request_timeout_seconds?: number;
}
/** Spectral Clustering input configuration supplied in the job request. */
export interface SpectralClusteringJobSendRequestModel_SpectralClusteringInputModel {
  /** Blob identifier of the training dataset. */
  train_blob_id: string;
  /** Algorithm identifier supplied to the worker. */
  classifier_type: "SpectralClustering";
  /** Algorithm-specific parameter values supplied to the worker. */
  classifier_params: SpectralClusteringJobSendRequestModel_SpectralClusteringClassifierParamsModel;
  /** Name of the input text column. */
  text_column: string;
  /** Format of the input dataset file. */
  file_format: string;
  /** Parameters used for text vectorization. */
  vectorizer_params: SpectralClusteringJobSendRequestModel_SpectralClusteringVectorizerParamsModel;
  /** Requested number of singular value decomposition components. */
  svd_components: number;
  /** Whether graph artifacts are requested. */
  generate_graphs: boolean;
}
/** Spectral Clustering classifier params configuration supplied in the job request. */
export interface SpectralClusteringJobSendRequestModel_SpectralClusteringClassifierParamsModel {
  /** Requested number of clusters. */
  n_clusters: number;
}
/** Spectral Clustering vectorizer params configuration supplied in the job request. */
export interface SpectralClusteringJobSendRequestModel_SpectralClusteringVectorizerParamsModel {
  /** Lower and upper bounds of the n-gram lengths. */
  ngram_range: Array<number>;
  /** Minimum document-frequency threshold for retaining terms. */
  min_df: number;
  /** Maximum number or selection rule for features, as accepted by the algorithm. */
  max_features: number;
}
/** Request contract for submitting a Agglomerative Clustering job. */
export interface AgglomerativeClusteringJobSendRequestModel {
  /** Input data and configuration for the operation. */
  input: AgglomerativeClusteringJobSendRequestModel_AgglomerativeClusteringInputModel;
  /** Output artifact configuration and storage metadata. */
  output: ParallelModelClusterOutputModel;
  /** Requested server-side execution timeout, in seconds. */
  request_timeout_seconds?: number;
}
/** Agglomerative Clustering input configuration supplied in the job request. */
export interface AgglomerativeClusteringJobSendRequestModel_AgglomerativeClusteringInputModel {
  /** Blob identifier of the training dataset. */
  train_blob_id: string;
  /** Algorithm identifier supplied to the worker. */
  classifier_type: "AgglomerativeClustering";
  /** Algorithm-specific parameter values supplied to the worker. */
  classifier_params: AgglomerativeClusteringJobSendRequestModel_AgglomerativeClusteringClassifierParamsModel;
  /** Name of the input text column. */
  text_column: string;
  /** Format of the input dataset file. */
  file_format: string;
  /** Parameters used for text vectorization. */
  vectorizer_params: AgglomerativeClusteringJobSendRequestModel_AgglomerativeClusteringVectorizerParamsModel;
  /** Requested number of singular value decomposition components. */
  svd_components: number;
  /** Whether graph artifacts are requested. */
  generate_graphs: boolean;
}
/** Agglomerative Clustering classifier params configuration supplied in the job request. */
export interface AgglomerativeClusteringJobSendRequestModel_AgglomerativeClusteringClassifierParamsModel {
  /** Requested number of clusters. */
  n_clusters: number;
}
/** Agglomerative Clustering vectorizer params configuration supplied in the job request. */
export interface AgglomerativeClusteringJobSendRequestModel_AgglomerativeClusteringVectorizerParamsModel {
  /** Lower and upper bounds of the n-gram lengths. */
  ngram_range: Array<number>;
  /** Minimum document-frequency threshold for retaining terms. */
  min_df: number;
  /** Maximum number or selection rule for features, as accepted by the algorithm. */
  max_features: number;
}
/** Request contract for submitting a Affinity Propagation job. */
export interface AffinityPropagationJobSendRequestModel {
  /** Input data and configuration for the operation. */
  input: AffinityPropagationJobSendRequestModel_AffinityPropagationInputModel;
  /** Output artifact configuration and storage metadata. */
  output: ParallelModelClusterOutputModel;
  /** Requested server-side execution timeout, in seconds. */
  request_timeout_seconds?: number;
}
/** Affinity Propagation input configuration supplied in the job request. */
export interface AffinityPropagationJobSendRequestModel_AffinityPropagationInputModel {
  /** Blob identifier of the training dataset. */
  train_blob_id: string;
  /** Blob identifier of the test dataset. */
  test_blob_id: string;
  /** Algorithm identifier supplied to the worker. */
  classifier_type: "AffinityPropagation";
  /** Algorithm-specific parameter values supplied to the worker. */
  classifier_params: AffinityPropagationJobSendRequestModel_AffinityPropagationClassifierParamsModel;
  /** Name of the input text column. */
  text_column: string;
  /** Format of the input dataset file. */
  file_format: string;
  /** Parameters used for text vectorization. */
  vectorizer_params: AffinityPropagationJobSendRequestModel_AffinityPropagationVectorizerParamsModel;
  /** Requested number of singular value decomposition components. */
  svd_components: number;
  /** Whether graph artifacts are requested. */
  generate_graphs: boolean;
}
/** Affinity Propagation classifier params configuration supplied in the job request. */
export interface AffinityPropagationJobSendRequestModel_AffinityPropagationClassifierParamsModel {
  /** Damping factor for affinity propagation updates. */
  damping: number;
  /** Maximum number of algorithm iterations. */
  max_iter: number;
}
/** Affinity Propagation vectorizer params configuration supplied in the job request. */
export interface AffinityPropagationJobSendRequestModel_AffinityPropagationVectorizerParamsModel {
  /** Lower and upper bounds of the n-gram lengths. */
  ngram_range: Array<number>;
  /** Minimum document-frequency threshold for retaining terms. */
  min_df: number;
  /** Maximum number or selection rule for features, as accepted by the algorithm. */
  max_features: number;
}
/** Request contract for submitting a Birch job. */
export interface BirchJobSendRequestModel {
  /** Input data and configuration for the operation. */
  input: BirchJobSendRequestModel_BirchInputModel;
  /** Output artifact configuration and storage metadata. */
  output: ParallelModelClusterOutputModel;
  /** Requested server-side execution timeout, in seconds. */
  request_timeout_seconds?: number;
}
/** Birch input configuration supplied in the job request. */
export interface BirchJobSendRequestModel_BirchInputModel {
  /** Blob identifier of the training dataset. */
  train_blob_id: string;
  /** Blob identifier of the test dataset. */
  test_blob_id: string;
  /** Algorithm identifier supplied to the worker. */
  classifier_type: "Birch";
  /** Algorithm-specific parameter values supplied to the worker. */
  classifier_params: BirchJobSendRequestModel_BirchClassifierParamsModel;
  /** Name of the input text column. */
  text_column: string;
  /** Format of the input dataset file. */
  file_format: string;
  /** Parameters used for text vectorization. */
  vectorizer_params: BirchJobSendRequestModel_BirchVectorizerParamsModel;
  /** Requested number of singular value decomposition components. */
  svd_components: number;
  /** Whether graph artifacts are requested. */
  generate_graphs: boolean;
}
/** Birch classifier params configuration supplied in the job request. */
export interface BirchJobSendRequestModel_BirchClassifierParamsModel {
  /** Requested number of clusters. */
  n_clusters: number;
}
/** Birch vectorizer params configuration supplied in the job request. */
export interface BirchJobSendRequestModel_BirchVectorizerParamsModel {
  /** Lower and upper bounds of the n-gram lengths. */
  ngram_range: Array<number>;
  /** Minimum document-frequency threshold for retaining terms. */
  min_df: number;
  /** Maximum number or selection rule for features, as accepted by the algorithm. */
  max_features: number;
}
/** Output artifact and storage configuration for Cluster jobs. */
export interface ParallelModelClusterOutputModel {
  /** Name of the resource or output artifact. */
  name: string;
  /** Human-readable description of the resource. */
  description?: string | null;
  /** Storage record classification for the blob or artifact. */
  record_type?: string;
  /** Storage access tier for the blob or artifact. */
  access_tier?: string;
  /** Metadata tags associated with the resource. */
  tags?: Array<string>;
  /** Version identifier of the output artifact contract. */
  artifact_contract_version?: string;
}
/** Request contract for submitting a Mini Batch K Means job. */
export interface MiniBatchKMeansJobSendRequestModel {
  /** Input data and configuration for the operation. */
  input: MiniBatchKMeansJobSendRequestModel_MiniBatchKMeansInputModel;
  /** Output artifact configuration and storage metadata. */
  output: ParallelModelClusterOutputModel;
  /** Requested server-side execution timeout, in seconds. */
  request_timeout_seconds?: number;
}
/** Mini Batch K Means input configuration supplied in the job request. */
export interface MiniBatchKMeansJobSendRequestModel_MiniBatchKMeansInputModel {
  /** Blob identifier of the training dataset. */
  train_blob_id: string;
  /** Blob identifier of the test dataset. */
  test_blob_id: string;
  /** Algorithm identifier supplied to the worker. */
  classifier_type: "MiniBatchKMeans";
  /** Algorithm-specific parameter values supplied to the worker. */
  classifier_params: MiniBatchKMeansJobSendRequestModel_MiniBatchKMeansClassifierParamsModel;
  /** Name of the input text column. */
  text_column: string;
  /** Format of the input dataset file. */
  file_format: string;
  /** Parameters used for text vectorization. */
  vectorizer_params: MiniBatchKMeansJobSendRequestModel_MiniBatchKMeansVectorizerParamsModel;
  /** Requested number of singular value decomposition components. */
  svd_components: number;
  /** Whether graph artifacts are requested. */
  generate_graphs: boolean;
}
/** Mini Batch K Means classifier params configuration supplied in the job request. */
export interface MiniBatchKMeansJobSendRequestModel_MiniBatchKMeansClassifierParamsModel {
  /** Requested number of clusters. */
  n_clusters: number;
}
/** Mini Batch K Means vectorizer params configuration supplied in the job request. */
export interface MiniBatchKMeansJobSendRequestModel_MiniBatchKMeansVectorizerParamsModel {
  /** Lower and upper bounds of the n-gram lengths. */
  ngram_range: Array<number>;
  /** Minimum document-frequency threshold for retaining terms. */
  min_df: number;
  /** Maximum number or selection rule for features, as accepted by the algorithm. */
  max_features: number;
}
/** Request contract for submitting a K Means job. */
export interface KMeansJobSendRequestModel {
  /** Input data and configuration for the operation. */
  input: KMeansJobSendRequestModel_KMeansInputModel;
  /** Output artifact configuration and storage metadata. */
  output: ParallelModelClusterOutputModel;
  /** Requested server-side execution timeout, in seconds. */
  request_timeout_seconds?: number;
}
/** K Means input configuration supplied in the job request. */
export interface KMeansJobSendRequestModel_KMeansInputModel {
  /** Blob identifier of the training dataset. */
  train_blob_id: string;
  /** Blob identifier of the test dataset. */
  test_blob_id: string;
  /** Algorithm identifier supplied to the worker. */
  classifier_type: "KMeans";
  /** Algorithm-specific parameter values supplied to the worker. */
  classifier_params: KMeansJobSendRequestModel_KMeansClassifierParamsModel;
  /** Name of the input text column. */
  text_column: string;
  /** Format of the input dataset file. */
  file_format: string;
  /** Parameters used for text vectorization. */
  vectorizer_params: KMeansJobSendRequestModel_KMeansVectorizerParamsModel;
  /** Requested number of singular value decomposition components. */
  svd_components: number;
  /** Whether graph artifacts are requested. */
  generate_graphs: boolean;
}
/** K Means classifier params configuration supplied in the job request. */
export interface KMeansJobSendRequestModel_KMeansClassifierParamsModel {
  /** Requested number of clusters. */
  n_clusters: number;
}
/** K Means vectorizer params configuration supplied in the job request. */
export interface KMeansJobSendRequestModel_KMeansVectorizerParamsModel {
  /** Lower and upper bounds of the n-gram lengths. */
  ngram_range: Array<number>;
  /** Minimum document-frequency threshold for retaining terms. */
  min_df: number;
  /** Maximum number or selection rule for features, as accepted by the algorithm. */
  max_features: number;
}
/** Request contract for submitting a HDBSCAN job. */
export interface HDBSCANJobSendRequestModel {
  /** Input data and configuration for the operation. */
  input: HDBSCANJobSendRequestModel_HDBSCANInputModel;
  /** Output artifact configuration and storage metadata. */
  output: ParallelModelClusterOutputModel;
  /** Requested server-side execution timeout, in seconds. */
  request_timeout_seconds?: number;
}
/** HDBSCAN input configuration supplied in the job request. */
export interface HDBSCANJobSendRequestModel_HDBSCANInputModel {
  /** Blob identifier of the training dataset. */
  train_blob_id: string;
  /** Algorithm identifier supplied to the worker. */
  classifier_type: "HDBSCAN";
  /** Algorithm-specific parameter values supplied to the worker. */
  classifier_params: HDBSCANJobSendRequestModel_HDBSCANClassifierParamsModel;
  /** Name of the input text column. */
  text_column: string;
  /** Format of the input dataset file. */
  file_format: string;
  /** Parameters used for text vectorization. */
  vectorizer_params: HDBSCANJobSendRequestModel_HDBSCANVectorizerParamsModel;
  /** Requested number of singular value decomposition components. */
  svd_components: number;
  /** Whether graph artifacts are requested. */
  generate_graphs: boolean;
}
/** HDBSCAN classifier params configuration supplied in the job request. */
export interface HDBSCANJobSendRequestModel_HDBSCANClassifierParamsModel {
  /** Minimum number of samples in a cluster. */
  min_cluster_size: number;
  /** Minimum sample count used by the clustering algorithm. */
  min_samples: number;
}
/** HDBSCAN vectorizer params configuration supplied in the job request. */
export interface HDBSCANJobSendRequestModel_HDBSCANVectorizerParamsModel {
  /** Lower and upper bounds of the n-gram lengths. */
  ngram_range: Array<number>;
  /** Minimum document-frequency threshold for retaining terms. */
  min_df: number;
  /** Maximum number or selection rule for features, as accepted by the algorithm. */
  max_features: number;
}
/** Supported request contracts for Cluster job submission. */
export type IParallelModelClusterSendRequest = MeanShiftJobSendRequestModel | OPTICSJobSendRequestModel | SpectralClusteringJobSendRequestModel | AgglomerativeClusteringJobSendRequestModel | AffinityPropagationJobSendRequestModel | BirchJobSendRequestModel | MiniBatchKMeansJobSendRequestModel | KMeansJobSendRequestModel | HDBSCANJobSendRequestModel | DBSCANJobSendRequestModel | BisectingKMeansJobSendRequestModel;
/** Request contract for submitting a DBSCAN job. */
export interface DBSCANJobSendRequestModel {
  /** Input data and configuration for the operation. */
  input: DBSCANJobSendRequestModel_DBSCANInputModel;
  /** Output artifact configuration and storage metadata. */
  output: ParallelModelClusterOutputModel;
  /** Requested server-side execution timeout, in seconds. */
  request_timeout_seconds?: number;
}
/** DBSCAN input configuration supplied in the job request. */
export interface DBSCANJobSendRequestModel_DBSCANInputModel {
  /** Blob identifier of the training dataset. */
  train_blob_id: string;
  /** Algorithm identifier supplied to the worker. */
  classifier_type: "DBSCAN";
  /** Algorithm-specific parameter values supplied to the worker. */
  classifier_params: DBSCANJobSendRequestModel_DBSCANClassifierParamsModel;
  /** Name of the input text column. */
  text_column: string;
  /** Format of the input dataset file. */
  file_format: string;
  /** Parameters used for text vectorization. */
  vectorizer_params: DBSCANJobSendRequestModel_DBSCANVectorizerParamsModel;
  /** Requested number of singular value decomposition components. */
  svd_components: number;
  /** Whether graph artifacts are requested. */
  generate_graphs: boolean;
}
/** DBSCAN classifier params configuration supplied in the job request. */
export interface DBSCANJobSendRequestModel_DBSCANClassifierParamsModel {
  /** Neighborhood distance threshold for DBSCAN. */
  eps: number;
  /** Minimum sample count used by the clustering algorithm. */
  min_samples: number;
}
/** DBSCAN vectorizer params configuration supplied in the job request. */
export interface DBSCANJobSendRequestModel_DBSCANVectorizerParamsModel {
  /** Lower and upper bounds of the n-gram lengths. */
  ngram_range: Array<number>;
  /** Minimum document-frequency threshold for retaining terms. */
  min_df: number;
  /** Maximum number or selection rule for features, as accepted by the algorithm. */
  max_features: number;
}
/** Request contract for submitting a Bisecting K Means job. */
export interface BisectingKMeansJobSendRequestModel {
  /** Input data and configuration for the operation. */
  input: BisectingKMeansJobSendRequestModel_BisectingKMeansInputModel;
  /** Output artifact configuration and storage metadata. */
  output: ParallelModelClusterOutputModel;
  /** Requested server-side execution timeout, in seconds. */
  request_timeout_seconds?: number;
}
/** Bisecting K Means input configuration supplied in the job request. */
export interface BisectingKMeansJobSendRequestModel_BisectingKMeansInputModel {
  /** Blob identifier of the training dataset. */
  train_blob_id: string;
  /** Blob identifier of the test dataset. */
  test_blob_id: string;
  /** Algorithm identifier supplied to the worker. */
  classifier_type: "BisectingKMeans";
  /** Algorithm-specific parameter values supplied to the worker. */
  classifier_params: BisectingKMeansJobSendRequestModel_BisectingKMeansClassifierParamsModel;
  /** Name of the input text column. */
  text_column: string;
  /** Format of the input dataset file. */
  file_format: string;
  /** Parameters used for text vectorization. */
  vectorizer_params: BisectingKMeansJobSendRequestModel_BisectingKMeansVectorizerParamsModel;
  /** Requested number of singular value decomposition components. */
  svd_components: number;
  /** Whether graph artifacts are requested. */
  generate_graphs: boolean;
}
/** Bisecting K Means classifier params configuration supplied in the job request. */
export interface BisectingKMeansJobSendRequestModel_BisectingKMeansClassifierParamsModel {
  /** Requested number of clusters. */
  n_clusters: number;
}
/** Bisecting K Means vectorizer params configuration supplied in the job request. */
export interface BisectingKMeansJobSendRequestModel_BisectingKMeansVectorizerParamsModel {
  /** Lower and upper bounds of the n-gram lengths. */
  ngram_range: Array<number>;
  /** Minimum document-frequency threshold for retaining terms. */
  min_df: number;
  /** Maximum number or selection rule for features, as accepted by the algorithm. */
  max_features: number;
}
/** Request contract for submitting a Tfidf Vectorizer job. */
export interface TfidfVectorizerJobSendRequestModel {
  /** Input data and configuration for the operation. */
  input: TfidfVectorizerJobSendRequestModel_TfidfVectorizerInputModel;
  /** Output artifact configuration and storage metadata. */
  output: ParallelModelFeatureExtractionOutputModel;
  /** Requested server-side execution timeout, in seconds. */
  request_timeout_seconds?: number;
}
/** Tfidf Vectorizer input configuration supplied in the job request. */
export interface TfidfVectorizerJobSendRequestModel_TfidfVectorizerInputModel {
  /** Blob identifier of the input dataset. */
  input_blob_id: string;
  /** Algorithm identifier supplied to the worker. */
  classifier_type: string;
  /** Algorithm-specific parameter values supplied to the worker. */
  classifier_params: TfidfVectorizerJobSendRequestModel_TfidfVectorizerClassifierParamsModel;
  /** Name of the input text column. */
  text_column: string;
  /** Format of the input dataset file. */
  file_format: string;
  /** Evaluation value for this contract. */
  evaluation: TfidfVectorizerJobSendRequestModel_TfidfVectorizerEvaluationModel;
  /** Whether graph artifacts are requested. */
  generate_graphs: boolean;
}
/** Tfidf Vectorizer classifier params configuration supplied in the job request. */
export interface TfidfVectorizerJobSendRequestModel_TfidfVectorizerClassifierParamsModel {
  /** Lower and upper bounds of the n-gram lengths. */
  ngram_range: Array<number>;
  /** Sublinear tf parameter. */
  sublinear_tf: boolean;
  /** Norm parameter. */
  norm: string;
}
/** Tfidf Vectorizer evaluation configuration supplied in the job request. */
export interface TfidfVectorizerJobSendRequestModel_TfidfVectorizerEvaluationModel {
  /** Requested size or proportion of the test partition. */
  test_size: number;
  /** Random seed used to control reproducibility. */
  random_state: number;
  /** Whether samples are shuffled before splitting. */
  shuffle: boolean;
}
/** Request contract for submitting a Tfidf Transformer job. */
export interface TfidfTransformerJobSendRequestModel {
  /** Input data and configuration for the operation. */
  input: TfidfTransformerJobSendRequestModel_TfidfTransformerInputModel;
  /** Output artifact configuration and storage metadata. */
  output: ParallelModelFeatureExtractionOutputModel;
  /** Requested server-side execution timeout, in seconds. */
  request_timeout_seconds?: number;
}
/** Tfidf Transformer input configuration supplied in the job request. */
export interface TfidfTransformerJobSendRequestModel_TfidfTransformerInputModel {
  /** Blob identifier of the input dataset. */
  input_blob_id: string;
  /** Algorithm identifier supplied to the worker. */
  classifier_type: string;
  /** Algorithm-specific parameter values supplied to the worker. */
  classifier_params: TfidfTransformerJobSendRequestModel_TfidfTransformerClassifierParamsModel;
  /** Name of the input text column. */
  text_column: string;
  /** Format of the input dataset file. */
  file_format: string;
  /** Evaluation value for this contract. */
  evaluation: TfidfTransformerJobSendRequestModel_TfidfTransformerEvaluationModel;
  /** Whether graph artifacts are requested. */
  generate_graphs: boolean;
}
/** Tfidf Transformer classifier params configuration supplied in the job request. */
export interface TfidfTransformerJobSendRequestModel_TfidfTransformerClassifierParamsModel {
  /** Norm parameter. */
  norm: string;
  /** Use idf parameter. */
  use_idf: boolean;
  /** Count params parameter. */
  count_params: TfidfTransformerJobSendRequestModel_TfidfTransformerClassifierParamsCountParamsModel;
}
/** Tfidf Transformer classifier params count params configuration supplied in the job request. */
export interface TfidfTransformerJobSendRequestModel_TfidfTransformerClassifierParamsCountParamsModel {
  /** Lower and upper bounds of the n-gram lengths. */
  ngram_range: Array<number>;
}
/** Tfidf Transformer evaluation configuration supplied in the job request. */
export interface TfidfTransformerJobSendRequestModel_TfidfTransformerEvaluationModel {
  /** Requested size or proportion of the test partition. */
  test_size: number;
  /** Random seed used to control reproducibility. */
  random_state: number;
  /** Whether samples are shuffled before splitting. */
  shuffle: boolean;
}
/** Supported request contracts for Feature Extraction job submission. */
export type IParallelModelFeatureExtractionSendRequest = TfidfVectorizerJobSendRequestModel | TfidfTransformerJobSendRequestModel | HashingVectorizerJobSendRequestModel | CountVectorizerJobSendRequestModel;
/** Output artifact and storage configuration for Feature Extraction jobs. */
export interface ParallelModelFeatureExtractionOutputModel {
  /** Name of the resource or output artifact. */
  name: string;
  /** Human-readable description of the resource. */
  description?: string | null;
  /** Storage record classification for the blob or artifact. */
  record_type?: string;
  /** Storage access tier for the blob or artifact. */
  access_tier?: string;
  /** Metadata tags associated with the resource. */
  tags?: Array<string>;
}
/** Request contract for submitting a Hashing Vectorizer job. */
export interface HashingVectorizerJobSendRequestModel {
  /** Input data and configuration for the operation. */
  input: HashingVectorizerJobSendRequestModel_HashingVectorizerInputModel;
  /** Output artifact configuration and storage metadata. */
  output: ParallelModelFeatureExtractionOutputModel;
  /** Requested server-side execution timeout, in seconds. */
  request_timeout_seconds?: number;
}
/** Hashing Vectorizer input configuration supplied in the job request. */
export interface HashingVectorizerJobSendRequestModel_HashingVectorizerInputModel {
  /** Blob identifier of the input dataset. */
  input_blob_id: string;
  /** Algorithm identifier supplied to the worker. */
  classifier_type: string;
  /** Algorithm-specific parameter values supplied to the worker. */
  classifier_params: HashingVectorizerJobSendRequestModel_HashingVectorizerClassifierParamsModel;
  /** Name of the input text column. */
  text_column: string;
  /** Format of the input dataset file. */
  file_format: string;
  /** Evaluation value for this contract. */
  evaluation: HashingVectorizerJobSendRequestModel_HashingVectorizerEvaluationModel;
  /** Whether graph artifacts are requested. */
  generate_graphs: boolean;
}
/** Hashing Vectorizer classifier params configuration supplied in the job request. */
export interface HashingVectorizerJobSendRequestModel_HashingVectorizerClassifierParamsModel {
  /** Requested or reported number of features. */
  n_features: number;
  /** Alternate sign parameter. */
  alternate_sign: boolean;
  /** Norm parameter. */
  norm: string;
}
/** Hashing Vectorizer evaluation configuration supplied in the job request. */
export interface HashingVectorizerJobSendRequestModel_HashingVectorizerEvaluationModel {
  /** Requested size or proportion of the test partition. */
  test_size: number;
  /** Random seed used to control reproducibility. */
  random_state: number;
  /** Whether samples are shuffled before splitting. */
  shuffle: boolean;
}
/** Request contract for submitting a Count Vectorizer job. */
export interface CountVectorizerJobSendRequestModel {
  /** Input data and configuration for the operation. */
  input: CountVectorizerJobSendRequestModel_CountVectorizerInputModel;
  /** Output artifact configuration and storage metadata. */
  output: ParallelModelFeatureExtractionOutputModel;
  /** Requested server-side execution timeout, in seconds. */
  request_timeout_seconds?: number;
}
/** Count Vectorizer input configuration supplied in the job request. */
export interface CountVectorizerJobSendRequestModel_CountVectorizerInputModel {
  /** Blob identifier of the input dataset. */
  input_blob_id: string;
  /** Algorithm identifier supplied to the worker. */
  classifier_type: string;
  /** Algorithm-specific parameter values supplied to the worker. */
  classifier_params: CountVectorizerJobSendRequestModel_CountVectorizerClassifierParamsModel;
  /** Name of the input text column. */
  text_column: string;
  /** Format of the input dataset file. */
  file_format: string;
  /** Evaluation value for this contract. */
  evaluation: CountVectorizerJobSendRequestModel_CountVectorizerEvaluationModel;
  /** Whether graph artifacts are requested. */
  generate_graphs: boolean;
}
/** Count Vectorizer classifier params configuration supplied in the job request. */
export interface CountVectorizerJobSendRequestModel_CountVectorizerClassifierParamsModel {
  /** Lower and upper bounds of the n-gram lengths. */
  ngram_range: Array<number>;
  /** Minimum document-frequency threshold for retaining terms. */
  min_df: number;
  /** Lowercase parameter. */
  lowercase: boolean;
}
/** Count Vectorizer evaluation configuration supplied in the job request. */
export interface CountVectorizerJobSendRequestModel_CountVectorizerEvaluationModel {
  /** Requested size or proportion of the test partition. */
  test_size: number;
  /** Random seed used to control reproducibility. */
  random_state: number;
  /** Whether samples are shuffled before splitting. */
  shuffle: boolean;
}
/** Request contract for submitting a Ridge Classifier CV job. */
export interface RidgeClassifierCVJobSendRequestModel {
  /** Input data and configuration for the operation. */
  input: RidgeClassifierCVJobSendRequestModel_RidgeClassifierCVInputModel;
  /** Output artifact configuration and storage metadata. */
  output: ParallelModelLinearModelOutputModel;
  /** Requested server-side execution timeout, in seconds. */
  request_timeout_seconds?: number;
}
/** Ridge Classifier CV input configuration supplied in the job request. */
export interface RidgeClassifierCVJobSendRequestModel_RidgeClassifierCVInputModel {
  /** Blob identifier of the training dataset. */
  train_blob_id: string;
  /** Blob identifier of the test dataset. */
  test_blob_id: string;
  /** Algorithm identifier supplied to the worker. */
  classifier_type: string;
  /** Algorithm-specific parameter values supplied to the worker. */
  classifier_params: Record<string, unknown>;
  /** Ordered names of input feature columns. */
  feature_columns: Array<string>;
  /** Format of the input dataset file. */
  file_format: string;
  /** Name of the target or label column. */
  target_column: string;
  /** Names of target or label columns. */
  target_columns?: Array<string> | null;
  /** Whether graph artifacts are requested. */
  generate_graphs: boolean;
}
/** Output artifact and storage configuration for Linear Model jobs. */
export interface ParallelModelLinearModelOutputModel {
  /** Name of the resource or output artifact. */
  name: string;
  /** Human-readable description of the resource. */
  description?: string | null;
  /** Storage record classification for the blob or artifact. */
  record_type?: string;
  /** Storage access tier for the blob or artifact. */
  access_tier?: string;
  /** Metadata tags associated with the resource. */
  tags?: Array<string>;
  /** Version identifier of the output artifact contract. */
  artifact_contract_version?: string;
}
/** Request contract for submitting a SGD Classifier job. */
export interface SGDClassifierJobSendRequestModel {
  /** Input data and configuration for the operation. */
  input: SGDClassifierJobSendRequestModel_SGDClassifierInputModel;
  /** Output artifact configuration and storage metadata. */
  output: ParallelModelLinearModelOutputModel;
  /** Requested server-side execution timeout, in seconds. */
  request_timeout_seconds?: number;
}
/** SGD Classifier input configuration supplied in the job request. */
export interface SGDClassifierJobSendRequestModel_SGDClassifierInputModel {
  /** Blob identifier of the training dataset. */
  train_blob_id: string;
  /** Blob identifier of the test dataset. */
  test_blob_id: string;
  /** Algorithm identifier supplied to the worker. */
  classifier_type: string;
  /** Algorithm-specific parameter values supplied to the worker. */
  classifier_params: Record<string, unknown>;
  /** Ordered names of input feature columns. */
  feature_columns: Array<string>;
  /** Format of the input dataset file. */
  file_format: string;
  /** Name of the target or label column. */
  target_column: string;
  /** Names of target or label columns. */
  target_columns?: Array<string> | null;
  /** Whether graph artifacts are requested. */
  generate_graphs: boolean;
}
/** Request contract for submitting a Logistic Regression job. */
export interface LogisticRegressionJobSendRequestModel {
  /** Input data and configuration for the operation. */
  input: LogisticRegressionJobSendRequestModel_LogisticRegressionInputModel;
  /** Output artifact configuration and storage metadata. */
  output: ParallelModelLinearModelOutputModel;
  /** Requested server-side execution timeout, in seconds. */
  request_timeout_seconds?: number;
}
/** Logistic Regression input configuration supplied in the job request. */
export interface LogisticRegressionJobSendRequestModel_LogisticRegressionInputModel {
  /** Blob identifier of the training dataset. */
  train_blob_id: string;
  /** Blob identifier of the test dataset. */
  test_blob_id: string;
  /** Algorithm identifier supplied to the worker. */
  classifier_type: string;
  /** Algorithm-specific parameter values supplied to the worker. */
  classifier_params: Record<string, unknown>;
  /** Ordered names of input feature columns. */
  feature_columns: Array<string>;
  /** Format of the input dataset file. */
  file_format: string;
  /** Name of the target or label column. */
  target_column: string;
  /** Names of target or label columns. */
  target_columns?: Array<string> | null;
  /** Whether graph artifacts are requested. */
  generate_graphs: boolean;
}
/** Request contract for submitting a Ridge Classifier job. */
export interface RidgeClassifierJobSendRequestModel {
  /** Input data and configuration for the operation. */
  input: RidgeClassifierJobSendRequestModel_RidgeClassifierInputModel;
  /** Output artifact configuration and storage metadata. */
  output: ParallelModelLinearModelOutputModel;
  /** Requested server-side execution timeout, in seconds. */
  request_timeout_seconds?: number;
}
/** Ridge Classifier input configuration supplied in the job request. */
export interface RidgeClassifierJobSendRequestModel_RidgeClassifierInputModel {
  /** Blob identifier of the training dataset. */
  train_blob_id: string;
  /** Blob identifier of the test dataset. */
  test_blob_id: string;
  /** Algorithm identifier supplied to the worker. */
  classifier_type: string;
  /** Algorithm-specific parameter values supplied to the worker. */
  classifier_params: Record<string, unknown>;
  /** Ordered names of input feature columns. */
  feature_columns: Array<string>;
  /** Format of the input dataset file. */
  file_format: string;
  /** Name of the target or label column. */
  target_column: string;
  /** Names of target or label columns. */
  target_columns?: Array<string> | null;
  /** Whether graph artifacts are requested. */
  generate_graphs: boolean;
}
/** Request contract for submitting a Logistic Regression CV job. */
export interface LogisticRegressionCVJobSendRequestModel {
  /** Input data and configuration for the operation. */
  input: LogisticRegressionCVJobSendRequestModel_LogisticRegressionCVInputModel;
  /** Output artifact configuration and storage metadata. */
  output: ParallelModelLinearModelOutputModel;
  /** Requested server-side execution timeout, in seconds. */
  request_timeout_seconds?: number;
}
/** Logistic Regression CV input configuration supplied in the job request. */
export interface LogisticRegressionCVJobSendRequestModel_LogisticRegressionCVInputModel {
  /** Blob identifier of the training dataset. */
  train_blob_id: string;
  /** Blob identifier of the test dataset. */
  test_blob_id: string;
  /** Algorithm identifier supplied to the worker. */
  classifier_type: string;
  /** Algorithm-specific parameter values supplied to the worker. */
  classifier_params: Record<string, unknown>;
  /** Ordered names of input feature columns. */
  feature_columns: Array<string>;
  /** Format of the input dataset file. */
  file_format: string;
  /** Name of the target or label column. */
  target_column: string;
  /** Names of target or label columns. */
  target_columns?: Array<string> | null;
  /** Whether graph artifacts are requested. */
  generate_graphs: boolean;
}
/** Supported request contracts for Linear Model job submission. */
export type IParallelModelLinearModelSendRequest = RidgeClassifierCVJobSendRequestModel | SGDClassifierJobSendRequestModel | LogisticRegressionJobSendRequestModel | RidgeClassifierJobSendRequestModel | LogisticRegressionCVJobSendRequestModel | PerceptronJobSendRequestModel | SGDOneClassSVMJobSendRequestModel | PassiveAggressiveClassifierJobSendRequestModel;
/** Request contract for submitting a Perceptron job. */
export interface PerceptronJobSendRequestModel {
  /** Input data and configuration for the operation. */
  input: PerceptronJobSendRequestModel_PerceptronInputModel;
  /** Output artifact configuration and storage metadata. */
  output: ParallelModelLinearModelOutputModel;
  /** Requested server-side execution timeout, in seconds. */
  request_timeout_seconds?: number;
}
/** Perceptron input configuration supplied in the job request. */
export interface PerceptronJobSendRequestModel_PerceptronInputModel {
  /** Blob identifier of the training dataset. */
  train_blob_id: string;
  /** Blob identifier of the test dataset. */
  test_blob_id: string;
  /** Algorithm identifier supplied to the worker. */
  classifier_type: string;
  /** Algorithm-specific parameter values supplied to the worker. */
  classifier_params: Record<string, unknown>;
  /** Ordered names of input feature columns. */
  feature_columns: Array<string>;
  /** Format of the input dataset file. */
  file_format: string;
  /** Name of the target or label column. */
  target_column: string;
  /** Names of target or label columns. */
  target_columns?: Array<string> | null;
  /** Whether graph artifacts are requested. */
  generate_graphs: boolean;
}
/** Request contract for submitting a SGD One Class SVM job. */
export interface SGDOneClassSVMJobSendRequestModel {
  /** Input data and configuration for the operation. */
  input: SGDOneClassSVMJobSendRequestModel_SGDOneClassSVMInputModel;
  /** Output artifact configuration and storage metadata. */
  output: ParallelModelLinearModelOutputModel;
  /** Requested server-side execution timeout, in seconds. */
  request_timeout_seconds?: number;
}
/** SGD One Class SVM input configuration supplied in the job request. */
export interface SGDOneClassSVMJobSendRequestModel_SGDOneClassSVMInputModel {
  /** Blob identifier of the training dataset. */
  train_blob_id: string;
  /** Blob identifier of the test dataset. */
  test_blob_id: string;
  /** Algorithm identifier supplied to the worker. */
  classifier_type: string;
  /** Algorithm-specific parameter values supplied to the worker. */
  classifier_params: Record<string, unknown>;
  /** Ordered names of input feature columns. */
  feature_columns: Array<string>;
  /** Format of the input dataset file. */
  file_format: string;
  /** Name of the target or label column. */
  target_column?: string | null;
  /** Names of target or label columns. */
  target_columns?: Array<string> | null;
  /** Whether graph artifacts are requested. */
  generate_graphs: boolean;
}
/** Request contract for submitting a Passive Aggressive Classifier job. */
export interface PassiveAggressiveClassifierJobSendRequestModel {
  /** Input data and configuration for the operation. */
  input: PassiveAggressiveClassifierJobSendRequestModel_PassiveAggressiveClassifierInputModel;
  /** Output artifact configuration and storage metadata. */
  output: ParallelModelLinearModelOutputModel;
  /** Requested server-side execution timeout, in seconds. */
  request_timeout_seconds?: number;
}
/** Passive Aggressive Classifier input configuration supplied in the job request. */
export interface PassiveAggressiveClassifierJobSendRequestModel_PassiveAggressiveClassifierInputModel {
  /** Blob identifier of the training dataset. */
  train_blob_id: string;
  /** Blob identifier of the test dataset. */
  test_blob_id: string;
  /** Algorithm identifier supplied to the worker. */
  classifier_type: string;
  /** Algorithm-specific parameter values supplied to the worker. */
  classifier_params: Record<string, unknown>;
  /** Ordered names of input feature columns. */
  feature_columns: Array<string>;
  /** Format of the input dataset file. */
  file_format: string;
  /** Name of the target or label column. */
  target_column: string;
  /** Names of target or label columns. */
  target_columns?: Array<string> | null;
  /** Whether graph artifacts are requested. */
  generate_graphs: boolean;
}
/** Impute Status Response contract used by the ParallelModel SDK. */
export type ParallelModelImputeStatusResponseModel = ParallelModelImputeStatusResponseModel_Success | ParallelModelImputeStatusResponseModel_Error;
/** Success variant of the Impute Status Response contract. */
export interface ParallelModelImputeStatusResponseModel_Success {
  /** Reported operation start timestamp. */
  start_time?: string;
  /** Reported operation end timestamp. */
  end_time?: string;
  /** Reported elapsed execution time in milliseconds. */
  elapsed_milliseconds?: number;
  /** Identifier of the remote job. */
  job_id?: string;
  /** Reported status of the resource, job, or operation. */
  status?: string;
  /** Messaging topic associated with the job. */
  topic?: string;
  /** Messaging subscription associated with the job. */
  subscription?: string;
  /** Reported reason the job message was dead-lettered. */
  dead_letter_reason?: string | null;
  /** Additional error description for a dead-lettered job message. */
  dead_letter_error_description?: string | null;
}
/** Error variant of the Impute Status Response contract. */
export interface ParallelModelImputeStatusResponseModel_Error {
  /** Status code reported by the API or worker. */
  status_code?: number;
  /** Whether the operation or HTTP response indicates success. */
  ok?: boolean;
  /** Error code reported by the API or worker. */
  error_code?: string | null;
  /** Detail reported by the API or worker. */
  detail?: string;
  /** Trace id reported by the API or worker. */
  trace_id?: string | null;
}
/** Impute Send Response contract used by the ParallelModel SDK. */
export interface ParallelModelImputeSendResponseModel {
  /** Reported operation start timestamp. */
  start_time?: string;
  /** Reported operation end timestamp. */
  end_time?: string;
  /** Reported elapsed execution time in milliseconds. */
  elapsed_milliseconds?: number;
  /** Reported status of the resource, job, or operation. */
  status?: string | null;
  /** Identifier of the remote job. */
  job_id?: string;
  /** Messaging topic associated with the job. */
  topic?: string | null;
  /** Messaging subscription associated with the job. */
  subscription?: string | null;
  /** Published job request returned by the API. */
  send_request_model?: unknown | null;
}
/** Impute Extract Response contract used by the ParallelModel SDK. */
export interface ParallelModelImputeExtractResponseModel {
  /** Reported operation start timestamp. */
  start_time?: string;
  /** Reported operation end timestamp. */
  end_time?: string;
  /** Reported elapsed execution time in milliseconds. */
  elapsed_milliseconds?: number;
  /** Reported status of the resource, job, or operation. */
  status?: string;
  /** Identifier of the ParallelModel model that owns the resource. */
  model_id?: string;
  /** Identifier of the blob from which the artifact was extracted. */
  source_blob_id?: string;
  /** Identifier of the newly uploaded extracted artifact. */
  uploaded_blob_id?: string;
  /** Name of the file reported by the worker. */
  filename?: string;
  /** Path of the source file within the artifact. */
  source_path?: string;
  /** Format of the source file. */
  source_format?: string;
  /** Size of the reported file or artifact in bytes. */
  size_bytes?: number;
  /** Status code reported for the artifact upload. */
  upload_status_code?: number;
}
/** Impute Log Response contract used by the ParallelModel SDK. */
export interface ParallelModelImputeLogResponseModel {
  /** Timestamp associated with the log entry. */
  timestamp?: string;
  /** Log content returned for the job. */
  log?: unknown;
}
/** Impute Result Response contract used by the ParallelModel SDK. */
export interface ParallelModelImputeResultResponseModel {
  /** Properties reported by the API or worker. */
  properties?: Record<string, unknown>;
}
/** Impute Cancel Response contract used by the ParallelModel SDK. */
export type ParallelModelImputeCancelResponseModel = ParallelModelImputeCancelResponseModel_Success | ParallelModelImputeCancelResponseModel_Error;
/** Success variant of the Impute Cancel Response contract. */
export interface ParallelModelImputeCancelResponseModel_Success {
  /** Reported operation start timestamp. */
  start_time?: string;
  /** Reported operation end timestamp. */
  end_time?: string;
  /** Reported elapsed execution time in milliseconds. */
  elapsed_milliseconds?: number;
  /** Identifier of the remote job. */
  job_id?: string;
  /** Reported status of the resource, job, or operation. */
  status?: string;
  /** Messaging topic associated with the job. */
  topic?: string;
  /** Messaging subscription associated with the job. */
  subscription?: string;
}
/** Error variant of the Impute Cancel Response contract. */
export interface ParallelModelImputeCancelResponseModel_Error {
  /** Status code reported by the API or worker. */
  status_code?: number;
  /** Whether the operation or HTTP response indicates success. */
  ok?: boolean;
  /** Error code reported by the API or worker. */
  error_code?: string | null;
  /** Detail reported by the API or worker. */
  detail?: string;
  /** Trace id reported by the API or worker. */
  trace_id?: string | null;
}
/** Supported request contracts for Impute job submission. */
export type IParallelModelImputeSendRequest = IterativeImputerJobSendRequestModel | SimpleImputerJobSendRequestModel | KNNImputerJobSendRequestModel | MissingIndicatorJobSendRequestModel;
/** Output artifact and storage configuration for Impute jobs. */
export interface ParallelModelImputeOutputModel {
  /** Name of the resource or output artifact. */
  name: string;
  /** Human-readable description of the resource. */
  description?: string | null;
  /** Storage record classification for the blob or artifact. */
  record_type?: string;
  /** Storage access tier for the blob or artifact. */
  access_tier?: string;
  /** Metadata tags associated with the resource. */
  tags?: Array<string>;
}
/** Request contract for submitting a Iterative Imputer job. */
export interface IterativeImputerJobSendRequestModel {
  /** Input data and configuration for the operation. */
  input: IterativeImputerJobSendRequestModel_IterativeImputerInputModel;
  /** Output artifact configuration and storage metadata. */
  output: ParallelModelImputeOutputModel;
  /** Requested server-side execution timeout, in seconds. */
  request_timeout_seconds?: number;
}
/** Iterative Imputer input configuration supplied in the job request. */
export interface IterativeImputerJobSendRequestModel_IterativeImputerInputModel {
  /** Blob identifier of the input dataset. */
  input_blob_id: string;
  /** Algorithm identifier supplied to the worker. */
  classifier_type: string;
  /** Algorithm-specific parameter values supplied to the worker. */
  classifier_params: IterativeImputerJobSendRequestModel_IterativeImputerClassifierParamsModel;
  /** Data type identifier supplied to the worker. */
  data_type: string;
  /** Ordered names of input feature columns. */
  feature_columns: Array<string>;
  /** Format of the input dataset file. */
  file_format: string;
  /** Missing tokens value for this contract. */
  missing_tokens: Array<string>;
  /** Name of the target or label column. */
  target_column: string;
  /** Keep other columns value for this contract. */
  keep_other_columns: boolean;
  /** Evaluation value for this contract. */
  evaluation: IterativeImputerJobSendRequestModel_IterativeImputerEvaluationModel;
  /** Whether graph artifacts are requested. */
  generate_graphs: boolean;
}
/** Iterative Imputer classifier params configuration supplied in the job request. */
export interface IterativeImputerJobSendRequestModel_IterativeImputerClassifierParamsModel {
  /** Maximum number of algorithm iterations. */
  max_iter: number;
  /** Initial strategy parameter. */
  initial_strategy: string;
  /** Random seed used to control reproducibility. */
  random_state: number;
  /** Add indicator parameter. */
  add_indicator: boolean;
}
/** Iterative Imputer evaluation configuration supplied in the job request. */
export interface IterativeImputerJobSendRequestModel_IterativeImputerEvaluationModel {
  /** Requested size or proportion of the test partition. */
  test_size: number;
  /** Random seed used to control reproducibility. */
  random_state: number;
  /** Whether samples are shuffled before splitting. */
  shuffle: boolean;
}
/** Request contract for submitting a Simple Imputer job. */
export interface SimpleImputerJobSendRequestModel {
  /** Input data and configuration for the operation. */
  input: SimpleImputerJobSendRequestModel_SimpleImputerInputModel;
  /** Output artifact configuration and storage metadata. */
  output: ParallelModelImputeOutputModel;
  /** Requested server-side execution timeout, in seconds. */
  request_timeout_seconds?: number;
}
/** Simple Imputer input configuration supplied in the job request. */
export interface SimpleImputerJobSendRequestModel_SimpleImputerInputModel {
  /** Blob identifier of the input dataset. */
  input_blob_id: string;
  /** Algorithm identifier supplied to the worker. */
  classifier_type: string;
  /** Algorithm-specific parameter values supplied to the worker. */
  classifier_params: SimpleImputerJobSendRequestModel_SimpleImputerClassifierParamsModel;
  /** Data type identifier supplied to the worker. */
  data_type: string;
  /** Ordered names of input feature columns. */
  feature_columns: Array<string>;
  /** Format of the input dataset file. */
  file_format: string;
  /** Missing tokens value for this contract. */
  missing_tokens: Array<string>;
  /** Name of the target or label column. */
  target_column: string;
  /** Keep other columns value for this contract. */
  keep_other_columns: boolean;
  /** Evaluation value for this contract. */
  evaluation: SimpleImputerJobSendRequestModel_SimpleImputerEvaluationModel;
  /** Whether graph artifacts are requested. */
  generate_graphs: boolean;
}
/** Simple Imputer classifier params configuration supplied in the job request. */
export interface SimpleImputerJobSendRequestModel_SimpleImputerClassifierParamsModel {
  /** Strategy parameter. */
  strategy: string;
  /** Add indicator parameter. */
  add_indicator: boolean;
  /** Keep empty features parameter. */
  keep_empty_features: boolean;
}
/** Simple Imputer evaluation configuration supplied in the job request. */
export interface SimpleImputerJobSendRequestModel_SimpleImputerEvaluationModel {
  /** Requested size or proportion of the test partition. */
  test_size: number;
  /** Random seed used to control reproducibility. */
  random_state: number;
  /** Whether samples are shuffled before splitting. */
  shuffle: boolean;
}
/** Request contract for submitting a KNN Imputer job. */
export interface KNNImputerJobSendRequestModel {
  /** Input data and configuration for the operation. */
  input: KNNImputerJobSendRequestModel_KNNImputerInputModel;
  /** Output artifact configuration and storage metadata. */
  output: ParallelModelImputeOutputModel;
  /** Requested server-side execution timeout, in seconds. */
  request_timeout_seconds?: number;
}
/** KNN Imputer input configuration supplied in the job request. */
export interface KNNImputerJobSendRequestModel_KNNImputerInputModel {
  /** Blob identifier of the input dataset. */
  input_blob_id: string;
  /** Algorithm identifier supplied to the worker. */
  classifier_type: string;
  /** Algorithm-specific parameter values supplied to the worker. */
  classifier_params: KNNImputerJobSendRequestModel_KNNImputerClassifierParamsModel;
  /** Data type identifier supplied to the worker. */
  data_type: string;
  /** Ordered names of input feature columns. */
  feature_columns: Array<string>;
  /** Format of the input dataset file. */
  file_format: string;
  /** Missing tokens value for this contract. */
  missing_tokens: Array<string>;
  /** Name of the target or label column. */
  target_column: string;
  /** Keep other columns value for this contract. */
  keep_other_columns: boolean;
  /** Evaluation value for this contract. */
  evaluation: KNNImputerJobSendRequestModel_KNNImputerEvaluationModel;
  /** Whether graph artifacts are requested. */
  generate_graphs: boolean;
}
/** KNN Imputer classifier params configuration supplied in the job request. */
export interface KNNImputerJobSendRequestModel_KNNImputerClassifierParamsModel {
  /** Number of neighboring samples considered. */
  n_neighbors: number;
  /** Weighting strategy or weights used by the estimator. */
  weights: string;
  /** Add indicator parameter. */
  add_indicator: boolean;
}
/** KNN Imputer evaluation configuration supplied in the job request. */
export interface KNNImputerJobSendRequestModel_KNNImputerEvaluationModel {
  /** Requested size or proportion of the test partition. */
  test_size: number;
  /** Random seed used to control reproducibility. */
  random_state: number;
  /** Whether samples are shuffled before splitting. */
  shuffle: boolean;
}
/** Request contract for submitting a Missing Indicator job. */
export interface MissingIndicatorJobSendRequestModel {
  /** Input data and configuration for the operation. */
  input: MissingIndicatorJobSendRequestModel_MissingIndicatorInputModel;
  /** Output artifact configuration and storage metadata. */
  output: ParallelModelImputeOutputModel;
  /** Requested server-side execution timeout, in seconds. */
  request_timeout_seconds?: number;
}
/** Missing Indicator input configuration supplied in the job request. */
export interface MissingIndicatorJobSendRequestModel_MissingIndicatorInputModel {
  /** Blob identifier of the input dataset. */
  input_blob_id: string;
  /** Algorithm identifier supplied to the worker. */
  classifier_type: string;
  /** Algorithm-specific parameter values supplied to the worker. */
  classifier_params: MissingIndicatorJobSendRequestModel_MissingIndicatorClassifierParamsModel;
  /** Data type identifier supplied to the worker. */
  data_type: string;
  /** Ordered names of input feature columns. */
  feature_columns: Array<string>;
  /** Format of the input dataset file. */
  file_format: string;
  /** Missing tokens value for this contract. */
  missing_tokens: Array<string>;
  /** Name of the target or label column. */
  target_column: string;
  /** Keep other columns value for this contract. */
  keep_other_columns: boolean;
  /** Evaluation value for this contract. */
  evaluation: MissingIndicatorJobSendRequestModel_MissingIndicatorEvaluationModel;
  /** Whether graph artifacts are requested. */
  generate_graphs: boolean;
}
/** Missing Indicator classifier params configuration supplied in the job request. */
export interface MissingIndicatorJobSendRequestModel_MissingIndicatorClassifierParamsModel {
  /** Optional feature names used to restrict dataset inspection. */
  features: string;
  /** Sparse parameter. */
  sparse: boolean;
  /** Error on new parameter. */
  error_on_new: boolean;
}
/** Missing Indicator evaluation configuration supplied in the job request. */
export interface MissingIndicatorJobSendRequestModel_MissingIndicatorEvaluationModel {
  /** Requested size or proportion of the test partition. */
  test_size: number;
  /** Random seed used to control reproducibility. */
  random_state: number;
  /** Whether samples are shuffled before splitting. */
  shuffle: boolean;
}
/** Feature Selection Log Response contract used by the ParallelModel SDK. */
export interface ParallelModelFeatureSelectionLogResponseModel {
  /** Timestamp associated with the log entry. */
  timestamp?: string;
  /** Log content returned for the job. */
  log?: unknown;
}
/** Feature Selection Result Response contract used by the ParallelModel SDK. */
export interface ParallelModelFeatureSelectionResultResponseModel {
  /** Properties reported by the API or worker. */
  properties?: Record<string, unknown>;
}
/** Feature Selection Send Response contract used by the ParallelModel SDK. */
export interface ParallelModelFeatureSelectionSendResponseModel {
  /** Reported operation start timestamp. */
  start_time?: string;
  /** Reported operation end timestamp. */
  end_time?: string;
  /** Reported elapsed execution time in milliseconds. */
  elapsed_milliseconds?: number;
  /** Reported status of the resource, job, or operation. */
  status?: string | null;
  /** Identifier of the remote job. */
  job_id?: string;
  /** Messaging topic associated with the job. */
  topic?: string | null;
  /** Messaging subscription associated with the job. */
  subscription?: string | null;
  /** Published job request returned by the API. */
  send_request_model?: unknown | null;
}
/** Feature Selection Extract Response contract used by the ParallelModel SDK. */
export interface ParallelModelFeatureSelectionExtractResponseModel {
  /** Reported operation start timestamp. */
  start_time?: string;
  /** Reported operation end timestamp. */
  end_time?: string;
  /** Reported elapsed execution time in milliseconds. */
  elapsed_milliseconds?: number;
  /** Reported status of the resource, job, or operation. */
  status?: string;
  /** Identifier of the ParallelModel model that owns the resource. */
  model_id?: string;
  /** Identifier of the blob from which the artifact was extracted. */
  source_blob_id?: string;
  /** Identifier of the newly uploaded extracted artifact. */
  uploaded_blob_id?: string;
  /** Name of the file reported by the worker. */
  filename?: string;
  /** Path of the source file within the artifact. */
  source_path?: string;
  /** Format of the source file. */
  source_format?: string;
  /** Size of the reported file or artifact in bytes. */
  size_bytes?: number;
  /** Status code reported for the artifact upload. */
  upload_status_code?: number;
}
/** Feature Selection Cancel Response contract used by the ParallelModel SDK. */
export type ParallelModelFeatureSelectionCancelResponseModel = ParallelModelFeatureSelectionCancelResponseModel_Success | ParallelModelFeatureSelectionCancelResponseModel_Error;
/** Success variant of the Feature Selection Cancel Response contract. */
export interface ParallelModelFeatureSelectionCancelResponseModel_Success {
  /** Reported operation start timestamp. */
  start_time?: string;
  /** Reported operation end timestamp. */
  end_time?: string;
  /** Reported elapsed execution time in milliseconds. */
  elapsed_milliseconds?: number;
  /** Identifier of the remote job. */
  job_id?: string;
  /** Reported status of the resource, job, or operation. */
  status?: string;
  /** Messaging topic associated with the job. */
  topic?: string;
  /** Messaging subscription associated with the job. */
  subscription?: string;
}
/** Error variant of the Feature Selection Cancel Response contract. */
export interface ParallelModelFeatureSelectionCancelResponseModel_Error {
  /** Status code reported by the API or worker. */
  status_code?: number;
  /** Whether the operation or HTTP response indicates success. */
  ok?: boolean;
  /** Error code reported by the API or worker. */
  error_code?: string | null;
  /** Detail reported by the API or worker. */
  detail?: string;
  /** Trace id reported by the API or worker. */
  trace_id?: string | null;
}
/** Feature Selection Status Response contract used by the ParallelModel SDK. */
export type ParallelModelFeatureSelectionStatusResponseModel = ParallelModelFeatureSelectionStatusResponseModel_Success | ParallelModelFeatureSelectionStatusResponseModel_Error;
/** Success variant of the Feature Selection Status Response contract. */
export interface ParallelModelFeatureSelectionStatusResponseModel_Success {
  /** Reported operation start timestamp. */
  start_time?: string;
  /** Reported operation end timestamp. */
  end_time?: string;
  /** Reported elapsed execution time in milliseconds. */
  elapsed_milliseconds?: number;
  /** Identifier of the remote job. */
  job_id?: string;
  /** Reported status of the resource, job, or operation. */
  status?: string;
  /** Messaging topic associated with the job. */
  topic?: string;
  /** Messaging subscription associated with the job. */
  subscription?: string;
  /** Reported reason the job message was dead-lettered. */
  dead_letter_reason?: string | null;
  /** Additional error description for a dead-lettered job message. */
  dead_letter_error_description?: string | null;
}
/** Error variant of the Feature Selection Status Response contract. */
export interface ParallelModelFeatureSelectionStatusResponseModel_Error {
  /** Status code reported by the API or worker. */
  status_code?: number;
  /** Whether the operation or HTTP response indicates success. */
  ok?: boolean;
  /** Error code reported by the API or worker. */
  error_code?: string | null;
  /** Detail reported by the API or worker. */
  detail?: string;
  /** Trace id reported by the API or worker. */
  trace_id?: string | null;
}
/** Request contract for submitting a Mutual Info Regression job. */
export interface MutualInfoRegressionJobSendRequestModel {
  /** Input data and configuration for the operation. */
  input: MutualInfoRegressionJobSendRequestModel_MutualInfoRegressionInputModel;
  /** Output artifact configuration and storage metadata. */
  output: ParallelModelFeatureSelectionOutputModel;
  /** Requested server-side execution timeout, in seconds. */
  request_timeout_seconds?: number;
}
/** Mutual Info Regression input configuration supplied in the job request. */
export interface MutualInfoRegressionJobSendRequestModel_MutualInfoRegressionInputModel {
  /** Blob identifier of the input dataset. */
  input_blob_id: string;
  /** Format of the input dataset file. */
  file_format: string;
  /** Data type identifier supplied to the worker. */
  data_type: string;
  /** Ordered names of input feature columns. */
  feature_columns: Array<string>;
  /** Identifier of the dataset generation or loading algorithm. */
  algorithm_type: string;
  /** Parameters supplied to the dataset algorithm. */
  algorithm_params: MutualInfoRegressionJobSendRequestModel_MutualInfoRegressionAlgorithmParamsModel;
  /** Evaluation value for this contract. */
  evaluation: MutualInfoRegressionJobSendRequestModel_MutualInfoRegressionEvaluationModel;
  /** Whether graph artifacts are requested. */
  generate_graphs: boolean;
  /** Name of the target or label column. */
  target_column: string;
}
/** Mutual Info Regression algorithm params configuration supplied in the job request. */
export interface MutualInfoRegressionJobSendRequestModel_MutualInfoRegressionAlgorithmParamsModel {
  /** Number of neighboring samples considered. */
  n_neighbors: number;
  /** Random seed used to control reproducibility. */
  random_state: number;
}
/** Mutual Info Regression evaluation configuration supplied in the job request. */
export interface MutualInfoRegressionJobSendRequestModel_MutualInfoRegressionEvaluationModel {
  /** Requested size or proportion of the test partition. */
  test_size: number;
  /** Random seed used to control reproducibility. */
  random_state: number;
  /** Whether samples are shuffled before splitting. */
  shuffle: boolean;
  /** Whether or how the split is stratified, as specified by this contract. */
  stratify: boolean;
}
/** Request contract for submitting a R Regression job. */
export interface RRegressionJobSendRequestModel {
  /** Input data and configuration for the operation. */
  input: RRegressionJobSendRequestModel_RRegressionInputModel;
  /** Output artifact configuration and storage metadata. */
  output: ParallelModelFeatureSelectionOutputModel;
  /** Requested server-side execution timeout, in seconds. */
  request_timeout_seconds?: number;
}
/** R Regression input configuration supplied in the job request. */
export interface RRegressionJobSendRequestModel_RRegressionInputModel {
  /** Blob identifier of the input dataset. */
  input_blob_id: string;
  /** Format of the input dataset file. */
  file_format: string;
  /** Data type identifier supplied to the worker. */
  data_type: string;
  /** Ordered names of input feature columns. */
  feature_columns: Array<string>;
  /** Identifier of the dataset generation or loading algorithm. */
  algorithm_type: string;
  /** Parameters supplied to the dataset algorithm. */
  algorithm_params: RRegressionJobSendRequestModel_RRegressionAlgorithmParamsModel;
  /** Evaluation value for this contract. */
  evaluation: RRegressionJobSendRequestModel_RRegressionEvaluationModel;
  /** Whether graph artifacts are requested. */
  generate_graphs: boolean;
  /** Name of the target or label column. */
  target_column: string;
}
/** R Regression algorithm params configuration supplied in the job request. */
export interface RRegressionJobSendRequestModel_RRegressionAlgorithmParamsModel {
  /** Center parameter. */
  center: boolean;
  /** Force finite parameter. */
  force_finite: boolean;
}
/** R Regression evaluation configuration supplied in the job request. */
export interface RRegressionJobSendRequestModel_RRegressionEvaluationModel {
  /** Requested size or proportion of the test partition. */
  test_size: number;
  /** Random seed used to control reproducibility. */
  random_state: number;
  /** Whether samples are shuffled before splitting. */
  shuffle: boolean;
  /** Whether or how the split is stratified, as specified by this contract. */
  stratify: boolean;
}
/** Request contract for submitting a RFE job. */
export interface RFEJobSendRequestModel {
  /** Input data and configuration for the operation. */
  input: RFEJobSendRequestModel_RFEInputModel;
  /** Output artifact configuration and storage metadata. */
  output: ParallelModelFeatureSelectionOutputModel;
  /** Requested server-side execution timeout, in seconds. */
  request_timeout_seconds?: number;
}
/** RFE input configuration supplied in the job request. */
export interface RFEJobSendRequestModel_RFEInputModel {
  /** Blob identifier of the input dataset. */
  input_blob_id: string;
  /** Format of the input dataset file. */
  file_format: string;
  /** Data type identifier supplied to the worker. */
  data_type: string;
  /** Ordered names of input feature columns. */
  feature_columns: Array<string>;
  /** Identifier of the dataset generation or loading algorithm. */
  algorithm_type: string;
  /** Parameters supplied to the dataset algorithm. */
  algorithm_params: RFEJobSendRequestModel_RFEAlgorithmParamsModel;
  /** Evaluation value for this contract. */
  evaluation: RFEJobSendRequestModel_RFEEvaluationModel;
  /** Whether graph artifacts are requested. */
  generate_graphs: boolean;
  /** Name of the target or label column. */
  target_column: string;
}
/** RFE algorithm params configuration supplied in the job request. */
export interface RFEJobSendRequestModel_RFEAlgorithmParamsModel {
  /** Estimator parameter. */
  estimator: RFEJobSendRequestModel_RFEEstimatorModel;
  /** Requested or reported number of features to select. */
  n_features_to_select: number;
  /** Step parameter. */
  step: number;
}
/** RFE estimator configuration supplied in the job request. */
export interface RFEJobSendRequestModel_RFEEstimatorModel {
  /** Type value for this contract. */
  type: string;
  /** Params value for this contract. */
  params: RFEJobSendRequestModel_RFEEstimatorParamsModel;
}
/** RFE estimator params configuration supplied in the job request. */
export interface RFEJobSendRequestModel_RFEEstimatorParamsModel {
  /** Maximum number of algorithm iterations. */
  max_iter: number;
  /** Random seed used to control reproducibility. */
  random_state: number;
}
/** RFE evaluation configuration supplied in the job request. */
export interface RFEJobSendRequestModel_RFEEvaluationModel {
  /** Requested size or proportion of the test partition. */
  test_size: number;
  /** Random seed used to control reproducibility. */
  random_state: number;
  /** Whether samples are shuffled before splitting. */
  shuffle: boolean;
  /** Whether or how the split is stratified, as specified by this contract. */
  stratify: boolean;
}
/** Request contract for submitting a F Regression job. */
export interface FRegressionJobSendRequestModel {
  /** Input data and configuration for the operation. */
  input: FRegressionJobSendRequestModel_FRegressionInputModel;
  /** Output artifact configuration and storage metadata. */
  output: ParallelModelFeatureSelectionOutputModel;
  /** Requested server-side execution timeout, in seconds. */
  request_timeout_seconds?: number;
}
/** F Regression input configuration supplied in the job request. */
export interface FRegressionJobSendRequestModel_FRegressionInputModel {
  /** Blob identifier of the input dataset. */
  input_blob_id: string;
  /** Format of the input dataset file. */
  file_format: string;
  /** Data type identifier supplied to the worker. */
  data_type: string;
  /** Ordered names of input feature columns. */
  feature_columns: Array<string>;
  /** Identifier of the dataset generation or loading algorithm. */
  algorithm_type: string;
  /** Parameters supplied to the dataset algorithm. */
  algorithm_params: FRegressionJobSendRequestModel_FRegressionAlgorithmParamsModel;
  /** Evaluation value for this contract. */
  evaluation: FRegressionJobSendRequestModel_FRegressionEvaluationModel;
  /** Whether graph artifacts are requested. */
  generate_graphs: boolean;
  /** Name of the target or label column. */
  target_column: string;
}
/** F Regression algorithm params configuration supplied in the job request. */
export interface FRegressionJobSendRequestModel_FRegressionAlgorithmParamsModel {
  /** Center parameter. */
  center: boolean;
  /** Force finite parameter. */
  force_finite: boolean;
}
/** F Regression evaluation configuration supplied in the job request. */
export interface FRegressionJobSendRequestModel_FRegressionEvaluationModel {
  /** Requested size or proportion of the test partition. */
  test_size: number;
  /** Random seed used to control reproducibility. */
  random_state: number;
  /** Whether samples are shuffled before splitting. */
  shuffle: boolean;
  /** Whether or how the split is stratified, as specified by this contract. */
  stratify: boolean;
}
/** Request contract for submitting a Select Fwe job. */
export interface SelectFweJobSendRequestModel {
  /** Input data and configuration for the operation. */
  input: SelectFweJobSendRequestModel_SelectFweInputModel;
  /** Output artifact configuration and storage metadata. */
  output: ParallelModelFeatureSelectionOutputModel;
  /** Requested server-side execution timeout, in seconds. */
  request_timeout_seconds?: number;
}
/** Select Fwe input configuration supplied in the job request. */
export interface SelectFweJobSendRequestModel_SelectFweInputModel {
  /** Blob identifier of the input dataset. */
  input_blob_id: string;
  /** Format of the input dataset file. */
  file_format: string;
  /** Data type identifier supplied to the worker. */
  data_type: string;
  /** Ordered names of input feature columns. */
  feature_columns: Array<string>;
  /** Identifier of the dataset generation or loading algorithm. */
  algorithm_type: string;
  /** Parameters supplied to the dataset algorithm. */
  algorithm_params: SelectFweJobSendRequestModel_SelectFweAlgorithmParamsModel;
  /** Evaluation value for this contract. */
  evaluation: SelectFweJobSendRequestModel_SelectFweEvaluationModel;
  /** Whether graph artifacts are requested. */
  generate_graphs: boolean;
  /** Name of the target or label column. */
  target_column: string;
}
/** Select Fwe algorithm params configuration supplied in the job request. */
export interface SelectFweJobSendRequestModel_SelectFweAlgorithmParamsModel {
  /** Score func parameter. */
  score_func: string;
  /** Algorithm-specific regularization or weighting parameter. */
  alpha: number;
}
/** Select Fwe evaluation configuration supplied in the job request. */
export interface SelectFweJobSendRequestModel_SelectFweEvaluationModel {
  /** Requested size or proportion of the test partition. */
  test_size: number;
  /** Random seed used to control reproducibility. */
  random_state: number;
  /** Whether samples are shuffled before splitting. */
  shuffle: boolean;
  /** Whether or how the split is stratified, as specified by this contract. */
  stratify: boolean;
}
/** Request contract for submitting a Select Percentile job. */
export interface SelectPercentileJobSendRequestModel {
  /** Input data and configuration for the operation. */
  input: SelectPercentileJobSendRequestModel_SelectPercentileInputModel;
  /** Output artifact configuration and storage metadata. */
  output: ParallelModelFeatureSelectionOutputModel;
  /** Requested server-side execution timeout, in seconds. */
  request_timeout_seconds?: number;
}
/** Select Percentile input configuration supplied in the job request. */
export interface SelectPercentileJobSendRequestModel_SelectPercentileInputModel {
  /** Blob identifier of the input dataset. */
  input_blob_id: string;
  /** Format of the input dataset file. */
  file_format: string;
  /** Data type identifier supplied to the worker. */
  data_type: string;
  /** Ordered names of input feature columns. */
  feature_columns: Array<string>;
  /** Identifier of the dataset generation or loading algorithm. */
  algorithm_type: string;
  /** Parameters supplied to the dataset algorithm. */
  algorithm_params: SelectPercentileJobSendRequestModel_SelectPercentileAlgorithmParamsModel;
  /** Evaluation value for this contract. */
  evaluation: SelectPercentileJobSendRequestModel_SelectPercentileEvaluationModel;
  /** Whether graph artifacts are requested. */
  generate_graphs: boolean;
  /** Name of the target or label column. */
  target_column: string;
}
/** Select Percentile algorithm params configuration supplied in the job request. */
export interface SelectPercentileJobSendRequestModel_SelectPercentileAlgorithmParamsModel {
  /** Score func parameter. */
  score_func: string;
  /** Percentile parameter. */
  percentile: number;
}
/** Select Percentile evaluation configuration supplied in the job request. */
export interface SelectPercentileJobSendRequestModel_SelectPercentileEvaluationModel {
  /** Requested size or proportion of the test partition. */
  test_size: number;
  /** Random seed used to control reproducibility. */
  random_state: number;
  /** Whether samples are shuffled before splitting. */
  shuffle: boolean;
  /** Whether or how the split is stratified, as specified by this contract. */
  stratify: boolean;
}
/** Request contract for submitting a Mutual Info Classif job. */
export interface MutualInfoClassifJobSendRequestModel {
  /** Input data and configuration for the operation. */
  input: MutualInfoClassifJobSendRequestModel_MutualInfoClassifInputModel;
  /** Output artifact configuration and storage metadata. */
  output: ParallelModelFeatureSelectionOutputModel;
  /** Requested server-side execution timeout, in seconds. */
  request_timeout_seconds?: number;
}
/** Mutual Info Classif input configuration supplied in the job request. */
export interface MutualInfoClassifJobSendRequestModel_MutualInfoClassifInputModel {
  /** Blob identifier of the input dataset. */
  input_blob_id: string;
  /** Format of the input dataset file. */
  file_format: string;
  /** Data type identifier supplied to the worker. */
  data_type: string;
  /** Ordered names of input feature columns. */
  feature_columns: Array<string>;
  /** Identifier of the dataset generation or loading algorithm. */
  algorithm_type: string;
  /** Parameters supplied to the dataset algorithm. */
  algorithm_params: MutualInfoClassifJobSendRequestModel_MutualInfoClassifAlgorithmParamsModel;
  /** Evaluation value for this contract. */
  evaluation: MutualInfoClassifJobSendRequestModel_MutualInfoClassifEvaluationModel;
  /** Whether graph artifacts are requested. */
  generate_graphs: boolean;
  /** Name of the target or label column. */
  target_column: string;
}
/** Mutual Info Classif algorithm params configuration supplied in the job request. */
export interface MutualInfoClassifJobSendRequestModel_MutualInfoClassifAlgorithmParamsModel {
  /** Number of neighboring samples considered. */
  n_neighbors: number;
  /** Random seed used to control reproducibility. */
  random_state: number;
}
/** Mutual Info Classif evaluation configuration supplied in the job request. */
export interface MutualInfoClassifJobSendRequestModel_MutualInfoClassifEvaluationModel {
  /** Requested size or proportion of the test partition. */
  test_size: number;
  /** Random seed used to control reproducibility. */
  random_state: number;
  /** Whether samples are shuffled before splitting. */
  shuffle: boolean;
  /** Whether or how the split is stratified, as specified by this contract. */
  stratify: boolean;
}
/** Request contract for submitting a Select From Model job. */
export interface SelectFromModelJobSendRequestModel {
  /** Input data and configuration for the operation. */
  input: SelectFromModelJobSendRequestModel_SelectFromModelInputModel;
  /** Output artifact configuration and storage metadata. */
  output: ParallelModelFeatureSelectionOutputModel;
  /** Requested server-side execution timeout, in seconds. */
  request_timeout_seconds?: number;
}
/** Select From Model input configuration supplied in the job request. */
export interface SelectFromModelJobSendRequestModel_SelectFromModelInputModel {
  /** Blob identifier of the input dataset. */
  input_blob_id: string;
  /** Format of the input dataset file. */
  file_format: string;
  /** Data type identifier supplied to the worker. */
  data_type: string;
  /** Ordered names of input feature columns. */
  feature_columns: Array<string>;
  /** Identifier of the dataset generation or loading algorithm. */
  algorithm_type: string;
  /** Parameters supplied to the dataset algorithm. */
  algorithm_params: SelectFromModelJobSendRequestModel_SelectFromModelAlgorithmParamsModel;
  /** Evaluation value for this contract. */
  evaluation: SelectFromModelJobSendRequestModel_SelectFromModelEvaluationModel;
  /** Whether graph artifacts are requested. */
  generate_graphs: boolean;
  /** Name of the target or label column. */
  target_column: string;
}
/** Select From Model algorithm params configuration supplied in the job request. */
export interface SelectFromModelJobSendRequestModel_SelectFromModelAlgorithmParamsModel {
  /** Estimator parameter. */
  estimator: SelectFromModelJobSendRequestModel_SelectFromModelEstimatorModel;
  /** Threshold parameter. */
  threshold: string;
}
/** Select From Model estimator configuration supplied in the job request. */
export interface SelectFromModelJobSendRequestModel_SelectFromModelEstimatorModel {
  /** Type value for this contract. */
  type: string;
  /** Params value for this contract. */
  params: SelectFromModelJobSendRequestModel_SelectFromModelEstimatorParamsModel;
}
/** Select From Model estimator params configuration supplied in the job request. */
export interface SelectFromModelJobSendRequestModel_SelectFromModelEstimatorParamsModel {
  /** Number of estimators in the ensemble. */
  n_estimators: number;
  /** Random seed used to control reproducibility. */
  random_state: number;
}
/** Select From Model evaluation configuration supplied in the job request. */
export interface SelectFromModelJobSendRequestModel_SelectFromModelEvaluationModel {
  /** Requested size or proportion of the test partition. */
  test_size: number;
  /** Random seed used to control reproducibility. */
  random_state: number;
  /** Whether samples are shuffled before splitting. */
  shuffle: boolean;
  /** Whether or how the split is stratified, as specified by this contract. */
  stratify: boolean;
}
/** Request contract for submitting a Generic Univariate Select job. */
export interface GenericUnivariateSelectJobSendRequestModel {
  /** Input data and configuration for the operation. */
  input: GenericUnivariateSelectJobSendRequestModel_GenericUnivariateSelectInputModel;
  /** Output artifact configuration and storage metadata. */
  output: ParallelModelFeatureSelectionOutputModel;
  /** Requested server-side execution timeout, in seconds. */
  request_timeout_seconds?: number;
}
/** Generic Univariate Select input configuration supplied in the job request. */
export interface GenericUnivariateSelectJobSendRequestModel_GenericUnivariateSelectInputModel {
  /** Blob identifier of the input dataset. */
  input_blob_id: string;
  /** Format of the input dataset file. */
  file_format: string;
  /** Data type identifier supplied to the worker. */
  data_type: string;
  /** Ordered names of input feature columns. */
  feature_columns: Array<string>;
  /** Identifier of the dataset generation or loading algorithm. */
  algorithm_type: string;
  /** Parameters supplied to the dataset algorithm. */
  algorithm_params: GenericUnivariateSelectJobSendRequestModel_GenericUnivariateSelectAlgorithmParamsModel;
  /** Evaluation value for this contract. */
  evaluation: GenericUnivariateSelectJobSendRequestModel_GenericUnivariateSelectEvaluationModel;
  /** Whether graph artifacts are requested. */
  generate_graphs: boolean;
  /** Name of the target or label column. */
  target_column: string;
}
/** Generic Univariate Select algorithm params configuration supplied in the job request. */
export interface GenericUnivariateSelectJobSendRequestModel_GenericUnivariateSelectAlgorithmParamsModel {
  /** Score func parameter. */
  score_func: string;
  /** Pipeline execution mode; defaults to Training. */
  mode: string;
  /** Param parameter. */
  param: number;
}
/** Generic Univariate Select evaluation configuration supplied in the job request. */
export interface GenericUnivariateSelectJobSendRequestModel_GenericUnivariateSelectEvaluationModel {
  /** Requested size or proportion of the test partition. */
  test_size: number;
  /** Random seed used to control reproducibility. */
  random_state: number;
  /** Whether samples are shuffled before splitting. */
  shuffle: boolean;
  /** Whether or how the split is stratified, as specified by this contract. */
  stratify: boolean;
}
/** Request contract for submitting a Select K Best job. */
export interface SelectKBestJobSendRequestModel {
  /** Input data and configuration for the operation. */
  input: SelectKBestJobSendRequestModel_SelectKBestInputModel;
  /** Output artifact configuration and storage metadata. */
  output: ParallelModelFeatureSelectionOutputModel;
  /** Requested server-side execution timeout, in seconds. */
  request_timeout_seconds?: number;
}
/** Select K Best input configuration supplied in the job request. */
export interface SelectKBestJobSendRequestModel_SelectKBestInputModel {
  /** Blob identifier of the input dataset. */
  input_blob_id: string;
  /** Format of the input dataset file. */
  file_format: string;
  /** Data type identifier supplied to the worker. */
  data_type: string;
  /** Ordered names of input feature columns. */
  feature_columns: Array<string>;
  /** Identifier of the dataset generation or loading algorithm. */
  algorithm_type: string;
  /** Parameters supplied to the dataset algorithm. */
  algorithm_params: SelectKBestJobSendRequestModel_SelectKBestAlgorithmParamsModel;
  /** Evaluation value for this contract. */
  evaluation: SelectKBestJobSendRequestModel_SelectKBestEvaluationModel;
  /** Whether graph artifacts are requested. */
  generate_graphs: boolean;
  /** Name of the target or label column. */
  target_column: string;
}
/** Select K Best algorithm params configuration supplied in the job request. */
export interface SelectKBestJobSendRequestModel_SelectKBestAlgorithmParamsModel {
  /** Score func parameter. */
  score_func: string;
  /** K parameter. */
  k: number;
}
/** Select K Best evaluation configuration supplied in the job request. */
export interface SelectKBestJobSendRequestModel_SelectKBestEvaluationModel {
  /** Requested size or proportion of the test partition. */
  test_size: number;
  /** Random seed used to control reproducibility. */
  random_state: number;
  /** Whether samples are shuffled before splitting. */
  shuffle: boolean;
  /** Whether or how the split is stratified, as specified by this contract. */
  stratify: boolean;
}
/** Request contract for submitting a Variance Threshold job. */
export interface VarianceThresholdJobSendRequestModel {
  /** Input data and configuration for the operation. */
  input: VarianceThresholdJobSendRequestModel_VarianceThresholdInputModel;
  /** Output artifact configuration and storage metadata. */
  output: ParallelModelFeatureSelectionOutputModel;
  /** Requested server-side execution timeout, in seconds. */
  request_timeout_seconds?: number;
}
/** Variance Threshold input configuration supplied in the job request. */
export interface VarianceThresholdJobSendRequestModel_VarianceThresholdInputModel {
  /** Blob identifier of the input dataset. */
  input_blob_id: string;
  /** Format of the input dataset file. */
  file_format: string;
  /** Data type identifier supplied to the worker. */
  data_type: string;
  /** Ordered names of input feature columns. */
  feature_columns: Array<string>;
  /** Identifier of the dataset generation or loading algorithm. */
  algorithm_type: string;
  /** Parameters supplied to the dataset algorithm. */
  algorithm_params: VarianceThresholdJobSendRequestModel_VarianceThresholdAlgorithmParamsModel;
  /** Evaluation value for this contract. */
  evaluation: VarianceThresholdJobSendRequestModel_VarianceThresholdEvaluationModel;
  /** Whether graph artifacts are requested. */
  generate_graphs: boolean;
  /** Name of the target or label column. */
  target_column?: string | null;
}
/** Variance Threshold algorithm params configuration supplied in the job request. */
export interface VarianceThresholdJobSendRequestModel_VarianceThresholdAlgorithmParamsModel {
  /** Threshold parameter. */
  threshold: number;
}
/** Variance Threshold evaluation configuration supplied in the job request. */
export interface VarianceThresholdJobSendRequestModel_VarianceThresholdEvaluationModel {
  /** Requested size or proportion of the test partition. */
  test_size: number;
  /** Random seed used to control reproducibility. */
  random_state: number;
  /** Whether samples are shuffled before splitting. */
  shuffle: boolean;
  /** Whether or how the split is stratified, as specified by this contract. */
  stratify: boolean;
}
/** Output artifact and storage configuration for Feature Selection jobs. */
export interface ParallelModelFeatureSelectionOutputModel {
  /** Name of the resource or output artifact. */
  name: string;
  /** Human-readable description of the resource. */
  description?: string | null;
  /** Storage record classification for the blob or artifact. */
  record_type?: string;
  /** Storage access tier for the blob or artifact. */
  access_tier?: string;
  /** Metadata tags associated with the resource. */
  tags?: Array<string>;
}
/** Request contract for submitting a Select Fdr job. */
export interface SelectFdrJobSendRequestModel {
  /** Input data and configuration for the operation. */
  input: SelectFdrJobSendRequestModel_SelectFdrInputModel;
  /** Output artifact configuration and storage metadata. */
  output: ParallelModelFeatureSelectionOutputModel;
  /** Requested server-side execution timeout, in seconds. */
  request_timeout_seconds?: number;
}
/** Select Fdr input configuration supplied in the job request. */
export interface SelectFdrJobSendRequestModel_SelectFdrInputModel {
  /** Blob identifier of the input dataset. */
  input_blob_id: string;
  /** Format of the input dataset file. */
  file_format: string;
  /** Data type identifier supplied to the worker. */
  data_type: string;
  /** Ordered names of input feature columns. */
  feature_columns: Array<string>;
  /** Identifier of the dataset generation or loading algorithm. */
  algorithm_type: string;
  /** Parameters supplied to the dataset algorithm. */
  algorithm_params: SelectFdrJobSendRequestModel_SelectFdrAlgorithmParamsModel;
  /** Evaluation value for this contract. */
  evaluation: SelectFdrJobSendRequestModel_SelectFdrEvaluationModel;
  /** Whether graph artifacts are requested. */
  generate_graphs: boolean;
  /** Name of the target or label column. */
  target_column: string;
}
/** Select Fdr algorithm params configuration supplied in the job request. */
export interface SelectFdrJobSendRequestModel_SelectFdrAlgorithmParamsModel {
  /** Score func parameter. */
  score_func: string;
  /** Algorithm-specific regularization or weighting parameter. */
  alpha: number;
}
/** Select Fdr evaluation configuration supplied in the job request. */
export interface SelectFdrJobSendRequestModel_SelectFdrEvaluationModel {
  /** Requested size or proportion of the test partition. */
  test_size: number;
  /** Random seed used to control reproducibility. */
  random_state: number;
  /** Whether samples are shuffled before splitting. */
  shuffle: boolean;
  /** Whether or how the split is stratified, as specified by this contract. */
  stratify: boolean;
}
/** Request contract for submitting a F Classif job. */
export interface FClassifJobSendRequestModel {
  /** Input data and configuration for the operation. */
  input: FClassifJobSendRequestModel_FClassifInputModel;
  /** Output artifact configuration and storage metadata. */
  output: ParallelModelFeatureSelectionOutputModel;
  /** Requested server-side execution timeout, in seconds. */
  request_timeout_seconds?: number;
}
/** F Classif input configuration supplied in the job request. */
export interface FClassifJobSendRequestModel_FClassifInputModel {
  /** Blob identifier of the input dataset. */
  input_blob_id: string;
  /** Format of the input dataset file. */
  file_format: string;
  /** Data type identifier supplied to the worker. */
  data_type: string;
  /** Ordered names of input feature columns. */
  feature_columns: Array<string>;
  /** Identifier of the dataset generation or loading algorithm. */
  algorithm_type: string;
  /** Parameters supplied to the dataset algorithm. */
  algorithm_params: FClassifJobSendRequestModel_FClassifAlgorithmParamsModel;
  /** Evaluation value for this contract. */
  evaluation: FClassifJobSendRequestModel_FClassifEvaluationModel;
  /** Whether graph artifacts are requested. */
  generate_graphs: boolean;
  /** Name of the target or label column. */
  target_column: string;
}
/** F Classif algorithm params configuration supplied in the job request. */
export interface FClassifJobSendRequestModel_FClassifAlgorithmParamsModel {
}
/** F Classif evaluation configuration supplied in the job request. */
export interface FClassifJobSendRequestModel_FClassifEvaluationModel {
  /** Requested size or proportion of the test partition. */
  test_size: number;
  /** Random seed used to control reproducibility. */
  random_state: number;
  /** Whether samples are shuffled before splitting. */
  shuffle: boolean;
  /** Whether or how the split is stratified, as specified by this contract. */
  stratify: boolean;
}
/** Supported request contracts for Feature Selection job submission. */
export type IParallelModelFeatureSelectionSendRequest = MutualInfoRegressionJobSendRequestModel | RRegressionJobSendRequestModel | RFEJobSendRequestModel | FRegressionJobSendRequestModel | SelectFweJobSendRequestModel | SelectPercentileJobSendRequestModel | MutualInfoClassifJobSendRequestModel | SelectFromModelJobSendRequestModel | GenericUnivariateSelectJobSendRequestModel | SelectKBestJobSendRequestModel | VarianceThresholdJobSendRequestModel | SelectFdrJobSendRequestModel | FClassifJobSendRequestModel | SequentialFeatureSelectorJobSendRequestModel | RFECVJobSendRequestModel | SelectFprJobSendRequestModel | Chi2JobSendRequestModel;
/** Request contract for submitting a Sequential Feature Selector job. */
export interface SequentialFeatureSelectorJobSendRequestModel {
  /** Input data and configuration for the operation. */
  input: SequentialFeatureSelectorJobSendRequestModel_SequentialFeatureSelectorInputModel;
  /** Output artifact configuration and storage metadata. */
  output: ParallelModelFeatureSelectionOutputModel;
  /** Requested server-side execution timeout, in seconds. */
  request_timeout_seconds?: number;
}
/** Sequential Feature Selector input configuration supplied in the job request. */
export interface SequentialFeatureSelectorJobSendRequestModel_SequentialFeatureSelectorInputModel {
  /** Blob identifier of the input dataset. */
  input_blob_id: string;
  /** Format of the input dataset file. */
  file_format: string;
  /** Data type identifier supplied to the worker. */
  data_type: string;
  /** Ordered names of input feature columns. */
  feature_columns: Array<string>;
  /** Identifier of the dataset generation or loading algorithm. */
  algorithm_type: string;
  /** Parameters supplied to the dataset algorithm. */
  algorithm_params: SequentialFeatureSelectorJobSendRequestModel_SequentialFeatureSelectorAlgorithmParamsModel;
  /** Evaluation value for this contract. */
  evaluation: SequentialFeatureSelectorJobSendRequestModel_SequentialFeatureSelectorEvaluationModel;
  /** Whether graph artifacts are requested. */
  generate_graphs: boolean;
  /** Name of the target or label column. */
  target_column: string;
}
/** Sequential Feature Selector algorithm params configuration supplied in the job request. */
export interface SequentialFeatureSelectorJobSendRequestModel_SequentialFeatureSelectorAlgorithmParamsModel {
  /** Estimator parameter. */
  estimator: SequentialFeatureSelectorJobSendRequestModel_SequentialFeatureSelectorEstimatorModel;
  /** Requested or reported number of features to select. */
  n_features_to_select: number;
  /** Cross-validation configuration or number of folds. */
  cv: number;
  /** Direction parameter. */
  direction: string;
}
/** Sequential Feature Selector estimator configuration supplied in the job request. */
export interface SequentialFeatureSelectorJobSendRequestModel_SequentialFeatureSelectorEstimatorModel {
  /** Type value for this contract. */
  type: string;
  /** Params value for this contract. */
  params: SequentialFeatureSelectorJobSendRequestModel_SequentialFeatureSelectorEstimatorParamsModel;
}
/** Sequential Feature Selector estimator params configuration supplied in the job request. */
export interface SequentialFeatureSelectorJobSendRequestModel_SequentialFeatureSelectorEstimatorParamsModel {
  /** Maximum number of algorithm iterations. */
  max_iter: number;
  /** Random seed used to control reproducibility. */
  random_state: number;
}
/** Sequential Feature Selector evaluation configuration supplied in the job request. */
export interface SequentialFeatureSelectorJobSendRequestModel_SequentialFeatureSelectorEvaluationModel {
  /** Requested size or proportion of the test partition. */
  test_size: number;
  /** Random seed used to control reproducibility. */
  random_state: number;
  /** Whether samples are shuffled before splitting. */
  shuffle: boolean;
  /** Whether or how the split is stratified, as specified by this contract. */
  stratify: boolean;
}
/** Request contract for submitting a RFECV job. */
export interface RFECVJobSendRequestModel {
  /** Input data and configuration for the operation. */
  input: RFECVJobSendRequestModel_RFECVInputModel;
  /** Output artifact configuration and storage metadata. */
  output: ParallelModelFeatureSelectionOutputModel;
  /** Requested server-side execution timeout, in seconds. */
  request_timeout_seconds?: number;
}
/** RFECV input configuration supplied in the job request. */
export interface RFECVJobSendRequestModel_RFECVInputModel {
  /** Blob identifier of the input dataset. */
  input_blob_id: string;
  /** Format of the input dataset file. */
  file_format: string;
  /** Data type identifier supplied to the worker. */
  data_type: string;
  /** Ordered names of input feature columns. */
  feature_columns: Array<string>;
  /** Identifier of the dataset generation or loading algorithm. */
  algorithm_type: string;
  /** Parameters supplied to the dataset algorithm. */
  algorithm_params: RFECVJobSendRequestModel_RFECVAlgorithmParamsModel;
  /** Evaluation value for this contract. */
  evaluation: RFECVJobSendRequestModel_RFECVEvaluationModel;
  /** Whether graph artifacts are requested. */
  generate_graphs: boolean;
  /** Name of the target or label column. */
  target_column: string;
}
/** RFECV algorithm params configuration supplied in the job request. */
export interface RFECVJobSendRequestModel_RFECVAlgorithmParamsModel {
  /** Estimator parameter. */
  estimator: RFECVJobSendRequestModel_RFECVEstimatorModel;
  /** Cross-validation configuration or number of folds. */
  cv: number;
  /** Scoring parameter. */
  scoring: string;
  /** Step parameter. */
  step: number;
  /** Minimum features to select setting. */
  min_features_to_select: number;
}
/** RFECV estimator configuration supplied in the job request. */
export interface RFECVJobSendRequestModel_RFECVEstimatorModel {
  /** Type value for this contract. */
  type: string;
  /** Params value for this contract. */
  params: RFECVJobSendRequestModel_RFECVEstimatorParamsModel;
}
/** RFECV estimator params configuration supplied in the job request. */
export interface RFECVJobSendRequestModel_RFECVEstimatorParamsModel {
  /** Maximum number of algorithm iterations. */
  max_iter: number;
  /** Random seed used to control reproducibility. */
  random_state: number;
}
/** RFECV evaluation configuration supplied in the job request. */
export interface RFECVJobSendRequestModel_RFECVEvaluationModel {
  /** Requested size or proportion of the test partition. */
  test_size: number;
  /** Random seed used to control reproducibility. */
  random_state: number;
  /** Whether samples are shuffled before splitting. */
  shuffle: boolean;
  /** Whether or how the split is stratified, as specified by this contract. */
  stratify: boolean;
}
/** Request contract for submitting a Select Fpr job. */
export interface SelectFprJobSendRequestModel {
  /** Input data and configuration for the operation. */
  input: SelectFprJobSendRequestModel_SelectFprInputModel;
  /** Output artifact configuration and storage metadata. */
  output: ParallelModelFeatureSelectionOutputModel;
  /** Requested server-side execution timeout, in seconds. */
  request_timeout_seconds?: number;
}
/** Select Fpr input configuration supplied in the job request. */
export interface SelectFprJobSendRequestModel_SelectFprInputModel {
  /** Blob identifier of the input dataset. */
  input_blob_id: string;
  /** Format of the input dataset file. */
  file_format: string;
  /** Data type identifier supplied to the worker. */
  data_type: string;
  /** Ordered names of input feature columns. */
  feature_columns: Array<string>;
  /** Identifier of the dataset generation or loading algorithm. */
  algorithm_type: string;
  /** Parameters supplied to the dataset algorithm. */
  algorithm_params: SelectFprJobSendRequestModel_SelectFprAlgorithmParamsModel;
  /** Evaluation value for this contract. */
  evaluation: SelectFprJobSendRequestModel_SelectFprEvaluationModel;
  /** Whether graph artifacts are requested. */
  generate_graphs: boolean;
  /** Name of the target or label column. */
  target_column: string;
}
/** Select Fpr algorithm params configuration supplied in the job request. */
export interface SelectFprJobSendRequestModel_SelectFprAlgorithmParamsModel {
  /** Score func parameter. */
  score_func: string;
  /** Algorithm-specific regularization or weighting parameter. */
  alpha: number;
}
/** Select Fpr evaluation configuration supplied in the job request. */
export interface SelectFprJobSendRequestModel_SelectFprEvaluationModel {
  /** Requested size or proportion of the test partition. */
  test_size: number;
  /** Random seed used to control reproducibility. */
  random_state: number;
  /** Whether samples are shuffled before splitting. */
  shuffle: boolean;
  /** Whether or how the split is stratified, as specified by this contract. */
  stratify: boolean;
}
/** Request contract for submitting a Chi2 job. */
export interface Chi2JobSendRequestModel {
  /** Input data and configuration for the operation. */
  input: Chi2JobSendRequestModel_Chi2InputModel;
  /** Output artifact configuration and storage metadata. */
  output: ParallelModelFeatureSelectionOutputModel;
  /** Requested server-side execution timeout, in seconds. */
  request_timeout_seconds?: number;
}
/** Chi2 input configuration supplied in the job request. */
export interface Chi2JobSendRequestModel_Chi2InputModel {
  /** Blob identifier of the input dataset. */
  input_blob_id: string;
  /** Format of the input dataset file. */
  file_format: string;
  /** Data type identifier supplied to the worker. */
  data_type: string;
  /** Ordered names of input feature columns. */
  feature_columns: Array<string>;
  /** Identifier of the dataset generation or loading algorithm. */
  algorithm_type: string;
  /** Parameters supplied to the dataset algorithm. */
  algorithm_params: Chi2JobSendRequestModel_Chi2AlgorithmParamsModel;
  /** Evaluation value for this contract. */
  evaluation: Chi2JobSendRequestModel_Chi2EvaluationModel;
  /** Whether graph artifacts are requested. */
  generate_graphs: boolean;
  /** Name of the target or label column. */
  target_column: string;
}
/** Chi2 algorithm params configuration supplied in the job request. */
export interface Chi2JobSendRequestModel_Chi2AlgorithmParamsModel {
}
/** Chi2 evaluation configuration supplied in the job request. */
export interface Chi2JobSendRequestModel_Chi2EvaluationModel {
  /** Requested size or proportion of the test partition. */
  test_size: number;
  /** Random seed used to control reproducibility. */
  random_state: number;
  /** Whether samples are shuffled before splitting. */
  shuffle: boolean;
  /** Whether or how the split is stratified, as specified by this contract. */
  stratify: boolean;
}
/** Request contract for submitting a PCA job. */
export interface PCAJobSendRequestModel {
  /** Input data and configuration for the operation. */
  input: PCAJobSendRequestModel_PCAInputModel;
  /** Output artifact configuration and storage metadata. */
  output: ParallelModelDecompositionOutputModel;
  /** Requested server-side execution timeout, in seconds. */
  request_timeout_seconds?: number;
}
/** PCA input configuration supplied in the job request. */
export interface PCAJobSendRequestModel_PCAInputModel {
  /** Blob identifier of the input dataset. */
  input_blob_id: string;
  /** Algorithm identifier supplied to the worker. */
  classifier_type: string;
  /** Algorithm-specific parameter values supplied to the worker. */
  classifier_params: PCAJobSendRequestModel_PCAClassifierParamsModel;
  /** Name of the input text column. */
  text_column: string;
  /** Format of the input dataset file. */
  file_format: string;
  /** Parameters used for text vectorization. */
  vectorizer_params: PCAJobSendRequestModel_PCAVectorizerParamsModel;
  /** Evaluation value for this contract. */
  evaluation: PCAJobSendRequestModel_PCAEvaluationModel;
  /** Whether graph artifacts are requested. */
  generate_graphs: boolean;
}
/** PCA classifier params configuration supplied in the job request. */
export interface PCAJobSendRequestModel_PCAClassifierParamsModel {
  /** Requested number of components. */
  n_components: number;
  /** Svd solver parameter. */
  svd_solver: string;
}
/** PCA vectorizer params configuration supplied in the job request. */
export interface PCAJobSendRequestModel_PCAVectorizerParamsModel {
  /** Lower and upper bounds of the n-gram lengths. */
  ngram_range: Array<number>;
  /** Maximum number or selection rule for features, as accepted by the algorithm. */
  max_features: number;
  /** Minimum document-frequency threshold for retaining terms. */
  min_df: number;
}
/** PCA evaluation configuration supplied in the job request. */
export interface PCAJobSendRequestModel_PCAEvaluationModel {
  /** Requested size or proportion of the test partition. */
  test_size: number;
  /** Random seed used to control reproducibility. */
  random_state: number;
  /** Whether samples are shuffled before splitting. */
  shuffle: boolean;
}
/** Request contract for submitting a Mini Batch NMF job. */
export interface MiniBatchNMFJobSendRequestModel {
  /** Input data and configuration for the operation. */
  input: MiniBatchNMFJobSendRequestModel_MiniBatchNMFInputModel;
  /** Output artifact configuration and storage metadata. */
  output: ParallelModelDecompositionOutputModel;
  /** Requested server-side execution timeout, in seconds. */
  request_timeout_seconds?: number;
}
/** Mini Batch NMF input configuration supplied in the job request. */
export interface MiniBatchNMFJobSendRequestModel_MiniBatchNMFInputModel {
  /** Blob identifier of the input dataset. */
  input_blob_id: string;
  /** Algorithm identifier supplied to the worker. */
  classifier_type: string;
  /** Algorithm-specific parameter values supplied to the worker. */
  classifier_params: MiniBatchNMFJobSendRequestModel_MiniBatchNMFClassifierParamsModel;
  /** Name of the input text column. */
  text_column: string;
  /** Format of the input dataset file. */
  file_format: string;
  /** Parameters used for text vectorization. */
  vectorizer_params: MiniBatchNMFJobSendRequestModel_MiniBatchNMFVectorizerParamsModel;
  /** Evaluation value for this contract. */
  evaluation: MiniBatchNMFJobSendRequestModel_MiniBatchNMFEvaluationModel;
  /** Whether graph artifacts are requested. */
  generate_graphs: boolean;
}
/** Mini Batch NMF classifier params configuration supplied in the job request. */
export interface MiniBatchNMFJobSendRequestModel_MiniBatchNMFClassifierParamsModel {
  /** Requested number of components. */
  n_components: number;
  /** Maximum number of algorithm iterations. */
  max_iter: number;
}
/** Mini Batch NMF vectorizer params configuration supplied in the job request. */
export interface MiniBatchNMFJobSendRequestModel_MiniBatchNMFVectorizerParamsModel {
  /** Lower and upper bounds of the n-gram lengths. */
  ngram_range: Array<number>;
  /** Maximum number or selection rule for features, as accepted by the algorithm. */
  max_features: number;
  /** Minimum document-frequency threshold for retaining terms. */
  min_df: number;
}
/** Mini Batch NMF evaluation configuration supplied in the job request. */
export interface MiniBatchNMFJobSendRequestModel_MiniBatchNMFEvaluationModel {
  /** Requested size or proportion of the test partition. */
  test_size: number;
  /** Random seed used to control reproducibility. */
  random_state: number;
  /** Whether samples are shuffled before splitting. */
  shuffle: boolean;
}
/** Request contract for submitting a Fast ICA job. */
export interface FastICAJobSendRequestModel {
  /** Input data and configuration for the operation. */
  input: FastICAJobSendRequestModel_FastICAInputModel;
  /** Output artifact configuration and storage metadata. */
  output: ParallelModelDecompositionOutputModel;
  /** Requested server-side execution timeout, in seconds. */
  request_timeout_seconds?: number;
}
/** Fast ICA input configuration supplied in the job request. */
export interface FastICAJobSendRequestModel_FastICAInputModel {
  /** Blob identifier of the input dataset. */
  input_blob_id: string;
  /** Algorithm identifier supplied to the worker. */
  classifier_type: string;
  /** Algorithm-specific parameter values supplied to the worker. */
  classifier_params: FastICAJobSendRequestModel_FastICAClassifierParamsModel;
  /** Name of the input text column. */
  text_column: string;
  /** Format of the input dataset file. */
  file_format: string;
  /** Parameters used for text vectorization. */
  vectorizer_params: FastICAJobSendRequestModel_FastICAVectorizerParamsModel;
  /** Evaluation value for this contract. */
  evaluation: FastICAJobSendRequestModel_FastICAEvaluationModel;
  /** Whether graph artifacts are requested. */
  generate_graphs: boolean;
}
/** Fast ICA classifier params configuration supplied in the job request. */
export interface FastICAJobSendRequestModel_FastICAClassifierParamsModel {
  /** Requested number of components. */
  n_components: number;
  /** Maximum number of algorithm iterations. */
  max_iter: number;
}
/** Fast ICA vectorizer params configuration supplied in the job request. */
export interface FastICAJobSendRequestModel_FastICAVectorizerParamsModel {
  /** Lower and upper bounds of the n-gram lengths. */
  ngram_range: Array<number>;
  /** Maximum number or selection rule for features, as accepted by the algorithm. */
  max_features: number;
  /** Minimum document-frequency threshold for retaining terms. */
  min_df: number;
}
/** Fast ICA evaluation configuration supplied in the job request. */
export interface FastICAJobSendRequestModel_FastICAEvaluationModel {
  /** Requested size or proportion of the test partition. */
  test_size: number;
  /** Random seed used to control reproducibility. */
  random_state: number;
  /** Whether samples are shuffled before splitting. */
  shuffle: boolean;
}
/** Request contract for submitting a Dictionary Learning job. */
export interface DictionaryLearningJobSendRequestModel {
  /** Input data and configuration for the operation. */
  input: DictionaryLearningJobSendRequestModel_DictionaryLearningInputModel;
  /** Output artifact configuration and storage metadata. */
  output: ParallelModelDecompositionOutputModel;
  /** Requested server-side execution timeout, in seconds. */
  request_timeout_seconds?: number;
}
/** Dictionary Learning input configuration supplied in the job request. */
export interface DictionaryLearningJobSendRequestModel_DictionaryLearningInputModel {
  /** Blob identifier of the input dataset. */
  input_blob_id: string;
  /** Algorithm identifier supplied to the worker. */
  classifier_type: string;
  /** Algorithm-specific parameter values supplied to the worker. */
  classifier_params: DictionaryLearningJobSendRequestModel_DictionaryLearningClassifierParamsModel;
  /** Name of the input text column. */
  text_column: string;
  /** Format of the input dataset file. */
  file_format: string;
  /** Parameters used for text vectorization. */
  vectorizer_params: DictionaryLearningJobSendRequestModel_DictionaryLearningVectorizerParamsModel;
  /** Evaluation value for this contract. */
  evaluation: DictionaryLearningJobSendRequestModel_DictionaryLearningEvaluationModel;
  /** Whether graph artifacts are requested. */
  generate_graphs: boolean;
}
/** Dictionary Learning classifier params configuration supplied in the job request. */
export interface DictionaryLearningJobSendRequestModel_DictionaryLearningClassifierParamsModel {
  /** Requested number of components. */
  n_components: number;
  /** Algorithm-specific regularization or weighting parameter. */
  alpha: number;
  /** Maximum number of algorithm iterations. */
  max_iter: number;
}
/** Dictionary Learning vectorizer params configuration supplied in the job request. */
export interface DictionaryLearningJobSendRequestModel_DictionaryLearningVectorizerParamsModel {
  /** Lower and upper bounds of the n-gram lengths. */
  ngram_range: Array<number>;
  /** Maximum number or selection rule for features, as accepted by the algorithm. */
  max_features: number;
  /** Minimum document-frequency threshold for retaining terms. */
  min_df: number;
}
/** Dictionary Learning evaluation configuration supplied in the job request. */
export interface DictionaryLearningJobSendRequestModel_DictionaryLearningEvaluationModel {
  /** Requested size or proportion of the test partition. */
  test_size: number;
  /** Random seed used to control reproducibility. */
  random_state: number;
  /** Whether samples are shuffled before splitting. */
  shuffle: boolean;
}
/** Request contract for submitting a Latent Dirichlet Allocation job. */
export interface LatentDirichletAllocationJobSendRequestModel {
  /** Input data and configuration for the operation. */
  input: LatentDirichletAllocationJobSendRequestModel_LatentDirichletAllocationInputModel;
  /** Output artifact configuration and storage metadata. */
  output: ParallelModelDecompositionOutputModel;
  /** Requested server-side execution timeout, in seconds. */
  request_timeout_seconds?: number;
}
/** Latent Dirichlet Allocation input configuration supplied in the job request. */
export interface LatentDirichletAllocationJobSendRequestModel_LatentDirichletAllocationInputModel {
  /** Blob identifier of the input dataset. */
  input_blob_id: string;
  /** Algorithm identifier supplied to the worker. */
  classifier_type: string;
  /** Algorithm-specific parameter values supplied to the worker. */
  classifier_params: LatentDirichletAllocationJobSendRequestModel_LatentDirichletAllocationClassifierParamsModel;
  /** Name of the input text column. */
  text_column: string;
  /** Format of the input dataset file. */
  file_format: string;
  /** Parameters used for text vectorization. */
  vectorizer_params: LatentDirichletAllocationJobSendRequestModel_LatentDirichletAllocationVectorizerParamsModel;
  /** Evaluation value for this contract. */
  evaluation: LatentDirichletAllocationJobSendRequestModel_LatentDirichletAllocationEvaluationModel;
  /** Whether graph artifacts are requested. */
  generate_graphs: boolean;
}
/** Latent Dirichlet Allocation classifier params configuration supplied in the job request. */
export interface LatentDirichletAllocationJobSendRequestModel_LatentDirichletAllocationClassifierParamsModel {
  /** Requested number of components. */
  n_components: number;
  /** Maximum number of algorithm iterations. */
  max_iter: number;
}
/** Latent Dirichlet Allocation vectorizer params configuration supplied in the job request. */
export interface LatentDirichletAllocationJobSendRequestModel_LatentDirichletAllocationVectorizerParamsModel {
  /** Lower and upper bounds of the n-gram lengths. */
  ngram_range: Array<number>;
  /** Maximum number or selection rule for features, as accepted by the algorithm. */
  max_features: number;
  /** Minimum document-frequency threshold for retaining terms. */
  min_df: number;
}
/** Latent Dirichlet Allocation evaluation configuration supplied in the job request. */
export interface LatentDirichletAllocationJobSendRequestModel_LatentDirichletAllocationEvaluationModel {
  /** Requested size or proportion of the test partition. */
  test_size: number;
  /** Random seed used to control reproducibility. */
  random_state: number;
  /** Whether samples are shuffled before splitting. */
  shuffle: boolean;
}
/** Request contract for submitting a Factor Analysis job. */
export interface FactorAnalysisJobSendRequestModel {
  /** Input data and configuration for the operation. */
  input: FactorAnalysisJobSendRequestModel_FactorAnalysisInputModel;
  /** Output artifact configuration and storage metadata. */
  output: ParallelModelDecompositionOutputModel;
  /** Requested server-side execution timeout, in seconds. */
  request_timeout_seconds?: number;
}
/** Factor Analysis input configuration supplied in the job request. */
export interface FactorAnalysisJobSendRequestModel_FactorAnalysisInputModel {
  /** Blob identifier of the input dataset. */
  input_blob_id: string;
  /** Algorithm identifier supplied to the worker. */
  classifier_type: string;
  /** Algorithm-specific parameter values supplied to the worker. */
  classifier_params: FactorAnalysisJobSendRequestModel_FactorAnalysisClassifierParamsModel;
  /** Name of the input text column. */
  text_column: string;
  /** Format of the input dataset file. */
  file_format: string;
  /** Parameters used for text vectorization. */
  vectorizer_params: FactorAnalysisJobSendRequestModel_FactorAnalysisVectorizerParamsModel;
  /** Evaluation value for this contract. */
  evaluation: FactorAnalysisJobSendRequestModel_FactorAnalysisEvaluationModel;
  /** Whether graph artifacts are requested. */
  generate_graphs: boolean;
}
/** Factor Analysis classifier params configuration supplied in the job request. */
export interface FactorAnalysisJobSendRequestModel_FactorAnalysisClassifierParamsModel {
  /** Requested number of components. */
  n_components: number;
  /** Maximum number of algorithm iterations. */
  max_iter: number;
}
/** Factor Analysis vectorizer params configuration supplied in the job request. */
export interface FactorAnalysisJobSendRequestModel_FactorAnalysisVectorizerParamsModel {
  /** Lower and upper bounds of the n-gram lengths. */
  ngram_range: Array<number>;
  /** Maximum number or selection rule for features, as accepted by the algorithm. */
  max_features: number;
  /** Minimum document-frequency threshold for retaining terms. */
  min_df: number;
}
/** Factor Analysis evaluation configuration supplied in the job request. */
export interface FactorAnalysisJobSendRequestModel_FactorAnalysisEvaluationModel {
  /** Requested size or proportion of the test partition. */
  test_size: number;
  /** Random seed used to control reproducibility. */
  random_state: number;
  /** Whether samples are shuffled before splitting. */
  shuffle: boolean;
}
/** Request contract for submitting a NMF job. */
export interface NMFJobSendRequestModel {
  /** Input data and configuration for the operation. */
  input: NMFJobSendRequestModel_NMFInputModel;
  /** Output artifact configuration and storage metadata. */
  output: ParallelModelDecompositionOutputModel;
  /** Requested server-side execution timeout, in seconds. */
  request_timeout_seconds?: number;
}
/** NMF input configuration supplied in the job request. */
export interface NMFJobSendRequestModel_NMFInputModel {
  /** Blob identifier of the input dataset. */
  input_blob_id: string;
  /** Algorithm identifier supplied to the worker. */
  classifier_type: string;
  /** Algorithm-specific parameter values supplied to the worker. */
  classifier_params: NMFJobSendRequestModel_NMFClassifierParamsModel;
  /** Name of the input text column. */
  text_column: string;
  /** Format of the input dataset file. */
  file_format: string;
  /** Parameters used for text vectorization. */
  vectorizer_params: NMFJobSendRequestModel_NMFVectorizerParamsModel;
  /** Evaluation value for this contract. */
  evaluation: NMFJobSendRequestModel_NMFEvaluationModel;
  /** Whether graph artifacts are requested. */
  generate_graphs: boolean;
}
/** NMF classifier params configuration supplied in the job request. */
export interface NMFJobSendRequestModel_NMFClassifierParamsModel {
  /** Requested number of components. */
  n_components: number;
  /** Maximum number of algorithm iterations. */
  max_iter: number;
}
/** NMF vectorizer params configuration supplied in the job request. */
export interface NMFJobSendRequestModel_NMFVectorizerParamsModel {
  /** Lower and upper bounds of the n-gram lengths. */
  ngram_range: Array<number>;
  /** Maximum number or selection rule for features, as accepted by the algorithm. */
  max_features: number;
  /** Minimum document-frequency threshold for retaining terms. */
  min_df: number;
}
/** NMF evaluation configuration supplied in the job request. */
export interface NMFJobSendRequestModel_NMFEvaluationModel {
  /** Requested size or proportion of the test partition. */
  test_size: number;
  /** Random seed used to control reproducibility. */
  random_state: number;
  /** Whether samples are shuffled before splitting. */
  shuffle: boolean;
}
/** Request contract for submitting a Incremental PCA job. */
export interface IncrementalPCAJobSendRequestModel {
  /** Input data and configuration for the operation. */
  input: IncrementalPCAJobSendRequestModel_IncrementalPCAInputModel;
  /** Output artifact configuration and storage metadata. */
  output: ParallelModelDecompositionOutputModel;
  /** Requested server-side execution timeout, in seconds. */
  request_timeout_seconds?: number;
}
/** Incremental PCA input configuration supplied in the job request. */
export interface IncrementalPCAJobSendRequestModel_IncrementalPCAInputModel {
  /** Blob identifier of the input dataset. */
  input_blob_id: string;
  /** Algorithm identifier supplied to the worker. */
  classifier_type: string;
  /** Algorithm-specific parameter values supplied to the worker. */
  classifier_params: IncrementalPCAJobSendRequestModel_IncrementalPCAClassifierParamsModel;
  /** Name of the input text column. */
  text_column: string;
  /** Format of the input dataset file. */
  file_format: string;
  /** Parameters used for text vectorization. */
  vectorizer_params: IncrementalPCAJobSendRequestModel_IncrementalPCAVectorizerParamsModel;
  /** Evaluation value for this contract. */
  evaluation: IncrementalPCAJobSendRequestModel_IncrementalPCAEvaluationModel;
  /** Whether graph artifacts are requested. */
  generate_graphs: boolean;
}
/** Incremental PCA classifier params configuration supplied in the job request. */
export interface IncrementalPCAJobSendRequestModel_IncrementalPCAClassifierParamsModel {
  /** Requested number of components. */
  n_components: number;
  /** Number of samples processed in a batch. */
  batch_size: number;
}
/** Incremental PCA vectorizer params configuration supplied in the job request. */
export interface IncrementalPCAJobSendRequestModel_IncrementalPCAVectorizerParamsModel {
  /** Lower and upper bounds of the n-gram lengths. */
  ngram_range: Array<number>;
  /** Maximum number or selection rule for features, as accepted by the algorithm. */
  max_features: number;
  /** Minimum document-frequency threshold for retaining terms. */
  min_df: number;
}
/** Incremental PCA evaluation configuration supplied in the job request. */
export interface IncrementalPCAJobSendRequestModel_IncrementalPCAEvaluationModel {
  /** Requested size or proportion of the test partition. */
  test_size: number;
  /** Random seed used to control reproducibility. */
  random_state: number;
  /** Whether samples are shuffled before splitting. */
  shuffle: boolean;
}
/** Request contract for submitting a Sparse Coder job. */
export interface SparseCoderJobSendRequestModel {
  /** Input data and configuration for the operation. */
  input: SparseCoderJobSendRequestModel_SparseCoderInputModel;
  /** Output artifact configuration and storage metadata. */
  output: ParallelModelDecompositionOutputModel;
  /** Requested server-side execution timeout, in seconds. */
  request_timeout_seconds?: number;
}
/** Sparse Coder input configuration supplied in the job request. */
export interface SparseCoderJobSendRequestModel_SparseCoderInputModel {
  /** Blob identifier of the input dataset. */
  input_blob_id: string;
  /** Algorithm identifier supplied to the worker. */
  classifier_type: string;
  /** Algorithm-specific parameter values supplied to the worker. */
  classifier_params: SparseCoderJobSendRequestModel_SparseCoderClassifierParamsModel;
  /** Name of the input text column. */
  text_column: string;
  /** Format of the input dataset file. */
  file_format: string;
  /** Parameters used for text vectorization. */
  vectorizer_params: SparseCoderJobSendRequestModel_SparseCoderVectorizerParamsModel;
  /** Evaluation value for this contract. */
  evaluation: SparseCoderJobSendRequestModel_SparseCoderEvaluationModel;
  /** Whether graph artifacts are requested. */
  generate_graphs: boolean;
}
/** Sparse Coder classifier params configuration supplied in the job request. */
export interface SparseCoderJobSendRequestModel_SparseCoderClassifierParamsModel {
  /** Requested number of components. */
  n_components: number;
  /** Transform algorithm parameter. */
  transform_algorithm: string;
  /** Transform alpha parameter. */
  transform_alpha: number;
}
/** Sparse Coder vectorizer params configuration supplied in the job request. */
export interface SparseCoderJobSendRequestModel_SparseCoderVectorizerParamsModel {
  /** Lower and upper bounds of the n-gram lengths. */
  ngram_range: Array<number>;
  /** Maximum number or selection rule for features, as accepted by the algorithm. */
  max_features: number;
  /** Minimum document-frequency threshold for retaining terms. */
  min_df: number;
}
/** Sparse Coder evaluation configuration supplied in the job request. */
export interface SparseCoderJobSendRequestModel_SparseCoderEvaluationModel {
  /** Requested size or proportion of the test partition. */
  test_size: number;
  /** Random seed used to control reproducibility. */
  random_state: number;
  /** Whether samples are shuffled before splitting. */
  shuffle: boolean;
}
/** Request contract for submitting a Kernel PCA job. */
export interface KernelPCAJobSendRequestModel {
  /** Input data and configuration for the operation. */
  input: KernelPCAJobSendRequestModel_KernelPCAInputModel;
  /** Output artifact configuration and storage metadata. */
  output: ParallelModelDecompositionOutputModel;
  /** Requested server-side execution timeout, in seconds. */
  request_timeout_seconds?: number;
}
/** Kernel PCA input configuration supplied in the job request. */
export interface KernelPCAJobSendRequestModel_KernelPCAInputModel {
  /** Blob identifier of the input dataset. */
  input_blob_id: string;
  /** Algorithm identifier supplied to the worker. */
  classifier_type: string;
  /** Algorithm-specific parameter values supplied to the worker. */
  classifier_params: KernelPCAJobSendRequestModel_KernelPCAClassifierParamsModel;
  /** Name of the input text column. */
  text_column: string;
  /** Format of the input dataset file. */
  file_format: string;
  /** Parameters used for text vectorization. */
  vectorizer_params: KernelPCAJobSendRequestModel_KernelPCAVectorizerParamsModel;
  /** Evaluation value for this contract. */
  evaluation: KernelPCAJobSendRequestModel_KernelPCAEvaluationModel;
  /** Whether graph artifacts are requested. */
  generate_graphs: boolean;
}
/** Kernel PCA classifier params configuration supplied in the job request. */
export interface KernelPCAJobSendRequestModel_KernelPCAClassifierParamsModel {
  /** Requested number of components. */
  n_components: number;
  /** Kernel identifier used by the algorithm. */
  kernel: string;
}
/** Kernel PCA vectorizer params configuration supplied in the job request. */
export interface KernelPCAJobSendRequestModel_KernelPCAVectorizerParamsModel {
  /** Lower and upper bounds of the n-gram lengths. */
  ngram_range: Array<number>;
  /** Maximum number or selection rule for features, as accepted by the algorithm. */
  max_features: number;
  /** Minimum document-frequency threshold for retaining terms. */
  min_df: number;
}
/** Kernel PCA evaluation configuration supplied in the job request. */
export interface KernelPCAJobSendRequestModel_KernelPCAEvaluationModel {
  /** Requested size or proportion of the test partition. */
  test_size: number;
  /** Random seed used to control reproducibility. */
  random_state: number;
  /** Whether samples are shuffled before splitting. */
  shuffle: boolean;
}
/** Request contract for submitting a Mini Batch Sparse PCA job. */
export interface MiniBatchSparsePCAJobSendRequestModel {
  /** Input data and configuration for the operation. */
  input: MiniBatchSparsePCAJobSendRequestModel_MiniBatchSparsePCAInputModel;
  /** Output artifact configuration and storage metadata. */
  output: ParallelModelDecompositionOutputModel;
  /** Requested server-side execution timeout, in seconds. */
  request_timeout_seconds?: number;
}
/** Mini Batch Sparse PCA input configuration supplied in the job request. */
export interface MiniBatchSparsePCAJobSendRequestModel_MiniBatchSparsePCAInputModel {
  /** Blob identifier of the input dataset. */
  input_blob_id: string;
  /** Algorithm identifier supplied to the worker. */
  classifier_type: string;
  /** Algorithm-specific parameter values supplied to the worker. */
  classifier_params: MiniBatchSparsePCAJobSendRequestModel_MiniBatchSparsePCAClassifierParamsModel;
  /** Name of the input text column. */
  text_column: string;
  /** Format of the input dataset file. */
  file_format: string;
  /** Parameters used for text vectorization. */
  vectorizer_params: MiniBatchSparsePCAJobSendRequestModel_MiniBatchSparsePCAVectorizerParamsModel;
  /** Evaluation value for this contract. */
  evaluation: MiniBatchSparsePCAJobSendRequestModel_MiniBatchSparsePCAEvaluationModel;
  /** Whether graph artifacts are requested. */
  generate_graphs: boolean;
}
/** Mini Batch Sparse PCA classifier params configuration supplied in the job request. */
export interface MiniBatchSparsePCAJobSendRequestModel_MiniBatchSparsePCAClassifierParamsModel {
  /** Requested number of components. */
  n_components: number;
  /** Maximum number of algorithm iterations. */
  max_iter: number;
}
/** Mini Batch Sparse PCA vectorizer params configuration supplied in the job request. */
export interface MiniBatchSparsePCAJobSendRequestModel_MiniBatchSparsePCAVectorizerParamsModel {
  /** Lower and upper bounds of the n-gram lengths. */
  ngram_range: Array<number>;
  /** Maximum number or selection rule for features, as accepted by the algorithm. */
  max_features: number;
  /** Minimum document-frequency threshold for retaining terms. */
  min_df: number;
}
/** Mini Batch Sparse PCA evaluation configuration supplied in the job request. */
export interface MiniBatchSparsePCAJobSendRequestModel_MiniBatchSparsePCAEvaluationModel {
  /** Requested size or proportion of the test partition. */
  test_size: number;
  /** Random seed used to control reproducibility. */
  random_state: number;
  /** Whether samples are shuffled before splitting. */
  shuffle: boolean;
}
/** Request contract for submitting a Truncated SVD job. */
export interface TruncatedSVDJobSendRequestModel {
  /** Input data and configuration for the operation. */
  input: TruncatedSVDJobSendRequestModel_TruncatedSVDInputModel;
  /** Output artifact configuration and storage metadata. */
  output: ParallelModelDecompositionOutputModel;
  /** Requested server-side execution timeout, in seconds. */
  request_timeout_seconds?: number;
}
/** Truncated SVD input configuration supplied in the job request. */
export interface TruncatedSVDJobSendRequestModel_TruncatedSVDInputModel {
  /** Blob identifier of the input dataset. */
  input_blob_id: string;
  /** Algorithm identifier supplied to the worker. */
  classifier_type: string;
  /** Algorithm-specific parameter values supplied to the worker. */
  classifier_params: TruncatedSVDJobSendRequestModel_TruncatedSVDClassifierParamsModel;
  /** Name of the input text column. */
  text_column: string;
  /** Format of the input dataset file. */
  file_format: string;
  /** Parameters used for text vectorization. */
  vectorizer_params: TruncatedSVDJobSendRequestModel_TruncatedSVDVectorizerParamsModel;
  /** Evaluation value for this contract. */
  evaluation: TruncatedSVDJobSendRequestModel_TruncatedSVDEvaluationModel;
  /** Whether graph artifacts are requested. */
  generate_graphs: boolean;
}
/** Truncated SVD classifier params configuration supplied in the job request. */
export interface TruncatedSVDJobSendRequestModel_TruncatedSVDClassifierParamsModel {
  /** Requested number of components. */
  n_components: number;
  /** Algorithm identifier associated with this operation. */
  algorithm: string;
}
/** Truncated SVD vectorizer params configuration supplied in the job request. */
export interface TruncatedSVDJobSendRequestModel_TruncatedSVDVectorizerParamsModel {
  /** Lower and upper bounds of the n-gram lengths. */
  ngram_range: Array<number>;
  /** Maximum number or selection rule for features, as accepted by the algorithm. */
  max_features: number;
  /** Minimum document-frequency threshold for retaining terms. */
  min_df: number;
}
/** Truncated SVD evaluation configuration supplied in the job request. */
export interface TruncatedSVDJobSendRequestModel_TruncatedSVDEvaluationModel {
  /** Requested size or proportion of the test partition. */
  test_size: number;
  /** Random seed used to control reproducibility. */
  random_state: number;
  /** Whether samples are shuffled before splitting. */
  shuffle: boolean;
}
/** Output artifact and storage configuration for Decomposition jobs. */
export interface ParallelModelDecompositionOutputModel {
  /** Name of the resource or output artifact. */
  name: string;
  /** Human-readable description of the resource. */
  description?: string | null;
  /** Storage record classification for the blob or artifact. */
  record_type?: string;
  /** Storage access tier for the blob or artifact. */
  access_tier?: string;
  /** Metadata tags associated with the resource. */
  tags?: Array<string>;
}
/** Supported request contracts for Decomposition job submission. */
export type IParallelModelDecompositionSendRequest = PCAJobSendRequestModel | MiniBatchNMFJobSendRequestModel | FastICAJobSendRequestModel | DictionaryLearningJobSendRequestModel | LatentDirichletAllocationJobSendRequestModel | FactorAnalysisJobSendRequestModel | NMFJobSendRequestModel | IncrementalPCAJobSendRequestModel | SparseCoderJobSendRequestModel | KernelPCAJobSendRequestModel | MiniBatchSparsePCAJobSendRequestModel | TruncatedSVDJobSendRequestModel | SparsePCAJobSendRequestModel | MiniBatchDictionaryLearningJobSendRequestModel;
/** Request contract for submitting a Sparse PCA job. */
export interface SparsePCAJobSendRequestModel {
  /** Input data and configuration for the operation. */
  input: SparsePCAJobSendRequestModel_SparsePCAInputModel;
  /** Output artifact configuration and storage metadata. */
  output: ParallelModelDecompositionOutputModel;
  /** Requested server-side execution timeout, in seconds. */
  request_timeout_seconds?: number;
}
/** Sparse PCA input configuration supplied in the job request. */
export interface SparsePCAJobSendRequestModel_SparsePCAInputModel {
  /** Blob identifier of the input dataset. */
  input_blob_id: string;
  /** Algorithm identifier supplied to the worker. */
  classifier_type: string;
  /** Algorithm-specific parameter values supplied to the worker. */
  classifier_params: SparsePCAJobSendRequestModel_SparsePCAClassifierParamsModel;
  /** Name of the input text column. */
  text_column: string;
  /** Format of the input dataset file. */
  file_format: string;
  /** Parameters used for text vectorization. */
  vectorizer_params: SparsePCAJobSendRequestModel_SparsePCAVectorizerParamsModel;
  /** Evaluation value for this contract. */
  evaluation: SparsePCAJobSendRequestModel_SparsePCAEvaluationModel;
  /** Whether graph artifacts are requested. */
  generate_graphs: boolean;
}
/** Sparse PCA classifier params configuration supplied in the job request. */
export interface SparsePCAJobSendRequestModel_SparsePCAClassifierParamsModel {
  /** Requested number of components. */
  n_components: number;
  /** Maximum number of algorithm iterations. */
  max_iter: number;
}
/** Sparse PCA vectorizer params configuration supplied in the job request. */
export interface SparsePCAJobSendRequestModel_SparsePCAVectorizerParamsModel {
  /** Lower and upper bounds of the n-gram lengths. */
  ngram_range: Array<number>;
  /** Maximum number or selection rule for features, as accepted by the algorithm. */
  max_features: number;
  /** Minimum document-frequency threshold for retaining terms. */
  min_df: number;
}
/** Sparse PCA evaluation configuration supplied in the job request. */
export interface SparsePCAJobSendRequestModel_SparsePCAEvaluationModel {
  /** Requested size or proportion of the test partition. */
  test_size: number;
  /** Random seed used to control reproducibility. */
  random_state: number;
  /** Whether samples are shuffled before splitting. */
  shuffle: boolean;
}
/** Request contract for submitting a Mini Batch Dictionary Learning job. */
export interface MiniBatchDictionaryLearningJobSendRequestModel {
  /** Input data and configuration for the operation. */
  input: MiniBatchDictionaryLearningJobSendRequestModel_MiniBatchDictionaryLearningInputModel;
  /** Output artifact configuration and storage metadata. */
  output: ParallelModelDecompositionOutputModel;
  /** Requested server-side execution timeout, in seconds. */
  request_timeout_seconds?: number;
}
/** Mini Batch Dictionary Learning input configuration supplied in the job request. */
export interface MiniBatchDictionaryLearningJobSendRequestModel_MiniBatchDictionaryLearningInputModel {
  /** Blob identifier of the input dataset. */
  input_blob_id: string;
  /** Algorithm identifier supplied to the worker. */
  classifier_type: string;
  /** Algorithm-specific parameter values supplied to the worker. */
  classifier_params: MiniBatchDictionaryLearningJobSendRequestModel_MiniBatchDictionaryLearningClassifierParamsModel;
  /** Name of the input text column. */
  text_column: string;
  /** Format of the input dataset file. */
  file_format: string;
  /** Parameters used for text vectorization. */
  vectorizer_params: MiniBatchDictionaryLearningJobSendRequestModel_MiniBatchDictionaryLearningVectorizerParamsModel;
  /** Evaluation value for this contract. */
  evaluation: MiniBatchDictionaryLearningJobSendRequestModel_MiniBatchDictionaryLearningEvaluationModel;
  /** Whether graph artifacts are requested. */
  generate_graphs: boolean;
}
/** Mini Batch Dictionary Learning classifier params configuration supplied in the job request. */
export interface MiniBatchDictionaryLearningJobSendRequestModel_MiniBatchDictionaryLearningClassifierParamsModel {
  /** Requested number of components. */
  n_components: number;
  /** Maximum number of algorithm iterations. */
  max_iter: number;
}
/** Mini Batch Dictionary Learning vectorizer params configuration supplied in the job request. */
export interface MiniBatchDictionaryLearningJobSendRequestModel_MiniBatchDictionaryLearningVectorizerParamsModel {
  /** Lower and upper bounds of the n-gram lengths. */
  ngram_range: Array<number>;
  /** Maximum number or selection rule for features, as accepted by the algorithm. */
  max_features: number;
  /** Minimum document-frequency threshold for retaining terms. */
  min_df: number;
}
/** Mini Batch Dictionary Learning evaluation configuration supplied in the job request. */
export interface MiniBatchDictionaryLearningJobSendRequestModel_MiniBatchDictionaryLearningEvaluationModel {
  /** Requested size or proportion of the test partition. */
  test_size: number;
  /** Random seed used to control reproducibility. */
  random_state: number;
  /** Whether samples are shuffled before splitting. */
  shuffle: boolean;
}
/** Request contract for submitting a Sparse Random Projection job. */
export interface SparseRandomProjectionJobSendRequestModel {
  /** Input data and configuration for the operation. */
  input: SparseRandomProjectionJobSendRequestModel_SparseRandomProjectionInputModel;
  /** Output artifact configuration and storage metadata. */
  output: ParallelModelRandomProjectionOutputModel;
  /** Requested server-side execution timeout, in seconds. */
  request_timeout_seconds?: number;
}
/** Sparse Random Projection input configuration supplied in the job request. */
export interface SparseRandomProjectionJobSendRequestModel_SparseRandomProjectionInputModel {
  /** Blob identifier of the input dataset. */
  input_blob_id: string;
  /** Algorithm identifier supplied to the worker. */
  classifier_type: string;
  /** Algorithm-specific parameter values supplied to the worker. */
  classifier_params: SparseRandomProjectionJobSendRequestModel_SparseRandomProjectionParamsModel;
  /** Data type identifier supplied to the worker. */
  data_type: string;
  /** Ordered names of input feature columns. */
  feature_columns: Array<string>;
  /** Format of the input dataset file. */
  file_format: string;
  /** Evaluation value for this contract. */
  evaluation: SparseRandomProjectionJobSendRequestModel_SparseRandomProjectionEvaluationModel;
  /** Whether graph artifacts are requested. */
  generate_graphs: boolean;
}
/** Sparse Random Projection params configuration supplied in the job request. */
export interface SparseRandomProjectionJobSendRequestModel_SparseRandomProjectionParamsModel {
  /** Requested number of components. */
  n_components: unknown;
  /** Neighborhood distance threshold for DBSCAN. */
  eps: number;
  /** Density parameter. */
  density: string;
  /** Dense output parameter. */
  dense_output: boolean;
  /** Random seed used to control reproducibility. */
  random_state: number;
}
/** Sparse Random Projection evaluation configuration supplied in the job request. */
export interface SparseRandomProjectionJobSendRequestModel_SparseRandomProjectionEvaluationModel {
  /** Requested size or proportion of the test partition. */
  test_size: number;
  /** Random seed used to control reproducibility. */
  random_state: number;
  /** Whether samples are shuffled before splitting. */
  shuffle: boolean;
}
/** Request contract for submitting a Gaussian Random Projection job. */
export interface GaussianRandomProjectionJobSendRequestModel {
  /** Input data and configuration for the operation. */
  input: GaussianRandomProjectionJobSendRequestModel_GaussianRandomProjectionInputModel;
  /** Output artifact configuration and storage metadata. */
  output: ParallelModelRandomProjectionOutputModel;
  /** Requested server-side execution timeout, in seconds. */
  request_timeout_seconds?: number;
}
/** Gaussian Random Projection input configuration supplied in the job request. */
export interface GaussianRandomProjectionJobSendRequestModel_GaussianRandomProjectionInputModel {
  /** Blob identifier of the input dataset. */
  input_blob_id: string;
  /** Algorithm identifier supplied to the worker. */
  classifier_type: string;
  /** Algorithm-specific parameter values supplied to the worker. */
  classifier_params: GaussianRandomProjectionJobSendRequestModel_GaussianRandomProjectionParamsModel;
  /** Data type identifier supplied to the worker. */
  data_type: string;
  /** Ordered names of input feature columns. */
  feature_columns: Array<string>;
  /** Format of the input dataset file. */
  file_format: string;
  /** Evaluation value for this contract. */
  evaluation: GaussianRandomProjectionJobSendRequestModel_GaussianRandomProjectionEvaluationModel;
  /** Whether graph artifacts are requested. */
  generate_graphs: boolean;
}
/** Gaussian Random Projection params configuration supplied in the job request. */
export interface GaussianRandomProjectionJobSendRequestModel_GaussianRandomProjectionParamsModel {
  /** Requested number of components. */
  n_components: unknown;
  /** Neighborhood distance threshold for DBSCAN. */
  eps: number;
  /** Compute inverse components parameter. */
  compute_inverse_components: boolean;
  /** Random seed used to control reproducibility. */
  random_state: number;
}
/** Gaussian Random Projection evaluation configuration supplied in the job request. */
export interface GaussianRandomProjectionJobSendRequestModel_GaussianRandomProjectionEvaluationModel {
  /** Requested size or proportion of the test partition. */
  test_size: number;
  /** Random seed used to control reproducibility. */
  random_state: number;
  /** Whether samples are shuffled before splitting. */
  shuffle: boolean;
}
/** Supported request contracts for Random Projection job submission. */
export type IParallelModelRandomProjectionSendRequest = SparseRandomProjectionJobSendRequestModel | GaussianRandomProjectionJobSendRequestModel;
/** Output artifact and storage configuration for Random Projection jobs. */
export interface ParallelModelRandomProjectionOutputModel {
  /** Name of the resource or output artifact. */
  name: string;
  /** Human-readable description of the resource. */
  description?: string | null;
  /** Storage record classification for the blob or artifact. */
  record_type?: string;
  /** Storage access tier for the blob or artifact. */
  access_tier?: string;
  /** Metadata tags associated with the resource. */
  tags?: Array<string>;
}
/** Request contract for submitting a K Neighbors Regressor job. */
export interface KNeighborsRegressorJobSendRequestModel {
  /** Input data and configuration for the operation. */
  input: KNeighborsRegressorJobSendRequestModel_KNeighborsRegressorInputModel;
  /** Output artifact configuration and storage metadata. */
  output: ParallelModelNeighborsOutputModel;
  /** Requested server-side execution timeout, in seconds. */
  request_timeout_seconds?: number;
}
/** K Neighbors Regressor input configuration supplied in the job request. */
export interface KNeighborsRegressorJobSendRequestModel_KNeighborsRegressorInputModel {
  /** Blob identifier of the training dataset. */
  train_blob_id: string;
  /** Blob identifier of the test dataset. */
  test_blob_id: string;
  /** Algorithm identifier supplied to the worker. */
  classifier_type: string;
  /** Algorithm-specific parameter values supplied to the worker. */
  classifier_params: KNeighborsRegressorJobSendRequestModel_KNeighborsRegressorParamsModel;
  /** Ordered names of input feature columns. */
  feature_columns: Array<string>;
  /** Format of the input dataset file. */
  file_format: string;
  /** Name of the target or label column. */
  target_column: string;
  /** Whether graph artifacts are requested. */
  generate_graphs: boolean;
}
/** K Neighbors Regressor params configuration supplied in the job request. */
export interface KNeighborsRegressorJobSendRequestModel_KNeighborsRegressorParamsModel {
  /** Number of neighboring samples considered. */
  n_neighbors: number;
  /** Weighting strategy or weights used by the estimator. */
  weights: string;
}
/** Request contract for submitting a Local Outlier Factor job. */
export interface LocalOutlierFactorJobSendRequestModel {
  /** Input data and configuration for the operation. */
  input: LocalOutlierFactorJobSendRequestModel_LocalOutlierFactorInputModel;
  /** Output artifact configuration and storage metadata. */
  output: ParallelModelNeighborsOutputModel;
  /** Requested server-side execution timeout, in seconds. */
  request_timeout_seconds?: number;
}
/** Local Outlier Factor input configuration supplied in the job request. */
export interface LocalOutlierFactorJobSendRequestModel_LocalOutlierFactorInputModel {
  /** Blob identifier of the training dataset. */
  train_blob_id: string;
  /** Blob identifier of the test dataset. */
  test_blob_id: string;
  /** Algorithm identifier supplied to the worker. */
  classifier_type: string;
  /** Algorithm-specific parameter values supplied to the worker. */
  classifier_params: LocalOutlierFactorJobSendRequestModel_LocalOutlierFactorParamsModel;
  /** Ordered names of input feature columns. */
  feature_columns: Array<string>;
  /** Format of the input dataset file. */
  file_format: string;
  /** Whether graph artifacts are requested. */
  generate_graphs: boolean;
}
/** Local Outlier Factor params configuration supplied in the job request. */
export interface LocalOutlierFactorJobSendRequestModel_LocalOutlierFactorParamsModel {
  /** Number of neighboring samples considered. */
  n_neighbors: number;
  /** Novelty parameter. */
  novelty: boolean;
}
/** Request contract for submitting a Kernel Density job. */
export interface KernelDensityJobSendRequestModel {
  /** Input data and configuration for the operation. */
  input: KernelDensityJobSendRequestModel_KernelDensityInputModel;
  /** Output artifact configuration and storage metadata. */
  output: ParallelModelNeighborsOutputModel;
  /** Requested server-side execution timeout, in seconds. */
  request_timeout_seconds?: number;
}
/** Kernel Density input configuration supplied in the job request. */
export interface KernelDensityJobSendRequestModel_KernelDensityInputModel {
  /** Blob identifier of the training dataset. */
  train_blob_id: string;
  /** Blob identifier of the test dataset. */
  test_blob_id: string;
  /** Algorithm identifier supplied to the worker. */
  classifier_type: string;
  /** Algorithm-specific parameter values supplied to the worker. */
  classifier_params: KernelDensityJobSendRequestModel_KernelDensityParamsModel;
  /** Ordered names of input feature columns. */
  feature_columns: Array<string>;
  /** Format of the input dataset file. */
  file_format: string;
  /** Whether graph artifacts are requested. */
  generate_graphs: boolean;
}
/** Kernel Density params configuration supplied in the job request. */
export interface KernelDensityJobSendRequestModel_KernelDensityParamsModel {
  /** Bandwidth of the mean shift kernel. */
  bandwidth: number;
}
/** Supported request contracts for Neighbors job submission. */
export type IParallelModelNeighborsSendRequest = KNeighborsRegressorJobSendRequestModel | LocalOutlierFactorJobSendRequestModel | KernelDensityJobSendRequestModel | KNeighborsTransformerJobSendRequestModel | RadiusNeighborsTransformerJobSendRequestModel | RadiusNeighborsRegressorJobSendRequestModel | NeighborhoodComponentsAnalysisJobSendRequestModel | NearestCentroidJobSendRequestModel | RadiusNeighborsClassifierJobSendRequestModel | KNeighborsClassifierJobSendRequestModel;
/** Request contract for submitting a K Neighbors Transformer job. */
export interface KNeighborsTransformerJobSendRequestModel {
  /** Input data and configuration for the operation. */
  input: KNeighborsTransformerJobSendRequestModel_KNeighborsTransformerInputModel;
  /** Output artifact configuration and storage metadata. */
  output: ParallelModelNeighborsOutputModel;
  /** Requested server-side execution timeout, in seconds. */
  request_timeout_seconds?: number;
}
/** K Neighbors Transformer input configuration supplied in the job request. */
export interface KNeighborsTransformerJobSendRequestModel_KNeighborsTransformerInputModel {
  /** Blob identifier of the training dataset. */
  train_blob_id: string;
  /** Blob identifier of the test dataset. */
  test_blob_id: string;
  /** Algorithm identifier supplied to the worker. */
  classifier_type: string;
  /** Algorithm-specific parameter values supplied to the worker. */
  classifier_params: KNeighborsTransformerJobSendRequestModel_KNeighborsTransformerParamsModel;
  /** Ordered names of input feature columns. */
  feature_columns: Array<string>;
  /** Format of the input dataset file. */
  file_format: string;
  /** Whether graph artifacts are requested. */
  generate_graphs: boolean;
}
/** K Neighbors Transformer params configuration supplied in the job request. */
export interface KNeighborsTransformerJobSendRequestModel_KNeighborsTransformerParamsModel {
  /** Number of neighboring samples considered. */
  n_neighbors: number;
  /** Pipeline execution mode; defaults to Training. */
  mode: string;
}
/** Request contract for submitting a Radius Neighbors Transformer job. */
export interface RadiusNeighborsTransformerJobSendRequestModel {
  /** Input data and configuration for the operation. */
  input: RadiusNeighborsTransformerJobSendRequestModel_RadiusNeighborsTransformerInputModel;
  /** Output artifact configuration and storage metadata. */
  output: ParallelModelNeighborsOutputModel;
  /** Requested server-side execution timeout, in seconds. */
  request_timeout_seconds?: number;
}
/** Radius Neighbors Transformer input configuration supplied in the job request. */
export interface RadiusNeighborsTransformerJobSendRequestModel_RadiusNeighborsTransformerInputModel {
  /** Blob identifier of the training dataset. */
  train_blob_id: string;
  /** Blob identifier of the test dataset. */
  test_blob_id: string;
  /** Algorithm identifier supplied to the worker. */
  classifier_type: string;
  /** Algorithm-specific parameter values supplied to the worker. */
  classifier_params: RadiusNeighborsTransformerJobSendRequestModel_RadiusNeighborsTransformerParamsModel;
  /** Ordered names of input feature columns. */
  feature_columns: Array<string>;
  /** Format of the input dataset file. */
  file_format: string;
  /** Whether graph artifacts are requested. */
  generate_graphs: boolean;
}
/** Radius Neighbors Transformer params configuration supplied in the job request. */
export interface RadiusNeighborsTransformerJobSendRequestModel_RadiusNeighborsTransformerParamsModel {
  /** Radius parameter. */
  radius: number;
  /** Pipeline execution mode; defaults to Training. */
  mode: string;
}
/** Request contract for submitting a Radius Neighbors Regressor job. */
export interface RadiusNeighborsRegressorJobSendRequestModel {
  /** Input data and configuration for the operation. */
  input: RadiusNeighborsRegressorJobSendRequestModel_RadiusNeighborsRegressorInputModel;
  /** Output artifact configuration and storage metadata. */
  output: ParallelModelNeighborsOutputModel;
  /** Requested server-side execution timeout, in seconds. */
  request_timeout_seconds?: number;
}
/** Radius Neighbors Regressor input configuration supplied in the job request. */
export interface RadiusNeighborsRegressorJobSendRequestModel_RadiusNeighborsRegressorInputModel {
  /** Blob identifier of the training dataset. */
  train_blob_id: string;
  /** Blob identifier of the test dataset. */
  test_blob_id: string;
  /** Algorithm identifier supplied to the worker. */
  classifier_type: string;
  /** Algorithm-specific parameter values supplied to the worker. */
  classifier_params: RadiusNeighborsRegressorJobSendRequestModel_RadiusNeighborsRegressorParamsModel;
  /** Ordered names of input feature columns. */
  feature_columns: Array<string>;
  /** Format of the input dataset file. */
  file_format: string;
  /** Name of the target or label column. */
  target_column: string;
  /** Whether graph artifacts are requested. */
  generate_graphs: boolean;
}
/** Radius Neighbors Regressor params configuration supplied in the job request. */
export interface RadiusNeighborsRegressorJobSendRequestModel_RadiusNeighborsRegressorParamsModel {
  /** Radius parameter. */
  radius: number;
}
/** Output artifact and storage configuration for Neighbors jobs. */
export interface ParallelModelNeighborsOutputModel {
  /** Name of the resource or output artifact. */
  name: string;
  /** Human-readable description of the resource. */
  description?: string | null;
  /** Storage record classification for the blob or artifact. */
  record_type?: string;
  /** Storage access tier for the blob or artifact. */
  access_tier?: string;
  /** Metadata tags associated with the resource. */
  tags?: Array<string>;
  /** Version identifier of the output artifact contract. */
  artifact_contract_version?: string;
}
/** Request contract for submitting a Neighborhood Components Analysis job. */
export interface NeighborhoodComponentsAnalysisJobSendRequestModel {
  /** Input data and configuration for the operation. */
  input: NeighborhoodComponentsAnalysisJobSendRequestModel_NeighborhoodComponentsAnalysisInputModel;
  /** Output artifact configuration and storage metadata. */
  output: ParallelModelNeighborsOutputModel;
  /** Requested server-side execution timeout, in seconds. */
  request_timeout_seconds?: number;
}
/** Neighborhood Components Analysis input configuration supplied in the job request. */
export interface NeighborhoodComponentsAnalysisJobSendRequestModel_NeighborhoodComponentsAnalysisInputModel {
  /** Blob identifier of the training dataset. */
  train_blob_id: string;
  /** Blob identifier of the test dataset. */
  test_blob_id: string;
  /** Algorithm identifier supplied to the worker. */
  classifier_type: string;
  /** Algorithm-specific parameter values supplied to the worker. */
  classifier_params: NeighborhoodComponentsAnalysisJobSendRequestModel_NeighborhoodComponentsAnalysisParamsModel;
  /** Ordered names of input feature columns. */
  feature_columns: Array<string>;
  /** Format of the input dataset file. */
  file_format: string;
  /** Name of the target or label column. */
  target_column: string;
  /** Whether graph artifacts are requested. */
  generate_graphs: boolean;
}
/** Neighborhood Components Analysis params configuration supplied in the job request. */
export interface NeighborhoodComponentsAnalysisJobSendRequestModel_NeighborhoodComponentsAnalysisParamsModel {
  /** Requested number of components. */
  n_components: number;
  /** Maximum number of algorithm iterations. */
  max_iter: number;
  /** Random seed used to control reproducibility. */
  random_state: number;
}
/** Request contract for submitting a Nearest Centroid job. */
export interface NearestCentroidJobSendRequestModel {
  /** Input data and configuration for the operation. */
  input: NearestCentroidJobSendRequestModel_NearestCentroidInputModel;
  /** Output artifact configuration and storage metadata. */
  output: ParallelModelNeighborsOutputModel;
  /** Requested server-side execution timeout, in seconds. */
  request_timeout_seconds?: number;
}
/** Nearest Centroid input configuration supplied in the job request. */
export interface NearestCentroidJobSendRequestModel_NearestCentroidInputModel {
  /** Blob identifier of the training dataset. */
  train_blob_id: string;
  /** Blob identifier of the test dataset. */
  test_blob_id: string;
  /** Algorithm identifier supplied to the worker. */
  classifier_type: string;
  /** Algorithm-specific parameter values supplied to the worker. */
  classifier_params: NearestCentroidJobSendRequestModel_NearestCentroidParamsModel;
  /** Ordered names of input feature columns. */
  feature_columns: Array<string>;
  /** Format of the input dataset file. */
  file_format: string;
  /** Name of the target or label column. */
  target_column: string;
  /** Whether graph artifacts are requested. */
  generate_graphs: boolean;
}
/** Nearest Centroid params configuration supplied in the job request. */
export interface NearestCentroidJobSendRequestModel_NearestCentroidParamsModel {
}
/** Request contract for submitting a Radius Neighbors Classifier job. */
export interface RadiusNeighborsClassifierJobSendRequestModel {
  /** Input data and configuration for the operation. */
  input: RadiusNeighborsClassifierJobSendRequestModel_RadiusNeighborsClassifierInputModel;
  /** Output artifact configuration and storage metadata. */
  output: ParallelModelNeighborsOutputModel;
  /** Requested server-side execution timeout, in seconds. */
  request_timeout_seconds?: number;
}
/** Radius Neighbors Classifier input configuration supplied in the job request. */
export interface RadiusNeighborsClassifierJobSendRequestModel_RadiusNeighborsClassifierInputModel {
  /** Blob identifier of the training dataset. */
  train_blob_id: string;
  /** Blob identifier of the test dataset. */
  test_blob_id: string;
  /** Algorithm identifier supplied to the worker. */
  classifier_type: string;
  /** Algorithm-specific parameter values supplied to the worker. */
  classifier_params: RadiusNeighborsClassifierJobSendRequestModel_RadiusNeighborsClassifierParamsModel;
  /** Ordered names of input feature columns. */
  feature_columns: Array<string>;
  /** Format of the input dataset file. */
  file_format: string;
  /** Name of the target or label column. */
  target_column: string;
  /** Whether graph artifacts are requested. */
  generate_graphs: boolean;
}
/** Radius Neighbors Classifier params configuration supplied in the job request. */
export interface RadiusNeighborsClassifierJobSendRequestModel_RadiusNeighborsClassifierParamsModel {
  /** Radius parameter. */
  radius: number;
  /** Outlier label parameter. */
  outlier_label: string;
}
/** Request contract for submitting a K Neighbors Classifier job. */
export interface KNeighborsClassifierJobSendRequestModel {
  /** Input data and configuration for the operation. */
  input: KNeighborsClassifierJobSendRequestModel_KNeighborsClassifierInputModel;
  /** Output artifact configuration and storage metadata. */
  output: ParallelModelNeighborsOutputModel;
  /** Requested server-side execution timeout, in seconds. */
  request_timeout_seconds?: number;
}
/** K Neighbors Classifier input configuration supplied in the job request. */
export interface KNeighborsClassifierJobSendRequestModel_KNeighborsClassifierInputModel {
  /** Blob identifier of the training dataset. */
  train_blob_id: string;
  /** Blob identifier of the test dataset. */
  test_blob_id: string;
  /** Algorithm identifier supplied to the worker. */
  classifier_type: string;
  /** Algorithm-specific parameter values supplied to the worker. */
  classifier_params: KNeighborsClassifierJobSendRequestModel_KNeighborsClassifierParamsModel;
  /** Ordered names of input feature columns. */
  feature_columns: Array<string>;
  /** Format of the input dataset file. */
  file_format: string;
  /** Name of the target or label column. */
  target_column: string;
  /** Whether graph artifacts are requested. */
  generate_graphs: boolean;
}
/** K Neighbors Classifier params configuration supplied in the job request. */
export interface KNeighborsClassifierJobSendRequestModel_KNeighborsClassifierParamsModel {
  /** Number of neighboring samples considered. */
  n_neighbors: number;
  /** Weighting strategy or weights used by the estimator. */
  weights: string;
}

/** Predefined identifiers for dataset algorithms, packages, record types and access tiers. */
export const DatasetPredefinedValues = {
  /** Predefined algorithm types used in dataset requests. */
  DatasetAlgorithmTypes: {
    Fetch20Newsgroups: "fetch_20newsgroups",
    Fetch20NewsgroupsVectorized: "fetch_20newsgroups_vectorized",
    FetchCaliforniaHousing: "fetch_california_housing",
    FetchCovtype: "fetch_covtype",
    FetchKddcup99: "fetch_kddcup99",
    FetchOpenml: "fetch_openml",
    FetchRcv1: "fetch_rcv1",
    LoadBreastCancer: "load_breast_cancer",
    LoadDiabetes: "load_diabetes",
    LoadIris: "load_iris",
    LoadLinnerud: "load_linnerud",
    LoadSvmlightFile: "load_svmlight_file",
    LoadWine: "load_wine",
    MakeBiclusters: "make_biclusters",
    MakeBlobs: "make_blobs",
    MakeCheckerboard: "make_checkerboard",
    MakeCircles: "make_circles",
    MakeClassification: "make_classification",
    MakeFriedman1: "make_friedman1",
    MakeFriedman2: "make_friedman2",
    MakeFriedman3: "make_friedman3",
    MakeGaussianQuantiles: "make_gaussian_quantiles",
    MakeHastie102: "make_hastie_10_2",
    MakeLowRankMatrix: "make_low_rank_matrix",
    MakeMoons: "make_moons",
    MakeMultilabelClassification: "make_multilabel_classification",
    MakeRegression: "make_regression",
    MakeSparseCodedSignal: "make_sparse_coded_signal",
    MakeSparseSpdMatrix: "make_sparse_spd_matrix",
    MakeSparseUncorrelated: "make_sparse_uncorrelated",
    MakeSpdMatrix: "make_spd_matrix",
    MakeSwissRoll: "make_swiss_roll",
    MakeSCurve: "make_s_curve",
    BAGraph: "BAGraph",
    ERGraph: "ERGraph",
    GridGraph: "GridGraph",
    TreeGraph: "TreeGraph",
    AmazonBook: "AmazonBook",
    AMiner: "AMiner",
    DBLP: "DBLP",
    DBP15K: "DBP15K",
    HGBDataset: "HGBDataset",
    IGMCDataset: "IGMCDataset",
    IMDB: "IMDB",
    LastFM: "LastFM",
    MovieLens: "MovieLens",
    MovieLens100K: "MovieLens100K",
    MovieLens1M: "MovieLens1M",
    OGBMAG: "OGB_MAG",
    OPFDataset: "OPFDataset",
    OSEGVCS: "OSE_GVCS",
    Actor: "Actor",
    Airports: "Airports",
    Amazon: "Amazon",
    AQSOL: "AQSOL",
    AttributedGraphDataset: "AttributedGraphDataset",
    BitcoinOTC: "BitcoinOTC",
    BrcaTcga: "BrcaTcga",
    CitationFull: "CitationFull",
    CityNetwork: "CityNetwork",
    Coauthor: "Coauthor",
    CoMA: "CoMA",
    CoraFull: "CoraFull",
    CWQDataset: "CWQDataset",
    DeezerEurope: "DeezerEurope",
    DGraphFin: "DGraphFin",
    DynamicFAUST: "DynamicFAUST",
    EllipticBitcoinDataset: "EllipticBitcoinDataset",
    EllipticBitcoinTemporalDataset: "EllipticBitcoinTemporalDataset",
    EmailEUCore: "EmailEUCore",
    Entities: "Entities",
    FacebookPagePage: "FacebookPagePage",
    FAUST: "FAUST",
    FB15K237: "FB15k_237",
    Flickr: "Flickr",
    GDELT: "GDELT",
    GDELTLite: "GDELTLite",
    GEDDataset: "GEDDataset",
    GemsecDeezer: "GemsecDeezer",
    GeometricShapes: "GeometricShapes",
    GitHub: "GitHub",
    GitMolDataset: "GitMolDataset",
    GNNBenchmarkDataset: "GNNBenchmarkDataset",
    GraphLandDataset: "GraphLandDataset",
    HeterophilousGraphDataset: "HeterophilousGraphDataset",
    HydroNet: "HydroNet",
    ICEWS18: "ICEWS18",
    InstructMolDataset: "InstructMolDataset",
    JODIEDataset: "JODIEDataset",
    KarateClub: "KarateClub",
    LastFMAsia: "LastFMAsia",
    LINKXDataset: "LINKXDataset",
    LRGBDataset: "LRGBDataset",
    MalNetTiny: "MalNetTiny",
    MD17: "MD17",
    MedShapeNet: "MedShapeNet",
    MNISTSuperpixels: "MNISTSuperpixels",
    ModelNet: "ModelNet",
    MoleculeGPTDataset: "MoleculeGPTDataset",
    MoleculeNet: "MoleculeNet",
    MyketDataset: "MyketDataset",
    NELL: "NELL",
    NeuroGraphDataset: "NeuroGraphDataset",
    OMDB: "OMDB",
    PascalPF: "PascalPF",
    PascalVOCKeypoints: "PascalVOCKeypoints",
    PCPNetDataset: "PCPNetDataset",
    PCQM4Mv2: "PCQM4Mv2",
    Planetoid: "Planetoid",
    PolBlogs: "PolBlogs",
    PPI: "PPI",
    ProteinMPNNDataset: "ProteinMPNNDataset",
    QM7B: "QM7b",
    QM9: "QM9",
    Reddit: "Reddit",
    Reddit2: "Reddit2",
    RelLinkPredDataset: "RelLinkPredDataset",
    S3DIS: "S3DIS",
    ShapeNet: "ShapeNet",
    SHREC2016: "SHREC2016",
    SNAPDataset: "SNAPDataset",
    SuiteSparseMatrixCollection: "SuiteSparseMatrixCollection",
    TAGDataset: "TAGDataset",
    Teeth3DS: "Teeth3DS",
    TOSCA: "TOSCA",
    TUDataset: "TUDataset",
    Twitch: "Twitch",
    UPFD: "UPFD",
    WebKB: "WebKB",
    WebQSPDataset: "WebQSPDataset",
    WikiCS: "WikiCS",
    Wikidata5M: "Wikidata5M",
    WikipediaNetwork: "WikipediaNetwork",
    WILLOWObjectClass: "WILLOWObjectClass",
    WordNet18: "WordNet18",
    WordNet18RR: "WordNet18RR",
    Yelp: "Yelp",
    ZINC: "ZINC",
    CornellTemporalHyperGraphDataset: "CornellTemporalHyperGraphDataset",
    CycleMotif: "CycleMotif",
    GridMotif: "GridMotif",
    HouseMotif: "HouseMotif",
    BA2MotifDataset: "BA2MotifDataset",
    BAMultiShapesDataset: "BAMultiShapesDataset",
    BAShapes: "BAShapes",
    ExplainerDataset: "ExplainerDataset",
    FakeDataset: "FakeDataset",
    FakeHeteroDataset: "FakeHeteroDataset",
    InfectionDataset: "InfectionDataset",
    MixHopSyntheticDataset: "MixHopSyntheticDataset",
    RandomPartitionGraphDataset: "RandomPartitionGraphDataset",
    StochasticBlockModelDataset: "StochasticBlockModelDataset",
  },
  /** Predefined package types used in dataset requests. */
  DatasetPackageTypes: {
    ScikitLearn: "scikit-learn",
    TorchGeometric: "torch-geometric",
  },
  /** Predefined record types used in dataset requests. */
  DatasetRecordTypes: {
    Generic: "Generic",
  },
  /** Predefined access tiers used in dataset requests. */
  DatasetAccessTiers: {
    Hot: "Hot",
  },
} as const;
