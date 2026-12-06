import { test } from '@jest/globals';
import { existsSync } from 'node:fs';
import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import process from 'node:process';
import { fileURLToPath } from 'node:url';
import { inspect } from 'node:util';
import {
    ParallelModelClient,
    PipelineExecutionStatus,
    PipelineMode,
    PipelineSteps,
    PipelineDataKind,
    PipelinePredictionInputKind,
    type TrainTestSplitJobSendRequestModel,
    type SimpleImputerJobSendRequestModel,
    type StandardScalerJobSendRequestModel,
    type StackingRegressorJobSendRequestModel
} from '@parallelmodel/sdk';

const projectDirectory = fileURLToPath(new URL('../', import.meta.url));
const logFile = resolve(projectDirectory, 'outputs', '9.10.2.ML.Pipeline.PipelineRegression.TrainTestSplit.SimpleImputer.StandardScaler.Ensemble.StackingRegressor.text');

function required(name: string): string {
    const value = process.env[name];
    if (!value?.trim()) throw new Error(`Missing environment variable ${name}`);
    return value;
}

test('9.10.2.ML.Pipeline.PipelineRegression.TrainTestSplit.SimpleImputer.StandardScaler.Ensemble.StackingRegressor', async () => {
    const lines: string[] = [];
    const secrets: string[] = [];
    function writeLine(message: string): void {
        const safe = secrets.reduce((line, secret) => line.replaceAll(secret, '[redacted]'), message);
        lines.push(safe);
        console.log(safe);
    }

    try {
        const envFile = [resolve(projectDirectory, '.env'), resolve(projectDirectory, '..', '.env')]
            .find(path => existsSync(path));
        if (envFile) process.loadEnvFile(envFile);
        const modelId = required('PARALLELMODEL_MODEL_ID');
        const computeSize = required('PARALLELMODEL_COMPUTE_SIZE');
        const encryptionKey = required('PARALLELMODEL_ENCRYPTION_KEY_1');
        const clientSecret = required('PARALLELMODEL_CLIENT_SECRET');
        secrets.push(encryptionKey, clientSecret);
        const parallelModelClient = new ParallelModelClient({
            region: required('PARALLELMODEL_REGION'),
            clientId: required('PARALLELMODEL_CLIENT_ID'),
            clientSecret, timeout: 300_000, autoRefreshToken: true,
            refreshBeforeExpiry: 120_000, retryOnUnauthorized: true, maxRetries: 3
        });
        const datasetFileName = 'pipeline.regression.csv';
        const datasetFilePath = [resolve(projectDirectory, 'Datasets', datasetFileName),
            resolve(projectDirectory, '..', 'Datasets', datasetFileName),
            ...(process.env.PARALLELMODEL_DATASETS_DIR ? [resolve(process.env.PARALLELMODEL_DATASETS_DIR, datasetFileName)] : [])
        ].find(path => existsSync(path));
        if (!datasetFilePath) throw new Error(`Dataset not found: Datasets/${datasetFileName}`);
        const parallelModelPipeline = parallelModelClient.pipelineClient.create(modelId, {
            mode: PipelineMode.DiagnosticTraining,
            allowIndependentPartitionFitForDiagnostics: true,
            computeSize,
            defaultOutputKeyReference: 'key',
            resolveEncryptionKey: () => encryptionKey,
            apiTimeout: 300_000,
            pollingInterval: 30_000,
            statusTimeout: 30 * 60_000
        }).configure(
            PipelineSteps.datasetUpload(datasetFilePath, "target", undefined, PipelineDataKind.Numeric),
            PipelineSteps.modelSelection((dataset, outputName): TrainTestSplitJobSendRequestModel => ({
                input: {
                    input_blob_id: dataset.blobId,
                    feature_columns: [...dataset.featureColumns],
                    target_column: dataset.targetColumn!,
                    file_format: dataset.fileFormat,
                    algorithm_type: "train_test_split",
                    algorithm_params: {
                        test_size: 0.2,
                        random_state: 42,
                        shuffle: true,
                        stratify: false
                    },
                    evaluation: {
                        test_size: 0.2,
                        random_state: 42,
                        shuffle: true,
                        stratify: false
                    },
                    generate_graphs: false
                },
                output: { name: outputName, tags: ["pipeline", "model-selection"] },
                request_timeout_seconds: 300
            })),
            PipelineSteps.impute((partition, outputName): SimpleImputerJobSendRequestModel => ({
                input: {
                    input_blob_id: partition.blobId,
                    classifier_type: "SimpleImputer",
                    classifier_params: {
                        strategy: "mean",
                        add_indicator: false,
                        keep_empty_features: true
                    },
                    data_type: "numeric",
                    feature_columns: [...partition.featureColumns],
                    file_format: partition.fileFormat,
                    missing_tokens: ["", "NA", "NaN", "nan", "null", "?"],
                    target_column: partition.targetColumn!,
                    keep_other_columns: true,
                    evaluation: {
                        test_size: 0.2,
                        random_state: 42,
                        shuffle: true
                    },
                    generate_graphs: false
                },
                output: { name: outputName, tags: ["pipeline", "impute"] },
                request_timeout_seconds: 300
            })),
            PipelineSteps.preprocessing((partition, outputName): StandardScalerJobSendRequestModel => ({
                input: {
                    input_blob_id: partition.blobId,
                    preprocessor_type: "StandardScaler",
                    preprocessor_params: {},
                    feature_columns: [...partition.featureColumns],
                    target_column: partition.targetColumn,
                    file_format: partition.fileFormat,
                    keep_other_columns: true,
                    generate_graphs: true
                },
                output: { name: outputName, tags: ["pipeline", "preprocessing"] },
                request_timeout_seconds: 300
            })),
            PipelineSteps.ensemble((partitions, outputName): StackingRegressorJobSendRequestModel => ({
                input: {
                    train_blob_id: partitions.train.blobId,
                    test_blob_id: partitions.test.blobId,
                    classifier_type: "StackingRegressor",
                    classifier_params: {
                        estimators: [
                            {
                                name: "tree",
                                estimator_type: "DecisionTreeRegressor",
                                estimator_params: {
                                    max_depth: 4
                                }
                            },
                            {
                                name: "ridge",
                                estimator_type: "Ridge",
                                estimator_params: {
                                    alpha: 1.0
                                }
                            }
                        ],
                        final_estimator: {
                            name: "final",
                            estimator_type: "Ridge",
                            estimator_params: {
                                alpha: 1.0
                            }
                        },
                        cv: 3,
                        passthrough: true
                    },
                    feature_columns: [...partitions.train.featureColumns],
                    file_format: partitions.train.fileFormat,
                    data_type: "numeric_table",
                    target_column: partitions.train.targetColumn!,
                    generate_graphs: true
                },
                output: { name: outputName, tags: ["pipeline", "ensemble"] },
                request_timeout_seconds: 1800
            })),
            PipelineSteps.predict("Auto", [0.2, -0.1, 0.4, -0.2, 0.1, 0.3, -0.4, 0.5], PipelinePredictionInputKind.Transformed)
        );

        const pipelineRunResult = await parallelModelPipeline.runAsync({
            onResponse(event) {
                writeLine(`${event.module}/${event.algorithm} | ${event.partition} | ${event.operation}`);
                writeLine(JSON.stringify(event.response) ?? 'undefined');
            }
        }, AbortSignal.timeout(119 * 60_000));
        writeLine(`Pipeline status: ${pipelineRunResult.status}; EvaluationReady: ${pipelineRunResult.evaluationReady}`);
        if (pipelineRunResult.status !== PipelineExecutionStatus.Succeeded) {
            const message = pipelineRunResult.status === PipelineExecutionStatus.Cancelled
                ? 'Pipeline cancelled.' : 'Pipeline failed.';
            throw new Error(message, { cause: pipelineRunResult.failure?.exception });
        }
    } catch (error) {
        writeLine(inspect(error));
        throw error;
    } finally {
        await mkdir(dirname(logFile), { recursive: true });
        await writeFile(logFile, lines.join('\n') + '\n', 'utf8');
    }
}, 120 * 60_000);
