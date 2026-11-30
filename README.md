# Together: Functional Prototype (CSC3045 Team 25)

Phase 3, Play 7: Functional prototype (Design Thinking Toolbox p. 192).
This is our **functioning (executable) prototype**: the core of the Together app,
working in real code. Angular + TypeScript, frontend only, data saved in the browser
(localStorage). No backend or login.

## Run it

**In the browser (no install):** open the repo in StackBlitz:
`https://stackblitz.com/github/<owner>/<repo>`

**Locally:**
```
npm install
npm start
```
Then open http://localhost:4200

## Project structure

| File | What it does |
| --- | --- |
| `src/app/models/community-event.ts` | The shape of an event |
| `src/app/data/sample-events.ts` | Sample events (same as the Figma prototype) |
| `src/app/services/event.service.ts` | Events list + My calendar logic and localStorage |
| `src/app/event-list/` | "Events near you" list (story 1) |
| `src/app/my-calendar/` | "My calendar" (stories 3 and 4) |
| `src/styles/_together-palette.scss` | The Together colour palette (Teal & Purple), one colour per role |
| `src/styles.scss` | Global styles: large text and buttons, using the palette |

## User stories (from Play 6: User Stories + estimating)

Update this list at the start of the play with the stories the team chose.

- [x] **Story 1:** As an older user, I want to see a list of local events so that I can find something to go to.
  - Each event shows title, place, date/time and "Getting there" info. *(Done before the play.)*
- [x] **Story 2:** As an older user, I want to add an event to my calendar so that I don't forget it.
  - Pressing "Add to calendar" saves the event.
  - The button changes to "✓ In your calendar".
  - The event is still saved after refreshing the page.
- [x] **Story 3:** As an older user, I want to see my calendar so that I know what I've planned.
  - My calendar lists every saved event with title, date and place.
  - If nothing is saved, it says "No events yet."
- [x] **Story 4:** As an older user, I want to remove an event from my calendar so that it stays up to date.
  - Pressing "Remove" takes the event out of My calendar.
  - It stays removed after refreshing the page.

## How it works

- `EventService` holds the list of events and the ids of saved events.
- Saved ids are stored in the browser's localStorage, so My calendar survives a page refresh.
- `EventList` shows every event with an "Add to calendar" button (or "✓ In your calendar" once saved).
- `MyCalendar` shows the saved events with a "Remove" button.
- Colours come from `src/styles/_together-palette.scss` (Teal & Purple, chosen by team vote).

## Functional play plan (30 mins): walkthrough and testing

The code was written before the play by Abi; the team reviews and tests it together.

| Time | Step |
| --- | --- |
| 0-2 | Start recording, share screen, everyone says their name |
| 2-12 | Code walkthrough: project structure, palette file, EventService (localStorage), the two components |
| 12-17 | Demo: add an event, refresh the page, remove it |
| 17-25 | Team testing: each person opens the StackBlitz link and checks one user story against its acceptance criteria |
| 25-30 | Feedback: what works, what is missing, what to change for the Final prototype. Stop recording |

Feedback from the play is recorded as GitHub issues or Miro sticky notes.
