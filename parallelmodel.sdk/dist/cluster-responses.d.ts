export interface AffinityPropagationJobSendResponseModel extends ParallelModelClusterJobSendResponseModel<AffinityPropagationPublishedInputModel> {
}
export interface AffinityPropagationPublishedInputModel extends ParallelModelClusterPublishedTrainTestInputModel<AffinityPropagationPublishedClassifierParamsModel> {
}
export interface AffinityPropagationPublishedClassifierParamsModel {
    damping: number;
    max_iter: number;
}
export interface AgglomerativeClusteringJobSendResponseModel extends ParallelModelClusterJobSendResponseModel<AgglomerativeClusteringPublishedInputModel> {
}
export interface AgglomerativeClusteringPublishedInputModel extends ParallelModelClusterPublishedInputModel<AgglomerativeClusteringPublishedClassifierParamsModel> {
}
export interface AgglomerativeClusteringPublishedClassifierParamsModel {
    n_clusters: number;
}
export interface BirchJobSendResponseModel extends ParallelModelClusterJobSendResponseModel<BirchPublishedInputModel> {
}
export interface BirchPublishedInputModel extends ParallelModelClusterPublishedTrainTestInputModel<BirchPublishedClassifierParamsModel> {
}
export interface BirchPublishedClassifierParamsModel {
    n_clusters: number;
}
export interface BisectingKMeansJobSendResponseModel extends ParallelModelClusterJobSendResponseModel<BisectingKMeansPublishedInputModel> {
}
export interface BisectingKMeansPublishedInputModel extends ParallelModelClusterPublishedTrainTestInputModel<BisectingKMeansPublishedClassifierParamsModel> {
}
export interface BisectingKMeansPublishedClassifierParamsModel {
    n_clusters: number;
}
export interface DBSCANJobSendResponseModel extends ParallelModelClusterJobSendResponseModel<DBSCANPublishedInputModel> {
}
export interface DBSCANPublishedInputModel extends ParallelModelClusterPublishedInputModel<DBSCANPublishedClassifierParamsModel> {
}
export interface DBSCANPublishedClassifierParamsModel {
    eps: number;
    min_samples: number;
}
export interface HDBSCANJobSendResponseModel extends ParallelModelClusterJobSendResponseModel<HDBSCANPublishedInputModel> {
}
export interface HDBSCANPublishedInputModel extends ParallelModelClusterPublishedInputModel<HDBSCANPublishedClassifierParamsModel> {
}
export interface HDBSCANPublishedClassifierParamsModel {
    min_cluster_size: number;
    min_samples: number;
}
export interface KMeansJobSendResponseModel extends ParallelModelClusterJobSendResponseModel<KMeansPublishedInputModel> {
}
export interface KMeansPublishedInputModel extends ParallelModelClusterPublishedTrainTestInputModel<KMeansPublishedClassifierParamsModel> {
}
export interface KMeansPublishedClassifierParamsModel {
    n_clusters: number;
}
export interface MeanShiftJobSendResponseModel extends ParallelModelClusterJobSendResponseModel<MeanShiftPublishedInputModel> {
}
export interface MeanShiftPublishedInputModel extends ParallelModelClusterPublishedTrainTestInputModel<MeanShiftPublishedClassifierParamsModel> {
}
export interface MeanShiftPublishedClassifierParamsModel {
    bandwidth: number;
    cluster_all: boolean;
}
export interface MiniBatchKMeansJobSendResponseModel extends ParallelModelClusterJobSendResponseModel<MiniBatchKMeansPublishedInputModel> {
}
export interface MiniBatchKMeansPublishedInputModel extends ParallelModelClusterPublishedTrainTestInputModel<MiniBatchKMeansPublishedClassifierParamsModel> {
}
export interface MiniBatchKMeansPublishedClassifierParamsModel {
    n_clusters: number;
}
export interface OPTICSJobSendResponseModel extends ParallelModelClusterJobSendResponseModel<OPTICSPublishedInputModel> {
}
export interface OPTICSPublishedInputModel extends ParallelModelClusterPublishedInputModel<OPTICSPublishedClassifierParamsModel> {
}
export interface OPTICSPublishedClassifierParamsModel {
    min_samples: number;
    min_cluster_size: number;
    xi: number;
}
export interface ParallelModelClusterJobExtractResponseModel {
    start_time?: string | null;
    end_time?: string | null;
    elapsed_milliseconds?: number | null;
    job_id?: string | null;
    blob_id?: string | null;
    file_name?: string | null;
    [field: string]: unknown;
}
export interface ParallelModelClusterJobLogResponseModel extends ParallelModelClusterJobResponseModel {
    timestamp: string;
    log: string;
}
export interface ParallelModelClusterJobResponseModel {
    start_time: string;
    end_time: string;
    elapsed_milliseconds: number;
}
export interface ParallelModelClusterJobSendResponseModel<TInput> extends ParallelModelClusterJobResponseModel {
    job_id: string;
    status: string;
    topic: string;
    subscription: string;
    send_request_model: ParallelModelClusterPublishedRequestModel<TInput>;
}
export interface ParallelModelClusterPublishedRequestModel<TInput> {
    job_id: string;
    json: ParallelModelClusterPublishedPayloadModel<TInput>;
    topic: string;
    subscription: string;
}
export interface ParallelModelClusterPublishedPayloadModel<TInput> {
    job_id: string;
    model_id: string;
    input: TInput;
    request_timeout_seconds: number;
    output: ParallelModelClusterPublishedOutputModel;
    evaluation?: unknown | null;
    generate_graphs: boolean;
}
export interface ParallelModelClusterJobStatusResponseModel extends ParallelModelClusterJobResponseModel {
    job_id: string;
    status: string;
    topic: string;
    subscription: string;
    dead_letter_reason?: string | null;
    dead_letter_error_description?: string | null;
}
export interface ParallelModelClusterPublishedInputModel<TClassifierParams> {
    train_blob_id: string;
    train_encryption_key: string;
    classifier_type: string;
    classifier_params: TClassifierParams;
    text_column: string;
    file_format: string;
    vectorizer_params: ParallelModelClusterPublishedVectorizerParamsModel;
    svd_components: number;
}
export interface ParallelModelClusterPublishedTrainTestInputModel<TClassifierParams> extends ParallelModelClusterPublishedInputModel<TClassifierParams> {
    test_blob_id: string;
    test_encryption_key: string;
}
export interface ParallelModelClusterPublishedVectorizerParamsModel {
    ngram_range: number[];
    min_df: number;
    max_features: number;
}
export interface ParallelModelClusterPublishedOutputModel {
    name: string;
    description?: string | null;
    record_type: string;
    access_tier: string;
    tags: string[];
    encryption_key: string;
    artifact_contract_version: string;
}
export interface SpectralClusteringJobSendResponseModel extends ParallelModelClusterJobSendResponseModel<SpectralClusteringPublishedInputModel> {
}
export interface SpectralClusteringPublishedInputModel extends ParallelModelClusterPublishedInputModel<SpectralClusteringPublishedClassifierParamsModel> {
}
export interface SpectralClusteringPublishedClassifierParamsModel {
    n_clusters: number;
}
//# sourceMappingURL=cluster-responses.d.ts.map