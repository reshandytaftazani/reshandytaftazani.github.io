---
title: "ModelArena"
subtitle: "Local ML experiments with shared cross-validation folds"
summary: "Compare ML models on the same training and test splits."
type: "project"
order: 1
category: "MACHINE LEARNING"
status: "In development"
role: "Developer"
timeline: "Nov 2026"
checkedAt: "2026-12-17"
skills: ["sqlite","python","pytorch","scikit-learn","numpy","pipeline-design","fastapi","clean-architecture","pydantic-v2","linux-os","pytest","chaos-testing","git","defensive-programming"]
techStack: ["Python","scikit-learn","PyTorch (CPU)","FastAPI","SQLite","NumPy","MLflow"]
problem: "How much of a score difference comes from changing the model seed?"
flow: "Synthetic data → fixed folds → CPU training → replay checks"
cv: "Built a local evaluation workflow for classification and regression. Compared repeated runs on small synthetic fixtures with timing excluded."
githubUrl: "https://github.com/reshandytaftazani/modelarena"
runCommand: "uv run --locked python -m apps.api.server"
revision: "7e4531713539bfc6cab4893472cd27dce755374c"
evidence: ["docs/VALIDATION.md","tests/integration/test_reproducibility.py","apps/api/server.py","apps/api/workers/runner.py","tests/integration/test_worker_lifecycle.py","ml/preprocessing/factory.py"]
metrics:
  - label: "Replay"
    value: "Five folds"
    detail: "Small synthetic fixtures on one Windows CPU environment."
  - label: "Seed study"
    value: "42, 43, 44"
    detail: "Model seeds varied while the split seed stayed at 42."
---

## 1. Overview

ModelArena compares candidate models on shared folds. The API and worker run separately. Start the API from the root of the locked Python environment and run `uv run --locked python -m apps.api.workers.runner` in a second terminal.

## 2. Problem

Changing the partition and the model seed together makes it difficult to attribute variation in a score.

## 3. Approach

The replay tests repeat five-fold classification and regression runs with fixed settings. A separate sensitivity study changes the model seed for random forests and multilayer perceptrons while keeping each task's folds fixed.

## 4. Engineering Decisions

The comparator checks individual values against an absolute tolerance of 1e-6 or a relative tolerance of 1e-5. It checks timings for finiteness separately.

## 5. Scope & Status

The November 1 Day 20 review records zero maximum deviation for the compared values on small synthetic fixtures. The run used a working tree with local changes. It establishes neither bitwise identity nor reproducibility on other machines. The seed study scored no holdout. Day 21 and gates G3 and G4 remain pending.

The GPU and pipeline simulations below are teaching examples. They do not measure this CPU implementation.
