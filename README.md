# Becoming Snapshot

A lightweight, AI-assisted prototyping tool that turns open-ended student reflections into structured, evidence-backed durable-skill insights—alongside an **Educator Lens** view with strengths-based check-in questions.

## Why I Built This
Traditional 1–5 surveys often compress a student’s growth into a single number without explaining the *why*. Inspired by the mission to help young people first *become* grounded individuals before *achieving*, **Becoming Snapshot** explores how authentic reflection can be mapped to observable human skills—such as **Grit & Perseverance**, **Purpose**, **Perspective-Taking**, **Growth Mindset**, and **Gratitude & Belonging**—with exact supporting quotes rather than opaque scores.

## Features
- **Dual Input (Text + Voice):** Type/paste a reflection, load one of three built-in sample scenarios, or use browser speech-to-text (`SpeechRecognition` / `webkitSpeechRecognition`) where supported.
- **Student Portrait (“Becoming Snapshot”):** Displays detected durable skills, illustrative rubric levels (`L1–L4`), exact quote evidence pulled from the text, and one concrete **Weekly “Becoming” Habit**.
- **Educator Lens:** Switches the interface to a teacher/advisor view showing rubric criteria, verbatim evidence, and supportive follow-up questions for student check-ins.
- **Zero-Config Fallback:** Runs completely client-side out of the box with a deterministic rubric analyzer—no API key required to test the live demo.

## Architecture
```text
+---------------------------------------------------------------+
|                        UI & View Layer                        |
|  - Reflection Input (Textarea + Sample Presets + Voice Toggle)  |
|  - Student Portrait View (Skills, Quotes, Weekly Habit)       |
|  - Educator Lens View (Criteria & Check-In Questions)          |
+-------------------------------+-------------------------------+
                                |
                                v
+---------------------------------------------------------------+
|                 State & Analysis Layer                        |
|  - React state (reflection text, view mode, analysis output)  |
|  - Deterministic local rubric matcher (zero-config demo)      |
+---------------------------------------------------------------+