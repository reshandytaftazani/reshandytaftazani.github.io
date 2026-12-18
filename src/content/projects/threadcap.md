---
title: "Threadcap"
subtitle: "A Windows overlay for terminal agent sessions"
summary: "See which coding agent needs your input without switching terminals."
screenshot:
  file: "session-overview.png"
  caption: "Threadcap on Windows with sample Codex, OpenCode and Antigravity sessions."
  width: 700
  height: 460
type: "project"
order: 2
category: "SYSTEMS & DATA"
status: "Windows preview"
role: "Maintainer"
timeline: "Nov 2026"
checkedAt: "2026-12-17"
skills: ["git","rust","tauri","javascript"]
techStack: ["Rust","Tauri","JavaScript"]
problem: "A pending question can become stale while the user switches terminals."
flow: "Agent session → desktop snapshot → question check → response"
cv: "Maintain a Windows overlay for agent sessions. Added checks that reject stale OpenCode questions before forwarding a response."
githubUrl: "https://github.com/reshandytaftazani/Threadcap"
runCommand: "npm.cmd run dev"
revision: "52599e81eb42df2f0dc75f80c9b936910270c720"
evidence: ["README.md","package.json","src-tauri/src/main.rs","src-tauri/src/navigation.rs","src-tauri/src/opencode_questions.rs","src/session-model.js"]
metrics:
  - label: "Desktop"
    value: "Windows"
    detail: "Tauri hosts the overlay and Rust handles desktop commands."
  - label: "Input"
    value: "OpenCode"
    detail: "The handler checks the session and request IDs before forwarding an answer."
---

## From a notification to a terminal

Threadcap gathers terminal agent sessions in a Windows overlay. A user can inspect a session, return to a terminal or archive the session. The native app maintains terminal links for navigation.

## Handling a stale question

A user might open an OpenCode question and return after the terminal has closed. The Rust command looks up the session in a fresh snapshot and compares the request ID. It requires a connected session waiting for input and rejects archived sessions and closed terminals. Only then does it pass the answer to the OpenCode handler.

## Running the preview

Install the Windows build prerequisites listed in the README, quit the tray app and run `npm.cmd ci` in the repository root before starting development mode. The separate browser preview uses simulated sessions and decisions.
