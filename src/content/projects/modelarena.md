---
title: "ModelArena"
subtitle: "Local CPU experiments for tabular classification and regression"
summary: "Compare five model families on shared folds, then evaluate the selected model once on a separate holdout."
type: "project"
order: 1
category: "MACHINE LEARNING"
status: "Released v1.0.0"
role: "Developer"
timeline: "Dec 2026"
checkedAt: "2026-12-20"
skills: ["sqlite","python","pytorch","scikit-learn","numpy","pipeline-design","fastapi","clean-architecture","pydantic-v2","linux-os","pytest","chaos-testing","git","defensive-programming","react","typescript","cicd"]
techStack: ["Python","scikit-learn","PyTorch (CPU)","FastAPI","SQLite","NumPy","MLflow","React","TypeScript"]
problem: "How can you compare models without using the final test data to choose a winner?"
flow: "CSV → frozen splits → cross-validation → refit → one-time holdout → offline report"
cv: "Built a CPU-only platform for comparing five model families with fold-local preprocessing, nested tuning and a one-time holdout. Verified three end-to-end demos for v1.0.0."
githubUrl: "https://github.com/reshandytaftazani/modelarena"
runCommand: "uv run --locked --no-sync modelarena run"
revision: "483aa68d7dbaa0c1ff6280fc6735dc3bace826df"
evidence: ["CHANGELOG.md","docs/VALIDATION.md","docs/EXPERIMENT_PROTOCOL.md","docs/ARCHITECTURE_OVERVIEW.md","docs/MODEL_CARDS.md","apps/cli.py","ml/training/cv.py","apps/api/database/repository.py","experiments/configs/breast_cancer.json","experiments/configs/california_housing.json","experiments/configs/bank_marketing.json"]
metrics:
  - label: "Breast Cancer"
    value: "Holdout F1 0.9861"
    detail: "Logistic regression · Mean CV F1 0.9808 · 114 holdout rows."
  - label: "California Housing"
    value: "Holdout RMSE 0.4620"
    detail: "Histogram gradient boosting · Mean CV RMSE 0.4701 · 4,128 holdout rows."
  - label: "Bank Marketing"
    value: "Holdout AP 0.4537"
    detail: "Random forest · Mean CV average precision 0.4441 · 9,043 holdout rows."
---

## 1. Overview

ModelArena runs tabular experiments on a local CPU. A React dashboard talks to a FastAPI server, and a separate worker trains the models. After `uv sync --locked` and `npm --prefix apps/web ci`, the `modelarena run` command starts all three.

## 2. Choosing the split

The split depends on what the rows represent. Independent observations can use random folds. Grouped splits keep each group together, and temporal splits train on earlier records and validate on later ones. The platform supports binary classification, multiclass classification and regression.

Feature selection matters too. The Bank Marketing demo predicts the outcome before a call, so it excludes `duration`, which is only known afterwards.

## 3. Comparing models

Each candidate uses the same frozen folds. The five families include a Dummy baseline, logistic regression or Ridge, random forest, histogram gradient boosting and a PyTorch MLP. Each fold fits its own preprocessing steps on training rows. Optional hyperparameter searches use inner folds, and permutation importance uses validation rows.

## 4. Final evaluation

After selection, the worker refits the chosen model on the full training partition. SQLite records the one-time holdout evaluation for that dataset, target and task. MLflow tracks runs locally. Results can be saved as an offline ZIP report, and the fitted model can be exported as an authenticated JSON package.

## 5. Release verification

The v1.0.0 validation log records 912 passing pytest tests and 50 passing Playwright tests on Windows 11 CPU, with no failures or skips. All three demos produced verified offline reports. The scores shown here come from those runs. Higher F1 and average precision are better, while lower RMSE is better.
