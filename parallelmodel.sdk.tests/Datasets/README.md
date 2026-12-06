# Original CSV fixtures (not included in supplied archives)
Copy these exact files from the original C# test project's Datasets folder:
- pipeline.classification.csv (8 features, target)
- pipeline.binary.classification.csv
- pipeline.regression.csv
- pipeline.isotonic.regression.csv

The upload tests use target column `target` and numeric data. Use the original files to preserve the previously successful scenarios. Alternatively set PARALLELMODEL_DATASETS_DIR to the directory containing them.
