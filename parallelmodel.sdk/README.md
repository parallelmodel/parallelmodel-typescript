# ParallelModel TypeScript SDK

TypeScript port of the supplied `ParallelModel.Sdk(7).zip` C# SDK (version 1.0.0). Supports Node.js 20+ with native Fetch, FormData, Blob and Web Crypto. Browser-compatible network and Blob operations are available where CORS permits; **client credentials must remain on a trusted server, never in public browser code**.

## Install / build

```sh
npm install
npm run build
npm pack
```

Install the resulting `.tgz` into your application with `npm install ./parallelmodel-sdk-1.0.0.tgz`. The ZIP also includes the built `dist` directory. The package uses ESM with TypeScript declaration files and no runtime npm dependencies.

## Authentication and model management

```ts
import {
  ParallelModelClient, ModelType, ModelEnvironment, ModelAccessType
} from '@parallelmodel/sdk';

const client = new ParallelModelClient({
  region: 'uk1',
  clientId: process.env.PARALLELMODEL_CLIENT_ID!,
  clientSecret: process.env.PARALLELMODEL_CLIENT_SECRET!,
});

await client.authenticateAsync(); // also performed automatically when needed

const model = await client.modelClient.createAsync({
  name: 'Example',
  modelType: ModelType.MachineLearning,
  environment: ModelEnvironment.Testing,
  accessTypes: ModelAccessType.TypeScript,
});
```

Default API bases: `https://api.parallelmodel.io/auth/` and `https://api.parallelmodel.io/core/`. Model creation, retrieval, listing and deletion use **Auth**, not Core. The source's fixed OAuth scope string is preserved and may be overridden with `scope` when appropriate for the subscription. Token caching, refresh, retry on 401, configurable authentication retries, and `X-ParallelModel-Region` are included.

## Dataset, blobs and jobs

```ts
import { DatasetPredefinedValues } from '@parallelmodel/sdk';

const modelId = model.id!;
const encryptionKey = process.env.PARALLELMODEL_ENCRYPTION_KEY!;
const computeSize = 'cpu.0p5c.1gi';

const sent = await client.datasetClient.sendAsync(modelId, {
  input: {
    package_type: DatasetPredefinedValues.DatasetPackageTypes.ScikitLearn,
    algorithm_type: DatasetPredefinedValues.DatasetAlgorithmTypes.LoadIris,
    algorithm_params: {},
  },
  output: { name: 'iris.zip', record_type: 'Generic', access_tier: 'Hot' },
  request_timeout_seconds: 300,
}, computeSize, encryptionKey);

const status = await client.datasetClient.statusAsync(modelId, sent.job_id!, computeSize);
console.log(status);
// After successful completion:
const result = await client.datasetClient.resultAsync(modelId, sent.job_id!, computeSize, encryptionKey);
console.log(result);
```

Use `blobClient.uploadAsync(modelId, './dataset.csv', encryptionKey, 'dataset.csv')` on Node.js, or pass a Blob/File or `{ bytes, fileName, contentType }` instead of a local file path. Downloads return `Uint8Array`, with a Node file helper available.

All 19 job clients are exposed through `ParallelModelClient`: Dataset, ModelSelection, Impute, Preprocessing, FeatureExtraction, FeatureSelection, RandomProjection, Decomposition, Cluster, Svm, Tree, LinearModel, Ensemble, GaussianProcess, Isotonic, KernelRidge, NaiveBayes, Neighbors and NeuralNetwork. Each has send, cancel, status, log, result, extract and download operations. The Dataset client's extract/download endpoints differ from ordinary artifact endpoints exactly as in the C# source.

Direct prediction uses `predictClient.sendAsync(modelId, request, modelEncryptionKey)`. Input and output encryption keys must be Base64 strings encoding exactly 32 bytes. Two-partition trainers accept train and test encryption keys separately.

## Pipeline

The pipeline uses a configuration of step factories, followed by `runAsync()`. Each factory receives the current dataset or partition references (including blob IDs and feature schema) and a generated output name. For example, using an existing CSV blob:

