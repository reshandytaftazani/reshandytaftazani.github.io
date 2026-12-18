---
title: "SaveBite"
subtitle: "Food Rescue Request Board for a team project at Universitas Indonesia"
summary: "Match requests for ingredients with offers from other users."
screenshot:
  file: "board-desktop.png"
  caption: "SaveBite’s Food Rescue Request Board showing open and fulfilled requests."
  width: 1440
  height: 1781
type: "project"
order: 4
category: "PLATFORM & WEB"
status: "Team coursework"
role: "Request Board developer"
timeline: "Oct–Dec 2026"
checkedAt: "2026-12-17"
skills: ["python","git","cicd","defensive-programming"]
techStack: ["Python","Django"]
problem: "Someone seeking ingredients needs a way to collect offers and choose a helper."
flow: "Request → offers → helper selection → fulfillment"
cv: "Implemented request and offer models for SaveBite’s Food Rescue Request Board and worked on API tests and cache controls for personalized responses."
githubUrl: "https://github.com/PBP-D-Kelompok-8/SaveBite"
runCommand: "python manage.py runserver"
revision: "938d9b3f5f1bbcf9fd9730dcf186b1cef20968fd"
evidence: ["Readme.md","request_board/models.py","request_board/services.py","request_board/views.py","manage.py"]
metrics:
  - label: "Contribution"
    value: "Module 4"
    detail: "Food Rescue Request Board in the SaveBite team project."
  - label: "Integrity"
    value: "Quantity"
    detail: "The database requires a positive requested quantity."
---

## 1. Overview

SaveBite is a Django team project for the Platform-Based Programming course at Universitas Indonesia.

## 2. My Module: Food Rescue Request Board

I worked on Module 4. My contributions include the request and offer models, acceptance tests and cache handling for personalized responses.

## 3. Engineering Decisions

The service layer separates creating a request, offering help, selecting an offer and marking a request fulfilled. The idempotent creation path associates an owner and key with a digest of the request payload.

## 4. Documentation & Transparency

The team README assigns module responsibilities. The linked source covers the board's data model, service functions and views.

## 5. Notes

Use the Django development command from the repository root after configuring the environment and applying migrations.
