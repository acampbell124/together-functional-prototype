# Together: Functional Prototype (CSC3045 Team 25)

Phase 3, Play 7: Functional prototype (Design Thinking Toolbox p. 192).
This is our **functioning (executable) prototype**: the main flow of the Together app from the
Figma prototype, working in real code. Angular + TypeScript, frontend only, data saved in the
browser (localStorage). No backend or real login.

## Run it

**In the browser (no install):** https://stackblitz.com/github/acampbell124/together-functional-prototype

**Locally:**
```
npm install
npm start
```
Then open http://localhost:4200

## Links

- **Live app:** https://acampbell124.github.io/together-functional-prototype/
- **Source code:** https://github.com/acampbell124/together-functional-prototype
- **Download the code (zip):** https://github.com/acampbell124/together-functional-prototype/archive/refs/heads/main.zip
- **Open in StackBlitz (no install):** https://stackblitz.com/github/acampbell124/together-functional-prototype

## The flow (same as the Figma prototype)

Log In → Events near you → Event details → Bring a friend → My calendar → Profile

| Screen | What works |
| --- | --- |
| Log In | "Send me a code" or "Use my email instead" goes to the events (no real code is sent) |
| Events near you | Event cards with date, place, price and people going; filter chips (All, Coffee & chat, Walking, Quizzes, Free) |
| Event details | When, where, Open in Maps (real Google Maps link), what happens, who leads it, reminder choice |
| Bring a friend | Choose a friend and send an invite, or go on your own; "Invite someone new" adds a friend |
| My calendar | Saved events with who you're going with and the reminder; Change reminder; Remove |
| Profile | Friends (with "Add a friend"), reminder switches, text size, helpline, sign out |
| Every screen | "Aa Text size" pop-up: A / A+ / A++ makes all text bigger and is remembered |
| Adding new friends | "Add a friend" pop-up (name and phone number; tap the fields to fill in Sarah for the demo). Added friends are saved in localStorage, show on Bring a friend and Profile, and start from the sample friends Mary and John |

Not coded (Figma only): carer setup and carer view, calendar sharing.

## User stories (from Play 6: User Stories + estimating)

- [x] **Story 1:** As an older user, I want to see a list of local events so that I can find something to go to.
- [x] **Story 2:** As an older user, I want to add an event to my calendar so that I don't forget it.
  - Pressing "Add to calendar" saves the event and shows "✓ added to your calendar".
  - The event is still saved after refreshing the page.
- [x] **Story 3:** As an older user, I want to see my calendar so that I know what I've planned.
  - My calendar lists every saved event with date, place, who I'm going with and the reminder.
- [x] **Story 4:** As an older user, I want to remove an event from my calendar so that it stays up to date.
  - Pressing "Remove" takes the event out, and it stays removed after a refresh.
- [x] **Story 6:** As an older user, I want to bring a friend so that I don't have to go alone.
- [x] **Story 5 (partly):** I can choose a phone call or text reminder for each event (no real call or text is sent).

## Project structure

| File | What it does |
| --- | --- |
| `src/app/app.routes.ts` | The screens and the flow between them |
| `src/app/pages/` | One folder per screen: log-in, event-list, event-details, bring-a-friend, my-calendar, profile |
| `src/app/shared/` | The header and bottom navigation used on every screen |
| `src/app/services/event.service.ts` | The list of events |
| `src/app/services/calendar.service.ts` | My calendar: add, remove, change reminder, saved in localStorage |
| `src/app/services/friend.service.ts` | My friends: add a friend, saved in localStorage (starts with Mary and John) |
| `src/app/services/settings.service.ts` | Text size (saved) and the pop-ups |
| `src/app/data/` | Sample events and friends (same as the Figma prototype) |
| `src/styles/_together-palette.scss` | The Together colour palette (Teal & Purple), one colour per role |
| `src/styles.scss` | All styles; sizes use rem so the text size setting scales everything |
| `public/images/` | Event photos (see the README.txt in that folder) |

## Functional play plan (30 mins): walkthrough and testing

The code was written before the play by Abi; the team reviews and tests it together.

| Time | Step |
| --- | --- |
| 0-2 | Start recording, share screen, everyone says their name |
| 2-10 | Code walkthrough: routes (the flow), the services, one page component, the palette file |
| 10-17 | Demo the full flow: log in, find the Coffee Morning, bring Mary, check My calendar, change text size |
| 17-25 | Team testing: each person opens the StackBlitz link and checks one user story against its acceptance criteria |
| 25-30 | Feedback: what works, what is missing, what to change for the Final prototype. Stop recording |

Feedback from the play is recorded as GitHub issues or Miro sticky notes.