```ts
import {
  PipelineSteps, PipelineMode, PipelineDataKind,
  type TrainTestSplitJobSendRequestModel,
  type DecisionTreeClassifierJobSendRequestModel,
} from '@parallelmodel/sdk';

const pipeline = client.pipelineClient.create(modelId, {
  mode: PipelineMode.Training,
  computeSize,
  resolveEncryptionKey: () => encryptionKey,
  defaultOutputKeyReference: 'default',
  datasetInspection: { targetColumn: 'target', dataKind: PipelineDataKind.Numeric },
}).configure(
  PipelineSteps.datasetExisting('33333333-3333-4333-8333-333333333333'),
  PipelineSteps.modelSelection((dataset, name): TrainTestSplitJobSendRequestModel => ({
    input: {
      input_blob_id: dataset.blobId,
      feature_columns: [...dataset.featureColumns],
      file_format: dataset.fileFormat,
      algorithm_type: 'train_test_split',
      algorithm_params: { test_size: 0.2, random_state: 42, shuffle: true, stratify: true },
      evaluation: { test_size: 0.2, random_state: 42, shuffle: true, stratify: true },
      generate_graphs: true,
      target_column: dataset.targetColumn!,
    },
    output: { name },
  })),
  PipelineSteps.tree((partitions, name): DecisionTreeClassifierJobSendRequestModel => ({
    input: {
      train_blob_id: partitions.train.blobId,
      test_blob_id: partitions.test.blobId,
      classifier_type: 'DecisionTreeClassifier',
      classifier_params: { criterion: 'gini', splitter: 'best', random_state: 42 },
      feature_columns: [...partitions.train.featureColumns],
      file_format: partitions.train.fileFormat,
      target_column: partitions.train.targetColumn!,
      tree_artifacts: { plot_max_depth: 3, text_max_depth: 5, dot_max_depth: null,
        precision: 3, filled: true, rounded: true, node_ids: false,
        proportion: false, fontsize: 10 },
    },
    output: { name },
  })),
);

const run = await pipeline.runAsync({
  onResponse: (event) => console.log(event.operation, event.response),
  onError: (failure) => console.error(failure.exception),
});
console.log(run.status, run.model?.modelBlobId);
```

Other dataset sources: `datasetGenerate(packageType, algorithmType, params, ...)`, `datasetGenerateRequest(algorithmType, factory, ...)`, `datasetUpload(source, targetColumn, ...)`. Optional prediction is last, using `predict` or `predictRows`; the resulting model can also be used externally through `predictClient`.

The original pipeline prohibits independently fitted transformations in normal training mode. Use `DiagnosticTraining` (or `PreparationOnly`) with `allowIndependentPartitionFitForDiagnostics: true` only for diagnostics, not valid held-out evaluation. Raw-input prediction after transformations is not supported. CSV/TSV inspection requires an identifiable target column and extracts features, row count and data types. Extraction transfers partition/model blob references automatically. Output names follow the source pipeline ZIP naming convention.

## Porting decisions and limitations

- Public TypeScript methods/properties use camelCase, keep the `Async` suffix, and accept `AbortSignal` in place of `CancellationToken`. All client and pipeline timeouts are **milliseconds**; the server request JSON field `request_timeout_seconds` stays in seconds.
- Wire interfaces keep the original JSON names (`train_blob_id`, `model_id`, etc.), not C# PascalCase. Nested DTO types use flattened names with an underscore. C# model enums retain numeric/bit flag values; pipeline-only enums are string-valued. UUIDs and dates are strings. `JsonElement` and arbitrary payloads are `unknown`.
- The port uses TypeScript interfaces, not instantiated DTO classes. C# DataAnnotations and `IValidatableObject` runtime validators are not fully replicated. Common send defaults, key validation and transport-level checks are implemented; provide algorithm-specific settings explicitly. Some response DTO members without C# required modifiers are optional in TypeScript.
- Cluster returns algorithm-specific send responses, shared status and extract objects, and log entries with string-valued logs.
- The dataset, model selection, preprocessing, feature selection, and impute clients unwrap send/status/log/cancel envelopes, and JSON-encoded log objects are decoded. JSON-returning clients keep raw response shapes. This is not a byte-for-byte recreation of all C# serialization/converter or exception behavior.
- Pipeline orchestration is implemented but its edge-case callback/retry/timeout behavior is not fully verified against the C# runtime. Dataset inspection and local blob transfers buffer data in memory. No C# binaries, NuGet artifacts, or nested build archives are included.
- The separate workspace `ParallelModel.Sdk.UnitTests` uses a mocked Fetch transport. No live credentials or deployed API were used. Live integration testing is required before production use.

## Verification

Strict TypeScript compilation and all eight mocked Jest tests passed.
