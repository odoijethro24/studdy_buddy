
# 🎓 Study Buddy: Professional Study Companion (Uganda Edition)

Welcome to **Study Buddy**, a high-fidelity companion tailored for Uganda's S.1–S.6 students (NCDC/UNEB syllabus).

## 🚀 Quick Setup
1. `npm install`
2. `npx expo start`

## 📖 Presentation Handbook
For students preparing to pitch or present this app, please refer to the [**STUDY_BUDDY_PRESENTATION_GUIDE.md**](./STUDY_BUDDY_PRESENTATION_GUIDE.md) in the root folder. This comprehensive guide covers the "why", "how", and "what" of the application in student-friendly language.

## 🏗️ Curricula & UX Design
This version enforces a strict **White & Deep-Dark** (#FFFFFF / #0B1020) visual system with Teal/Coral accents.

### 1. NCDC Curricula Mapping
Onboarding now offers S.1–S.6 class selection. Choosing a class pre-fills subjects with official NCDC/UNEB templates:
- **O-Level (S.1-S.4):** Compulsory subjects like Mathematics, Physics, and History are pre-loaded.
- **A-Level (S.5-S.6):** Includes General Paper (GP) as a compulsory requirement.

### 2. Timetable & Notification Resilience
- **Smart Scheduler:** Maps tasks into preferred study windows.
- **Boot Resilience:** Simulated native logic for re-registering alarms.
- **Exam Mode:** Specialized UNEB mode for increased revision frequency.

### 3. Local Migration Strategy
This prototype uses `localStorage` for the web simulation. The `changeClass` function implements a smart migration algorithm that preserves elective data while updating curriculum requirements.

## 📝 Creator Note
Conceptualized and developed for **S.3 Green** at **Greenhill Academy**.
> **"Made by Daria Mwiza Mugarura — S.3 Green, Greenhill Academy Kibuli"**

## 🛠️ Design Tokens
- **Base:** White (#FFFFFF) / Deep Dark (#0B1020).
- **Accents:** Teal (#0D9488) / Coral (#F43F5E).
- **Typography:** Outfit (Display) / Inter (Body).
