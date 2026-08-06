# Mobile ↔ Web Parity Plan

**Linear epic:** [MOB-101](https://linear.app/nextstepai/issue/MOB-101/epic-bring-mobile-ui-and-functionality-to-web-parity)  
**Project:** [Mobile App Frameworks](https://linear.app/nextstepai/project/mobile-app-frameworks-d348023c3112)  
**Audit date:** 2026-08-06

## Verdict

Yes — and most of the work is already ticketed. Teacher UI is largely designed/wired; the remaining gap to web parity is **student UI + live student data**, **production auth**, and **teacher grading depth**, not a greenfield rewrite.

| Area | Milestone progress (approx.) | Status |
|---|---|---|
| Phase 0 — Foundation & Auth | ~14% | Blocks production |
| Phase 1 — Grading Loop | ~33% | Partial live wiring done; queue/gradebook depth open |
| Phase 2 — Home & Comms | ~100% | Teacher home/comms/course cluster Done |
| Phase 3 — AI, Profile & Polish | ~17% | Streaming assistant done; polish/push open |
| Phase 4 — Student Live Data | ~46% | Scaffolding Done; academic/shared live wiring open |
| UI Parity Backend Wiring | ~78% | Teacher wiring Done; student MOB-88/89 open |

Mobile App team backlog at audit: **~43 Done / ~57 open**.

## What “on par with web” means

Primary LMS jobs work on iOS for teacher and student:

- Auth (tenant discovery + Supabase)
- Dashboard / Home
- Courses (home, grades, discussion, announcements, resources, settings)
- Student work (assignments, quizzes, labs)
- Teacher grading (queue, Grade Now, gradebook)
- Messages, notifications, profile/settings, calendar
- AI assistant

**Not required for parity:** platform-admin surfaces, pixel-identical desktop chrome, or desktop spreadsheet gradebook layout.

## Critical path (recommended order)

1. **Close design** — [MOB-1](https://linear.app/nextstepai/issue/MOB-1) (In Review) + [MOB-69](https://linear.app/nextstepai/issue/MOB-69) / [MOB-2](https://linear.app/nextstepai/issue/MOB-2) student UI  
2. **Unblock auth** — [MOB-5](https://linear.app/nextstepai/issue/MOB-5) → [MOB-6](https://linear.app/nextstepai/issue/MOB-6) → [MOB-9](https://linear.app/nextstepai/issue/MOB-9) (+ [BES-90](https://linear.app/nextstepai/issue/BES-90))  
3. **Student live wiring** — [MOB-88](https://linear.app/nextstepai/issue/MOB-88) (+ MOB-73–75, 78, 80) then [MOB-89](https://linear.app/nextstepai/issue/MOB-89)  
4. **Teacher grading completion** — MOB-20–26  
5. **Polish + TestFlight** — tokens (MOB-53–57), push (MOB-59–62), [MOB-68](https://linear.app/nextstepai/issue/MOB-68)

## Surface matrix

| Surface | Web | Mobile UI | Mobile live data |
|---|---|---|---|
| Auth / tenant | Yes | Partial | Open (MOB-5/6/9) |
| Teacher Home | Yes | Done (Figma) | Done (MOB-84) |
| Teacher courses | Yes | Done | Done (MOB-86) |
| Teacher grading | Yes | Partial | Partial (MOB-85 Done; MOB-20–26 open) |
| Teacher messages / notifications | Yes | Done | Done (MOB-87 / MOB-84) |
| Teacher assistant / profile / calendar | Yes | Partial | Partial (MOB-87 Done; polish open) |
| Student Home / courses | Yes | In progress (MOB-69/2) | Scaffold Done; wire open (MOB-88) |
| Student assignments / quizzes / labs | Yes | In progress | Open (MOB-73–75, 78, 80) |
| Student messages / profile / calendar / notifications / assistant | Yes | In progress | Open (MOB-89) |
| Shared settings sync | Partial | N/A | [WEB-83](https://linear.app/nextstepai/issue/WEB-83) open |
| Platform admin | Yes | Out of scope | — |

## Design references

- [NextStep Mobile (Figma)](https://www.figma.com/design/51pK8DPmKrtYP9QH336Izk/NextStep-Mobile?node-id=74-6722)
- [NextStep Mobile Make](https://www.figma.com/make/ENw6Z9KYslPiq1cVINRBax/NextStep-Mobile-Make)

## How to execute

Work lives in the **iOS app repo** and **nextstep-api-gateway**, not this HQ dashboard. Prefer activating existing Mobile App Frameworks tickets under [MOB-101](https://linear.app/nextstepai/issue/MOB-101/epic-bring-mobile-ui-and-functionality-to-web-parity) rather than creating duplicates.

### Immediate next actions

1. Design: finish MOB-1 review; complete MOB-69 student screens  
2. Eng: pull MOB-5/6/9 into the active cycle (Phase 0)  
3. Eng: prioritize MOB-88 (largest remaining functionality gap vs web)  
4. Backend: keep BES-90 unblocked so mobile callers stay on the Cloudflare gateway  
