---
title: "Finance Tracker"
subtitle: "Personal finance with integer rupiah amounts"
summary: "Track spending and monthly budgets in whole rupiah."
type: "project"
order: 3
category: "SYSTEMS & DATA"
status: "Self-hosted"
role: "Developer"
timeline: "Oct 2026"
checkedAt: "2026-12-17"
skills: ["react","sqlite","python","typescript","bash","fastapi","clean-architecture","pydantic-v2","docker","pytest","git","cicd","defensive-programming"]
techStack: ["Python","FastAPI","SQLite","Alembic","React","TypeScript"]
problem: "Transactions need exact amounts and queries scoped to their owner."
flow: "React → FastAPI → owner filter → SQLite"
cv: "Built a personal finance app with integer rupiah accounting, owner-scoped transaction filters and explicit database migrations."
githubUrl: "https://github.com/reshandytaftazani/finance-tracker"
runCommand: "cd backend && python -m scripts.migrate && python -m scripts.seed && python -m app"
revision: "23d3a4b6d885fb2e4e09172d169cc16faed8135b"
evidence: ["README.md","backend/app/api/transactions.py","backend/scripts/migrate.py","backend/scripts/seed.py","backend/app/__main__.py","backend/app/api/budgets.py"]
metrics:
  - label: "Amounts"
    value: "Integer IDR"
    detail: "Transaction amounts use whole rupiah."
  - label: "Access"
    value: "Owner ID"
    detail: "Transaction lookups filter by owner and transaction ID."
---

## 1. Overview

A React client and FastAPI backend support a local personal ledger.

## 2. Problem

A transaction ID alone does not establish ownership. The API also checks the current owner when retrieving a record.

## 3. Approach

The transaction API represents amounts as integers. It rejects a minimum amount greater than the maximum.

## 4. Engineering Decisions

Schema upgrades and local bootstrap are explicit steps. The seed script creates the initial owner and categories in local mode and leaves an existing owner unchanged.

## 5. Features

The transaction list supports amount filters. The application also tracks monthly category budgets.

## 6. Scope & Status

The command starts the local backend. From the repository root use a shell supporting && such as PowerShell 7, activate the backend environment, install its requirements and configure backend/.env for local use first. The frontend starts separately. The shared DAG below is an illustrative exercise.
