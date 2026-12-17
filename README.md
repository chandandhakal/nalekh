# अक्षर / Akshar

A Nepali typing course built around readable text, clear finger guidance and useful practice. Static HTML, CSS and JavaScript; no runtime dependencies, accounts or backend.

## Included

- Seven foundations: letters, vowels, consonant families, nasal marks, conjuncts, sentences, numbers and dates.
- Eight reading lessons: six attributed literary excerpts across essay, story and poetry, plus two original office-document exercises.
- Separate Romanized Unicode, LTK Traditional Unicode and Preeti key sequences.
- Interactive keyboard with lit, translucent WebGL 3D hands above the keys, fixed-length articulated fingers and individual finger proportions, finger reaches and press feedback, opposite-hand Shift guidance, and per-cluster key sequences. “Watch this keystroke” demonstrates a press without changing the score. The overlay can be hidden, stays aligned when resized, and respects reduced-motion preferences. A lightweight SVG fallback is used if WebGL is unavailable. No 3D library or external model download is required.
- Guided practice and correction-based tests: full passage, one, three or five minutes.
- Searchable reading library, author/source details and vocabulary.
- Paused timing, mistake review drills, local session history, progress chart and CSV export.
- Responsive laptop and mobile layouts, semantic controls and reduced-motion support.

## Develop and validate

Use Node.js 20 or later. No package installation is required.

```sh
npm run dev
npm test
npm run build
```

Preview at http://127.0.0.1:5173. The build writes the static site to `dist/` and verifies that every passage compiles in all three layouts.

## Deploy to Vercel

Import this project into Vercel from a Git repository. Use:

| Setting | Value |
| --- | --- |
| Framework | Other |
| Build command | `npm run build` |
| Output directory | `dist` |
| Environment variables | None |

`vercel.json` includes the build and output settings. Hash navigation supports direct URLs such as `/#library` without rewrite rules. Publication is left to the project owner.

## Keyboard behavior

Select English / US (ABC on Mac) in the operating system. The app maps and checks the keys itself. A compatible input method or legacy font is needed only for typing outside the tutor.

- **Romanized Unicode** and **Traditional Unicode** use the published LTK key charts. Traditional Unicode is not interchangeable with Preeti or every OS-supplied Nepali layout.
- **Preeti** uses visual key order: `ls` for कि, `sd{` for कर्म, `g]kfn` for नेपाल. The screen renders Unicode, not a bundled Preeti font. It is a key-sequence tutor, not a general-purpose document converter or editor. Some valid alternate sequences are not accepted; follow the sequence taught here.
- **Special Preeti character:** ङ uses ª, entered with Alt+0170 on a Windows numeric keypad or Option+9 on a US Mac input source. A tutor button is available for laptops without a numeric keypad. This special character counts as one input event, not the individual Alt-code digits.
- **Punctuation assist:** when the layout has no mapping for source punctuation, that grapheme is explicitly labelled as a literal English punctuation step. This is an in-app assist, not an OS keyboard shortcut. The guide explains the distinction.
- Vowel signs and conjuncts stay grouped with their consonants. The character guide shows each key needed for the current cluster.
- Text entry via paste and IME composition is deliberately rejected; physical key practice requires English input. On-screen keys provide touch access.

## Scoring and persistence

WPM = currently correct keystrokes / 5 / active minutes. This is not a count of Nepali words. Accuracy = successful attempts / all attempts; corrected errors still count. Guided mode blocks incorrect keys; test mode records them and advances. Backspace removes the last entered key. Timed passages repeat to supply enough material.

Escape, leaving the browser window, changing tabs or navigating away pauses an active session. Resume explicitly. These are practice tests, not exam proctoring or certified exam scores.

Up to 300 completed sessions are stored in `akshar-history-v2`; preferences use `akshar-settings`. No data is uploaded by the app. Google Fonts makes font requests, and the hosting provider may retain normal access logs. System fonts are fallbacks. Old prototype history remains untouched but is not mixed into the new scoring schema.

## Content and source records

See [SOURCES.md](SOURCES.md) for source URLs, provenance and normalization. Literary titles and authors are displayed in the reading room and lesson detail view. Older spelling is retained. Office samples are clearly labelled original exercises.

To add a lesson, edit `content.js` with a stable ID, category, title, level, focus, text and tip. Literary additions also need author, source URL, source status and excerpt notes. Run `npm test` and `npm run build` after content changes.

## Validation

Automated checks cover all 99 lesson/layout combinations, known reference words, Preeti vowel/reph ordering, Unicode grapheme boundaries, punctuation assistance, Shift/finger mapping, guided errors, test correction, pause timing and timer deadlines. Browser checks covered lesson completion, mistake review, poetry sources, Preeti input, test correction, persisted results, library filtering and a 390px mobile viewport. Native Windows hardware and every browser/OS combination have not been tested.

### Government office letter practice
Six original Nepali letter exercises are available at `#letters`, with formatted document previews, guided typing, optional five-minute practice and UTF-8 text downloads for Word or LibreOffice. These fictional documents cover leave, records requests, progress reports, training nominations, meeting invitations and circulars. Formatting is self-guided and is not scored. All 33 lessons work in all three supported layouts.

### Malpot computer-operator course
Open `#malpot` for 12 ordered lessons: vocabulary, fictional record transcription, three original essays, four letters/applications, an internal note, a notice and a work report. Each lesson uses the existing guided hands, layouts and progress tracking; the detail view offers five-minute practice and a text download. Essays include structure guidance, and letters have formatted previews. Suggested accuracy targets are learning goals, not PSC marks. This is typing practice, not a land-registration application or legal workflow.

### Bharatpur exam workspace
The default entry is now the preparation dashboard. Existing lesson fragments redirect to tutor.html. Run npm test and npm run build. The generated dist/index.html and dist/tutor.html can also be opened locally without the server when kept together. File-mode storage varies across browsers. Web and file origins do not share local history.

The two supplied Bharatpur notices govern total marks, timing and pass thresholds. The provisional breakdown uses the [PSC Computer Operator syllabus](https://psc.gov.np/site_uploads/course/2024020706362365c324e776b76.pdf), pages 3–7 and 11–12. The municipal notice does not confirm negative marking, typing layout or specific software. Penalty is off by default. Study-day checkboxes represent planned minutes. Marks from user-completed rubrics are estimates.

The model bank is partial. Source links in bank.js are references for review, not a claim of independent verification or official past questions. GK coverage currently emphasizes constitutional rights and SDGs, and public management emphasizes governance and information rights. Verify amendments and current affairs before extending scored content. Tests enforce question integrity and quota counts, not factual correctness. Review the answer and all distractors against primary references before release.
