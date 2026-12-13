## The problem

A thought can arrive faster than I can decide where to put it. If I have to choose a folder, name a document, or open something from a list, the tool is asking me to organize before I’ve even captured the thought. Later, I may remember the words I wrote without remembering where I put them.

I wanted the first visit to feel like opening a blank page, and the next visit to feel like picking up where I left off. The product goal was to make the first keystroke easy, then offer ways to find and export the writing later.

## Inspiration and references

The main inspiration was Andrej Karpathy’s [The append-and-review note](https://karpathy.bearblog.dev/the-append-and-review-note/). He describes keeping one note in Apple Notes, adding quick thoughts and tasks at the top, and revisiting the text as needed. I took the idea of having a consistent place to write and applied it to a browser editor. Notes opens on today’s writing and stores entries by day. The “one file” idea describes the experience of having one place to return to.

Two related references help explain the design:

- [todo.txt](https://github.com/todotxt/todo.txt) shows how useful a portable, searchable plain-text format can be, even for tasks. In Notes, Markdown export lets someone take their writing to another tool.
- [iA Writer’s guide to writing with focus](https://ia.net/writer/how-to/write-with-focus) shows how an editor can give writing most of the screen. Notes takes a similar approach to visual hierarchy, with the editor as the main surface and search, export, and theme controls at the edges.

## Screens

## Design decisions

1. **Put the editor one click away.** The landing page has one primary action. For the interview demo, I hid sign-in so the first thing a visitor tries is writing. Account sign-in is implemented as a separate option for deployments that want it.
2. **Give writing the most space.** The editor is borderless and the controls are compact. Search opens on demand, and a small status line tells the user when writing is saved on this device or when saving fails.
3. **Save as the user writes.** There’s no Save button to remember. Guest notes go to browser storage, and I label the save location so users can tell where their writing lives. Export gives them a way to keep a copy outside the app.
4. **Keep writing searchable and portable.** Search highlights matches inside the current note. Users can export to Markdown, plain text, PDF, or Word.
5. **Treat AI as an editing action.** I built a refinement path that receives the paragraph being finished, validates the response, and applies it as an undoable edit. The demo runs without hosted AI, so the writing workflow can be shown without relying on an external model call.

## Design engineering

The smallest interaction turned out to be the most interesting. When a writer presses Enter, they expect a new line immediately. In the AI-enabled mode, I separate that editor action from the network request. The editor saves the paragraph split and moves the caret first. When the refinement comes back, it only applies if the source text still matches. That keeps a late response from overwriting a sentence the writer has already revised.

I also tested mobile keyboard events and text composition. A phone keyboard can insert a paragraph through a different event from a desktop Enter key, and Enter can confirm composed text in some input methods. The editor handles those cases separately so the right action happens at the right time.

For account-based sync, the Worker checks a saved note’s revision before replacing it. A stale save becomes a conflict the user can resolve. In the guest demo, drafts stay in the browser and the save indicator reflects that simpler storage model.

## Tech stack

- **Interface:** React, TypeScript, React Router, and Vite.
- **Editor and UI:** Tiptap and ProseMirror for the document, selection, and undo history. Tailwind CSS and OpenAI Apps SDK UI for interface components.
- **Storage and deployment:** Browser storage for the guest demo. Cloudflare Workers serves the app and API. Cloudflare D1 stores account notes and revision data in the account-enabled setup.
- **Optional capabilities:** Better Auth with Resend for email-code sign-in. OpenAI for account-gated refinement. These are separate from the guest demo.
- **Verification:** Node’s test runner, jsdom for editor interactions, and Miniflare for Worker and D1 tests.
