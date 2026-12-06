export interface ParallelModelBlobResponseModel {
    id?: string;
    model_id?: string;
    application_id?: string;
    name?: string | null;
    description?: string | null;
    blob_name?: string | null;
    container_name?: string | null;
    storage_account_name?: string | null;
    blob_version_id?: string | null;
    file_size_bytes?: number;
    record_status?: string | null;
    record_type?: string | null;
    extension_type?: string | null;
    access_tier?: string | null;
    is_encrypted?: boolean | null;
    encryption_algorithm_name?: string | null;
    created_by?: string | null;
    created_at?: string;
    modified_by?: string | null;
    modified_at?: string;
    is_deleted?: boolean;
    deleted_by?: string | null;
    deleted_at?: string | null;
    last_access_by?: string | null;
    last_access_at?: string | null;
    tags?: Array<string> | null;
}
export declare enum ModelStatus {
    Enabled = 1,
    Disabled = 2
}
export declare enum ModelType {
    ArtificialIntelligence = 1,
    MachineLearning = 2
}
export interface ParallelModelCreateRequestModel {
    name: string;
    description?: string | null;
    modelType?: ModelType;
    environment?: ModelEnvironment;
    status?: ModelStatus;
    isLive?: boolean;
    accessTypes?: ModelAccessType;
}
export interface ParallelModelGetAllResponseModel {
    models?: Array<ParallelModelModelResponseModel>;
}
export declare enum ModelEnvironment {
    Development = 1,
    Testing = 2,
    Staging = 3,
    Production = 4
}
export interface ParallelModelModelResponseModel {
    id?: string;
    subscriptionId?: string;
    name?: string;
    description?: string | null;
    modelType?: ModelType;
    environment?: ModelEnvironment;
    status?: ModelStatus;
    isLive?: boolean;
    isConnected?: boolean;
    accessTypes?: ModelAccessType;
    lastAccessedAt?: string | null;
    lastAccessedBy?: string | null;
    lastAccessType?: ModelAccessType | null;
    lastConnectedAt?: string | null;
    createdAt?: string;
    lastModifiedAt?: string;
    isDeleted?: boolean;
    deletedAt?: string | null;
    deletedByUserId?: string | null;
}
export declare enum ModelAccessType {
    None = 0,
    DotNet = 1,
    Java = 2,
    TypeScript = 4,
    Python = 8,
    PHP = 16
}
export interface AccessTokenResponseModel {
    access_token?: string;
    token_type?: string;
    expires_in?: number;
}
export interface ScopeModel {
    id?: string;
    name?: string;
    displayName?: string;
    description?: string | null;
    resources?: Array<unknown>;
}
export interface KernelRidgeJobSendRequestModel {
    input: KernelRidgeJobSendRequestModel_KernelRidgeInputModel;
    output: ParallelModelKernelRidgeOutputModel;
    request_timeout_seconds?: number;
}
export interface KernelRidgeJobSendRequestModel_KernelRidgeInputModel {
    train_blob_id: string;
    test_blob_id: string;
    classifier_type: string;
    classifier_params: KernelRidgeJobSendRequestModel_KernelRidgeParamsModel;
    feature_columns: Array<string>;
    file_format: string;
    target_column: string;
}
export interface KernelRidgeJobSendRequestModel_KernelRidgeParamsModel {
    alpha: number;
    kernel: string;
    gamma: number;
}
export interface ParallelModelKernelRidgeOutputModel {
    name: string;
    description?: string | null;
    record_type?: string;
    access_tier?: string;
    tags?: Array<string>;
    artifact_contract_version?: string;
}
export type IParallelModelKernelRidgeSendRequest = KernelRidgeJobSendRequestModel;
export interface ParallelModelNeuralNetworkOutputModel {
    name: string;
    description?: string | null;
    record_type?: string;
    access_tier?: string;
    tags?: Array<string>;
    artifact_contract_version?: string;
}
export type IParallelModelNeuralNetworkSendRequest = MLPClassifierJobSendRequestModel | BernoulliRBMJobSendRequestModel | MLPRegressorJobSendRequestModel;
export interface MLPClassifierJobSendRequestModel {
    input: MLPClassifierJobSendRequestModel_MLPClassifierInputModel;
    output: ParallelModelNeuralNetworkOutputModel;
    request_timeout_seconds?: number;
}
export interface MLPClassifierJobSendRequestModel_MLPClassifierInputModel {
    train_blob_id: string;
    test_blob_id: string;
    classifier_type: string;
    classifier_params: MLPClassifierJobSendRequestModel_MLPClassifierParamsModel;
    feature_columns: Array<string>;
    file_format: string;
    target_column: string;
}
export interface MLPClassifierJobSendRequestModel_MLPClassifierParamsModel {
    hidden_layer_sizes: Array<number>;
    solver: string;
    max_iter: number;
    random_state: number;
}
export interface BernoulliRBMJobSendRequestModel {
    input: BernoulliRBMJobSendRequestModel_BernoulliRBMInputModel;
    output: ParallelModelNeuralNetworkOutputModel;
    request_timeout_seconds?: number;
}
export interface BernoulliRBMJobSendRequestModel_BernoulliRBMInputModel {
    train_blob_id: string;
    test_blob_id: string;
    classifier_type: string;
    classifier_params: BernoulliRBMJobSendRequestModel_BernoulliRBMParamsModel;
    feature_columns: Array<string>;
    file_format: string;
}
export interface BernoulliRBMJobSendRequestModel_BernoulliRBMParamsModel {
    n_components: number;
    learning_rate: number;
    batch_size: number;
    n_iter: number;
    random_state: number;
}
export interface MLPRegressorJobSendRequestModel {
    input: MLPRegressorJobSendRequestModel_MLPRegressorInputModel;
    output: ParallelModelNeuralNetworkOutputModel;
    request_timeout_seconds?: number;
}
export interface MLPRegressorJobSendRequestModel_MLPRegressorInputModel {
    train_blob_id: string;
    test_blob_id: string;
    classifier_type: string;
    classifier_params: MLPRegressorJobSendRequestModel_MLPRegressorParamsModel;
    feature_columns: Array<string>;
    file_format: string;
    target_column: string;
}
export interface MLPRegressorJobSendRequestModel_MLPRegressorParamsModel {
    hidden_layer_sizes: Array<number>;
    solver: string;
    max_iter: number;
    random_state: number;
}
export interface ExtraTreeClassifierJobSendRequestModel {
    input: ExtraTreeClassifierJobSendRequestModel_ExtraTreeClassifierInputModel;
    output: ParallelModelTreeOutputModel;
    request_timeout_seconds?: number;
}
export interface ExtraTreeClassifierJobSendRequestModel_ExtraTreeClassifierInputModel {
    train_blob_id: string;
    test_blob_id: string;
    classifier_type: string;
    classifier_params: ExtraTreeClassifierJobSendRequestModel_ExtraTreeClassifierParamsModel;
    feature_columns: Array<string>;
    file_format: string;
    target_column: string;
    tree_artifacts: ExtraTreeClassifierJobSendRequestModel_ExtraTreeClassifierTreeArtifactsModel;
}
export interface ExtraTreeClassifierJobSendRequestModel_ExtraTreeClassifierParamsModel {
    criterion: string;
    splitter: string;
    max_features: string;
    random_state: number;
}
export interface ExtraTreeClassifierJobSendRequestModel_ExtraTreeClassifierTreeArtifactsModel {
    plot_max_depth: number;
    text_max_depth: number;
    dot_max_depth: number | null;
    precision: number;
    filled: boolean;
    rounded: boolean;
    node_ids: boolean;
    proportion: boolean;
    fontsize: number;
}
export type IParallelModelTreeSendRequest = ExtraTreeClassifierJobSendRequestModel | DecisionTreeRegressorJobSendRequestModel | ExtraTreeRegressorJobSendRequestModel | DecisionTreeClassifierJobSendRequestModel;
export interface DecisionTreeRegressorJobSendRequestModel {
    input: DecisionTreeRegressorJobSendRequestModel_DecisionTreeRegressorInputModel;
    output: ParallelModelTreeOutputModel;
    request_timeout_seconds?: number;
}
export interface DecisionTreeRegressorJobSendRequestModel_DecisionTreeRegressorInputModel {
    train_blob_id: string;
    test_blob_id: string;
    classifier_type: string;
    classifier_params: DecisionTreeRegressorJobSendRequestModel_DecisionTreeRegressorParamsModel;
    feature_columns: Array<string>;
    file_format: string;
    target_column: string;
    tree_artifacts: DecisionTreeRegressorJobSendRequestModel_DecisionTreeRegressorTreeArtifactsModel;
}
export interface DecisionTreeRegressorJobSendRequestModel_DecisionTreeRegressorParamsModel {
    criterion: string;
    splitter: string;
    random_state: number;
}
export interface DecisionTreeRegressorJobSendRequestModel_DecisionTreeRegressorTreeArtifactsModel {
    plot_max_depth: number;
    text_max_depth: number;
    dot_max_depth: number | null;
    precision: number;
    filled: boolean;
    rounded: boolean;
    node_ids: boolean;
    proportion: boolean;
    fontsize: number;
}
export interface ParallelModelTreeOutputModel {
    name: string;
    description?: string | null;
    record_type?: string;
    access_tier?: string;
    tags?: Array<string>;
    artifact_contract_version?: string;
}
export interface ExtraTreeRegressorJobSendRequestModel {
    input: ExtraTreeRegressorJobSendRequestModel_ExtraTreeRegressorInputModel;
    output: ParallelModelTreeOutputModel;
    request_timeout_seconds?: number;
}
export interface ExtraTreeRegressorJobSendRequestModel_ExtraTreeRegressorInputModel {
    train_blob_id: string;
    test_blob_id: string;
    classifier_type: string;
    classifier_params: ExtraTreeRegressorJobSendRequestModel_ExtraTreeRegressorParamsModel;
    feature_columns: Array<string>;
    file_format: string;
    target_column: string;
    tree_artifacts: ExtraTreeRegressorJobSendRequestModel_ExtraTreeRegressorTreeArtifactsModel;
}
export interface ExtraTreeRegressorJobSendRequestModel_ExtraTreeRegressorParamsModel {
    criterion: string;
    splitter: string;
    max_features: number;
    random_state: number;
}
export interface ExtraTreeRegressorJobSendRequestModel_ExtraTreeRegressorTreeArtifactsModel {
    plot_max_depth: number;
    text_max_depth: number;
    dot_max_depth: number | null;
    precision: number;
    filled: boolean;
    rounded: boolean;
    node_ids: boolean;
    proportion: boolean;
    fontsize: number;
}
export interface DecisionTreeClassifierJobSendRequestModel {
    input: DecisionTreeClassifierJobSendRequestModel_DecisionTreeClassifierInputModel;
    output: ParallelModelTreeOutputModel;
    request_timeout_seconds?: number;
}
export interface DecisionTreeClassifierJobSendRequestModel_DecisionTreeClassifierInputModel {
    train_blob_id: string;
    test_blob_id: string;
    classifier_type: string;
    classifier_params: DecisionTreeClassifierJobSendRequestModel_DecisionTreeClassifierParamsModel;
    feature_columns: Array<string>;
    file_format: string;
    target_column: string;
    tree_artifacts: DecisionTreeClassifierJobSendRequestModel_DecisionTreeClassifierTreeArtifactsModel;
}
export interface DecisionTreeClassifierJobSendRequestModel_DecisionTreeClassifierParamsModel {
    criterion: string;
    splitter: string;
    random_state: number;
}
export interface DecisionTreeClassifierJobSendRequestModel_DecisionTreeClassifierTreeArtifactsModel {
    plot_max_depth: number;
    text_max_depth: number;
    dot_max_depth: number | null;
    precision: number;
    filled: boolean;
    rounded: boolean;
    node_ids: boolean;
    proportion: boolean;
    fontsize: number;
}
export interface PredictJobSendRequestModel {
    model_id?: string | null;
    request_id?: string | null;
    input: PredictJobSendRequestModel_PredictInputModel;
    request_timeout_seconds?: number;
}
export interface PredictJobSendRequestModel_PredictInputModel {
    model_blob_id: string;
    model_file_path?: string | null;
    input_values: Array<Record<string, unknown>>;
    inference_type: string;
    feature_columns: Array<string>;
    data_type: string;
    input_layout?: string;
}
export type IParallelModelPredictSendRequest = PredictJobSendRequestModel;
export type IParallelModelGaussianProcessSendRequest = GaussianProcessRegressorJobSendRequestModel | GaussianProcessClassifierJobSendRequestModel;
export interface GaussianProcessRegressorJobSendRequestModel {
    input: GaussianProcessRegressorJobSendRequestModel_GaussianProcessRegressorInputModel;
    output: ParallelModelGaussianProcessOutputModel;
    request_timeout_seconds?: number;
}
export interface GaussianProcessRegressorJobSendRequestModel_GaussianProcessRegressorInputModel {
    train_blob_id: string;
    test_blob_id: string;
    classifier_type: string;
    classifier_params: GaussianProcessRegressorJobSendRequestModel_GaussianProcessRegressorParamsModel;
    feature_columns: Array<string>;
    file_format: string;
    target_column: string;
    generate_graphs: boolean;
}
export interface GaussianProcessRegressorJobSendRequestModel_GaussianProcessRegressorParamsModel {
    kernel: GaussianProcessRegressorJobSendRequestModel_GaussianProcessRegressorKernelModel;
    alpha: number;
    normalize_y: boolean;
    random_state: number;
}
export interface GaussianProcessRegressorJobSendRequestModel_GaussianProcessRegressorKernelModel {
    name: string;
    params: GaussianProcessRegressorJobSendRequestModel_GaussianProcessRegressorKernelParamsModel;
}
export interface GaussianProcessRegressorJobSendRequestModel_GaussianProcessRegressorKernelParamsModel {
    length_scale: number;
}
export interface GaussianProcessClassifierJobSendRequestModel {
    input: GaussianProcessClassifierJobSendRequestModel_GaussianProcessClassifierInputModel;
    output: ParallelModelGaussianProcessOutputModel;
    request_timeout_seconds?: number;
}
export interface GaussianProcessClassifierJobSendRequestModel_GaussianProcessClassifierInputModel {
    train_blob_id: string;
    test_blob_id: string;
    classifier_type: string;
    classifier_params: GaussianProcessClassifierJobSendRequestModel_GaussianProcessClassifierParamsModel;
    feature_columns: Array<string>;
    file_format: string;
    target_column: string;
    generate_graphs: boolean;
}
export interface GaussianProcessClassifierJobSendRequestModel_GaussianProcessClassifierParamsModel {
    kernel: GaussianProcessClassifierJobSendRequestModel_GaussianProcessClassifierKernelModel;
    max_iter_predict: number;
    random_state: number;
}
export interface GaussianProcessClassifierJobSendRequestModel_GaussianProcessClassifierKernelModel {
    name: string;
    params: GaussianProcessClassifierJobSendRequestModel_GaussianProcessClassifierKernelParamsModel;
}
export interface GaussianProcessClassifierJobSendRequestModel_GaussianProcessClassifierKernelParamsModel {
    length_scale: number;
}
export interface ParallelModelGaussianProcessOutputModel {
    name: string;
    description?: string | null;
    record_type?: string;
    access_tier?: string;
    tags?: Array<string>;
    artifact_contract_version?: string;
}
export interface IsotonicRegressionJobSendRequestModel {
    input: IsotonicRegressionJobSendRequestModel_IsotonicRegressionInputModel;
    output: ParallelModelIsotonicOutputModel;
    request_timeout_seconds?: number;
}
export interface IsotonicRegressionJobSendRequestModel_IsotonicRegressionInputModel {
    train_blob_id: string;
    test_blob_id: string;
    classifier_type: string;
    classifier_params: IsotonicRegressionJobSendRequestModel_IsotonicRegressionClassifierParamsModel;
    feature_columns: Array<string>;
    file_format: string;
    target_column: string;
}
export interface IsotonicRegressionJobSendRequestModel_IsotonicRegressionClassifierParamsModel {
    increasing?: boolean;
    out_of_bounds: string;
}
export type IParallelModelIsotonicSendRequest = IsotonicRegressionJobSendRequestModel;
export interface ParallelModelIsotonicOutputModel {
    name: string;
    description?: string | null;
    record_type?: string;
    access_tier?: string;
    tags?: Array<string>;
    artifact_contract_version?: string;
}
export interface RandomForestRegressorJobSendRequestModel {
    input: RandomForestRegressorJobSendRequestModel_RandomForestRegressorInputModel;
    output: ParallelModelEnsembleOutputModel;
    request_timeout_seconds?: number;
}
export interface RandomForestRegressorJobSendRequestModel_RandomForestRegressorInputModel {
    train_blob_id: string;
    test_blob_id: string;
    file_format: string;
    data_type: string;
    feature_columns: Array<string>;
    classifier_type: string;
    classifier_params: RandomForestRegressorJobSendRequestModel_RandomForestRegressorClassifierParamsModel;
    generate_graphs: boolean;
    target_column: string;
}
export interface RandomForestRegressorJobSendRequestModel_RandomForestRegressorClassifierParamsModel {
    n_estimators: number;
    min_samples_leaf: number;
}
export interface BaggingClassifierJobSendRequestModel {
    input: BaggingClassifierJobSendRequestModel_BaggingClassifierInputModel;
    output: ParallelModelEnsembleOutputModel;
    request_timeout_seconds?: number;
}
export interface BaggingClassifierJobSendRequestModel_BaggingClassifierInputModel {
    train_blob_id: string;
    test_blob_id: string;
    file_format: string;
    data_type: string;
    feature_columns: Array<string>;
    classifier_type: string;
    classifier_params: BaggingClassifierJobSendRequestModel_BaggingClassifierClassifierParamsModel;
    generate_graphs: boolean;
    target_column: string;
}
export interface BaggingClassifierJobSendRequestModel_BaggingClassifierClassifierParamsModel {
    n_estimators: number;
    max_samples: number;
    estimator: BaggingClassifierJobSendRequestModel_BaggingClassifierClassifierParamsEstimatorModel;
}
export interface BaggingClassifierJobSendRequestModel_BaggingClassifierClassifierParamsEstimatorModel {
    name: string;
    estimator_type: string;
    estimator_params: BaggingClassifierJobSendRequestModel_BaggingClassifierClassifierParamsEstimatorEstimatorParamsModel;
}
export interface BaggingClassifierJobSendRequestModel_BaggingClassifierClassifierParamsEstimatorEstimatorParamsModel {
    max_depth: number;
}
export type IParallelModelEnsembleSendRequest = RandomForestRegressorJobSendRequestModel | BaggingClassifierJobSendRequestModel | IsolationForestJobSendRequestModel | StackingClassifierJobSendRequestModel | VotingRegressorJobSendRequestModel | StackingRegressorJobSendRequestModel | VotingClassifierJobSendRequestModel | BaggingRegressorJobSendRequestModel | GradientBoostingRegressorJobSendRequestModel | RandomTreesEmbeddingJobSendRequestModel | RandomForestClassifierJobSendRequestModel | AdaBoostRegressorJobSendRequestModel | HistGradientBoostingRegressorJobSendRequestModel | HistGradientBoostingClassifierJobSendRequestModel | ExtraTreesRegressorJobSendRequestModel | GradientBoostingClassifierJobSendRequestModel | AdaBoostClassifierJobSendRequestModel | ExtraTreesClassifierJobSendRequestModel;
export interface IsolationForestJobSendRequestModel {
    input: IsolationForestJobSendRequestModel_IsolationForestInputModel;
    output: ParallelModelEnsembleOutputModel;
    request_timeout_seconds?: number;
}
export interface IsolationForestJobSendRequestModel_IsolationForestInputModel {
    train_blob_id: string;
    test_blob_id: string;
    file_format: string;
    data_type: string;
    feature_columns: Array<string>;
    classifier_type: string;
    classifier_params: IsolationForestJobSendRequestModel_IsolationForestClassifierParamsModel;
    generate_graphs: boolean;
    target_column: string;
}
export interface IsolationForestJobSendRequestModel_IsolationForestClassifierParamsModel {
    n_estimators: number;
    contamination: number;
    max_samples: number;
}
export interface StackingClassifierJobSendRequestModel {
    input: StackingClassifierJobSendRequestModel_StackingClassifierInputModel;
    output: ParallelModelEnsembleOutputModel;
    request_timeout_seconds?: number;
}
export interface StackingClassifierJobSendRequestModel_StackingClassifierInputModel {
    train_blob_id: string;
    test_blob_id: string;
    file_format: string;
    data_type: string;
    feature_columns: Array<string>;
    classifier_type: string;
    classifier_params: StackingClassifierJobSendRequestModel_StackingClassifierClassifierParamsModel;
    generate_graphs: boolean;
    target_column: string;
}
export interface StackingClassifierJobSendRequestModel_StackingClassifierClassifierParamsModel {
    estimators: Array<StackingClassifierJobSendRequestModel_StackingClassifierClassifierParamsEstimatorModel>;
    final_estimator: StackingClassifierJobSendRequestModel_StackingClassifierClassifierParamsEstimatorModel;
    cv: number;
    passthrough: boolean;
}
export interface StackingClassifierJobSendRequestModel_StackingClassifierClassifierParamsEstimatorModel {
    name: string;
    estimator_type: string;
    estimator_params: StackingClassifierJobSendRequestModel_StackingClassifierClassifierParamsEstimatorParamsModel;
}
export interface StackingClassifierJobSendRequestModel_StackingClassifierClassifierParamsEstimatorParamsModel {
    max_depth?: number | null;
}
export interface VotingRegressorJobSendRequestModel {
    input: VotingRegressorJobSendRequestModel_VotingRegressorInputModel;
    output: ParallelModelEnsembleOutputModel;
    request_timeout_seconds?: number;
}
export interface VotingRegressorJobSendRequestModel_VotingRegressorInputModel {
    train_blob_id: string;
    test_blob_id: string;
    file_format: string;
    data_type: string;
    feature_columns: Array<string>;
    classifier_type: string;
    classifier_params: VotingRegressorJobSendRequestModel_VotingRegressorClassifierParamsModel;
    generate_graphs: boolean;
    target_column: string;
}
export interface VotingRegressorJobSendRequestModel_VotingRegressorClassifierParamsModel {
    estimators: Array<VotingRegressorJobSendRequestModel_VotingRegressorClassifierParamsEstimatorModel>;
    weights: Array<number>;
}
export interface VotingRegressorJobSendRequestModel_VotingRegressorClassifierParamsEstimatorModel {
    name: string;
    estimator_type: string;
    estimator_params: VotingRegressorJobSendRequestModel_VotingRegressorClassifierParamsEstimatorParamsModel;
}
export interface VotingRegressorJobSendRequestModel_VotingRegressorClassifierParamsEstimatorParamsModel {
    alpha?: number | null;
    n_estimators?: number | null;
    max_depth?: number | null;
}
export interface StackingRegressorJobSendRequestModel {
    input: StackingRegressorJobSendRequestModel_StackingRegressorInputModel;
    output: ParallelModelEnsembleOutputModel;
    request_timeout_seconds?: number;
}
export interface StackingRegressorJobSendRequestModel_StackingRegressorInputModel {
    train_blob_id: string;
    test_blob_id: string;
    file_format: string;
    data_type: string;
    feature_columns: Array<string>;
    classifier_type: string;
    classifier_params: StackingRegressorJobSendRequestModel_StackingRegressorClassifierParamsModel;
    generate_graphs: boolean;
    target_column: string;
}
export interface StackingRegressorJobSendRequestModel_StackingRegressorClassifierParamsModel {
    estimators: Array<StackingRegressorJobSendRequestModel_StackingRegressorClassifierParamsEstimatorModel>;
    final_estimator: StackingRegressorJobSendRequestModel_StackingRegressorClassifierParamsEstimatorModel;
    cv: number;
    passthrough: boolean;
}
export interface StackingRegressorJobSendRequestModel_StackingRegressorClassifierParamsEstimatorModel {
    name: string;
    estimator_type: string;
    estimator_params: StackingRegressorJobSendRequestModel_StackingRegressorClassifierParamsEstimatorParamsModel;
}
export interface StackingRegressorJobSendRequestModel_StackingRegressorClassifierParamsEstimatorParamsModel {
    max_depth?: number | null;
    alpha?: number | null;
}
export interface VotingClassifierJobSendRequestModel {
    input: VotingClassifierJobSendRequestModel_VotingClassifierInputModel;
    output: ParallelModelEnsembleOutputModel;
    request_timeout_seconds?: number;
}
export interface VotingClassifierJobSendRequestModel_VotingClassifierInputModel {
    train_blob_id: string;
    test_blob_id: string;
    file_format: string;
    data_type: string;
    feature_columns: Array<string>;
    classifier_type: string;
    classifier_params: VotingClassifierJobSendRequestModel_VotingClassifierClassifierParamsModel;
    generate_graphs: boolean;
    target_column: string;
}
export interface VotingClassifierJobSendRequestModel_VotingClassifierClassifierParamsModel {
    estimators: Array<VotingClassifierJobSendRequestModel_VotingClassifierClassifierParamsEstimatorModel>;
    voting: string;
    weights: Array<number>;
}
export interface VotingClassifierJobSendRequestModel_VotingClassifierClassifierParamsEstimatorModel {
    name: string;
    estimator_type: string;
    estimator_params: VotingClassifierJobSendRequestModel_VotingClassifierClassifierParamsEstimatorParamsModel;
}
export interface VotingClassifierJobSendRequestModel_VotingClassifierClassifierParamsEstimatorParamsModel {
    n_estimators?: number | null;
    max_depth?: number | null;
}
export interface BaggingRegressorJobSendRequestModel {
    input: BaggingRegressorJobSendRequestModel_BaggingRegressorInputModel;
    output: ParallelModelEnsembleOutputModel;
    request_timeout_seconds?: number;
}
export interface BaggingRegressorJobSendRequestModel_BaggingRegressorInputModel {
    train_blob_id: string;
    test_blob_id: string;
    file_format: string;
    data_type: string;
    feature_columns: Array<string>;
    classifier_type: string;
    classifier_params: BaggingRegressorJobSendRequestModel_BaggingRegressorClassifierParamsModel;
    generate_graphs: boolean;
    target_column: string;
}
export interface BaggingRegressorJobSendRequestModel_BaggingRegressorClassifierParamsModel {
    n_estimators: number;
    max_samples: number;
    estimator: BaggingRegressorJobSendRequestModel_BaggingRegressorClassifierParamsEstimatorModel;
}
export interface BaggingRegressorJobSendRequestModel_BaggingRegressorClassifierParamsEstimatorModel {
    name: string;
    estimator_type: string;
    estimator_params: BaggingRegressorJobSendRequestModel_BaggingRegressorClassifierParamsEstimatorEstimatorParamsModel;
}
export interface BaggingRegressorJobSendRequestModel_BaggingRegressorClassifierParamsEstimatorEstimatorParamsModel {
    max_depth: number;
}
export interface GradientBoostingRegressorJobSendRequestModel {
    input: GradientBoostingRegressorJobSendRequestModel_GradientBoostingRegressorInputModel;
    output: ParallelModelEnsembleOutputModel;
    request_timeout_seconds?: number;
}
export interface GradientBoostingRegressorJobSendRequestModel_GradientBoostingRegressorInputModel {
    train_blob_id: string;
    test_blob_id: string;
    file_format: string;
    data_type: string;
    feature_columns: Array<string>;
    classifier_type: string;
    classifier_params: GradientBoostingRegressorJobSendRequestModel_GradientBoostingRegressorClassifierParamsModel;
    generate_graphs: boolean;
    target_column: string;
}
export interface GradientBoostingRegressorJobSendRequestModel_GradientBoostingRegressorClassifierParamsModel {
    n_estimators: number;
    learning_rate: number;
    max_depth: number;
    subsample: number;
}
export interface ParallelModelEnsembleOutputModel {
    name: string;
    description?: string | null;
    record_type?: string;
    access_tier?: string;
    tags?: Array<string>;
    artifact_contract_version?: string;
}
export interface RandomTreesEmbeddingJobSendRequestModel {
    input: RandomTreesEmbeddingJobSendRequestModel_RandomTreesEmbeddingInputModel;
    output: ParallelModelEnsembleOutputModel;
    request_timeout_seconds?: number;
}
export interface RandomTreesEmbeddingJobSendRequestModel_RandomTreesEmbeddingInputModel {
    train_blob_id: string;
    test_blob_id: string;
    file_format: string;
    data_type: string;
    feature_columns: Array<string>;
    classifier_type: string;
    classifier_params: RandomTreesEmbeddingJobSendRequestModel_RandomTreesEmbeddingClassifierParamsModel;
    generate_graphs: boolean;
}
export interface RandomTreesEmbeddingJobSendRequestModel_RandomTreesEmbeddingClassifierParamsModel {
    n_estimators: number;
    max_depth: number;
    sparse_output: boolean;
}
export interface RandomForestClassifierJobSendRequestModel {
    input: RandomForestClassifierJobSendRequestModel_RandomForestClassifierInputModel;
    output: ParallelModelEnsembleOutputModel;
    request_timeout_seconds?: number;
}
export interface RandomForestClassifierJobSendRequestModel_RandomForestClassifierInputModel {
    train_blob_id: string;
    test_blob_id: string;
    file_format: string;
    data_type: string;
    feature_columns: Array<string>;
    classifier_type: string;
    classifier_params: RandomForestClassifierJobSendRequestModel_RandomForestClassifierClassifierParamsModel;
    generate_graphs: boolean;
    target_column: string;
    sample_weight_column: string;
}
export interface RandomForestClassifierJobSendRequestModel_RandomForestClassifierClassifierParamsModel {
    n_estimators: number;
    min_samples_leaf: number;
}
export interface AdaBoostRegressorJobSendRequestModel {
    input: AdaBoostRegressorJobSendRequestModel_AdaBoostRegressorInputModel;
    output: ParallelModelEnsembleOutputModel;
    request_timeout_seconds?: number;
}
export interface AdaBoostRegressorJobSendRequestModel_AdaBoostRegressorInputModel {
    train_blob_id: string;
    test_blob_id: string;
    file_format: string;
    data_type: string;
    feature_columns: Array<string>;
    classifier_type: string;
    classifier_params: AdaBoostRegressorJobSendRequestModel_AdaBoostRegressorClassifierParamsModel;
    generate_graphs: boolean;
    target_column: string;
}
export interface AdaBoostRegressorJobSendRequestModel_AdaBoostRegressorClassifierParamsModel {
    n_estimators: number;
    learning_rate: number;
    estimator: AdaBoostRegressorJobSendRequestModel_AdaBoostRegressorClassifierParamsEstimatorModel;
}
export interface AdaBoostRegressorJobSendRequestModel_AdaBoostRegressorClassifierParamsEstimatorModel {
    name: string;
    estimator_type: string;
    estimator_params: AdaBoostRegressorJobSendRequestModel_AdaBoostRegressorClassifierParamsEstimatorEstimatorParamsModel;
}
export interface AdaBoostRegressorJobSendRequestModel_AdaBoostRegressorClassifierParamsEstimatorEstimatorParamsModel {
    max_depth: number;
}
export interface HistGradientBoostingRegressorJobSendRequestModel {
    input: HistGradientBoostingRegressorJobSendRequestModel_HistGradientBoostingRegressorInputModel;
    output: ParallelModelEnsembleOutputModel;
    request_timeout_seconds?: number;
}
export interface HistGradientBoostingRegressorJobSendRequestModel_HistGradientBoostingRegressorInputModel {
    train_blob_id: string;
    test_blob_id: string;
    file_format: string;
    data_type: string;
    feature_columns: Array<string>;
    classifier_type: string;
    classifier_params: HistGradientBoostingRegressorJobSendRequestModel_HistGradientBoostingRegressorClassifierParamsModel;
    generate_graphs: boolean;
    target_column: string;
}
export interface HistGradientBoostingRegressorJobSendRequestModel_HistGradientBoostingRegressorClassifierParamsModel {
    max_iter: number;
    learning_rate: number;
    max_leaf_nodes: number;
    max_bins: number;
    early_stopping: boolean;
}
export interface HistGradientBoostingClassifierJobSendRequestModel {
    input: HistGradientBoostingClassifierJobSendRequestModel_HistGradientBoostingClassifierInputModel;
    output: ParallelModelEnsembleOutputModel;
    request_timeout_seconds?: number;
}
export interface HistGradientBoostingClassifierJobSendRequestModel_HistGradientBoostingClassifierInputModel {
    train_blob_id: string;
    test_blob_id: string;
    file_format: string;
    data_type: string;
    feature_columns: Array<string>;
    classifier_type: string;
    classifier_params: HistGradientBoostingClassifierJobSendRequestModel_HistGradientBoostingClassifierClassifierParamsModel;
    generate_graphs: boolean;
    target_column: string;
}
export interface HistGradientBoostingClassifierJobSendRequestModel_HistGradientBoostingClassifierClassifierParamsModel {
    max_iter: number;
    learning_rate: number;
    max_leaf_nodes: number;
    max_bins: number;
    early_stopping: boolean;
}
export interface ExtraTreesRegressorJobSendRequestModel {
    input: ExtraTreesRegressorJobSendRequestModel_ExtraTreesRegressorInputModel;
    output: ParallelModelEnsembleOutputModel;
    request_timeout_seconds?: number;
}
export interface ExtraTreesRegressorJobSendRequestModel_ExtraTreesRegressorInputModel {
    train_blob_id: string;
    test_blob_id: string;
    file_format: string;
    data_type: string;
    feature_columns: Array<string>;
    classifier_type: string;
    classifier_params: ExtraTreesRegressorJobSendRequestModel_ExtraTreesRegressorClassifierParamsModel;
    generate_graphs: boolean;
    target_column: string;
}
export interface ExtraTreesRegressorJobSendRequestModel_ExtraTreesRegressorClassifierParamsModel {
    n_estimators: number;
    max_depth: number;
    min_samples_leaf: number;
}
export interface GradientBoostingClassifierJobSendRequestModel {
    input: GradientBoostingClassifierJobSendRequestModel_GradientBoostingClassifierInputModel;
    output: ParallelModelEnsembleOutputModel;
    request_timeout_seconds?: number;
}
export interface GradientBoostingClassifierJobSendRequestModel_GradientBoostingClassifierInputModel {
    train_blob_id: string;
    test_blob_id: string;
    file_format: string;
    data_type: string;
    feature_columns: Array<string>;
    classifier_type: string;
    classifier_params: GradientBoostingClassifierJobSendRequestModel_GradientBoostingClassifierClassifierParamsModel;
    generate_graphs: boolean;
    target_column: string;
}
export interface GradientBoostingClassifierJobSendRequestModel_GradientBoostingClassifierClassifierParamsModel {
    n_estimators: number;
    learning_rate: number;
    max_depth: number;
    subsample: number;
}
export interface AdaBoostClassifierJobSendRequestModel {
    input: AdaBoostClassifierJobSendRequestModel_AdaBoostClassifierInputModel;
    output: ParallelModelEnsembleOutputModel;
    request_timeout_seconds?: number;
}
export interface AdaBoostClassifierJobSendRequestModel_AdaBoostClassifierInputModel {
    train_blob_id: string;
    test_blob_id: string;
    file_format: string;
    data_type: string;
    feature_columns: Array<string>;
    classifier_type: string;
    classifier_params: AdaBoostClassifierJobSendRequestModel_AdaBoostClassifierClassifierParamsModel;
    generate_graphs: boolean;
    target_column: string;
}
export interface AdaBoostClassifierJobSendRequestModel_AdaBoostClassifierClassifierParamsModel {
    n_estimators: number;
    learning_rate: number;
    estimator: AdaBoostClassifierJobSendRequestModel_AdaBoostClassifierClassifierParamsEstimatorModel;
}
export interface AdaBoostClassifierJobSendRequestModel_AdaBoostClassifierClassifierParamsEstimatorModel {
    name: string;
    estimator_type: string;
    estimator_params: AdaBoostClassifierJobSendRequestModel_AdaBoostClassifierClassifierParamsEstimatorEstimatorParamsModel;
}
export interface AdaBoostClassifierJobSendRequestModel_AdaBoostClassifierClassifierParamsEstimatorEstimatorParamsModel {
    max_depth: number;
}
export interface ExtraTreesClassifierJobSendRequestModel {
    input: ExtraTreesClassifierJobSendRequestModel_ExtraTreesClassifierInputModel;
    output: ParallelModelEnsembleOutputModel;
    request_timeout_seconds?: number;
}
export interface ExtraTreesClassifierJobSendRequestModel_ExtraTreesClassifierInputModel {
    train_blob_id: string;
    test_blob_id: string;
    file_format: string;
    data_type: string;
    feature_columns: Array<string>;
    classifier_type: string;
    classifier_params: ExtraTreesClassifierJobSendRequestModel_ExtraTreesClassifierClassifierParamsModel;
    generate_graphs: boolean;
    target_column: string;
}
export interface ExtraTreesClassifierJobSendRequestModel_ExtraTreesClassifierClassifierParamsModel {
    n_estimators: number;
    max_depth: number;
    min_samples_leaf: number;
}
export interface BernoulliNBJobSendRequestModel {
    input: BernoulliNBJobSendRequestModel_BernoulliNBInputModel;
    output: ParallelModelNaiveBayesOutputModel;
    request_timeout_seconds?: number;
}
export interface BernoulliNBJobSendRequestModel_BernoulliNBInputModel {
    train_blob_id: string;
    test_blob_id: string;
    target_column: string;
    classifier_type: string;
    classifier_params: BernoulliNBJobSendRequestModel_BernoulliNBParamsModel;
    feature_columns: Array<string>;
    file_format: string;
}
export interface BernoulliNBJobSendRequestModel_BernoulliNBParamsModel {
    alpha: number;
    binarize: number;
}
export interface ComplementNBJobSendRequestModel {
    input: ComplementNBJobSendRequestModel_ComplementNBInputModel;
    output: ParallelModelNaiveBayesOutputModel;
    request_timeout_seconds?: number;
}
export interface ComplementNBJobSendRequestModel_ComplementNBInputModel {
    train_blob_id: string;
    test_blob_id: string;
    target_column: string;
    classifier_type: string;
    classifier_params: ComplementNBJobSendRequestModel_ComplementNBParamsModel;
    feature_columns: Array<string>;
    file_format: string;
}
export interface ComplementNBJobSendRequestModel_ComplementNBParamsModel {
    alpha: number;
    norm: boolean;
}
export interface MultinomialNBJobSendRequestModel {
    input: MultinomialNBJobSendRequestModel_MultinomialNBInputModel;
    output: ParallelModelNaiveBayesOutputModel;
    request_timeout_seconds?: number;
}
export interface MultinomialNBJobSendRequestModel_MultinomialNBInputModel {
    train_blob_id: string;
    test_blob_id: string;
    target_column: string;
    classifier_type: string;
    classifier_params: MultinomialNBJobSendRequestModel_MultinomialNBParamsModel;
    feature_columns: Array<string>;
    file_format: string;
}
export interface MultinomialNBJobSendRequestModel_MultinomialNBParamsModel {
    alpha: number;
}
export interface CategoricalNBJobSendRequestModel {
    input: CategoricalNBJobSendRequestModel_CategoricalNBInputModel;
    output: ParallelModelNaiveBayesOutputModel;
    request_timeout_seconds?: number;
}
export interface CategoricalNBJobSendRequestModel_CategoricalNBInputModel {
    train_blob_id: string;
    test_blob_id: string;
    target_column: string;
    classifier_type: string;
    classifier_params: CategoricalNBJobSendRequestModel_CategoricalNBParamsModel;
    feature_columns: Array<string>;
    file_format: string;
}
export interface CategoricalNBJobSendRequestModel_CategoricalNBParamsModel {
    alpha: number;
}
export type IParallelModelNaiveBayesSendRequest = BernoulliNBJobSendRequestModel | ComplementNBJobSendRequestModel | MultinomialNBJobSendRequestModel | CategoricalNBJobSendRequestModel | GaussianNBJobSendRequestModel;
export interface GaussianNBJobSendRequestModel {
    input: GaussianNBJobSendRequestModel_GaussianNBInputModel;
    output: ParallelModelNaiveBayesOutputModel;
    request_timeout_seconds?: number;
}
export interface GaussianNBJobSendRequestModel_GaussianNBInputModel {
    train_blob_id: string;
    test_blob_id: string;
    target_column: string;
    classifier_type: string;
    classifier_params: GaussianNBJobSendRequestModel_GaussianNBParamsModel;
    feature_columns: Array<string>;
    file_format: string;
}
export interface GaussianNBJobSendRequestModel_GaussianNBParamsModel {
    var_smoothing: number;
}
export interface ParallelModelNaiveBayesOutputModel {
    artifact_contract_version?: string;
    name: string;
    description?: string | null;
    record_type?: string;
    access_tier?: string;
    tags?: Array<string>;
}
export type ParallelModelDatasetStatusResponseModel = ParallelModelDatasetStatusResponseModel_Success | ParallelModelDatasetStatusResponseModel_Error;
export interface ParallelModelDatasetStatusResponseModel_Success {
    start_time?: string;
    end_time?: string;
    elapsed_milliseconds?: number;
    job_id?: string;
    status?: string;
    topic?: string;
    subscription?: string;
}
export interface ParallelModelDatasetStatusResponseModel_Error {
    status_code?: number;
    ok?: boolean;
    error_code?: string | null;
    detail?: string;
    trace_id?: string | null;
}
export type ParallelModelDatasetCancelResponseModel = ParallelModelDatasetCancelResponseModel_Success | ParallelModelDatasetCancelResponseModel_Error;
export interface ParallelModelDatasetCancelResponseModel_Success {
    start_time?: string;
    end_time?: string;
    elapsed_milliseconds?: number;
    job_id?: string;
    status?: string;
    topic?: string;
    subscription?: string;
}
export interface ParallelModelDatasetCancelResponseModel_Error {
    status_code?: number;
    ok?: boolean;
    error_code?: string | null;
    detail?: string;
    trace_id?: string | null;
}
export interface ParallelModelDatasetResultResponseModel {
    jobId?: string;
    execution?: ParallelModelDatasetResultResponseModel_ExecutionModel | null;
    package_type?: string | null;
    algorithm_type?: string | null;
    stats?: ParallelModelDatasetResultResponseModel_StatsModel | null;
    effective_params?: Record<string, unknown> | null;
    metadata?: ParallelModelDatasetResultResponseModel_MetadataModel | null;
    warnings?: Array<unknown> | null;
    runtime?: ParallelModelDatasetResultResponseModel_RuntimeModel | null;
    artifact_format?: string | null;
    artifact_archive?: string | null;
    artifact_files?: Array<string> | null;
}
export interface ParallelModelDatasetResultResponseModel_ExecutionModel {
    executionName?: string | null;
    jobName?: string | null;
    container?: ParallelModelDatasetResultResponseModel_ContainerModel | null;
}
export interface ParallelModelDatasetResultResponseModel_ContainerModel {
    hostname?: string | null;
    replicaName?: string | null;
    processId?: number | null;
}
export interface ParallelModelDatasetResultResponseModel_StatsModel {
    row_count?: number | null;
    column_count?: number | null;
    feature_count?: number | null;
    target_count?: number | null;
    feature_columns?: Array<string> | null;
    target_columns?: Array<string> | null;
    missing_cell_count?: number | null;
    file_format?: string | null;
    task_type?: string | null;
    source_kind?: string | null;
}
export interface ParallelModelDatasetResultResponseModel_MetadataModel {
    dataset_name?: string | null;
    sklearn_version?: string | null;
    description_excerpt?: string | null;
    target_names?: Array<string> | null;
    storage?: string | null;
    nonzero_count?: number | null;
    matrix_shape?: Array<number> | null;
}
export interface ParallelModelDatasetResultResponseModel_RuntimeModel {
    captured_at_utc?: string | null;
    python?: ParallelModelDatasetResultResponseModel_PythonModel | null;
    packages?: Record<string, string> | null;
    environment?: ParallelModelDatasetResultResponseModel_EnvironmentModel | null;
}
export interface ParallelModelDatasetResultResponseModel_PythonModel {
    version?: string | null;
    implementation?: string | null;
}
export interface ParallelModelDatasetResultResponseModel_EnvironmentModel {
    os?: string | null;
    os_release?: string | null;
    architecture?: string | null;
    region?: string | null;
}
export interface ParallelModelDatasetExtractResponseModel {
    start_time?: string;
    end_time?: string;
    elapsed_milliseconds?: number;
    status?: string;
    model_id?: string;
    source_blob_id?: string;
    uploaded_blob_id?: string;
    filename?: string;
    source_path?: string;
    source_format?: string;
    size_bytes?: number;
    upload_status_code?: number;
}
export interface ParallelModelDatasetSendRequestModel<TAlgorithmParams = unknown> {
    input?: ParallelModelDatasetSendRequestModel_InputModel<TAlgorithmParams> | null;
    request_timeout_seconds?: number | null;
    output?: ParallelModelDatasetSendRequestModel_OutputModel<TAlgorithmParams> | null;
}
export interface ParallelModelDatasetSendRequestModel_InputModel<TAlgorithmParams = unknown> {
    algorithm_type?: string | null;
    package_type?: string | null;
    algorithm_params?: TAlgorithmParams | null;
    allow_network?: boolean | null;
    input_blob_id?: string | null;
    input_encryption_key?: string | null;
}
export interface ParallelModelDatasetSendRequestModel_OutputModel<TAlgorithmParams = unknown> {
    name?: string | null;
    description?: string | null;
    record_type?: string | null;
    access_tier?: string | null;
    tags?: Array<string> | null;
}
export interface ParallelModelDatasetLogResponseModel {
    timestamp?: string;
    log?: unknown;
}
export interface ScikitLearnDatasetAlgorithmParams {
    allow_unlabeled?: boolean | null;
    alpha?: number | null;
    centers?: number | null;
    cluster_std?: number | null;
    coef?: boolean | null;
    data_id?: number | null;
    delay?: number | null;
    effective_rank?: number | null;
    factor?: number | null;
    flip_y?: number | null;
    n_classes?: number | null;
    n_clusters?: unknown | null;
    n_clusters_per_class?: number | null;
    n_components?: number | null;
    n_dim?: number | null;
    n_features?: number | null;
    n_informative?: number | null;
    n_labels?: number | null;
    n_nonzero_coefs?: number | null;
    n_redundant?: number | null;
    n_repeated?: number | null;
    n_retries?: number | null;
    n_samples?: number | null;
    n_targets?: number | null;
    noise?: number | null;
    normalize?: boolean | null;
    percent10?: boolean | null;
    random_state?: number | null;
    remove?: Array<string> | null;
    return_centers?: boolean | null;
    scaled?: boolean | null;
    shape?: Array<number> | null;
    subset?: string | null;
    tail_strength?: number | null;
}
export interface DatasetPredefinedValues {
}
export interface DatasetPredefinedValues_DatasetAlgorithmTypes {
}
export interface DatasetPredefinedValues_DatasetPackageTypes {
}
export interface DatasetPredefinedValues_DatasetRecordTypes {
}
export interface DatasetPredefinedValues_DatasetAccessTiers {
}
export interface TorchGeometricDatasetAlgorithmParams {
    augmented?: boolean | null;
    average_degree?: number | null;
    avg_degree?: number | null;
    avg_num_channels?: number | null;
    avg_num_nodes?: number | null;
    block_sizes?: Array<number> | null;
    case_name?: string | null;
    categories?: string | null;
    category?: string | null;
    dataset?: string | null;
    depth?: number | null;
    edge_prob?: number | null;
    edge_probs?: Array<Array<number>> | null;
    feature?: string | null;
    graph_generator?: string | null;
    graph_generator_kwargs?: DatasetGraphGeneratorKwargs | null;
    group?: string | null;
    height?: number | null;
    hetero?: boolean | null;
    homophily?: number | null;
    max_path_length?: number | null;
    motif_generator?: string | null;
    name?: string | null;
    node_homophily_ratio?: number | null;
    num_channels?: number | null;
    num_classes?: number | null;
    num_edge_types?: number | null;
    num_edges?: number | null;
    num_graphs?: number | null;
    num_groups?: number | null;
    num_infected_nodes?: number | null;
    num_motifs?: number | null;
    num_node_types?: number | null;
    num_nodes?: number | null;
    num_nodes_per_class?: number | null;
    pair?: string | null;
    partiality?: string | null;
    preprocess?: string | null;
    root?: string | null;
    setting?: string | null;
    size?: string | null;
    split?: unknown | null;
    subset?: boolean | null;
    task?: string | null;
    test_area?: number | null;
    tokenizer_name?: string | null;
    train?: boolean | null;
    use_node_attr?: boolean | null;
    use_pcst?: boolean | null;
    width?: number | null;
}
export interface ParallelModelDatasetSendResponseModel<TAlgorithmParams = unknown> {
    start_time?: string;
    end_time?: string;
    elapsed_milliseconds?: number;
    status?: string | null;
    job_id?: string;
    topic?: string | null;
    subscription?: string | null;
    send_request_model?: ParallelModelDatasetSendResponseModel_SendRequestResponse<TAlgorithmParams> | null;
}
export interface ParallelModelDatasetSendResponseModel_SendRequestResponse<TAlgorithmParams = unknown> {
    job_id?: string;
    json?: ParallelModelDatasetSendResponseModel_SendRequestJson<TAlgorithmParams> | null;
    topic?: string | null;
    subscription?: string | null;
}
export interface ParallelModelDatasetSendResponseModel_SendRequestJson<TAlgorithmParams = unknown> {
    job_id?: string;
    model_id?: string;
    input?: ParallelModelDatasetSendRequestModel_InputModel<TAlgorithmParams> | null;
    request_timeout_seconds?: number | null;
    output?: ParallelModelDatasetSendResponseModel_OutputResponse<TAlgorithmParams> | null;
}
export interface ParallelModelDatasetSendResponseModel_OutputResponse<TAlgorithmParams = unknown> {
    name?: string | null;
    description?: string | null;
    record_type?: string | null;
    access_tier?: string | null;
    tags?: Array<string> | null;
    encryption_key?: string | null;
}
export interface DatasetGraphGeneratorKwargs {
    edge_prob?: number | null;
    num_edges?: number | null;
    num_nodes?: number | null;
}
export type ParallelModelDatasetCancelRequestModel = ParallelModelDatasetCancelRequestModel_Success | ParallelModelDatasetCancelRequestModel_Error;
export interface ParallelModelDatasetCancelRequestModel_Success {
    start_time?: string;
    end_time?: string;
    elapsed_milliseconds?: number;
    job_id?: string;
    status?: string;
    topic?: string;
    subscription?: string;
}
export interface ParallelModelDatasetCancelRequestModel_Error {
    status_code?: number;
    ok?: boolean;
    error_code?: string | null;
    detail?: string;
    trace_id?: string | null;
}
export type ParallelModelModelSelectionCancelResponseModel = ParallelModelModelSelectionCancelResponseModel_Success | ParallelModelModelSelectionCancelResponseModel_Error;
export interface ParallelModelModelSelectionCancelResponseModel_Success {
    start_time?: string;
    end_time?: string;
    elapsed_milliseconds?: number;
    job_id?: string;
    status?: string;
    topic?: string;
    subscription?: string;
}
export interface ParallelModelModelSelectionCancelResponseModel_Error {
    status_code?: number;
    ok?: boolean;
    error_code?: string | null;
    detail?: string;
    trace_id?: string | null;
}
export type ParallelModelModelSelectionStatusResponseModel = ParallelModelModelSelectionStatusResponseModel_Success | ParallelModelModelSelectionStatusResponseModel_Error;
export interface ParallelModelModelSelectionStatusResponseModel_Success {
    start_time?: string;
    end_time?: string;
    elapsed_milliseconds?: number;
    job_id?: string;
    status?: string;
    topic?: string;
    subscription?: string;
    dead_letter_reason?: string | null;
    dead_letter_error_description?: string | null;
}
export interface ParallelModelModelSelectionStatusResponseModel_Error {
    status_code?: number;
    ok?: boolean;
    error_code?: string | null;
    detail?: string;
    trace_id?: string | null;
}
export interface ParallelModelModelSelectionExtractResponseModel {
    start_time?: string;
    end_time?: string;
    elapsed_milliseconds?: number;
    status?: string;
    model_id?: string;
    source_blob_id?: string;
    uploaded_blob_id?: string;
    filename?: string;
    source_path?: string;
    source_format?: string;
    size_bytes?: number;
    upload_status_code?: number;
}
export interface ParallelModelModelSelectionSendResponseModel {
    start_time?: string;
    end_time?: string;
    elapsed_milliseconds?: number;
    status?: string | null;
    job_id?: string;
    topic?: string | null;
    subscription?: string | null;
    send_request_model?: unknown | null;
}
export interface ParallelModelModelSelectionLogResponseModel {
    timestamp?: string;
    log?: unknown;
}
export interface ParallelModelModelSelectionResultResponseModel {
    jobId?: string;
    execution?: ParallelModelModelSelectionResultExecutionModel;
    algorithm_type?: string;
    stats?: ParallelModelModelSelectionResultStatsModel;
    effective_params?: ParallelModelModelSelectionResultEffectiveParamsModel;
    learned?: ParallelModelModelSelectionResultLearnedModel;
    warnings?: Array<unknown>;
    runtime?: ParallelModelModelSelectionResultRuntimeModel;
    artifact_format?: string;
    artifact_archive?: string;
    artifact_files?: Array<string>;
}
export interface ParallelModelModelSelectionResultExecutionModel {
    executionName?: string;
    jobName?: string;
    container?: ParallelModelModelSelectionResultContainerModel;
}
export interface ParallelModelModelSelectionResultContainerModel {
    hostname?: string;
    replicaName?: string;
    processId?: number;
}
export interface ParallelModelModelSelectionResultStatsModel {
    row_count?: number;
    column_count?: number;
    feature_count?: number;
    training_row_count?: number;
    test_row_count?: number;
    feature_columns?: Array<string>;
    target_columns?: Array<string>;
    file_format?: string;
    task_type?: string;
    metrics?: ParallelModelModelSelectionResultMetricsModel;
}
export interface ParallelModelModelSelectionResultMetricsModel {
    artifact_count?: number;
}
export interface ParallelModelModelSelectionResultEffectiveParamsModel {
    estimator?: ParallelModelModelSelectionResultEstimatorModel | null;
    cv?: number | null;
    n_jobs?: number | null;
    param_name?: string | null;
    param_range?: Array<number> | null;
    classifier?: boolean | null;
    method?: string | null;
    threshold?: number | null;
    response_method?: string | null;
    param_grid?: Record<string, unknown> | null;
    param_distributions?: Record<string, unknown> | null;
    n_iter?: number | null;
    random_state?: number | null;
    n_splits?: number | null;
    shuffle?: boolean | null;
    train_sizes?: Array<number> | null;
    p?: number | null;
    n_permutations?: number | null;
    n_repeats?: number | null;
    test_size?: number | null;
    stratify?: boolean | null;
    thresholds?: number | null;
    store_cv_results?: boolean | null;
}
export interface ParallelModelModelSelectionResultEstimatorModel {
    type?: string;
    params?: Record<string, unknown>;
}
export interface ParallelModelModelSelectionResultLearnedModel {
    estimator?: string | null;
    mean_validation_scores?: Array<number> | null;
    fold_count?: number | null;
    fold_sizes?: Array<ParallelModelModelSelectionResultFoldSizeModel> | null;
    fit_time?: number | null;
    score_time?: number | null;
    test_score?: number | null;
    prediction_count?: number | null;
    scores?: Array<number> | null;
    mean_score?: number | null;
    std_score?: number | null;
    threshold?: number | null;
    best_score?: number | null;
    best_index?: number | null;
    best_params?: Record<string, unknown> | null;
    best_estimator?: string | null;
    train_sizes?: Array<number> | null;
    candidate_count?: number | null;
    score?: number | null;
    p_value?: number | null;
}
export interface ParallelModelModelSelectionResultFoldSizeModel {
    train?: number;
    test?: number;
}
export interface ParallelModelModelSelectionResultRuntimeModel {
    captured_at_utc?: string;
    python?: ParallelModelModelSelectionResultPythonModel;
    packages?: Record<string, string>;
    environment?: ParallelModelModelSelectionResultEnvironmentModel;
}
export interface ParallelModelModelSelectionResultPythonModel {
    version?: string;
    implementation?: string;
}
export interface ParallelModelModelSelectionResultEnvironmentModel {
    os?: string;
    os_release?: string;
    architecture?: string;
    region?: string;
}
export interface GridSearchCVJobSendRequestModel {
    input: GridSearchCVJobSendRequestModel_GridSearchCVInputModel;
    output: ParallelModelModelSelectionOutputModel;
    request_timeout_seconds?: number;
}
export interface GridSearchCVJobSendRequestModel_GridSearchCVInputModel {
    input_blob_id: string;
    feature_columns: Array<string>;
    file_format: string;
    algorithm_type: string;
    algorithm_params: GridSearchCVJobSendRequestModel_GridSearchCVAlgorithmParamsModel;
    evaluation?: unknown | null;
    generate_graphs: boolean;
    target_column: string;
}
export interface GridSearchCVJobSendRequestModel_GridSearchCVAlgorithmParamsModel {
    estimator: GridSearchCVJobSendRequestModel_GridSearchCVAlgorithmParamsEstimatorModel;
    cv: number;
    n_jobs: number;
    param_grid: GridSearchCVJobSendRequestModel_GridSearchCVAlgorithmParamsParamGridModel;
}
export interface GridSearchCVJobSendRequestModel_GridSearchCVAlgorithmParamsEstimatorModel {
    type: string;
    params: GridSearchCVJobSendRequestModel_GridSearchCVAlgorithmParamsEstimatorModelParamsModel;
}
export interface GridSearchCVJobSendRequestModel_GridSearchCVAlgorithmParamsParamGridModel {
    C: Array<number>;
}
export interface GridSearchCVJobSendRequestModel_GridSearchCVAlgorithmParamsEstimatorModelParamsModel {
    max_iter: number;
}
export interface KFoldJobSendRequestModel {
    input: KFoldJobSendRequestModel_KFoldInputModel;
    output: ParallelModelModelSelectionOutputModel;
    request_timeout_seconds?: number;
}
export interface KFoldJobSendRequestModel_KFoldInputModel {
    input_blob_id: string;
    feature_columns: Array<string>;
    file_format: string;
    algorithm_type: string;
    algorithm_params: KFoldJobSendRequestModel_KFoldAlgorithmParamsModel;
    evaluation?: unknown | null;
    generate_graphs: boolean;
    target_column: string;
}
export interface KFoldJobSendRequestModel_KFoldAlgorithmParamsModel {
    n_splits: number;
    shuffle: boolean;
    random_state: number;
}
export interface ParameterGridJobSendRequestModel {
    input: ParameterGridJobSendRequestModel_ParameterGridInputModel;
    output: ParallelModelModelSelectionOutputModel;
    request_timeout_seconds?: number;
}
export interface ParameterGridJobSendRequestModel_ParameterGridInputModel {
    input_blob_id: string;
    feature_columns: Array<string>;
    file_format: string;
    algorithm_type: string;
    algorithm_params: ParameterGridJobSendRequestModel_ParameterGridAlgorithmParamsModel;
    evaluation?: unknown | null;
    generate_graphs: boolean;
    target_column?: unknown | null;
}
export interface ParameterGridJobSendRequestModel_ParameterGridAlgorithmParamsModel {
    param_grid: ParameterGridJobSendRequestModel_ParameterGridAlgorithmParamsParamGridModel;
}
export interface ParameterGridJobSendRequestModel_ParameterGridAlgorithmParamsParamGridModel {
    C: Array<number>;
}
export interface StratifiedShuffleSplitJobSendRequestModel {
    input: StratifiedShuffleSplitJobSendRequestModel_StratifiedShuffleSplitInputModel;
    output: ParallelModelModelSelectionOutputModel;
    request_timeout_seconds?: number;
}
export interface StratifiedShuffleSplitJobSendRequestModel_StratifiedShuffleSplitInputModel {
    input_blob_id: string;
    feature_columns: Array<string>;
    file_format: string;
    algorithm_type: string;
    algorithm_params: StratifiedShuffleSplitJobSendRequestModel_StratifiedShuffleSplitAlgorithmParamsModel;
    evaluation?: unknown | null;
    generate_graphs: boolean;
    target_column: string;
}
export interface StratifiedShuffleSplitJobSendRequestModel_StratifiedShuffleSplitAlgorithmParamsModel {
    n_splits: number;
    test_size: number;
    random_state: number;
}
export interface RepeatedKFoldJobSendRequestModel {
    input: RepeatedKFoldJobSendRequestModel_RepeatedKFoldInputModel;
    output: ParallelModelModelSelectionOutputModel;
    request_timeout_seconds?: number;
}
export interface RepeatedKFoldJobSendRequestModel_RepeatedKFoldInputModel {
    input_blob_id: string;
    feature_columns: Array<string>;
    file_format: string;
    algorithm_type: string;
    algorithm_params: RepeatedKFoldJobSendRequestModel_RepeatedKFoldAlgorithmParamsModel;
    evaluation?: unknown | null;
    generate_graphs: boolean;
    target_column: string;
}
export interface RepeatedKFoldJobSendRequestModel_RepeatedKFoldAlgorithmParamsModel {
    n_splits: number;
    n_repeats: number;
    random_state: number;
}
export interface ParallelModelModelSelectionOutputModel {
    name: string;
    description?: string | null;
    record_type?: string;
    access_tier?: string;
    tags?: Array<string>;
}
export interface TunedThresholdClassifierCVJobSendRequestModel {
    input: TunedThresholdClassifierCVJobSendRequestModel_TunedThresholdClassifierCVInputModel;
    output: ParallelModelModelSelectionOutputModel;
    request_timeout_seconds?: number;
}
export interface TunedThresholdClassifierCVJobSendRequestModel_TunedThresholdClassifierCVInputModel {
    input_blob_id: string;
    feature_columns: Array<string>;
    file_format: string;
    algorithm_type: string;
    algorithm_params: TunedThresholdClassifierCVJobSendRequestModel_TunedThresholdClassifierCVAlgorithmParamsModel;
    evaluation?: unknown | null;
    generate_graphs: boolean;
    target_column: string;
}
export interface TunedThresholdClassifierCVJobSendRequestModel_TunedThresholdClassifierCVAlgorithmParamsModel {
    estimator: TunedThresholdClassifierCVJobSendRequestModel_TunedThresholdClassifierCVAlgorithmParamsEstimatorModel;
    cv: number;
    n_jobs: number;
    thresholds: number;
    store_cv_results: boolean;
    response_method: string;
}
export interface TunedThresholdClassifierCVJobSendRequestModel_TunedThresholdClassifierCVAlgorithmParamsEstimatorModel {
    type: string;
    params: TunedThresholdClassifierCVJobSendRequestModel_TunedThresholdClassifierCVAlgorithmParamsEstimatorModelParamsModel;
}
export interface TunedThresholdClassifierCVJobSendRequestModel_TunedThresholdClassifierCVAlgorithmParamsEstimatorModelParamsModel {
    max_iter: number;
}
export type IParallelModelModelSelectionSendRequest = GridSearchCVJobSendRequestModel | KFoldJobSendRequestModel | ParameterGridJobSendRequestModel | StratifiedShuffleSplitJobSendRequestModel | RepeatedKFoldJobSendRequestModel | TunedThresholdClassifierCVJobSendRequestModel | LeaveOneOutJobSendRequestModel | LeavePOutJobSendRequestModel | HalvingRandomSearchCVJobSendRequestModel | CheckCvJobSendRequestModel | GroupKFoldJobSendRequestModel | TrainTestSplitJobSendRequestModel | PermutationTestScoreJobSendRequestModel | LeaveOneGroupOutJobSendRequestModel | ValidationCurveJobSendRequestModel | ParameterSamplerJobSendRequestModel | LeavePGroupsOutJobSendRequestModel | RandomizedSearchCVJobSendRequestModel | CrossValidateJobSendRequestModel | TimeSeriesSplitJobSendRequestModel | PredefinedSplitJobSendRequestModel | LearningCurveJobSendRequestModel | LearningCurveDisplayJobSendRequestModel | CrossValScoreJobSendRequestModel | ShuffleSplitJobSendRequestModel | GroupShuffleSplitJobSendRequestModel | HalvingGridSearchCVJobSendRequestModel | FixedThresholdClassifierJobSendRequestModel | StratifiedKFoldJobSendRequestModel | RepeatedStratifiedKFoldJobSendRequestModel | ValidationCurveDisplayJobSendRequestModel | StratifiedGroupKFoldJobSendRequestModel | CrossValPredictJobSendRequestModel;
export interface LeaveOneOutJobSendRequestModel {
    input: LeaveOneOutJobSendRequestModel_LeaveOneOutInputModel;
    output: ParallelModelModelSelectionOutputModel;
    request_timeout_seconds?: number;
}
export interface LeaveOneOutJobSendRequestModel_LeaveOneOutInputModel {
    input_blob_id: string;
    feature_columns: Array<string>;
    file_format: string;
    algorithm_type: string;
    algorithm_params: LeaveOneOutJobSendRequestModel_LeaveOneOutAlgorithmParamsModel;
    evaluation?: unknown | null;
    generate_graphs: boolean;
    target_column: string;
}
export interface LeaveOneOutJobSendRequestModel_LeaveOneOutAlgorithmParamsModel {
}
export interface LeavePOutJobSendRequestModel {
    input: LeavePOutJobSendRequestModel_LeavePOutInputModel;
    output: ParallelModelModelSelectionOutputModel;
    request_timeout_seconds?: number;
}
export interface LeavePOutJobSendRequestModel_LeavePOutInputModel {
    input_blob_id: string;
    feature_columns: Array<string>;
    file_format: string;
    algorithm_type: string;
    algorithm_params: LeavePOutJobSendRequestModel_LeavePOutAlgorithmParamsModel;
    evaluation?: unknown | null;
    generate_graphs: boolean;
    target_column: string;
}
export interface LeavePOutJobSendRequestModel_LeavePOutAlgorithmParamsModel {
    p: number;
}
export interface HalvingRandomSearchCVJobSendRequestModel {
    input: HalvingRandomSearchCVJobSendRequestModel_HalvingRandomSearchCVInputModel;
    output: ParallelModelModelSelectionOutputModel;
    request_timeout_seconds?: number;
}
export interface HalvingRandomSearchCVJobSendRequestModel_HalvingRandomSearchCVInputModel {
    input_blob_id: string;
    feature_columns: Array<string>;
    file_format: string;
    algorithm_type: string;
    algorithm_params: HalvingRandomSearchCVJobSendRequestModel_HalvingRandomSearchCVAlgorithmParamsModel;
    evaluation?: unknown | null;
    generate_graphs: boolean;
    target_column: string;
}
export interface HalvingRandomSearchCVJobSendRequestModel_HalvingRandomSearchCVAlgorithmParamsModel {
    estimator: HalvingRandomSearchCVJobSendRequestModel_HalvingRandomSearchCVAlgorithmParamsEstimatorModel;
    cv: number;
    n_jobs: number;
    param_distributions: HalvingRandomSearchCVJobSendRequestModel_HalvingRandomSearchCVAlgorithmParamsParamDistributionsModel;
    n_iter: number;
    random_state: number;
}
export interface HalvingRandomSearchCVJobSendRequestModel_HalvingRandomSearchCVAlgorithmParamsEstimatorModel {
    type: string;
    params: HalvingRandomSearchCVJobSendRequestModel_HalvingRandomSearchCVAlgorithmParamsEstimatorModelParamsModel;
}
export interface HalvingRandomSearchCVJobSendRequestModel_HalvingRandomSearchCVAlgorithmParamsParamDistributionsModel {
    C: Array<number>;
}
export interface HalvingRandomSearchCVJobSendRequestModel_HalvingRandomSearchCVAlgorithmParamsEstimatorModelParamsModel {
    max_iter: number;
}
export interface CheckCvJobSendRequestModel {
    input: CheckCvJobSendRequestModel_CheckCvInputModel;
    output: ParallelModelModelSelectionOutputModel;
    request_timeout_seconds?: number;
}
export interface CheckCvJobSendRequestModel_CheckCvInputModel {
    input_blob_id: string;
    feature_columns: Array<string>;
    file_format: string;
    algorithm_type: string;
    algorithm_params: CheckCvJobSendRequestModel_CheckCvAlgorithmParamsModel;
    evaluation?: unknown | null;
    generate_graphs: boolean;
    target_column: string;
}
export interface CheckCvJobSendRequestModel_CheckCvAlgorithmParamsModel {
    cv: number;
    classifier: boolean;
}
export interface GroupKFoldJobSendRequestModel {
    input: GroupKFoldJobSendRequestModel_GroupKFoldInputModel;
    output: ParallelModelModelSelectionOutputModel;
    request_timeout_seconds?: number;
}
export interface GroupKFoldJobSendRequestModel_GroupKFoldInputModel {
    input_blob_id: string;
    feature_columns: Array<string>;
    file_format: string;
    algorithm_type: string;
    algorithm_params: GroupKFoldJobSendRequestModel_GroupKFoldAlgorithmParamsModel;
    group_column: string;
    evaluation?: unknown | null;
    generate_graphs: boolean;
    target_column: string;
}
export interface GroupKFoldJobSendRequestModel_GroupKFoldAlgorithmParamsModel {
    n_splits: number;
}
export interface TrainTestSplitJobSendRequestModel {
    input: TrainTestSplitJobSendRequestModel_TrainTestSplitInputModel;
    output: ParallelModelModelSelectionOutputModel;
    request_timeout_seconds?: number;
}
export interface TrainTestSplitJobSendRequestModel_TrainTestSplitInputModel {
    input_blob_id: string;
    feature_columns: Array<string>;
    file_format: string;
    algorithm_type: string;
    algorithm_params: TrainTestSplitJobSendRequestModel_TrainTestSplitAlgorithmParamsModel;
    evaluation: TrainTestSplitJobSendRequestModel_TrainTestSplitInputEvaluationModel;
    generate_graphs: boolean;
    target_column: string;
}
export interface TrainTestSplitJobSendRequestModel_TrainTestSplitAlgorithmParamsModel {
    test_size: number;
    random_state: number;
    shuffle: boolean;
    stratify: boolean;
}
export interface TrainTestSplitJobSendRequestModel_TrainTestSplitInputEvaluationModel {
    test_size: number;
    random_state: number;
    shuffle: boolean;
    stratify: boolean;
}
export interface PermutationTestScoreJobSendRequestModel {
    input: PermutationTestScoreJobSendRequestModel_PermutationTestScoreInputModel;
    output: ParallelModelModelSelectionOutputModel;
    request_timeout_seconds?: number;
}
export interface PermutationTestScoreJobSendRequestModel_PermutationTestScoreInputModel {
    input_blob_id: string;
    feature_columns: Array<string>;
    file_format: string;
    algorithm_type: string;
    algorithm_params: PermutationTestScoreJobSendRequestModel_PermutationTestScoreAlgorithmParamsModel;
    evaluation?: unknown | null;
    generate_graphs: boolean;
    target_column: string;
}
export interface PermutationTestScoreJobSendRequestModel_PermutationTestScoreAlgorithmParamsModel {
    estimator: PermutationTestScoreJobSendRequestModel_PermutationTestScoreAlgorithmParamsEstimatorModel;
    cv: number;
    n_jobs: number;
    n_permutations: number;
    random_state: number;
}
export interface PermutationTestScoreJobSendRequestModel_PermutationTestScoreAlgorithmParamsEstimatorModel {
    type: string;
    params: PermutationTestScoreJobSendRequestModel_PermutationTestScoreAlgorithmParamsEstimatorModelParamsModel;
}
export interface PermutationTestScoreJobSendRequestModel_PermutationTestScoreAlgorithmParamsEstimatorModelParamsModel {
    max_iter: number;
}
export interface LeaveOneGroupOutJobSendRequestModel {
    input: LeaveOneGroupOutJobSendRequestModel_LeaveOneGroupOutInputModel;
    output: ParallelModelModelSelectionOutputModel;
    request_timeout_seconds?: number;
}
export interface LeaveOneGroupOutJobSendRequestModel_LeaveOneGroupOutInputModel {
    input_blob_id: string;
    feature_columns: Array<string>;
    file_format: string;
    algorithm_type: string;
    algorithm_params: LeaveOneGroupOutJobSendRequestModel_LeaveOneGroupOutAlgorithmParamsModel;
    group_column: string;
    evaluation?: unknown | null;
    generate_graphs: boolean;
    target_column: string;
}
export interface LeaveOneGroupOutJobSendRequestModel_LeaveOneGroupOutAlgorithmParamsModel {
}
export interface ValidationCurveJobSendRequestModel {
    input: ValidationCurveJobSendRequestModel_ValidationCurveInputModel;
    output: ParallelModelModelSelectionOutputModel;
    request_timeout_seconds?: number;
}
export interface ValidationCurveJobSendRequestModel_ValidationCurveInputModel {
    input_blob_id: string;
    feature_columns: Array<string>;
    file_format: string;
    algorithm_type: string;
    algorithm_params: ValidationCurveJobSendRequestModel_ValidationCurveAlgorithmParamsModel;
    evaluation?: unknown | null;
    generate_graphs: boolean;
    target_column: string;
}
export interface ValidationCurveJobSendRequestModel_ValidationCurveAlgorithmParamsModel {
    estimator: ValidationCurveJobSendRequestModel_ValidationCurveAlgorithmParamsEstimatorModel;
    cv: number;
    n_jobs: number;
    param_name: string;
    param_range: Array<number>;
}
export interface ValidationCurveJobSendRequestModel_ValidationCurveAlgorithmParamsEstimatorModel {
    type: string;
    params: ValidationCurveJobSendRequestModel_ValidationCurveAlgorithmParamsEstimatorModelParamsModel;
}
export interface ValidationCurveJobSendRequestModel_ValidationCurveAlgorithmParamsEstimatorModelParamsModel {
    max_iter: number;
}
export interface ParameterSamplerJobSendRequestModel {
    input: ParameterSamplerJobSendRequestModel_ParameterSamplerInputModel;
    output: ParallelModelModelSelectionOutputModel;
    request_timeout_seconds?: number;
}
export interface ParameterSamplerJobSendRequestModel_ParameterSamplerInputModel {
    input_blob_id: string;
    feature_columns: Array<string>;
    file_format: string;
    algorithm_type: string;
    algorithm_params: ParameterSamplerJobSendRequestModel_ParameterSamplerAlgorithmParamsModel;
    evaluation?: unknown | null;
    generate_graphs: boolean;
    target_column?: unknown | null;
}
export interface ParameterSamplerJobSendRequestModel_ParameterSamplerAlgorithmParamsModel {
    param_distributions: ParameterSamplerJobSendRequestModel_ParameterSamplerAlgorithmParamsParamDistributionsModel;
    n_iter: number;
    random_state: number;
}
export interface ParameterSamplerJobSendRequestModel_ParameterSamplerAlgorithmParamsParamDistributionsModel {
    C: Array<number>;
}
export interface LeavePGroupsOutJobSendRequestModel {
    input: LeavePGroupsOutJobSendRequestModel_LeavePGroupsOutInputModel;
    output: ParallelModelModelSelectionOutputModel;
    request_timeout_seconds?: number;
}
export interface LeavePGroupsOutJobSendRequestModel_LeavePGroupsOutInputModel {
    input_blob_id: string;
    feature_columns: Array<string>;
    file_format: string;
    algorithm_type: string;
    algorithm_params: LeavePGroupsOutJobSendRequestModel_LeavePGroupsOutAlgorithmParamsModel;
    group_column: string;
    evaluation?: unknown | null;
    generate_graphs: boolean;
    target_column: string;
}
export interface LeavePGroupsOutJobSendRequestModel_LeavePGroupsOutAlgorithmParamsModel {
    n_groups: number;
}
export interface RandomizedSearchCVJobSendRequestModel {
    input: RandomizedSearchCVJobSendRequestModel_RandomizedSearchCVInputModel;
    output: ParallelModelModelSelectionOutputModel;
    request_timeout_seconds?: number;
}
export interface RandomizedSearchCVJobSendRequestModel_RandomizedSearchCVInputModel {
    input_blob_id: string;
    feature_columns: Array<string>;
    file_format: string;
    algorithm_type: string;
    algorithm_params: RandomizedSearchCVJobSendRequestModel_RandomizedSearchCVAlgorithmParamsModel;
    evaluation?: unknown | null;
    generate_graphs: boolean;
    target_column: string;
}
export interface RandomizedSearchCVJobSendRequestModel_RandomizedSearchCVAlgorithmParamsModel {
    estimator: RandomizedSearchCVJobSendRequestModel_RandomizedSearchCVAlgorithmParamsEstimatorModel;
    cv: number;
    n_jobs: number;
    param_distributions: RandomizedSearchCVJobSendRequestModel_RandomizedSearchCVAlgorithmParamsParamDistributionsModel;
    n_iter: number;
    random_state: number;
}
export interface RandomizedSearchCVJobSendRequestModel_RandomizedSearchCVAlgorithmParamsEstimatorModel {
    type: string;
    params: RandomizedSearchCVJobSendRequestModel_RandomizedSearchCVAlgorithmParamsEstimatorModelParamsModel;
}
export interface RandomizedSearchCVJobSendRequestModel_RandomizedSearchCVAlgorithmParamsParamDistributionsModel {
    C: Array<number>;
}
export interface RandomizedSearchCVJobSendRequestModel_RandomizedSearchCVAlgorithmParamsEstimatorModelParamsModel {
    max_iter: number;
}
export interface CrossValidateJobSendRequestModel {
    input: CrossValidateJobSendRequestModel_CrossValidateInputModel;
    output: ParallelModelModelSelectionOutputModel;
    request_timeout_seconds?: number;
}
export interface CrossValidateJobSendRequestModel_CrossValidateInputModel {
    input_blob_id: string;
    feature_columns: Array<string>;
    file_format: string;
    algorithm_type: string;
    algorithm_params: CrossValidateJobSendRequestModel_CrossValidateAlgorithmParamsModel;
    evaluation?: unknown | null;
    generate_graphs: boolean;
    target_column: string;
}
export interface CrossValidateJobSendRequestModel_CrossValidateAlgorithmParamsModel {
    estimator: CrossValidateJobSendRequestModel_CrossValidateAlgorithmParamsEstimatorModel;
    cv: number;
    n_jobs: number;
}
export interface CrossValidateJobSendRequestModel_CrossValidateAlgorithmParamsEstimatorModel {
    type: string;
    params: CrossValidateJobSendRequestModel_CrossValidateAlgorithmParamsEstimatorModelParamsModel;
}
export interface CrossValidateJobSendRequestModel_CrossValidateAlgorithmParamsEstimatorModelParamsModel {
    max_iter: number;
}
export interface TimeSeriesSplitJobSendRequestModel {
    input: TimeSeriesSplitJobSendRequestModel_TimeSeriesSplitInputModel;
    output: ParallelModelModelSelectionOutputModel;
    request_timeout_seconds?: number;
}
export interface TimeSeriesSplitJobSendRequestModel_TimeSeriesSplitInputModel {
    input_blob_id: string;
    feature_columns: Array<string>;
    file_format: string;
    algorithm_type: string;
    algorithm_params: TimeSeriesSplitJobSendRequestModel_TimeSeriesSplitAlgorithmParamsModel;
    evaluation?: unknown | null;
    generate_graphs: boolean;
    target_column: string;
}
export interface TimeSeriesSplitJobSendRequestModel_TimeSeriesSplitAlgorithmParamsModel {
    n_splits: number;
}
export interface PredefinedSplitJobSendRequestModel {
    input: PredefinedSplitJobSendRequestModel_PredefinedSplitInputModel;
    output: ParallelModelModelSelectionOutputModel;
    request_timeout_seconds?: number;
}
export interface PredefinedSplitJobSendRequestModel_PredefinedSplitInputModel {
    input_blob_id: string;
    feature_columns: Array<string>;
    file_format: string;
    algorithm_type: string;
    algorithm_params: PredefinedSplitJobSendRequestModel_PredefinedSplitAlgorithmParamsModel;
    fold_column: string;
    evaluation?: unknown | null;
    generate_graphs: boolean;
    target_column: string;
}
export interface PredefinedSplitJobSendRequestModel_PredefinedSplitAlgorithmParamsModel {
}
export interface LearningCurveJobSendRequestModel {
    input: LearningCurveJobSendRequestModel_LearningCurveInputModel;
    output: ParallelModelModelSelectionOutputModel;
    request_timeout_seconds?: number;
}
export interface LearningCurveJobSendRequestModel_LearningCurveInputModel {
    input_blob_id: string;
    feature_columns: Array<string>;
    file_format: string;
    algorithm_type: string;
    algorithm_params: LearningCurveJobSendRequestModel_LearningCurveAlgorithmParamsModel;
    evaluation?: unknown | null;
    generate_graphs: boolean;
    target_column: string;
}
export interface LearningCurveJobSendRequestModel_LearningCurveAlgorithmParamsModel {
    estimator: LearningCurveJobSendRequestModel_LearningCurveAlgorithmParamsEstimatorModel;
    cv: number;
    n_jobs: number;
    train_sizes: Array<number>;
    shuffle: boolean;
    random_state: number;
}
export interface LearningCurveJobSendRequestModel_LearningCurveAlgorithmParamsEstimatorModel {
    type: string;
    params: LearningCurveJobSendRequestModel_LearningCurveAlgorithmParamsEstimatorModelParamsModel;
}
export interface LearningCurveJobSendRequestModel_LearningCurveAlgorithmParamsEstimatorModelParamsModel {
    max_iter: number;
}
export interface LearningCurveDisplayJobSendRequestModel {
    input: LearningCurveDisplayJobSendRequestModel_LearningCurveDisplayInputModel;
    output: ParallelModelModelSelectionOutputModel;
    request_timeout_seconds?: number;
}
export interface LearningCurveDisplayJobSendRequestModel_LearningCurveDisplayInputModel {
    input_blob_id: string;
    feature_columns: Array<string>;
    file_format: string;
    algorithm_type: string;
    algorithm_params: LearningCurveDisplayJobSendRequestModel_LearningCurveDisplayAlgorithmParamsModel;
    evaluation?: unknown | null;
    generate_graphs: boolean;
    target_column: string;
}
export interface LearningCurveDisplayJobSendRequestModel_LearningCurveDisplayAlgorithmParamsModel {
    estimator: LearningCurveDisplayJobSendRequestModel_LearningCurveDisplayAlgorithmParamsEstimatorModel;
    cv: number;
    n_jobs: number;
    train_sizes: Array<number>;
    shuffle: boolean;
    random_state: number;
}
export interface LearningCurveDisplayJobSendRequestModel_LearningCurveDisplayAlgorithmParamsEstimatorModel {
    type: string;
    params: LearningCurveDisplayJobSendRequestModel_LearningCurveDisplayAlgorithmParamsEstimatorModelParamsModel;
}
export interface LearningCurveDisplayJobSendRequestModel_LearningCurveDisplayAlgorithmParamsEstimatorModelParamsModel {
    max_iter: number;
}
export interface CrossValScoreJobSendRequestModel {
    input: CrossValScoreJobSendRequestModel_CrossValScoreInputModel;
    output: ParallelModelModelSelectionOutputModel;
    request_timeout_seconds?: number;
}
export interface CrossValScoreJobSendRequestModel_CrossValScoreInputModel {
    input_blob_id: string;
    feature_columns: Array<string>;
    file_format: string;
    algorithm_type: string;
    algorithm_params: CrossValScoreJobSendRequestModel_CrossValScoreAlgorithmParamsModel;
    evaluation?: unknown | null;
    generate_graphs: boolean;
    target_column: string;
}
export interface CrossValScoreJobSendRequestModel_CrossValScoreAlgorithmParamsModel {
    estimator: CrossValScoreJobSendRequestModel_CrossValScoreAlgorithmParamsEstimatorModel;
    cv: number;
    n_jobs: number;
}
export interface CrossValScoreJobSendRequestModel_CrossValScoreAlgorithmParamsEstimatorModel {
    type: string;
    params: CrossValScoreJobSendRequestModel_CrossValScoreAlgorithmParamsEstimatorModelParamsModel;
}
export interface CrossValScoreJobSendRequestModel_CrossValScoreAlgorithmParamsEstimatorModelParamsModel {
    max_iter: number;
}
export interface ShuffleSplitJobSendRequestModel {
    input: ShuffleSplitJobSendRequestModel_ShuffleSplitInputModel;
    output: ParallelModelModelSelectionOutputModel;
    request_timeout_seconds?: number;
}
export interface ShuffleSplitJobSendRequestModel_ShuffleSplitInputModel {
    input_blob_id: string;
    feature_columns: Array<string>;
    file_format: string;
    algorithm_type: string;
    algorithm_params: ShuffleSplitJobSendRequestModel_ShuffleSplitAlgorithmParamsModel;
    evaluation?: unknown | null;
    generate_graphs: boolean;
    target_column: string;
}
export interface ShuffleSplitJobSendRequestModel_ShuffleSplitAlgorithmParamsModel {
    n_splits: number;
    test_size: number;
    random_state: number;
}
export interface GroupShuffleSplitJobSendRequestModel {
    input: GroupShuffleSplitJobSendRequestModel_GroupShuffleSplitInputModel;
    output: ParallelModelModelSelectionOutputModel;
    request_timeout_seconds?: number;
}
export interface GroupShuffleSplitJobSendRequestModel_GroupShuffleSplitInputModel {
    input_blob_id: string;
    feature_columns: Array<string>;
    file_format: string;
    algorithm_type: string;
    algorithm_params: GroupShuffleSplitJobSendRequestModel_GroupShuffleSplitAlgorithmParamsModel;
    group_column: string;
    evaluation?: unknown | null;
    generate_graphs: boolean;
    target_column: string;
}
export interface GroupShuffleSplitJobSendRequestModel_GroupShuffleSplitAlgorithmParamsModel {
    n_splits: number;
    test_size: number;
    random_state: number;
}
export interface HalvingGridSearchCVJobSendRequestModel {
    input: HalvingGridSearchCVJobSendRequestModel_HalvingGridSearchCVInputModel;
    output: ParallelModelModelSelectionOutputModel;
    request_timeout_seconds?: number;
}
export interface HalvingGridSearchCVJobSendRequestModel_HalvingGridSearchCVInputModel {
    input_blob_id: string;
    feature_columns: Array<string>;
    file_format: string;
    algorithm_type: string;
    algorithm_params: HalvingGridSearchCVJobSendRequestModel_HalvingGridSearchCVAlgorithmParamsModel;
    evaluation?: unknown | null;
    generate_graphs: boolean;
    target_column: string;
}
export interface HalvingGridSearchCVJobSendRequestModel_HalvingGridSearchCVAlgorithmParamsModel {
    estimator: HalvingGridSearchCVJobSendRequestModel_HalvingGridSearchCVAlgorithmParamsEstimatorModel;
    cv: number;
    n_jobs: number;
    param_grid: HalvingGridSearchCVJobSendRequestModel_HalvingGridSearchCVAlgorithmParamsParamGridModel;
}
export interface HalvingGridSearchCVJobSendRequestModel_HalvingGridSearchCVAlgorithmParamsEstimatorModel {
    type: string;
    params: HalvingGridSearchCVJobSendRequestModel_HalvingGridSearchCVAlgorithmParamsEstimatorModelParamsModel;
}
export interface HalvingGridSearchCVJobSendRequestModel_HalvingGridSearchCVAlgorithmParamsParamGridModel {
    C: Array<number>;
}
export interface HalvingGridSearchCVJobSendRequestModel_HalvingGridSearchCVAlgorithmParamsEstimatorModelParamsModel {
    max_iter: number;
}
export interface FixedThresholdClassifierJobSendRequestModel {
    input: FixedThresholdClassifierJobSendRequestModel_FixedThresholdClassifierInputModel;
    output: ParallelModelModelSelectionOutputModel;
    request_timeout_seconds?: number;
}
export interface FixedThresholdClassifierJobSendRequestModel_FixedThresholdClassifierInputModel {
    input_blob_id: string;
    feature_columns: Array<string>;
    file_format: string;
    algorithm_type: string;
    algorithm_params: FixedThresholdClassifierJobSendRequestModel_FixedThresholdClassifierAlgorithmParamsModel;
    evaluation?: unknown | null;
    generate_graphs: boolean;
    target_column: string;
}
export interface FixedThresholdClassifierJobSendRequestModel_FixedThresholdClassifierAlgorithmParamsModel {
    estimator: FixedThresholdClassifierJobSendRequestModel_FixedThresholdClassifierAlgorithmParamsEstimatorModel;
    cv: number;
    n_jobs: number;
    threshold: number;
    response_method: string;
}
export interface FixedThresholdClassifierJobSendRequestModel_FixedThresholdClassifierAlgorithmParamsEstimatorModel {
    type: string;
    params: FixedThresholdClassifierJobSendRequestModel_FixedThresholdClassifierAlgorithmParamsEstimatorModelParamsModel;
}
export interface FixedThresholdClassifierJobSendRequestModel_FixedThresholdClassifierAlgorithmParamsEstimatorModelParamsModel {
    max_iter: number;
}
export interface StratifiedKFoldJobSendRequestModel {
    input: StratifiedKFoldJobSendRequestModel_StratifiedKFoldInputModel;
    output: ParallelModelModelSelectionOutputModel;
    request_timeout_seconds?: number;
}
export interface StratifiedKFoldJobSendRequestModel_StratifiedKFoldInputModel {
    input_blob_id: string;
    feature_columns: Array<string>;
    file_format: string;
    algorithm_type: string;
    algorithm_params: StratifiedKFoldJobSendRequestModel_StratifiedKFoldAlgorithmParamsModel;
    evaluation?: unknown | null;
    generate_graphs: boolean;
    target_column: string;
}
export interface StratifiedKFoldJobSendRequestModel_StratifiedKFoldAlgorithmParamsModel {
    n_splits: number;
    shuffle: boolean;
    random_state: number;
}
export interface RepeatedStratifiedKFoldJobSendRequestModel {
    input: RepeatedStratifiedKFoldJobSendRequestModel_RepeatedStratifiedKFoldInputModel;
    output: ParallelModelModelSelectionOutputModel;
    request_timeout_seconds?: number;
}
export interface RepeatedStratifiedKFoldJobSendRequestModel_RepeatedStratifiedKFoldInputModel {
    input_blob_id: string;
    feature_columns: Array<string>;
    file_format: string;
    algorithm_type: string;
    algorithm_params: RepeatedStratifiedKFoldJobSendRequestModel_RepeatedStratifiedKFoldAlgorithmParamsModel;
    evaluation?: unknown | null;
    generate_graphs: boolean;
    target_column: string;
}
export interface RepeatedStratifiedKFoldJobSendRequestModel_RepeatedStratifiedKFoldAlgorithmParamsModel {
    n_splits: number;
    n_repeats: number;
    random_state: number;
}
export interface ValidationCurveDisplayJobSendRequestModel {
    input: ValidationCurveDisplayJobSendRequestModel_ValidationCurveDisplayInputModel;
    output: ParallelModelModelSelectionOutputModel;
    request_timeout_seconds?: number;
}
export interface ValidationCurveDisplayJobSendRequestModel_ValidationCurveDisplayInputModel {
    input_blob_id: string;
    feature_columns: Array<string>;
    file_format: string;
    algorithm_type: string;
    algorithm_params: ValidationCurveDisplayJobSendRequestModel_ValidationCurveDisplayAlgorithmParamsModel;
    evaluation?: unknown | null;
    generate_graphs: boolean;
    target_column: string;
}
export interface ValidationCurveDisplayJobSendRequestModel_ValidationCurveDisplayAlgorithmParamsModel {
    estimator: ValidationCurveDisplayJobSendRequestModel_ValidationCurveDisplayAlgorithmParamsEstimatorModel;
    cv: number;
    n_jobs: number;
    param_name: string;
    param_range: Array<number>;
}
export interface ValidationCurveDisplayJobSendRequestModel_ValidationCurveDisplayAlgorithmParamsEstimatorModel {
    type: string;
    params: ValidationCurveDisplayJobSendRequestModel_ValidationCurveDisplayAlgorithmParamsEstimatorModelParamsModel;
}
export interface ValidationCurveDisplayJobSendRequestModel_ValidationCurveDisplayAlgorithmParamsEstimatorModelParamsModel {
    max_iter: number;
}
export interface StratifiedGroupKFoldJobSendRequestModel {
    input: StratifiedGroupKFoldJobSendRequestModel_StratifiedGroupKFoldInputModel;
    output: ParallelModelModelSelectionOutputModel;
    request_timeout_seconds?: number;
}
export interface StratifiedGroupKFoldJobSendRequestModel_StratifiedGroupKFoldInputModel {
    input_blob_id: string;
    feature_columns: Array<string>;
    file_format: string;
    algorithm_type: string;
    algorithm_params: StratifiedGroupKFoldJobSendRequestModel_StratifiedGroupKFoldAlgorithmParamsModel;
    group_column: string;
    evaluation?: unknown | null;
    generate_graphs: boolean;
    target_column: string;
}
export interface StratifiedGroupKFoldJobSendRequestModel_StratifiedGroupKFoldAlgorithmParamsModel {
    n_splits: number;
    shuffle: boolean;
    random_state: number;
}
export interface CrossValPredictJobSendRequestModel {
    input: CrossValPredictJobSendRequestModel_CrossValPredictInputModel;
    output: ParallelModelModelSelectionOutputModel;
    request_timeout_seconds?: number;
}
export interface CrossValPredictJobSendRequestModel_CrossValPredictInputModel {
    input_blob_id: string;
    feature_columns: Array<string>;
    file_format: string;
    algorithm_type: string;
    algorithm_params: CrossValPredictJobSendRequestModel_CrossValPredictAlgorithmParamsModel;
    evaluation?: unknown | null;
    generate_graphs: boolean;
    target_column: string;
}
export interface CrossValPredictJobSendRequestModel_CrossValPredictAlgorithmParamsModel {
    estimator: CrossValPredictJobSendRequestModel_CrossValPredictAlgorithmParamsEstimatorModel;
    cv: number;
    n_jobs: number;
    method: string;
}
export interface CrossValPredictJobSendRequestModel_CrossValPredictAlgorithmParamsEstimatorModel {
    type: string;
    params: CrossValPredictJobSendRequestModel_CrossValPredictAlgorithmParamsEstimatorModelParamsModel;
}
export interface CrossValPredictJobSendRequestModel_CrossValPredictAlgorithmParamsEstimatorModelParamsModel {
    max_iter: number;
}
export interface LinearSVCJobSendRequestModel {
    input: LinearSVCJobSendRequestModel_LinearSVCInputModel;
    output: ParallelModelSvmOutputModel;
    request_timeout_seconds?: number;
}
export interface LinearSVCJobSendRequestModel_LinearSVCInputModel {
    train_blob_id: string;
    test_blob_id: string;
    classifier_type: string;
    classifier_params: unknown;
    feature_columns: Array<string>;
    file_format: string;
    target_column: string;
    generate_graphs: boolean;
}
export interface NuSVRJobSendRequestModel {
    input: NuSVRJobSendRequestModel_NuSVRInputModel;
    output: ParallelModelSvmOutputModel;
    request_timeout_seconds?: number;
}
export interface NuSVRJobSendRequestModel_NuSVRInputModel {
    train_blob_id: string;
    test_blob_id: string;
    classifier_type: string;
    classifier_params: unknown;
    feature_columns: Array<string>;
    file_format: string;
    target_column: string;
    generate_graphs: boolean;
}
export interface OneClassSVMJobSendRequestModel {
    input: OneClassSVMJobSendRequestModel_OneClassSVMInputModel;
    output: ParallelModelSvmOutputModel;
    request_timeout_seconds?: number;
}
export interface OneClassSVMJobSendRequestModel_OneClassSVMInputModel {
    train_blob_id: string;
    test_blob_id: string;
    classifier_type: string;
    classifier_params: unknown;
    feature_columns: Array<string>;
    file_format: string;
    target_column?: string | null;
    generate_graphs: boolean;
}
export interface ParallelModelSvmOutputModel {
    name: string;
    description?: string | null;
    record_type?: string;
    access_tier?: string;
    tags?: Array<string>;
    artifact_contract_version?: string;
}
export interface LinearSVRJobSendRequestModel {
    input: LinearSVRJobSendRequestModel_LinearSVRInputModel;
    output: ParallelModelSvmOutputModel;
    request_timeout_seconds?: number;
}
export interface LinearSVRJobSendRequestModel_LinearSVRInputModel {
    train_blob_id: string;
    test_blob_id: string;
    classifier_type: string;
    classifier_params: unknown;
    feature_columns: Array<string>;
    file_format: string;
    target_column: string;
    generate_graphs: boolean;
}
export type IParallelModelSvmSendRequest = LinearSVCJobSendRequestModel | NuSVRJobSendRequestModel | OneClassSVMJobSendRequestModel | LinearSVRJobSendRequestModel | SVRJobSendRequestModel | SVCJobSendRequestModel | NuSVCJobSendRequestModel | L1MinCJobSendRequestModel;
export interface SVRJobSendRequestModel {
    input: SVRJobSendRequestModel_SVRInputModel;
    output: ParallelModelSvmOutputModel;
    request_timeout_seconds?: number;
}
export interface SVRJobSendRequestModel_SVRInputModel {
    train_blob_id: string;
    test_blob_id: string;
    classifier_type: string;
    classifier_params: unknown;
    feature_columns: Array<string>;
    file_format: string;
    target_column: string;
    generate_graphs: boolean;
}
export interface SVCJobSendRequestModel {
    input: SVCJobSendRequestModel_SVCInputModel;
    output: ParallelModelSvmOutputModel;
    request_timeout_seconds?: number;
}
export interface SVCJobSendRequestModel_SVCInputModel {
    train_blob_id: string;
    test_blob_id: string;
    classifier_type: string;
    classifier_params: unknown;
    feature_columns: Array<string>;
    file_format: string;
    target_column: string;
    generate_graphs: boolean;
}
export interface NuSVCJobSendRequestModel {
    input: NuSVCJobSendRequestModel_NuSVCInputModel;
    output: ParallelModelSvmOutputModel;
    request_timeout_seconds?: number;
}
export interface NuSVCJobSendRequestModel_NuSVCInputModel {
    train_blob_id: string;
    test_blob_id: string;
    classifier_type: string;
    classifier_params: unknown;
    feature_columns: Array<string>;
    file_format: string;
    target_column: string;
    generate_graphs: boolean;
}
export interface L1MinCJobSendRequestModel {
    input: L1MinCJobSendRequestModel_L1MinCInputModel;
    output: ParallelModelSvmOutputModel;
    request_timeout_seconds?: number;
}
export interface L1MinCJobSendRequestModel_L1MinCInputModel {
    train_blob_id: string;
    test_blob_id: string;
    classifier_type: string;
    classifier_params: unknown;
    feature_columns: Array<string>;
    file_format: string;
    target_column: string;
    generate_graphs: boolean;
}
export type ParallelModelPreprocessingStatusResponseModel = ParallelModelPreprocessingStatusResponseModel_Success | ParallelModelPreprocessingStatusResponseModel_Error;
export interface ParallelModelPreprocessingStatusResponseModel_Success {
    start_time?: string;
    end_time?: string;
    elapsed_milliseconds?: number;
    job_id?: string;
    status?: string;
    topic?: string;
    subscription?: string;
    dead_letter_reason?: string | null;
    dead_letter_error_description?: string | null;
}
export interface ParallelModelPreprocessingStatusResponseModel_Error {
    status_code?: number;
    ok?: boolean;
    error_code?: string | null;
    detail?: string;
    trace_id?: string | null;
}
export type ParallelModelPreprocessingCancelResponseModel = ParallelModelPreprocessingCancelResponseModel_Success | ParallelModelPreprocessingCancelResponseModel_Error;
export interface ParallelModelPreprocessingCancelResponseModel_Success {
    start_time?: string;
    end_time?: string;
    elapsed_milliseconds?: number;
    job_id?: string;
    status?: string;
    topic?: string;
    subscription?: string;
}
export interface ParallelModelPreprocessingCancelResponseModel_Error {
    status_code?: number;
    ok?: boolean;
    error_code?: string | null;
    detail?: string;
    trace_id?: string | null;
}
export interface ParallelModelPreprocessingExtractResponseModel {
    start_time?: string;
    end_time?: string;
    elapsed_milliseconds?: number;
    status?: string;
    model_id?: string;
    source_blob_id?: string;
    uploaded_blob_id?: string;
    filename?: string;
    source_path?: string;
    source_format?: string;
    size_bytes?: number;
    upload_status_code?: number;
}
export interface ParallelModelPreprocessingResultResponseModel {
    properties?: Record<string, unknown>;
}
export interface ParallelModelPreprocessingLogResponseModel {
    timestamp?: string;
    log?: unknown;
}
export interface ParallelModelPreprocessingSendResponseModel {
    start_time?: string;
    end_time?: string;
    elapsed_milliseconds?: number;
    status?: string | null;
    job_id?: string;
    topic?: string | null;
    subscription?: string | null;
    send_request_model?: unknown | null;
}
export interface NormalizeJobSendRequestModel {
    input: NormalizeJobSendRequestModel_NormalizeInputModel;
    output: ParallelModelPreprocessingOutputModel;
    request_timeout_seconds?: number;
}
export interface NormalizeJobSendRequestModel_NormalizeInputModel {
    input_blob_id: string;
    preprocessor_type: string;
    preprocessor_params: NormalizeJobSendRequestModel_NormalizeParams;
    feature_columns: Array<string>;
    file_format: string;
    target_column?: string | null;
    keep_other_columns: boolean;
    generate_graphs: boolean;
}
export interface NormalizeJobSendRequestModel_NormalizeParams {
    return_norm: boolean;
}
export interface QuantileTransformerJobSendRequestModel {
    input: QuantileTransformerJobSendRequestModel_QuantileTransformerInputModel;
    output: ParallelModelPreprocessingOutputModel;
    request_timeout_seconds?: number;
}
export interface QuantileTransformerJobSendRequestModel_QuantileTransformerInputModel {
    input_blob_id: string;
    preprocessor_type: string;
    preprocessor_params: QuantileTransformerJobSendRequestModel_QuantileTransformerParams;
    feature_columns: Array<string>;
    file_format: string;
    target_column?: string | null;
    keep_other_columns: boolean;
    generate_graphs: boolean;
}
export interface QuantileTransformerJobSendRequestModel_QuantileTransformerParams {
    n_quantiles: number;
    random_state?: number | null;
}
export interface LabelBinarizeJobSendRequestModel {
    input: LabelBinarizeJobSendRequestModel_LabelBinarizeInputModel;
    output: ParallelModelPreprocessingOutputModel;
    request_timeout_seconds?: number;
}
export interface LabelBinarizeJobSendRequestModel_LabelBinarizeInputModel {
    input_blob_id: string;
    preprocessor_type: string;
    preprocessor_params: LabelBinarizeJobSendRequestModel_LabelBinarizeParams;
    feature_columns: Array<string>;
    file_format: string;
    target_column: string;
    keep_other_columns: boolean;
    generate_graphs: boolean;
}
export interface LabelBinarizeJobSendRequestModel_LabelBinarizeParams {
    classes: Array<number>;
}
export type IParallelModelPreprocessingSendRequest = NormalizeJobSendRequestModel | QuantileTransformerJobSendRequestModel | LabelBinarizeJobSendRequestModel | OneHotEncoderJobSendRequestModel | FunctionTransformerJobSendRequestModel | StandardScalerJobSendRequestModel | KBinsDiscretizerJobSendRequestModel;
export interface OneHotEncoderJobSendRequestModel {
    input: OneHotEncoderJobSendRequestModel_OneHotEncoderInputModel;
    output: ParallelModelPreprocessingOutputModel;
    request_timeout_seconds?: number;
}
export interface OneHotEncoderJobSendRequestModel_OneHotEncoderInputModel {
    input_blob_id: string;
    preprocessor_type: string;
    preprocessor_params: OneHotEncoderJobSendRequestModel_OneHotEncoderParams;
    feature_columns: Array<string>;
    file_format: string;
    target_column?: string | null;
    keep_other_columns: boolean;
    generate_graphs: boolean;
}
export interface OneHotEncoderJobSendRequestModel_OneHotEncoderParams {
    handle_unknown: string;
}
export interface FunctionTransformerJobSendRequestModel {
    input: FunctionTransformerJobSendRequestModel_FunctionTransformerInputModel;
    output: ParallelModelPreprocessingOutputModel;
    request_timeout_seconds?: number;
}
export interface FunctionTransformerJobSendRequestModel_FunctionTransformerInputModel {
    input_blob_id: string;
    preprocessor_type: string;
    preprocessor_params: FunctionTransformerJobSendRequestModel_FunctionTransformerParams;
    feature_columns: Array<string>;
    file_format: string;
    target_column?: string | null;
    keep_other_columns: boolean;
    generate_graphs: boolean;
}
export interface FunctionTransformerJobSendRequestModel_FunctionTransformerParams {
    func?: string | null;
    inverse_func?: string | null;
}
export interface StandardScalerJobSendRequestModel {
    input: StandardScalerJobSendRequestModel_StandardScalerInputModel;
    output: ParallelModelPreprocessingOutputModel;
    request_timeout_seconds?: number;
}
export interface StandardScalerJobSendRequestModel_StandardScalerInputModel {
    input_blob_id: string;
    preprocessor_type: string;
    preprocessor_params: StandardScalerJobSendRequestModel_StandardScalerParams;
    feature_columns: Array<string>;
    file_format: string;
    target_column?: string | null;
    keep_other_columns: boolean;
    generate_graphs: boolean;
}
export interface StandardScalerJobSendRequestModel_StandardScalerParams {
}
export interface ParallelModelPreprocessingOutputModel {
    name: string;
    description?: string | null;
    record_type?: string;
    access_tier?: string;
    tags?: Array<string>;
}
export interface KBinsDiscretizerJobSendRequestModel {
    input: KBinsDiscretizerJobSendRequestModel_KBinsDiscretizerInputModel;
    output: ParallelModelPreprocessingOutputModel;
    request_timeout_seconds?: number;
}
export interface KBinsDiscretizerJobSendRequestModel_KBinsDiscretizerInputModel {
    input_blob_id: string;
    preprocessor_type: string;
    preprocessor_params: KBinsDiscretizerJobSendRequestModel_KBinsDiscretizerParams;
    feature_columns: Array<string>;
    file_format: string;
    target_column?: string | null;
    keep_other_columns: boolean;
    generate_graphs: boolean;
}
export interface KBinsDiscretizerJobSendRequestModel_KBinsDiscretizerParams {
    n_bins: number;
    random_state?: number | null;
}
export interface MeanShiftJobSendRequestModel {
    input: MeanShiftJobSendRequestModel_MeanShiftInputModel;
    output: ParallelModelClusterOutputModel;
    request_timeout_seconds?: number;
}
export interface MeanShiftJobSendRequestModel_MeanShiftInputModel {
    train_blob_id: string;
    test_blob_id: string;
    classifier_type: "MeanShift";
    classifier_params: MeanShiftJobSendRequestModel_MeanShiftClassifierParamsModel;
    text_column: string;
    file_format: string;
    vectorizer_params: MeanShiftJobSendRequestModel_MeanShiftVectorizerParamsModel;
    svd_components: number;
    generate_graphs: boolean;
}
export interface MeanShiftJobSendRequestModel_MeanShiftClassifierParamsModel {
    bandwidth: number;
    cluster_all: boolean;
}
export interface MeanShiftJobSendRequestModel_MeanShiftVectorizerParamsModel {
    ngram_range: Array<number>;
    min_df: number;
    max_features: number;
}
export interface OPTICSJobSendRequestModel {
    input: OPTICSJobSendRequestModel_OPTICSInputModel;
    output: ParallelModelClusterOutputModel;
    request_timeout_seconds?: number;
}
export interface OPTICSJobSendRequestModel_OPTICSInputModel {
    train_blob_id: string;
    classifier_type: "OPTICS";
    classifier_params: OPTICSJobSendRequestModel_OPTICSClassifierParamsModel;
    text_column: string;
    file_format: string;
    vectorizer_params: OPTICSJobSendRequestModel_OPTICSVectorizerParamsModel;
    svd_components: number;
    generate_graphs: boolean;
}
export interface OPTICSJobSendRequestModel_OPTICSClassifierParamsModel {
    min_samples: number;
    min_cluster_size: number;
    xi: number;
}
export interface OPTICSJobSendRequestModel_OPTICSVectorizerParamsModel {
    ngram_range: Array<number>;
    min_df: number;
    max_features: number;
}
export interface SpectralClusteringJobSendRequestModel {
    input: SpectralClusteringJobSendRequestModel_SpectralClusteringInputModel;
    output: ParallelModelClusterOutputModel;
    request_timeout_seconds?: number;
}
export interface SpectralClusteringJobSendRequestModel_SpectralClusteringInputModel {
    train_blob_id: string;
    classifier_type: "SpectralClustering";
    classifier_params: SpectralClusteringJobSendRequestModel_SpectralClusteringClassifierParamsModel;
    text_column: string;
    file_format: string;
    vectorizer_params: SpectralClusteringJobSendRequestModel_SpectralClusteringVectorizerParamsModel;
    svd_components: number;
    generate_graphs: boolean;
}
export interface SpectralClusteringJobSendRequestModel_SpectralClusteringClassifierParamsModel {
    n_clusters: number;
}
export interface SpectralClusteringJobSendRequestModel_SpectralClusteringVectorizerParamsModel {
    ngram_range: Array<number>;
    min_df: number;
    max_features: number;
}
export interface AgglomerativeClusteringJobSendRequestModel {
    input: AgglomerativeClusteringJobSendRequestModel_AgglomerativeClusteringInputModel;
    output: ParallelModelClusterOutputModel;
    request_timeout_seconds?: number;
}
export interface AgglomerativeClusteringJobSendRequestModel_AgglomerativeClusteringInputModel {
    train_blob_id: string;
    classifier_type: "AgglomerativeClustering";
    classifier_params: AgglomerativeClusteringJobSendRequestModel_AgglomerativeClusteringClassifierParamsModel;
    text_column: string;
    file_format: string;
    vectorizer_params: AgglomerativeClusteringJobSendRequestModel_AgglomerativeClusteringVectorizerParamsModel;
    svd_components: number;
    generate_graphs: boolean;
}
export interface AgglomerativeClusteringJobSendRequestModel_AgglomerativeClusteringClassifierParamsModel {
    n_clusters: number;
}
export interface AgglomerativeClusteringJobSendRequestModel_AgglomerativeClusteringVectorizerParamsModel {
    ngram_range: Array<number>;
    min_df: number;
    max_features: number;
}
export interface AffinityPropagationJobSendRequestModel {
    input: AffinityPropagationJobSendRequestModel_AffinityPropagationInputModel;
    output: ParallelModelClusterOutputModel;
    request_timeout_seconds?: number;
}
export interface AffinityPropagationJobSendRequestModel_AffinityPropagationInputModel {
    train_blob_id: string;
    test_blob_id: string;
    classifier_type: "AffinityPropagation";
    classifier_params: AffinityPropagationJobSendRequestModel_AffinityPropagationClassifierParamsModel;
    text_column: string;
    file_format: string;
    vectorizer_params: AffinityPropagationJobSendRequestModel_AffinityPropagationVectorizerParamsModel;
    svd_components: number;
    generate_graphs: boolean;
}
export interface AffinityPropagationJobSendRequestModel_AffinityPropagationClassifierParamsModel {
    damping: number;
    max_iter: number;
}
export interface AffinityPropagationJobSendRequestModel_AffinityPropagationVectorizerParamsModel {
    ngram_range: Array<number>;
    min_df: number;
    max_features: number;
}
export interface BirchJobSendRequestModel {
    input: BirchJobSendRequestModel_BirchInputModel;
    output: ParallelModelClusterOutputModel;
    request_timeout_seconds?: number;
}
export interface BirchJobSendRequestModel_BirchInputModel {
    train_blob_id: string;
    test_blob_id: string;
    classifier_type: "Birch";
    classifier_params: BirchJobSendRequestModel_BirchClassifierParamsModel;
    text_column: string;
    file_format: string;
    vectorizer_params: BirchJobSendRequestModel_BirchVectorizerParamsModel;
    svd_components: number;
    generate_graphs: boolean;
}
export interface BirchJobSendRequestModel_BirchClassifierParamsModel {
    n_clusters: number;
}
export interface BirchJobSendRequestModel_BirchVectorizerParamsModel {
    ngram_range: Array<number>;
    min_df: number;
    max_features: number;
}
export interface ParallelModelClusterOutputModel {
    name: string;
    description?: string | null;
    record_type?: string;
    access_tier?: string;
    tags?: Array<string>;
    artifact_contract_version?: string;
}
export interface MiniBatchKMeansJobSendRequestModel {
    input: MiniBatchKMeansJobSendRequestModel_MiniBatchKMeansInputModel;
    output: ParallelModelClusterOutputModel;
    request_timeout_seconds?: number;
}
export interface MiniBatchKMeansJobSendRequestModel_MiniBatchKMeansInputModel {
    train_blob_id: string;
    test_blob_id: string;
    classifier_type: "MiniBatchKMeans";
    classifier_params: MiniBatchKMeansJobSendRequestModel_MiniBatchKMeansClassifierParamsModel;
    text_column: string;
    file_format: string;
    vectorizer_params: MiniBatchKMeansJobSendRequestModel_MiniBatchKMeansVectorizerParamsModel;
    svd_components: number;
    generate_graphs: boolean;
}
export interface MiniBatchKMeansJobSendRequestModel_MiniBatchKMeansClassifierParamsModel {
    n_clusters: number;
}
export interface MiniBatchKMeansJobSendRequestModel_MiniBatchKMeansVectorizerParamsModel {
    ngram_range: Array<number>;
    min_df: number;
    max_features: number;
}
export interface KMeansJobSendRequestModel {
    input: KMeansJobSendRequestModel_KMeansInputModel;
    output: ParallelModelClusterOutputModel;
    request_timeout_seconds?: number;
}
export interface KMeansJobSendRequestModel_KMeansInputModel {
    train_blob_id: string;
    test_blob_id: string;
    classifier_type: "KMeans";
    classifier_params: KMeansJobSendRequestModel_KMeansClassifierParamsModel;
    text_column: string;
    file_format: string;
    vectorizer_params: KMeansJobSendRequestModel_KMeansVectorizerParamsModel;
    svd_components: number;
    generate_graphs: boolean;
}
export interface KMeansJobSendRequestModel_KMeansClassifierParamsModel {
    n_clusters: number;
}
export interface KMeansJobSendRequestModel_KMeansVectorizerParamsModel {
    ngram_range: Array<number>;
    min_df: number;
    max_features: number;
}
export interface HDBSCANJobSendRequestModel {
    input: HDBSCANJobSendRequestModel_HDBSCANInputModel;
    output: ParallelModelClusterOutputModel;
    request_timeout_seconds?: number;
}
export interface HDBSCANJobSendRequestModel_HDBSCANInputModel {
    train_blob_id: string;
    classifier_type: "HDBSCAN";
    classifier_params: HDBSCANJobSendRequestModel_HDBSCANClassifierParamsModel;
    text_column: string;
    file_format: string;
    vectorizer_params: HDBSCANJobSendRequestModel_HDBSCANVectorizerParamsModel;
    svd_components: number;
    generate_graphs: boolean;
}
export interface HDBSCANJobSendRequestModel_HDBSCANClassifierParamsModel {
    min_cluster_size: number;
    min_samples: number;
}
export interface HDBSCANJobSendRequestModel_HDBSCANVectorizerParamsModel {
    ngram_range: Array<number>;
    min_df: number;
    max_features: number;
}
export type IParallelModelClusterSendRequest = MeanShiftJobSendRequestModel | OPTICSJobSendRequestModel | SpectralClusteringJobSendRequestModel | AgglomerativeClusteringJobSendRequestModel | AffinityPropagationJobSendRequestModel | BirchJobSendRequestModel | MiniBatchKMeansJobSendRequestModel | KMeansJobSendRequestModel | HDBSCANJobSendRequestModel | DBSCANJobSendRequestModel | BisectingKMeansJobSendRequestModel;
export interface DBSCANJobSendRequestModel {
    input: DBSCANJobSendRequestModel_DBSCANInputModel;
    output: ParallelModelClusterOutputModel;
    request_timeout_seconds?: number;
}
export interface DBSCANJobSendRequestModel_DBSCANInputModel {
    train_blob_id: string;
    classifier_type: "DBSCAN";
    classifier_params: DBSCANJobSendRequestModel_DBSCANClassifierParamsModel;
    text_column: string;
    file_format: string;
    vectorizer_params: DBSCANJobSendRequestModel_DBSCANVectorizerParamsModel;
    svd_components: number;
    generate_graphs: boolean;
}
export interface DBSCANJobSendRequestModel_DBSCANClassifierParamsModel {
    eps: number;
    min_samples: number;
}
export interface DBSCANJobSendRequestModel_DBSCANVectorizerParamsModel {
    ngram_range: Array<number>;
    min_df: number;
    max_features: number;
}
export interface BisectingKMeansJobSendRequestModel {
    input: BisectingKMeansJobSendRequestModel_BisectingKMeansInputModel;
    output: ParallelModelClusterOutputModel;
    request_timeout_seconds?: number;
}
export interface BisectingKMeansJobSendRequestModel_BisectingKMeansInputModel {
    train_blob_id: string;
    test_blob_id: string;
    classifier_type: "BisectingKMeans";
    classifier_params: BisectingKMeansJobSendRequestModel_BisectingKMeansClassifierParamsModel;
    text_column: string;
    file_format: string;
    vectorizer_params: BisectingKMeansJobSendRequestModel_BisectingKMeansVectorizerParamsModel;
    svd_components: number;
    generate_graphs: boolean;
}
export interface BisectingKMeansJobSendRequestModel_BisectingKMeansClassifierParamsModel {
    n_clusters: number;
}
export interface BisectingKMeansJobSendRequestModel_BisectingKMeansVectorizerParamsModel {
    ngram_range: Array<number>;
    min_df: number;
    max_features: number;
}
export interface TfidfVectorizerJobSendRequestModel {
    input: TfidfVectorizerJobSendRequestModel_TfidfVectorizerInputModel;
    output: ParallelModelFeatureExtractionOutputModel;
    request_timeout_seconds?: number;
}
export interface TfidfVectorizerJobSendRequestModel_TfidfVectorizerInputModel {
    input_blob_id: string;
    classifier_type: string;
    classifier_params: TfidfVectorizerJobSendRequestModel_TfidfVectorizerClassifierParamsModel;
    text_column: string;
    file_format: string;
    evaluation: TfidfVectorizerJobSendRequestModel_TfidfVectorizerEvaluationModel;
    generate_graphs: boolean;
}
export interface TfidfVectorizerJobSendRequestModel_TfidfVectorizerClassifierParamsModel {
    ngram_range: Array<number>;
    sublinear_tf: boolean;
    norm: string;
}
export interface TfidfVectorizerJobSendRequestModel_TfidfVectorizerEvaluationModel {
    test_size: number;
    random_state: number;
    shuffle: boolean;
}
export interface TfidfTransformerJobSendRequestModel {
    input: TfidfTransformerJobSendRequestModel_TfidfTransformerInputModel;
    output: ParallelModelFeatureExtractionOutputModel;
    request_timeout_seconds?: number;
}
export interface TfidfTransformerJobSendRequestModel_TfidfTransformerInputModel {
    input_blob_id: string;
    classifier_type: string;
    classifier_params: TfidfTransformerJobSendRequestModel_TfidfTransformerClassifierParamsModel;
    text_column: string;
    file_format: string;
    evaluation: TfidfTransformerJobSendRequestModel_TfidfTransformerEvaluationModel;
    generate_graphs: boolean;
}
export interface TfidfTransformerJobSendRequestModel_TfidfTransformerClassifierParamsModel {
    norm: string;
    use_idf: boolean;
    count_params: TfidfTransformerJobSendRequestModel_TfidfTransformerClassifierParamsCountParamsModel;
}
export interface TfidfTransformerJobSendRequestModel_TfidfTransformerClassifierParamsCountParamsModel {
    ngram_range: Array<number>;
}
export interface TfidfTransformerJobSendRequestModel_TfidfTransformerEvaluationModel {
    test_size: number;
    random_state: number;
    shuffle: boolean;
}
export type IParallelModelFeatureExtractionSendRequest = TfidfVectorizerJobSendRequestModel | TfidfTransformerJobSendRequestModel | HashingVectorizerJobSendRequestModel | CountVectorizerJobSendRequestModel;
export interface ParallelModelFeatureExtractionOutputModel {
    name: string;
    description?: string | null;
    record_type?: string;
    access_tier?: string;
    tags?: Array<string>;
}
export interface HashingVectorizerJobSendRequestModel {
    input: HashingVectorizerJobSendRequestModel_HashingVectorizerInputModel;
    output: ParallelModelFeatureExtractionOutputModel;
    request_timeout_seconds?: number;
}
export interface HashingVectorizerJobSendRequestModel_HashingVectorizerInputModel {
    input_blob_id: string;
    classifier_type: string;
    classifier_params: HashingVectorizerJobSendRequestModel_HashingVectorizerClassifierParamsModel;
    text_column: string;
    file_format: string;
    evaluation: HashingVectorizerJobSendRequestModel_HashingVectorizerEvaluationModel;
    generate_graphs: boolean;
}
export interface HashingVectorizerJobSendRequestModel_HashingVectorizerClassifierParamsModel {
    n_features: number;
    alternate_sign: boolean;
    norm: string;
}
export interface HashingVectorizerJobSendRequestModel_HashingVectorizerEvaluationModel {
    test_size: number;
    random_state: number;
    shuffle: boolean;
}
export interface CountVectorizerJobSendRequestModel {
    input: CountVectorizerJobSendRequestModel_CountVectorizerInputModel;
    output: ParallelModelFeatureExtractionOutputModel;
    request_timeout_seconds?: number;
}
export interface CountVectorizerJobSendRequestModel_CountVectorizerInputModel {
    input_blob_id: string;
    classifier_type: string;
    classifier_params: CountVectorizerJobSendRequestModel_CountVectorizerClassifierParamsModel;
    text_column: string;
    file_format: string;
    evaluation: CountVectorizerJobSendRequestModel_CountVectorizerEvaluationModel;
    generate_graphs: boolean;
}
export interface CountVectorizerJobSendRequestModel_CountVectorizerClassifierParamsModel {
    ngram_range: Array<number>;
    min_df: number;
    lowercase: boolean;
}
export interface CountVectorizerJobSendRequestModel_CountVectorizerEvaluationModel {
    test_size: number;
    random_state: number;
    shuffle: boolean;
}
export interface RidgeClassifierCVJobSendRequestModel {
    input: RidgeClassifierCVJobSendRequestModel_RidgeClassifierCVInputModel;
    output: ParallelModelLinearModelOutputModel;
    request_timeout_seconds?: number;
}
export interface RidgeClassifierCVJobSendRequestModel_RidgeClassifierCVInputModel {
    train_blob_id: string;
    test_blob_id: string;
    classifier_type: string;
    classifier_params: Record<string, unknown>;
    feature_columns: Array<string>;
    file_format: string;
    target_column: string;
    target_columns?: Array<string> | null;
    generate_graphs: boolean;
}
export interface ParallelModelLinearModelOutputModel {
    name: string;
    description?: string | null;
    record_type?: string;
    access_tier?: string;
    tags?: Array<string>;
    artifact_contract_version?: string;
}
export interface SGDClassifierJobSendRequestModel {
    input: SGDClassifierJobSendRequestModel_SGDClassifierInputModel;
    output: ParallelModelLinearModelOutputModel;
    request_timeout_seconds?: number;
}
export interface SGDClassifierJobSendRequestModel_SGDClassifierInputModel {
    train_blob_id: string;
    test_blob_id: string;
    classifier_type: string;
    classifier_params: Record<string, unknown>;
    feature_columns: Array<string>;
    file_format: string;
    target_column: string;
    target_columns?: Array<string> | null;
    generate_graphs: boolean;
}
export interface LogisticRegressionJobSendRequestModel {
    input: LogisticRegressionJobSendRequestModel_LogisticRegressionInputModel;
    output: ParallelModelLinearModelOutputModel;
    request_timeout_seconds?: number;
}
export interface LogisticRegressionJobSendRequestModel_LogisticRegressionInputModel {
    train_blob_id: string;
    test_blob_id: string;
    classifier_type: string;
    classifier_params: Record<string, unknown>;
    feature_columns: Array<string>;
    file_format: string;
    target_column: string;
    target_columns?: Array<string> | null;
    generate_graphs: boolean;
}
export interface RidgeClassifierJobSendRequestModel {
    input: RidgeClassifierJobSendRequestModel_RidgeClassifierInputModel;
    output: ParallelModelLinearModelOutputModel;
    request_timeout_seconds?: number;
}
export interface RidgeClassifierJobSendRequestModel_RidgeClassifierInputModel {
    train_blob_id: string;
    test_blob_id: string;
    classifier_type: string;
    classifier_params: Record<string, unknown>;
    feature_columns: Array<string>;
    file_format: string;
    target_column: string;
    target_columns?: Array<string> | null;
    generate_graphs: boolean;
}
export interface LogisticRegressionCVJobSendRequestModel {
    input: LogisticRegressionCVJobSendRequestModel_LogisticRegressionCVInputModel;
    output: ParallelModelLinearModelOutputModel;
    request_timeout_seconds?: number;
}
export interface LogisticRegressionCVJobSendRequestModel_LogisticRegressionCVInputModel {
    train_blob_id: string;
    test_blob_id: string;
    classifier_type: string;
    classifier_params: Record<string, unknown>;
    feature_columns: Array<string>;
    file_format: string;
    target_column: string;
    target_columns?: Array<string> | null;
    generate_graphs: boolean;
}
export type IParallelModelLinearModelSendRequest = RidgeClassifierCVJobSendRequestModel | SGDClassifierJobSendRequestModel | LogisticRegressionJobSendRequestModel | RidgeClassifierJobSendRequestModel | LogisticRegressionCVJobSendRequestModel | PerceptronJobSendRequestModel | SGDOneClassSVMJobSendRequestModel | PassiveAggressiveClassifierJobSendRequestModel;
export interface PerceptronJobSendRequestModel {
    input: PerceptronJobSendRequestModel_PerceptronInputModel;
    output: ParallelModelLinearModelOutputModel;
    request_timeout_seconds?: number;
}
export interface PerceptronJobSendRequestModel_PerceptronInputModel {
    train_blob_id: string;
    test_blob_id: string;
    classifier_type: string;
    classifier_params: Record<string, unknown>;
    feature_columns: Array<string>;
    file_format: string;
    target_column: string;
    target_columns?: Array<string> | null;
    generate_graphs: boolean;
}
export interface SGDOneClassSVMJobSendRequestModel {
    input: SGDOneClassSVMJobSendRequestModel_SGDOneClassSVMInputModel;
    output: ParallelModelLinearModelOutputModel;
    request_timeout_seconds?: number;
}
export interface SGDOneClassSVMJobSendRequestModel_SGDOneClassSVMInputModel {
    train_blob_id: string;
    test_blob_id: string;
    classifier_type: string;
    classifier_params: Record<string, unknown>;
    feature_columns: Array<string>;
    file_format: string;
    target_column?: string | null;
    target_columns?: Array<string> | null;
    generate_graphs: boolean;
}
export interface PassiveAggressiveClassifierJobSendRequestModel {
    input: PassiveAggressiveClassifierJobSendRequestModel_PassiveAggressiveClassifierInputModel;
    output: ParallelModelLinearModelOutputModel;
    request_timeout_seconds?: number;
}
export interface PassiveAggressiveClassifierJobSendRequestModel_PassiveAggressiveClassifierInputModel {
    train_blob_id: string;
    test_blob_id: string;
    classifier_type: string;
    classifier_params: Record<string, unknown>;
    feature_columns: Array<string>;
    file_format: string;
    target_column: string;
    target_columns?: Array<string> | null;
    generate_graphs: boolean;
}
export type ParallelModelImputeStatusResponseModel = ParallelModelImputeStatusResponseModel_Success | ParallelModelImputeStatusResponseModel_Error;
export interface ParallelModelImputeStatusResponseModel_Success {
    start_time?: string;
    end_time?: string;
    elapsed_milliseconds?: number;
    job_id?: string;
    status?: string;
    topic?: string;
    subscription?: string;
    dead_letter_reason?: string | null;
    dead_letter_error_description?: string | null;
}
export interface ParallelModelImputeStatusResponseModel_Error {
    status_code?: number;
    ok?: boolean;
    error_code?: string | null;
    detail?: string;
    trace_id?: string | null;
}
export interface ParallelModelImputeSendResponseModel {
    start_time?: string;
    end_time?: string;
    elapsed_milliseconds?: number;
    status?: string | null;
    job_id?: string;
    topic?: string | null;
    subscription?: string | null;
    send_request_model?: unknown | null;
}
export interface ParallelModelImputeExtractResponseModel {
    start_time?: string;
    end_time?: string;
    elapsed_milliseconds?: number;
    status?: string;
    model_id?: string;
    source_blob_id?: string;
    uploaded_blob_id?: string;
    filename?: string;
    source_path?: string;
    source_format?: string;
    size_bytes?: number;
    upload_status_code?: number;
}
export interface ParallelModelImputeLogResponseModel {
    timestamp?: string;
    log?: unknown;
}
export interface ParallelModelImputeResultResponseModel {
    properties?: Record<string, unknown>;
}
export type ParallelModelImputeCancelResponseModel = ParallelModelImputeCancelResponseModel_Success | ParallelModelImputeCancelResponseModel_Error;
export interface ParallelModelImputeCancelResponseModel_Success {
    start_time?: string;
    end_time?: string;
    elapsed_milliseconds?: number;
    job_id?: string;
    status?: string;
    topic?: string;
    subscription?: string;
}
export interface ParallelModelImputeCancelResponseModel_Error {
    status_code?: number;
    ok?: boolean;
    error_code?: string | null;
    detail?: string;
    trace_id?: string | null;
}
export type IParallelModelImputeSendRequest = IterativeImputerJobSendRequestModel | SimpleImputerJobSendRequestModel | KNNImputerJobSendRequestModel | MissingIndicatorJobSendRequestModel;
export interface ParallelModelImputeOutputModel {
    name: string;
    description?: string | null;
    record_type?: string;
    access_tier?: string;
    tags?: Array<string>;
}
export interface IterativeImputerJobSendRequestModel {
    input: IterativeImputerJobSendRequestModel_IterativeImputerInputModel;
    output: ParallelModelImputeOutputModel;
    request_timeout_seconds?: number;
}
export interface IterativeImputerJobSendRequestModel_IterativeImputerInputModel {
    input_blob_id: string;
    classifier_type: string;
    classifier_params: IterativeImputerJobSendRequestModel_IterativeImputerClassifierParamsModel;
    data_type: string;
    feature_columns: Array<string>;
    file_format: string;
    missing_tokens: Array<string>;
    target_column: string;
    keep_other_columns: boolean;
    evaluation: IterativeImputerJobSendRequestModel_IterativeImputerEvaluationModel;
    generate_graphs: boolean;
}
export interface IterativeImputerJobSendRequestModel_IterativeImputerClassifierParamsModel {
    max_iter: number;
    initial_strategy: string;
    random_state: number;
    add_indicator: boolean;
}
export interface IterativeImputerJobSendRequestModel_IterativeImputerEvaluationModel {
    test_size: number;
    random_state: number;
    shuffle: boolean;
}
export interface SimpleImputerJobSendRequestModel {
    input: SimpleImputerJobSendRequestModel_SimpleImputerInputModel;
    output: ParallelModelImputeOutputModel;
    request_timeout_seconds?: number;
}
export interface SimpleImputerJobSendRequestModel_SimpleImputerInputModel {
    input_blob_id: string;
    classifier_type: string;
    classifier_params: SimpleImputerJobSendRequestModel_SimpleImputerClassifierParamsModel;
    data_type: string;
    feature_columns: Array<string>;
    file_format: string;
    missing_tokens: Array<string>;
    target_column: string;
    keep_other_columns: boolean;
    evaluation: SimpleImputerJobSendRequestModel_SimpleImputerEvaluationModel;
    generate_graphs: boolean;
}
export interface SimpleImputerJobSendRequestModel_SimpleImputerClassifierParamsModel {
    strategy: string;
    add_indicator: boolean;
    keep_empty_features: boolean;
}
export interface SimpleImputerJobSendRequestModel_SimpleImputerEvaluationModel {
    test_size: number;
    random_state: number;
    shuffle: boolean;
}
export interface KNNImputerJobSendRequestModel {
    input: KNNImputerJobSendRequestModel_KNNImputerInputModel;
    output: ParallelModelImputeOutputModel;
    request_timeout_seconds?: number;
}
export interface KNNImputerJobSendRequestModel_KNNImputerInputModel {
    input_blob_id: string;
    classifier_type: string;
    classifier_params: KNNImputerJobSendRequestModel_KNNImputerClassifierParamsModel;
    data_type: string;
    feature_columns: Array<string>;
    file_format: string;
    missing_tokens: Array<string>;
    target_column: string;
    keep_other_columns: boolean;
    evaluation: KNNImputerJobSendRequestModel_KNNImputerEvaluationModel;
    generate_graphs: boolean;
}
export interface KNNImputerJobSendRequestModel_KNNImputerClassifierParamsModel {
    n_neighbors: number;
    weights: string;
    add_indicator: boolean;
}
export interface KNNImputerJobSendRequestModel_KNNImputerEvaluationModel {
    test_size: number;
    random_state: number;
    shuffle: boolean;
}
export interface MissingIndicatorJobSendRequestModel {
    input: MissingIndicatorJobSendRequestModel_MissingIndicatorInputModel;
    output: ParallelModelImputeOutputModel;
    request_timeout_seconds?: number;
}
export interface MissingIndicatorJobSendRequestModel_MissingIndicatorInputModel {
    input_blob_id: string;
    classifier_type: string;
    classifier_params: MissingIndicatorJobSendRequestModel_MissingIndicatorClassifierParamsModel;
    data_type: string;
    feature_columns: Array<string>;
    file_format: string;
    missing_tokens: Array<string>;
    target_column: string;
    keep_other_columns: boolean;
    evaluation: MissingIndicatorJobSendRequestModel_MissingIndicatorEvaluationModel;
    generate_graphs: boolean;
}
export interface MissingIndicatorJobSendRequestModel_MissingIndicatorClassifierParamsModel {
    features: string;
    sparse: boolean;
    error_on_new: boolean;
}
export interface MissingIndicatorJobSendRequestModel_MissingIndicatorEvaluationModel {
    test_size: number;
    random_state: number;
    shuffle: boolean;
}
export interface ParallelModelFeatureSelectionLogResponseModel {
    timestamp?: string;
    log?: unknown;
}
export interface ParallelModelFeatureSelectionResultResponseModel {
    properties?: Record<string, unknown>;
}
export interface ParallelModelFeatureSelectionSendResponseModel {
    start_time?: string;
    end_time?: string;
    elapsed_milliseconds?: number;
    status?: string | null;
    job_id?: string;
    topic?: string | null;
    subscription?: string | null;
    send_request_model?: unknown | null;
}
export interface ParallelModelFeatureSelectionExtractResponseModel {
    start_time?: string;
    end_time?: string;
    elapsed_milliseconds?: number;
    status?: string;
    model_id?: string;
    source_blob_id?: string;
    uploaded_blob_id?: string;
    filename?: string;
    source_path?: string;
    source_format?: string;
    size_bytes?: number;
    upload_status_code?: number;
}
export type ParallelModelFeatureSelectionCancelResponseModel = ParallelModelFeatureSelectionCancelResponseModel_Success | ParallelModelFeatureSelectionCancelResponseModel_Error;
export interface ParallelModelFeatureSelectionCancelResponseModel_Success {
    start_time?: string;
    end_time?: string;
    elapsed_milliseconds?: number;
    job_id?: string;
    status?: string;
    topic?: string;
    subscription?: string;
}
export interface ParallelModelFeatureSelectionCancelResponseModel_Error {
    status_code?: number;
    ok?: boolean;
    error_code?: string | null;
    detail?: string;
    trace_id?: string | null;
}
export type ParallelModelFeatureSelectionStatusResponseModel = ParallelModelFeatureSelectionStatusResponseModel_Success | ParallelModelFeatureSelectionStatusResponseModel_Error;
export interface ParallelModelFeatureSelectionStatusResponseModel_Success {
    start_time?: string;
    end_time?: string;
    elapsed_milliseconds?: number;
    job_id?: string;
    status?: string;
    topic?: string;
    subscription?: string;
    dead_letter_reason?: string | null;
    dead_letter_error_description?: string | null;
}
export interface ParallelModelFeatureSelectionStatusResponseModel_Error {
    status_code?: number;
    ok?: boolean;
    error_code?: string | null;
    detail?: string;
    trace_id?: string | null;
}
export interface MutualInfoRegressionJobSendRequestModel {
    input: MutualInfoRegressionJobSendRequestModel_MutualInfoRegressionInputModel;
    output: ParallelModelFeatureSelectionOutputModel;
    request_timeout_seconds?: number;
}
export interface MutualInfoRegressionJobSendRequestModel_MutualInfoRegressionInputModel {
    input_blob_id: string;
    file_format: string;
    data_type: string;
    feature_columns: Array<string>;
    algorithm_type: string;
    algorithm_params: MutualInfoRegressionJobSendRequestModel_MutualInfoRegressionAlgorithmParamsModel;
    evaluation: MutualInfoRegressionJobSendRequestModel_MutualInfoRegressionEvaluationModel;
    generate_graphs: boolean;
    target_column: string;
}
export interface MutualInfoRegressionJobSendRequestModel_MutualInfoRegressionAlgorithmParamsModel {
    n_neighbors: number;
    random_state: number;
}
export interface MutualInfoRegressionJobSendRequestModel_MutualInfoRegressionEvaluationModel {
    test_size: number;
    random_state: number;
    shuffle: boolean;
    stratify: boolean;
}
export interface RRegressionJobSendRequestModel {
    input: RRegressionJobSendRequestModel_RRegressionInputModel;
    output: ParallelModelFeatureSelectionOutputModel;
    request_timeout_seconds?: number;
}
export interface RRegressionJobSendRequestModel_RRegressionInputModel {
    input_blob_id: string;
    file_format: string;
    data_type: string;
    feature_columns: Array<string>;
    algorithm_type: string;
    algorithm_params: RRegressionJobSendRequestModel_RRegressionAlgorithmParamsModel;
    evaluation: RRegressionJobSendRequestModel_RRegressionEvaluationModel;
    generate_graphs: boolean;
    target_column: string;
}
export interface RRegressionJobSendRequestModel_RRegressionAlgorithmParamsModel {
    center: boolean;
    force_finite: boolean;
}
export interface RRegressionJobSendRequestModel_RRegressionEvaluationModel {
    test_size: number;
    random_state: number;
    shuffle: boolean;
    stratify: boolean;
}
export interface RFEJobSendRequestModel {
    input: RFEJobSendRequestModel_RFEInputModel;
    output: ParallelModelFeatureSelectionOutputModel;
    request_timeout_seconds?: number;
}
export interface RFEJobSendRequestModel_RFEInputModel {
    input_blob_id: string;
    file_format: string;
    data_type: string;
    feature_columns: Array<string>;
    algorithm_type: string;
    algorithm_params: RFEJobSendRequestModel_RFEAlgorithmParamsModel;
    evaluation: RFEJobSendRequestModel_RFEEvaluationModel;
    generate_graphs: boolean;
    target_column: string;
}
export interface RFEJobSendRequestModel_RFEAlgorithmParamsModel {
    estimator: RFEJobSendRequestModel_RFEEstimatorModel;
    n_features_to_select: number;
    step: number;
}
export interface RFEJobSendRequestModel_RFEEstimatorModel {
    type: string;
    params: RFEJobSendRequestModel_RFEEstimatorParamsModel;
}
export interface RFEJobSendRequestModel_RFEEstimatorParamsModel {
    max_iter: number;
    random_state: number;
}
export interface RFEJobSendRequestModel_RFEEvaluationModel {
    test_size: number;
    random_state: number;
    shuffle: boolean;
    stratify: boolean;
}
export interface FRegressionJobSendRequestModel {
    input: FRegressionJobSendRequestModel_FRegressionInputModel;
    output: ParallelModelFeatureSelectionOutputModel;
    request_timeout_seconds?: number;
}
export interface FRegressionJobSendRequestModel_FRegressionInputModel {
    input_blob_id: string;
    file_format: string;
    data_type: string;
    feature_columns: Array<string>;
    algorithm_type: string;
    algorithm_params: FRegressionJobSendRequestModel_FRegressionAlgorithmParamsModel;
    evaluation: FRegressionJobSendRequestModel_FRegressionEvaluationModel;
    generate_graphs: boolean;
    target_column: string;
}
export interface FRegressionJobSendRequestModel_FRegressionAlgorithmParamsModel {
    center: boolean;
    force_finite: boolean;
}
export interface FRegressionJobSendRequestModel_FRegressionEvaluationModel {
    test_size: number;
    random_state: number;
    shuffle: boolean;
    stratify: boolean;
}
export interface SelectFweJobSendRequestModel {
    input: SelectFweJobSendRequestModel_SelectFweInputModel;
    output: ParallelModelFeatureSelectionOutputModel;
    request_timeout_seconds?: number;
}
export interface SelectFweJobSendRequestModel_SelectFweInputModel {
    input_blob_id: string;
    file_format: string;
    data_type: string;
    feature_columns: Array<string>;
    algorithm_type: string;
    algorithm_params: SelectFweJobSendRequestModel_SelectFweAlgorithmParamsModel;
    evaluation: SelectFweJobSendRequestModel_SelectFweEvaluationModel;
    generate_graphs: boolean;
    target_column: string;
}
export interface SelectFweJobSendRequestModel_SelectFweAlgorithmParamsModel {
    score_func: string;
    alpha: number;
}
export interface SelectFweJobSendRequestModel_SelectFweEvaluationModel {
    test_size: number;
    random_state: number;
    shuffle: boolean;
    stratify: boolean;
}
export interface SelectPercentileJobSendRequestModel {
    input: SelectPercentileJobSendRequestModel_SelectPercentileInputModel;
    output: ParallelModelFeatureSelectionOutputModel;
    request_timeout_seconds?: number;
}
export interface SelectPercentileJobSendRequestModel_SelectPercentileInputModel {
    input_blob_id: string;
    file_format: string;
    data_type: string;
    feature_columns: Array<string>;
    algorithm_type: string;
    algorithm_params: SelectPercentileJobSendRequestModel_SelectPercentileAlgorithmParamsModel;
    evaluation: SelectPercentileJobSendRequestModel_SelectPercentileEvaluationModel;
    generate_graphs: boolean;
    target_column: string;
}
export interface SelectPercentileJobSendRequestModel_SelectPercentileAlgorithmParamsModel {
    score_func: string;
    percentile: number;
}
export interface SelectPercentileJobSendRequestModel_SelectPercentileEvaluationModel {
    test_size: number;
    random_state: number;
    shuffle: boolean;
    stratify: boolean;
}
export interface MutualInfoClassifJobSendRequestModel {
    input: MutualInfoClassifJobSendRequestModel_MutualInfoClassifInputModel;
    output: ParallelModelFeatureSelectionOutputModel;
    request_timeout_seconds?: number;
}
export interface MutualInfoClassifJobSendRequestModel_MutualInfoClassifInputModel {
    input_blob_id: string;
    file_format: string;
    data_type: string;
    feature_columns: Array<string>;
    algorithm_type: string;
    algorithm_params: MutualInfoClassifJobSendRequestModel_MutualInfoClassifAlgorithmParamsModel;
    evaluation: MutualInfoClassifJobSendRequestModel_MutualInfoClassifEvaluationModel;
    generate_graphs: boolean;
    target_column: string;
}
export interface MutualInfoClassifJobSendRequestModel_MutualInfoClassifAlgorithmParamsModel {
    n_neighbors: number;
    random_state: number;
}
export interface MutualInfoClassifJobSendRequestModel_MutualInfoClassifEvaluationModel {
    test_size: number;
    random_state: number;
    shuffle: boolean;
    stratify: boolean;
}
export interface SelectFromModelJobSendRequestModel {
    input: SelectFromModelJobSendRequestModel_SelectFromModelInputModel;
    output: ParallelModelFeatureSelectionOutputModel;
    request_timeout_seconds?: number;
}
export interface SelectFromModelJobSendRequestModel_SelectFromModelInputModel {
    input_blob_id: string;
    file_format: string;
    data_type: string;
    feature_columns: Array<string>;
    algorithm_type: string;
    algorithm_params: SelectFromModelJobSendRequestModel_SelectFromModelAlgorithmParamsModel;
    evaluation: SelectFromModelJobSendRequestModel_SelectFromModelEvaluationModel;
    generate_graphs: boolean;
    target_column: string;
}
export interface SelectFromModelJobSendRequestModel_SelectFromModelAlgorithmParamsModel {
    estimator: SelectFromModelJobSendRequestModel_SelectFromModelEstimatorModel;
    threshold: string;
}
export interface SelectFromModelJobSendRequestModel_SelectFromModelEstimatorModel {
    type: string;
    params: SelectFromModelJobSendRequestModel_SelectFromModelEstimatorParamsModel;
}
export interface SelectFromModelJobSendRequestModel_SelectFromModelEstimatorParamsModel {
    n_estimators: number;
    random_state: number;
}
export interface SelectFromModelJobSendRequestModel_SelectFromModelEvaluationModel {
    test_size: number;
    random_state: number;
    shuffle: boolean;
    stratify: boolean;
}
export interface GenericUnivariateSelectJobSendRequestModel {
    input: GenericUnivariateSelectJobSendRequestModel_GenericUnivariateSelectInputModel;
    output: ParallelModelFeatureSelectionOutputModel;
    request_timeout_seconds?: number;
}
export interface GenericUnivariateSelectJobSendRequestModel_GenericUnivariateSelectInputModel {
    input_blob_id: string;
    file_format: string;
    data_type: string;
    feature_columns: Array<string>;
    algorithm_type: string;
    algorithm_params: GenericUnivariateSelectJobSendRequestModel_GenericUnivariateSelectAlgorithmParamsModel;
    evaluation: GenericUnivariateSelectJobSendRequestModel_GenericUnivariateSelectEvaluationModel;
    generate_graphs: boolean;
    target_column: string;
}
export interface GenericUnivariateSelectJobSendRequestModel_GenericUnivariateSelectAlgorithmParamsModel {
    score_func: string;
    mode: string;
    param: number;
}
export interface GenericUnivariateSelectJobSendRequestModel_GenericUnivariateSelectEvaluationModel {
    test_size: number;
    random_state: number;
    shuffle: boolean;
    stratify: boolean;
}
export interface SelectKBestJobSendRequestModel {
    input: SelectKBestJobSendRequestModel_SelectKBestInputModel;
    output: ParallelModelFeatureSelectionOutputModel;
    request_timeout_seconds?: number;
}
export interface SelectKBestJobSendRequestModel_SelectKBestInputModel {
    input_blob_id: string;
    file_format: string;
    data_type: string;
    feature_columns: Array<string>;
    algorithm_type: string;
    algorithm_params: SelectKBestJobSendRequestModel_SelectKBestAlgorithmParamsModel;
    evaluation: SelectKBestJobSendRequestModel_SelectKBestEvaluationModel;
    generate_graphs: boolean;
    target_column: string;
}
export interface SelectKBestJobSendRequestModel_SelectKBestAlgorithmParamsModel {
    score_func: string;
    k: number;
}
export interface SelectKBestJobSendRequestModel_SelectKBestEvaluationModel {
    test_size: number;
    random_state: number;
    shuffle: boolean;
    stratify: boolean;
}
export interface VarianceThresholdJobSendRequestModel {
    input: VarianceThresholdJobSendRequestModel_VarianceThresholdInputModel;
    output: ParallelModelFeatureSelectionOutputModel;
    request_timeout_seconds?: number;
}
export interface VarianceThresholdJobSendRequestModel_VarianceThresholdInputModel {
    input_blob_id: string;
    file_format: string;
    data_type: string;
    feature_columns: Array<string>;
    algorithm_type: string;
    algorithm_params: VarianceThresholdJobSendRequestModel_VarianceThresholdAlgorithmParamsModel;
    evaluation: VarianceThresholdJobSendRequestModel_VarianceThresholdEvaluationModel;
    generate_graphs: boolean;
    target_column?: string | null;
}
export interface VarianceThresholdJobSendRequestModel_VarianceThresholdAlgorithmParamsModel {
    threshold: number;
}
export interface VarianceThresholdJobSendRequestModel_VarianceThresholdEvaluationModel {
    test_size: number;
    random_state: number;
    shuffle: boolean;
    stratify: boolean;
}
export interface ParallelModelFeatureSelectionOutputModel {
    name: string;
    description?: string | null;
    record_type?: string;
    access_tier?: string;
    tags?: Array<string>;
}
export interface SelectFdrJobSendRequestModel {
    input: SelectFdrJobSendRequestModel_SelectFdrInputModel;
    output: ParallelModelFeatureSelectionOutputModel;
    request_timeout_seconds?: number;
}
export interface SelectFdrJobSendRequestModel_SelectFdrInputModel {
    input_blob_id: string;
    file_format: string;
    data_type: string;
    feature_columns: Array<string>;
    algorithm_type: string;
    algorithm_params: SelectFdrJobSendRequestModel_SelectFdrAlgorithmParamsModel;
    evaluation: SelectFdrJobSendRequestModel_SelectFdrEvaluationModel;
    generate_graphs: boolean;
    target_column: string;
}
export interface SelectFdrJobSendRequestModel_SelectFdrAlgorithmParamsModel {
    score_func: string;
    alpha: number;
}
export interface SelectFdrJobSendRequestModel_SelectFdrEvaluationModel {
    test_size: number;
    random_state: number;
    shuffle: boolean;
    stratify: boolean;
}
export interface FClassifJobSendRequestModel {
    input: FClassifJobSendRequestModel_FClassifInputModel;
    output: ParallelModelFeatureSelectionOutputModel;
    request_timeout_seconds?: number;
}
export interface FClassifJobSendRequestModel_FClassifInputModel {
    input_blob_id: string;
    file_format: string;
    data_type: string;
    feature_columns: Array<string>;
    algorithm_type: string;
    algorithm_params: FClassifJobSendRequestModel_FClassifAlgorithmParamsModel;
    evaluation: FClassifJobSendRequestModel_FClassifEvaluationModel;
    generate_graphs: boolean;
    target_column: string;
}
export interface FClassifJobSendRequestModel_FClassifAlgorithmParamsModel {
}
export interface FClassifJobSendRequestModel_FClassifEvaluationModel {
    test_size: number;
    random_state: number;
    shuffle: boolean;
    stratify: boolean;
}
export type IParallelModelFeatureSelectionSendRequest = MutualInfoRegressionJobSendRequestModel | RRegressionJobSendRequestModel | RFEJobSendRequestModel | FRegressionJobSendRequestModel | SelectFweJobSendRequestModel | SelectPercentileJobSendRequestModel | MutualInfoClassifJobSendRequestModel | SelectFromModelJobSendRequestModel | GenericUnivariateSelectJobSendRequestModel | SelectKBestJobSendRequestModel | VarianceThresholdJobSendRequestModel | SelectFdrJobSendRequestModel | FClassifJobSendRequestModel | SequentialFeatureSelectorJobSendRequestModel | RFECVJobSendRequestModel | SelectFprJobSendRequestModel | Chi2JobSendRequestModel;
export interface SequentialFeatureSelectorJobSendRequestModel {
    input: SequentialFeatureSelectorJobSendRequestModel_SequentialFeatureSelectorInputModel;
    output: ParallelModelFeatureSelectionOutputModel;
    request_timeout_seconds?: number;
}
export interface SequentialFeatureSelectorJobSendRequestModel_SequentialFeatureSelectorInputModel {
    input_blob_id: string;
    file_format: string;
    data_type: string;
    feature_columns: Array<string>;
    algorithm_type: string;
    algorithm_params: SequentialFeatureSelectorJobSendRequestModel_SequentialFeatureSelectorAlgorithmParamsModel;
    evaluation: SequentialFeatureSelectorJobSendRequestModel_SequentialFeatureSelectorEvaluationModel;
    generate_graphs: boolean;
    target_column: string;
}
export interface SequentialFeatureSelectorJobSendRequestModel_SequentialFeatureSelectorAlgorithmParamsModel {
    estimator: SequentialFeatureSelectorJobSendRequestModel_SequentialFeatureSelectorEstimatorModel;
    n_features_to_select: number;
    cv: number;
    direction: string;
}
export interface SequentialFeatureSelectorJobSendRequestModel_SequentialFeatureSelectorEstimatorModel {
    type: string;
    params: SequentialFeatureSelectorJobSendRequestModel_SequentialFeatureSelectorEstimatorParamsModel;
}
export interface SequentialFeatureSelectorJobSendRequestModel_SequentialFeatureSelectorEstimatorParamsModel {
    max_iter: number;
    random_state: number;
}
export interface SequentialFeatureSelectorJobSendRequestModel_SequentialFeatureSelectorEvaluationModel {
    test_size: number;
    random_state: number;
    shuffle: boolean;
    stratify: boolean;
}
export interface RFECVJobSendRequestModel {
    input: RFECVJobSendRequestModel_RFECVInputModel;
    output: ParallelModelFeatureSelectionOutputModel;
    request_timeout_seconds?: number;
}
export interface RFECVJobSendRequestModel_RFECVInputModel {
    input_blob_id: string;
    file_format: string;
    data_type: string;
    feature_columns: Array<string>;
    algorithm_type: string;
    algorithm_params: RFECVJobSendRequestModel_RFECVAlgorithmParamsModel;
    evaluation: RFECVJobSendRequestModel_RFECVEvaluationModel;
    generate_graphs: boolean;
    target_column: string;
}
export interface RFECVJobSendRequestModel_RFECVAlgorithmParamsModel {
    estimator: RFECVJobSendRequestModel_RFECVEstimatorModel;
    cv: number;
    scoring: string;
    step: number;
    min_features_to_select: number;
}
export interface RFECVJobSendRequestModel_RFECVEstimatorModel {
    type: string;
    params: RFECVJobSendRequestModel_RFECVEstimatorParamsModel;
}
export interface RFECVJobSendRequestModel_RFECVEstimatorParamsModel {
    max_iter: number;
    random_state: number;
}
export interface RFECVJobSendRequestModel_RFECVEvaluationModel {
    test_size: number;
    random_state: number;
    shuffle: boolean;
    stratify: boolean;
}
export interface SelectFprJobSendRequestModel {
    input: SelectFprJobSendRequestModel_SelectFprInputModel;
    output: ParallelModelFeatureSelectionOutputModel;
    request_timeout_seconds?: number;
}
export interface SelectFprJobSendRequestModel_SelectFprInputModel {
    input_blob_id: string;
    file_format: string;
    data_type: string;
    feature_columns: Array<string>;
    algorithm_type: string;
    algorithm_params: SelectFprJobSendRequestModel_SelectFprAlgorithmParamsModel;
    evaluation: SelectFprJobSendRequestModel_SelectFprEvaluationModel;
    generate_graphs: boolean;
    target_column: string;
}
export interface SelectFprJobSendRequestModel_SelectFprAlgorithmParamsModel {
    score_func: string;
    alpha: number;
}
export interface SelectFprJobSendRequestModel_SelectFprEvaluationModel {
    test_size: number;
    random_state: number;
    shuffle: boolean;
    stratify: boolean;
}
export interface Chi2JobSendRequestModel {
    input: Chi2JobSendRequestModel_Chi2InputModel;
    output: ParallelModelFeatureSelectionOutputModel;
    request_timeout_seconds?: number;
}
export interface Chi2JobSendRequestModel_Chi2InputModel {
    input_blob_id: string;
    file_format: string;
    data_type: string;
    feature_columns: Array<string>;
    algorithm_type: string;
    algorithm_params: Chi2JobSendRequestModel_Chi2AlgorithmParamsModel;
    evaluation: Chi2JobSendRequestModel_Chi2EvaluationModel;
    generate_graphs: boolean;
    target_column: string;
}
export interface Chi2JobSendRequestModel_Chi2AlgorithmParamsModel {
}
export interface Chi2JobSendRequestModel_Chi2EvaluationModel {
    test_size: number;
    random_state: number;
    shuffle: boolean;
    stratify: boolean;
}
export interface PCAJobSendRequestModel {
    input: PCAJobSendRequestModel_PCAInputModel;
    output: ParallelModelDecompositionOutputModel;
    request_timeout_seconds?: number;
}
export interface PCAJobSendRequestModel_PCAInputModel {
    input_blob_id: string;
    classifier_type: string;
    classifier_params: PCAJobSendRequestModel_PCAClassifierParamsModel;
    text_column: string;
    file_format: string;
    vectorizer_params: PCAJobSendRequestModel_PCAVectorizerParamsModel;
    evaluation: PCAJobSendRequestModel_PCAEvaluationModel;
    generate_graphs: boolean;
}
export interface PCAJobSendRequestModel_PCAClassifierParamsModel {
    n_components: number;
    svd_solver: string;
}
export interface PCAJobSendRequestModel_PCAVectorizerParamsModel {
    ngram_range: Array<number>;
    max_features: number;
    min_df: number;
}
export interface PCAJobSendRequestModel_PCAEvaluationModel {
    test_size: number;
    random_state: number;
    shuffle: boolean;
}
export interface MiniBatchNMFJobSendRequestModel {
    input: MiniBatchNMFJobSendRequestModel_MiniBatchNMFInputModel;
    output: ParallelModelDecompositionOutputModel;
    request_timeout_seconds?: number;
}
export interface MiniBatchNMFJobSendRequestModel_MiniBatchNMFInputModel {
    input_blob_id: string;
    classifier_type: string;
    classifier_params: MiniBatchNMFJobSendRequestModel_MiniBatchNMFClassifierParamsModel;
    text_column: string;
    file_format: string;
    vectorizer_params: MiniBatchNMFJobSendRequestModel_MiniBatchNMFVectorizerParamsModel;
    evaluation: MiniBatchNMFJobSendRequestModel_MiniBatchNMFEvaluationModel;
    generate_graphs: boolean;
}
export interface MiniBatchNMFJobSendRequestModel_MiniBatchNMFClassifierParamsModel {
    n_components: number;
    max_iter: number;
}
export interface MiniBatchNMFJobSendRequestModel_MiniBatchNMFVectorizerParamsModel {
    ngram_range: Array<number>;
    max_features: number;
    min_df: number;
}
export interface MiniBatchNMFJobSendRequestModel_MiniBatchNMFEvaluationModel {
    test_size: number;
    random_state: number;
    shuffle: boolean;
}
export interface FastICAJobSendRequestModel {
    input: FastICAJobSendRequestModel_FastICAInputModel;
    output: ParallelModelDecompositionOutputModel;
    request_timeout_seconds?: number;
}
export interface FastICAJobSendRequestModel_FastICAInputModel {
    input_blob_id: string;
    classifier_type: string;
    classifier_params: FastICAJobSendRequestModel_FastICAClassifierParamsModel;
    text_column: string;
    file_format: string;
    vectorizer_params: FastICAJobSendRequestModel_FastICAVectorizerParamsModel;
    evaluation: FastICAJobSendRequestModel_FastICAEvaluationModel;
    generate_graphs: boolean;
}
export interface FastICAJobSendRequestModel_FastICAClassifierParamsModel {
    n_components: number;
    max_iter: number;
}
export interface FastICAJobSendRequestModel_FastICAVectorizerParamsModel {
    ngram_range: Array<number>;
    max_features: number;
    min_df: number;
}
export interface FastICAJobSendRequestModel_FastICAEvaluationModel {
    test_size: number;
    random_state: number;
    shuffle: boolean;
}
export interface DictionaryLearningJobSendRequestModel {
    input: DictionaryLearningJobSendRequestModel_DictionaryLearningInputModel;
    output: ParallelModelDecompositionOutputModel;
    request_timeout_seconds?: number;
}
export interface DictionaryLearningJobSendRequestModel_DictionaryLearningInputModel {
    input_blob_id: string;
    classifier_type: string;
    classifier_params: DictionaryLearningJobSendRequestModel_DictionaryLearningClassifierParamsModel;
    text_column: string;
    file_format: string;
    vectorizer_params: DictionaryLearningJobSendRequestModel_DictionaryLearningVectorizerParamsModel;
    evaluation: DictionaryLearningJobSendRequestModel_DictionaryLearningEvaluationModel;
    generate_graphs: boolean;
}
export interface DictionaryLearningJobSendRequestModel_DictionaryLearningClassifierParamsModel {
    n_components: number;
    alpha: number;
    max_iter: number;
}
export interface DictionaryLearningJobSendRequestModel_DictionaryLearningVectorizerParamsModel {
    ngram_range: Array<number>;
    max_features: number;
    min_df: number;
}
export interface DictionaryLearningJobSendRequestModel_DictionaryLearningEvaluationModel {
    test_size: number;
    random_state: number;
    shuffle: boolean;
}
export interface LatentDirichletAllocationJobSendRequestModel {
    input: LatentDirichletAllocationJobSendRequestModel_LatentDirichletAllocationInputModel;
    output: ParallelModelDecompositionOutputModel;
    request_timeout_seconds?: number;
}
export interface LatentDirichletAllocationJobSendRequestModel_LatentDirichletAllocationInputModel {
    input_blob_id: string;
    classifier_type: string;
    classifier_params: LatentDirichletAllocationJobSendRequestModel_LatentDirichletAllocationClassifierParamsModel;
    text_column: string;
    file_format: string;
    vectorizer_params: LatentDirichletAllocationJobSendRequestModel_LatentDirichletAllocationVectorizerParamsModel;
    evaluation: LatentDirichletAllocationJobSendRequestModel_LatentDirichletAllocationEvaluationModel;
    generate_graphs: boolean;
}
export interface LatentDirichletAllocationJobSendRequestModel_LatentDirichletAllocationClassifierParamsModel {
    n_components: number;
    max_iter: number;
}
export interface LatentDirichletAllocationJobSendRequestModel_LatentDirichletAllocationVectorizerParamsModel {
    ngram_range: Array<number>;
    max_features: number;
    min_df: number;
}
export interface LatentDirichletAllocationJobSendRequestModel_LatentDirichletAllocationEvaluationModel {
    test_size: number;
    random_state: number;
    shuffle: boolean;
}
export interface FactorAnalysisJobSendRequestModel {
    input: FactorAnalysisJobSendRequestModel_FactorAnalysisInputModel;
    output: ParallelModelDecompositionOutputModel;
    request_timeout_seconds?: number;
}
export interface FactorAnalysisJobSendRequestModel_FactorAnalysisInputModel {
    input_blob_id: string;
    classifier_type: string;
    classifier_params: FactorAnalysisJobSendRequestModel_FactorAnalysisClassifierParamsModel;
    text_column: string;
    file_format: string;
    vectorizer_params: FactorAnalysisJobSendRequestModel_FactorAnalysisVectorizerParamsModel;
    evaluation: FactorAnalysisJobSendRequestModel_FactorAnalysisEvaluationModel;
    generate_graphs: boolean;
}
export interface FactorAnalysisJobSendRequestModel_FactorAnalysisClassifierParamsModel {
    n_components: number;
    max_iter: number;
}
export interface FactorAnalysisJobSendRequestModel_FactorAnalysisVectorizerParamsModel {
    ngram_range: Array<number>;
    max_features: number;
    min_df: number;
}
export interface FactorAnalysisJobSendRequestModel_FactorAnalysisEvaluationModel {
    test_size: number;
    random_state: number;
    shuffle: boolean;
}
export interface NMFJobSendRequestModel {
    input: NMFJobSendRequestModel_NMFInputModel;
    output: ParallelModelDecompositionOutputModel;
    request_timeout_seconds?: number;
}
export interface NMFJobSendRequestModel_NMFInputModel {
    input_blob_id: string;
    classifier_type: string;
    classifier_params: NMFJobSendRequestModel_NMFClassifierParamsModel;
    text_column: string;
    file_format: string;
    vectorizer_params: NMFJobSendRequestModel_NMFVectorizerParamsModel;
    evaluation: NMFJobSendRequestModel_NMFEvaluationModel;
    generate_graphs: boolean;
}
export interface NMFJobSendRequestModel_NMFClassifierParamsModel {
    n_components: number;
    max_iter: number;
}
export interface NMFJobSendRequestModel_NMFVectorizerParamsModel {
    ngram_range: Array<number>;
    max_features: number;
    min_df: number;
}
export interface NMFJobSendRequestModel_NMFEvaluationModel {
    test_size: number;
    random_state: number;
    shuffle: boolean;
}
export interface IncrementalPCAJobSendRequestModel {
    input: IncrementalPCAJobSendRequestModel_IncrementalPCAInputModel;
    output: ParallelModelDecompositionOutputModel;
    request_timeout_seconds?: number;
}
export interface IncrementalPCAJobSendRequestModel_IncrementalPCAInputModel {
    input_blob_id: string;
    classifier_type: string;
    classifier_params: IncrementalPCAJobSendRequestModel_IncrementalPCAClassifierParamsModel;
    text_column: string;
    file_format: string;
    vectorizer_params: IncrementalPCAJobSendRequestModel_IncrementalPCAVectorizerParamsModel;
    evaluation: IncrementalPCAJobSendRequestModel_IncrementalPCAEvaluationModel;
    generate_graphs: boolean;
}
export interface IncrementalPCAJobSendRequestModel_IncrementalPCAClassifierParamsModel {
    n_components: number;
    batch_size: number;
}
export interface IncrementalPCAJobSendRequestModel_IncrementalPCAVectorizerParamsModel {
    ngram_range: Array<number>;
    max_features: number;
    min_df: number;
}
export interface IncrementalPCAJobSendRequestModel_IncrementalPCAEvaluationModel {
    test_size: number;
    random_state: number;
    shuffle: boolean;
}
export interface SparseCoderJobSendRequestModel {
    input: SparseCoderJobSendRequestModel_SparseCoderInputModel;
    output: ParallelModelDecompositionOutputModel;
    request_timeout_seconds?: number;
}
export interface SparseCoderJobSendRequestModel_SparseCoderInputModel {
    input_blob_id: string;
    classifier_type: string;
    classifier_params: SparseCoderJobSendRequestModel_SparseCoderClassifierParamsModel;
    text_column: string;
    file_format: string;
    vectorizer_params: SparseCoderJobSendRequestModel_SparseCoderVectorizerParamsModel;
    evaluation: SparseCoderJobSendRequestModel_SparseCoderEvaluationModel;
    generate_graphs: boolean;
}
export interface SparseCoderJobSendRequestModel_SparseCoderClassifierParamsModel {
    n_components: number;
    transform_algorithm: string;
    transform_alpha: number;
}
export interface SparseCoderJobSendRequestModel_SparseCoderVectorizerParamsModel {
    ngram_range: Array<number>;
    max_features: number;
    min_df: number;
}
export interface SparseCoderJobSendRequestModel_SparseCoderEvaluationModel {
    test_size: number;
    random_state: number;
    shuffle: boolean;
}
export interface KernelPCAJobSendRequestModel {
    input: KernelPCAJobSendRequestModel_KernelPCAInputModel;
    output: ParallelModelDecompositionOutputModel;
    request_timeout_seconds?: number;
}
export interface KernelPCAJobSendRequestModel_KernelPCAInputModel {
    input_blob_id: string;
    classifier_type: string;
    classifier_params: KernelPCAJobSendRequestModel_KernelPCAClassifierParamsModel;
    text_column: string;
    file_format: string;
    vectorizer_params: KernelPCAJobSendRequestModel_KernelPCAVectorizerParamsModel;
    evaluation: KernelPCAJobSendRequestModel_KernelPCAEvaluationModel;
    generate_graphs: boolean;
}
export interface KernelPCAJobSendRequestModel_KernelPCAClassifierParamsModel {
    n_components: number;
    kernel: string;
}
export interface KernelPCAJobSendRequestModel_KernelPCAVectorizerParamsModel {
    ngram_range: Array<number>;
    max_features: number;
    min_df: number;
}
export interface KernelPCAJobSendRequestModel_KernelPCAEvaluationModel {
    test_size: number;
    random_state: number;
    shuffle: boolean;
}
export interface MiniBatchSparsePCAJobSendRequestModel {
    input: MiniBatchSparsePCAJobSendRequestModel_MiniBatchSparsePCAInputModel;
    output: ParallelModelDecompositionOutputModel;
    request_timeout_seconds?: number;
}
export interface MiniBatchSparsePCAJobSendRequestModel_MiniBatchSparsePCAInputModel {
    input_blob_id: string;
    classifier_type: string;
    classifier_params: MiniBatchSparsePCAJobSendRequestModel_MiniBatchSparsePCAClassifierParamsModel;
    text_column: string;
    file_format: string;
    vectorizer_params: MiniBatchSparsePCAJobSendRequestModel_MiniBatchSparsePCAVectorizerParamsModel;
    evaluation: MiniBatchSparsePCAJobSendRequestModel_MiniBatchSparsePCAEvaluationModel;
    generate_graphs: boolean;
}
export interface MiniBatchSparsePCAJobSendRequestModel_MiniBatchSparsePCAClassifierParamsModel {
    n_components: number;
    max_iter: number;
}
export interface MiniBatchSparsePCAJobSendRequestModel_MiniBatchSparsePCAVectorizerParamsModel {
    ngram_range: Array<number>;
    max_features: number;
    min_df: number;
}
export interface MiniBatchSparsePCAJobSendRequestModel_MiniBatchSparsePCAEvaluationModel {
    test_size: number;
    random_state: number;
    shuffle: boolean;
}
export interface TruncatedSVDJobSendRequestModel {
    input: TruncatedSVDJobSendRequestModel_TruncatedSVDInputModel;
    output: ParallelModelDecompositionOutputModel;
    request_timeout_seconds?: number;
}
export interface TruncatedSVDJobSendRequestModel_TruncatedSVDInputModel {
    input_blob_id: string;
    classifier_type: string;
    classifier_params: TruncatedSVDJobSendRequestModel_TruncatedSVDClassifierParamsModel;
    text_column: string;
    file_format: string;
    vectorizer_params: TruncatedSVDJobSendRequestModel_TruncatedSVDVectorizerParamsModel;
    evaluation: TruncatedSVDJobSendRequestModel_TruncatedSVDEvaluationModel;
    generate_graphs: boolean;
}
export interface TruncatedSVDJobSendRequestModel_TruncatedSVDClassifierParamsModel {
    n_components: number;
    algorithm: string;
}
export interface TruncatedSVDJobSendRequestModel_TruncatedSVDVectorizerParamsModel {
    ngram_range: Array<number>;
    max_features: number;
    min_df: number;
}
export interface TruncatedSVDJobSendRequestModel_TruncatedSVDEvaluationModel {
    test_size: number;
    random_state: number;
    shuffle: boolean;
}
export interface ParallelModelDecompositionOutputModel {
    name: string;
    description?: string | null;
    record_type?: string;
    access_tier?: string;
    tags?: Array<string>;
}
export type IParallelModelDecompositionSendRequest = PCAJobSendRequestModel | MiniBatchNMFJobSendRequestModel | FastICAJobSendRequestModel | DictionaryLearningJobSendRequestModel | LatentDirichletAllocationJobSendRequestModel | FactorAnalysisJobSendRequestModel | NMFJobSendRequestModel | IncrementalPCAJobSendRequestModel | SparseCoderJobSendRequestModel | KernelPCAJobSendRequestModel | MiniBatchSparsePCAJobSendRequestModel | TruncatedSVDJobSendRequestModel | SparsePCAJobSendRequestModel | MiniBatchDictionaryLearningJobSendRequestModel;
export interface SparsePCAJobSendRequestModel {
    input: SparsePCAJobSendRequestModel_SparsePCAInputModel;
    output: ParallelModelDecompositionOutputModel;
    request_timeout_seconds?: number;
}
export interface SparsePCAJobSendRequestModel_SparsePCAInputModel {
    input_blob_id: string;
    classifier_type: string;
    classifier_params: SparsePCAJobSendRequestModel_SparsePCAClassifierParamsModel;
    text_column: string;
    file_format: string;
    vectorizer_params: SparsePCAJobSendRequestModel_SparsePCAVectorizerParamsModel;
    evaluation: SparsePCAJobSendRequestModel_SparsePCAEvaluationModel;
    generate_graphs: boolean;
}
export interface SparsePCAJobSendRequestModel_SparsePCAClassifierParamsModel {
    n_components: number;
    max_iter: number;
}
export interface SparsePCAJobSendRequestModel_SparsePCAVectorizerParamsModel {
    ngram_range: Array<number>;
    max_features: number;
    min_df: number;
}
export interface SparsePCAJobSendRequestModel_SparsePCAEvaluationModel {
    test_size: number;
    random_state: number;
    shuffle: boolean;
}
export interface MiniBatchDictionaryLearningJobSendRequestModel {
    input: MiniBatchDictionaryLearningJobSendRequestModel_MiniBatchDictionaryLearningInputModel;
    output: ParallelModelDecompositionOutputModel;
    request_timeout_seconds?: number;
}
export interface MiniBatchDictionaryLearningJobSendRequestModel_MiniBatchDictionaryLearningInputModel {
    input_blob_id: string;
    classifier_type: string;
    classifier_params: MiniBatchDictionaryLearningJobSendRequestModel_MiniBatchDictionaryLearningClassifierParamsModel;
    text_column: string;
    file_format: string;
    vectorizer_params: MiniBatchDictionaryLearningJobSendRequestModel_MiniBatchDictionaryLearningVectorizerParamsModel;
    evaluation: MiniBatchDictionaryLearningJobSendRequestModel_MiniBatchDictionaryLearningEvaluationModel;
    generate_graphs: boolean;
}
export interface MiniBatchDictionaryLearningJobSendRequestModel_MiniBatchDictionaryLearningClassifierParamsModel {
    n_components: number;
    max_iter: number;
}
export interface MiniBatchDictionaryLearningJobSendRequestModel_MiniBatchDictionaryLearningVectorizerParamsModel {
    ngram_range: Array<number>;
    max_features: number;
    min_df: number;
}
export interface MiniBatchDictionaryLearningJobSendRequestModel_MiniBatchDictionaryLearningEvaluationModel {
    test_size: number;
    random_state: number;
    shuffle: boolean;
}
export interface SparseRandomProjectionJobSendRequestModel {
    input: SparseRandomProjectionJobSendRequestModel_SparseRandomProjectionInputModel;
    output: ParallelModelRandomProjectionOutputModel;
    request_timeout_seconds?: number;
}
export interface SparseRandomProjectionJobSendRequestModel_SparseRandomProjectionInputModel {
    input_blob_id: string;
    classifier_type: string;
    classifier_params: SparseRandomProjectionJobSendRequestModel_SparseRandomProjectionParamsModel;
    data_type: string;
    feature_columns: Array<string>;
    file_format: string;
    evaluation: SparseRandomProjectionJobSendRequestModel_SparseRandomProjectionEvaluationModel;
    generate_graphs: boolean;
}
export interface SparseRandomProjectionJobSendRequestModel_SparseRandomProjectionParamsModel {
    n_components: unknown;
    eps: number;
    density: string;
    dense_output: boolean;
    random_state: number;
}
export interface SparseRandomProjectionJobSendRequestModel_SparseRandomProjectionEvaluationModel {
    test_size: number;
    random_state: number;
    shuffle: boolean;
}
export interface GaussianRandomProjectionJobSendRequestModel {
    input: GaussianRandomProjectionJobSendRequestModel_GaussianRandomProjectionInputModel;
    output: ParallelModelRandomProjectionOutputModel;
    request_timeout_seconds?: number;
}
export interface GaussianRandomProjectionJobSendRequestModel_GaussianRandomProjectionInputModel {
    input_blob_id: string;
    classifier_type: string;
    classifier_params: GaussianRandomProjectionJobSendRequestModel_GaussianRandomProjectionParamsModel;
    data_type: string;
    feature_columns: Array<string>;
    file_format: string;
    evaluation: GaussianRandomProjectionJobSendRequestModel_GaussianRandomProjectionEvaluationModel;
    generate_graphs: boolean;
}
export interface GaussianRandomProjectionJobSendRequestModel_GaussianRandomProjectionParamsModel {
    n_components: unknown;
    eps: number;
    compute_inverse_components: boolean;
    random_state: number;
}
export interface GaussianRandomProjectionJobSendRequestModel_GaussianRandomProjectionEvaluationModel {
    test_size: number;
    random_state: number;
    shuffle: boolean;
}
export type IParallelModelRandomProjectionSendRequest = SparseRandomProjectionJobSendRequestModel | GaussianRandomProjectionJobSendRequestModel;
export interface ParallelModelRandomProjectionOutputModel {
    name: string;
    description?: string | null;
    record_type?: string;
    access_tier?: string;
    tags?: Array<string>;
}
export interface KNeighborsRegressorJobSendRequestModel {
    input: KNeighborsRegressorJobSendRequestModel_KNeighborsRegressorInputModel;
    output: ParallelModelNeighborsOutputModel;
    request_timeout_seconds?: number;
}
export interface KNeighborsRegressorJobSendRequestModel_KNeighborsRegressorInputModel {
    train_blob_id: string;
    test_blob_id: string;
    classifier_type: string;
    classifier_params: KNeighborsRegressorJobSendRequestModel_KNeighborsRegressorParamsModel;
    feature_columns: Array<string>;
    file_format: string;
    target_column: string;
    generate_graphs: boolean;
}
export interface KNeighborsRegressorJobSendRequestModel_KNeighborsRegressorParamsModel {
    n_neighbors: number;
    weights: string;
}
export interface LocalOutlierFactorJobSendRequestModel {
    input: LocalOutlierFactorJobSendRequestModel_LocalOutlierFactorInputModel;
    output: ParallelModelNeighborsOutputModel;
    request_timeout_seconds?: number;
}
export interface LocalOutlierFactorJobSendRequestModel_LocalOutlierFactorInputModel {
    train_blob_id: string;
    test_blob_id: string;
    classifier_type: string;
    classifier_params: LocalOutlierFactorJobSendRequestModel_LocalOutlierFactorParamsModel;
    feature_columns: Array<string>;
    file_format: string;
    generate_graphs: boolean;
}
export interface LocalOutlierFactorJobSendRequestModel_LocalOutlierFactorParamsModel {
    n_neighbors: number;
    novelty: boolean;
}
export interface KernelDensityJobSendRequestModel {
    input: KernelDensityJobSendRequestModel_KernelDensityInputModel;
    output: ParallelModelNeighborsOutputModel;
    request_timeout_seconds?: number;
}
export interface KernelDensityJobSendRequestModel_KernelDensityInputModel {
    train_blob_id: string;
    test_blob_id: string;
    classifier_type: string;
    classifier_params: KernelDensityJobSendRequestModel_KernelDensityParamsModel;
    feature_columns: Array<string>;
    file_format: string;
    generate_graphs: boolean;
}
export interface KernelDensityJobSendRequestModel_KernelDensityParamsModel {
    bandwidth: number;
}
export type IParallelModelNeighborsSendRequest = KNeighborsRegressorJobSendRequestModel | LocalOutlierFactorJobSendRequestModel | KernelDensityJobSendRequestModel | KNeighborsTransformerJobSendRequestModel | RadiusNeighborsTransformerJobSendRequestModel | RadiusNeighborsRegressorJobSendRequestModel | NeighborhoodComponentsAnalysisJobSendRequestModel | NearestCentroidJobSendRequestModel | RadiusNeighborsClassifierJobSendRequestModel | KNeighborsClassifierJobSendRequestModel;
export interface KNeighborsTransformerJobSendRequestModel {
    input: KNeighborsTransformerJobSendRequestModel_KNeighborsTransformerInputModel;
    output: ParallelModelNeighborsOutputModel;
    request_timeout_seconds?: number;
}
export interface KNeighborsTransformerJobSendRequestModel_KNeighborsTransformerInputModel {
    train_blob_id: string;
    test_blob_id: string;
    classifier_type: string;
    classifier_params: KNeighborsTransformerJobSendRequestModel_KNeighborsTransformerParamsModel;
    feature_columns: Array<string>;
    file_format: string;
    generate_graphs: boolean;
}
export interface KNeighborsTransformerJobSendRequestModel_KNeighborsTransformerParamsModel {
    n_neighbors: number;
    mode: string;
}
export interface RadiusNeighborsTransformerJobSendRequestModel {
    input: RadiusNeighborsTransformerJobSendRequestModel_RadiusNeighborsTransformerInputModel;
    output: ParallelModelNeighborsOutputModel;
    request_timeout_seconds?: number;
}
export interface RadiusNeighborsTransformerJobSendRequestModel_RadiusNeighborsTransformerInputModel {
    train_blob_id: string;
    test_blob_id: string;
    classifier_type: string;
    classifier_params: RadiusNeighborsTransformerJobSendRequestModel_RadiusNeighborsTransformerParamsModel;
    feature_columns: Array<string>;
    file_format: string;
    generate_graphs: boolean;
}
export interface RadiusNeighborsTransformerJobSendRequestModel_RadiusNeighborsTransformerParamsModel {
    radius: number;
    mode: string;
}
export interface RadiusNeighborsRegressorJobSendRequestModel {
    input: RadiusNeighborsRegressorJobSendRequestModel_RadiusNeighborsRegressorInputModel;
    output: ParallelModelNeighborsOutputModel;
    request_timeout_seconds?: number;
}
export interface RadiusNeighborsRegressorJobSendRequestModel_RadiusNeighborsRegressorInputModel {
    train_blob_id: string;
    test_blob_id: string;
    classifier_type: string;
    classifier_params: RadiusNeighborsRegressorJobSendRequestModel_RadiusNeighborsRegressorParamsModel;
    feature_columns: Array<string>;
    file_format: string;
    target_column: string;
    generate_graphs: boolean;
}
export interface RadiusNeighborsRegressorJobSendRequestModel_RadiusNeighborsRegressorParamsModel {
    radius: number;
}
export interface ParallelModelNeighborsOutputModel {
    name: string;
    description?: string | null;
    record_type?: string;
    access_tier?: string;
    tags?: Array<string>;
    artifact_contract_version?: string;
}
export interface NeighborhoodComponentsAnalysisJobSendRequestModel {
    input: NeighborhoodComponentsAnalysisJobSendRequestModel_NeighborhoodComponentsAnalysisInputModel;
    output: ParallelModelNeighborsOutputModel;
    request_timeout_seconds?: number;
}
export interface NeighborhoodComponentsAnalysisJobSendRequestModel_NeighborhoodComponentsAnalysisInputModel {
    train_blob_id: string;
    test_blob_id: string;
    classifier_type: string;
    classifier_params: NeighborhoodComponentsAnalysisJobSendRequestModel_NeighborhoodComponentsAnalysisParamsModel;
    feature_columns: Array<string>;
    file_format: string;
    target_column: string;
    generate_graphs: boolean;
}
export interface NeighborhoodComponentsAnalysisJobSendRequestModel_NeighborhoodComponentsAnalysisParamsModel {
    n_components: number;
    max_iter: number;
    random_state: number;
}
export interface NearestCentroidJobSendRequestModel {
    input: NearestCentroidJobSendRequestModel_NearestCentroidInputModel;
    output: ParallelModelNeighborsOutputModel;
    request_timeout_seconds?: number;
}
export interface NearestCentroidJobSendRequestModel_NearestCentroidInputModel {
    train_blob_id: string;
    test_blob_id: string;
    classifier_type: string;
    classifier_params: NearestCentroidJobSendRequestModel_NearestCentroidParamsModel;
    feature_columns: Array<string>;
    file_format: string;
    target_column: string;
    generate_graphs: boolean;
}
export interface NearestCentroidJobSendRequestModel_NearestCentroidParamsModel {
}
export interface RadiusNeighborsClassifierJobSendRequestModel {
    input: RadiusNeighborsClassifierJobSendRequestModel_RadiusNeighborsClassifierInputModel;
    output: ParallelModelNeighborsOutputModel;
    request_timeout_seconds?: number;
}
export interface RadiusNeighborsClassifierJobSendRequestModel_RadiusNeighborsClassifierInputModel {
    train_blob_id: string;
    test_blob_id: string;
    classifier_type: string;
    classifier_params: RadiusNeighborsClassifierJobSendRequestModel_RadiusNeighborsClassifierParamsModel;
    feature_columns: Array<string>;
    file_format: string;
    target_column: string;
    generate_graphs: boolean;
}
export interface RadiusNeighborsClassifierJobSendRequestModel_RadiusNeighborsClassifierParamsModel {
    radius: number;
    outlier_label: string;
}
export interface KNeighborsClassifierJobSendRequestModel {
    input: KNeighborsClassifierJobSendRequestModel_KNeighborsClassifierInputModel;
    output: ParallelModelNeighborsOutputModel;
    request_timeout_seconds?: number;
}
export interface KNeighborsClassifierJobSendRequestModel_KNeighborsClassifierInputModel {
    train_blob_id: string;
    test_blob_id: string;
    classifier_type: string;
    classifier_params: KNeighborsClassifierJobSendRequestModel_KNeighborsClassifierParamsModel;
    feature_columns: Array<string>;
    file_format: string;
    target_column: string;
    generate_graphs: boolean;
}
export interface KNeighborsClassifierJobSendRequestModel_KNeighborsClassifierParamsModel {
    n_neighbors: number;
    weights: string;
}
export declare const DatasetPredefinedValues: {
    readonly DatasetAlgorithmTypes: {
        readonly Fetch20Newsgroups: "fetch_20newsgroups";
        readonly Fetch20NewsgroupsVectorized: "fetch_20newsgroups_vectorized";
        readonly FetchCaliforniaHousing: "fetch_california_housing";
        readonly FetchCovtype: "fetch_covtype";
        readonly FetchKddcup99: "fetch_kddcup99";
        readonly FetchOpenml: "fetch_openml";
        readonly FetchRcv1: "fetch_rcv1";
        readonly LoadBreastCancer: "load_breast_cancer";
        readonly LoadDiabetes: "load_diabetes";
        readonly LoadIris: "load_iris";
        readonly LoadLinnerud: "load_linnerud";
        readonly LoadSvmlightFile: "load_svmlight_file";
        readonly LoadWine: "load_wine";
        readonly MakeBiclusters: "make_biclusters";
        readonly MakeBlobs: "make_blobs";
        readonly MakeCheckerboard: "make_checkerboard";
        readonly MakeCircles: "make_circles";
        readonly MakeClassification: "make_classification";
        readonly MakeFriedman1: "make_friedman1";
        readonly MakeFriedman2: "make_friedman2";
        readonly MakeFriedman3: "make_friedman3";
        readonly MakeGaussianQuantiles: "make_gaussian_quantiles";
        readonly MakeHastie102: "make_hastie_10_2";
        readonly MakeLowRankMatrix: "make_low_rank_matrix";
        readonly MakeMoons: "make_moons";
        readonly MakeMultilabelClassification: "make_multilabel_classification";
        readonly MakeRegression: "make_regression";
        readonly MakeSparseCodedSignal: "make_sparse_coded_signal";
        readonly MakeSparseSpdMatrix: "make_sparse_spd_matrix";
        readonly MakeSparseUncorrelated: "make_sparse_uncorrelated";
        readonly MakeSpdMatrix: "make_spd_matrix";
        readonly MakeSwissRoll: "make_swiss_roll";
        readonly MakeSCurve: "make_s_curve";
        readonly BAGraph: "BAGraph";
        readonly ERGraph: "ERGraph";
        readonly GridGraph: "GridGraph";
        readonly TreeGraph: "TreeGraph";
        readonly AmazonBook: "AmazonBook";
        readonly AMiner: "AMiner";
        readonly DBLP: "DBLP";
        readonly DBP15K: "DBP15K";
        readonly HGBDataset: "HGBDataset";
        readonly IGMCDataset: "IGMCDataset";
        readonly IMDB: "IMDB";
        readonly LastFM: "LastFM";
        readonly MovieLens: "MovieLens";
        readonly MovieLens100K: "MovieLens100K";
        readonly MovieLens1M: "MovieLens1M";
        readonly OGBMAG: "OGB_MAG";
        readonly OPFDataset: "OPFDataset";
        readonly OSEGVCS: "OSE_GVCS";
        readonly Actor: "Actor";
        readonly Airports: "Airports";
        readonly Amazon: "Amazon";
        readonly AQSOL: "AQSOL";
        readonly AttributedGraphDataset: "AttributedGraphDataset";
        readonly BitcoinOTC: "BitcoinOTC";
        readonly BrcaTcga: "BrcaTcga";
        readonly CitationFull: "CitationFull";
        readonly CityNetwork: "CityNetwork";
        readonly Coauthor: "Coauthor";
        readonly CoMA: "CoMA";
        readonly CoraFull: "CoraFull";
        readonly CWQDataset: "CWQDataset";
        readonly DeezerEurope: "DeezerEurope";
        readonly DGraphFin: "DGraphFin";
        readonly DynamicFAUST: "DynamicFAUST";
        readonly EllipticBitcoinDataset: "EllipticBitcoinDataset";
        readonly EllipticBitcoinTemporalDataset: "EllipticBitcoinTemporalDataset";
        readonly EmailEUCore: "EmailEUCore";
        readonly Entities: "Entities";
        readonly FacebookPagePage: "FacebookPagePage";
        readonly FAUST: "FAUST";
        readonly FB15K237: "FB15k_237";
        readonly Flickr: "Flickr";
        readonly GDELT: "GDELT";
        readonly GDELTLite: "GDELTLite";
        readonly GEDDataset: "GEDDataset";
        readonly GemsecDeezer: "GemsecDeezer";
        readonly GeometricShapes: "GeometricShapes";
        readonly GitHub: "GitHub";
        readonly GitMolDataset: "GitMolDataset";
        readonly GNNBenchmarkDataset: "GNNBenchmarkDataset";
        readonly GraphLandDataset: "GraphLandDataset";
        readonly HeterophilousGraphDataset: "HeterophilousGraphDataset";
        readonly HydroNet: "HydroNet";
        readonly ICEWS18: "ICEWS18";
        readonly InstructMolDataset: "InstructMolDataset";
        readonly JODIEDataset: "JODIEDataset";
        readonly KarateClub: "KarateClub";
        readonly LastFMAsia: "LastFMAsia";
        readonly LINKXDataset: "LINKXDataset";
        readonly LRGBDataset: "LRGBDataset";
        readonly MalNetTiny: "MalNetTiny";
        readonly MD17: "MD17";
        readonly MedShapeNet: "MedShapeNet";
        readonly MNISTSuperpixels: "MNISTSuperpixels";
        readonly ModelNet: "ModelNet";
        readonly MoleculeGPTDataset: "MoleculeGPTDataset";
        readonly MoleculeNet: "MoleculeNet";
        readonly MyketDataset: "MyketDataset";
        readonly NELL: "NELL";
        readonly NeuroGraphDataset: "NeuroGraphDataset";
        readonly OMDB: "OMDB";
        readonly PascalPF: "PascalPF";
        readonly PascalVOCKeypoints: "PascalVOCKeypoints";
        readonly PCPNetDataset: "PCPNetDataset";
        readonly PCQM4Mv2: "PCQM4Mv2";
        readonly Planetoid: "Planetoid";
        readonly PolBlogs: "PolBlogs";
        readonly PPI: "PPI";
        readonly ProteinMPNNDataset: "ProteinMPNNDataset";
        readonly QM7B: "QM7b";
        readonly QM9: "QM9";
        readonly Reddit: "Reddit";
        readonly Reddit2: "Reddit2";
        readonly RelLinkPredDataset: "RelLinkPredDataset";
        readonly S3DIS: "S3DIS";
        readonly ShapeNet: "ShapeNet";
        readonly SHREC2016: "SHREC2016";
        readonly SNAPDataset: "SNAPDataset";
        readonly SuiteSparseMatrixCollection: "SuiteSparseMatrixCollection";
        readonly TAGDataset: "TAGDataset";
        readonly Teeth3DS: "Teeth3DS";
        readonly TOSCA: "TOSCA";
        readonly TUDataset: "TUDataset";
        readonly Twitch: "Twitch";
        readonly UPFD: "UPFD";
        readonly WebKB: "WebKB";
        readonly WebQSPDataset: "WebQSPDataset";
        readonly WikiCS: "WikiCS";
        readonly Wikidata5M: "Wikidata5M";
        readonly WikipediaNetwork: "WikipediaNetwork";
        readonly WILLOWObjectClass: "WILLOWObjectClass";
        readonly WordNet18: "WordNet18";
        readonly WordNet18RR: "WordNet18RR";
        readonly Yelp: "Yelp";
        readonly ZINC: "ZINC";
        readonly CornellTemporalHyperGraphDataset: "CornellTemporalHyperGraphDataset";
        readonly CycleMotif: "CycleMotif";
        readonly GridMotif: "GridMotif";
        readonly HouseMotif: "HouseMotif";
        readonly BA2MotifDataset: "BA2MotifDataset";
        readonly BAMultiShapesDataset: "BAMultiShapesDataset";
        readonly BAShapes: "BAShapes";
        readonly ExplainerDataset: "ExplainerDataset";
        readonly FakeDataset: "FakeDataset";
        readonly FakeHeteroDataset: "FakeHeteroDataset";
        readonly InfectionDataset: "InfectionDataset";
        readonly MixHopSyntheticDataset: "MixHopSyntheticDataset";
        readonly RandomPartitionGraphDataset: "RandomPartitionGraphDataset";
        readonly StochasticBlockModelDataset: "StochasticBlockModelDataset";
    };
    readonly DatasetPackageTypes: {
        readonly ScikitLearn: "scikit-learn";
        readonly TorchGeometric: "torch-geometric";
    };
    readonly DatasetRecordTypes: {
        readonly Generic: "Generic";
    };
    readonly DatasetAccessTiers: {
        readonly Hot: "Hot";
    };
};
//# sourceMappingURL=models.d.ts.map