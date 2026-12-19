---
title: "LeakGuard ML"
subtitle: "A proposal for detecting temporal leakage in ML evaluation"
type: "concept"
order: 5
category: "VERIFICATION"
status: "Concept"
role: "Concept author"
timeline: "Planned"
checkedAt: "2026-12-17"
techStack: ["Python (proposed)"]
problem: "A feature may include information unavailable at prediction time."
flow: "Proposed input → timestamp check → diagnostic"
evidence: []
metrics:
  - label: "Stage"
    value: "Concept"
    detail: "No implementation is presented here."
  - label: "Scope"
    value: "Proposed"
    detail: "Check feature availability against prediction time."
---

## 1. Problem Context & Architectural Motivation

A historical observation may only become available after a prediction is made.

## 2. System Architecture Blueprint

A feature can describe an earlier event and still arrive too late for a prediction. The proposed checker would follow three steps.

1. **Collect timestamps.** Keep the event time, publication time and prediction cutoff for each feature.
2. **Compare availability.** Check whether the source published the feature by the cutoff. Flag missing publication times for review.
3. **Report the decision.** Show the feature name, the cutoff and how late the value arrived.

## 3. Implementation Contracts & Verification

For a prediction at noon, a reading recorded at 10:00 and published at 11:00 would pass. Publishing the same reading at 13:00 would trigger a warning. The event time stays the same in both cases.

## 4. Key Engineering Takeaways

This is a design proposal. There are no implementation results or benchmarks to report.
