# ParallelModel TypeScript workspace

Use Node.js 20 or newer. From the directory containing this README and package-lock.json, run:

```powershell
npm ci
npm test
```

The test command builds the SDK, compiles the tests, and runs Jest. The LinearSVC pipeline test imports the built SDK and mocks HTTP responses. It runs without credentials.

The SDK lives in `parallelmodel.sdk`. Place Jest test files directly in `parallelmodel.sdk.tests` with the suffix `.test.ts`. Run `npm run build` to build the SDK alone.
