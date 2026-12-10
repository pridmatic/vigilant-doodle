# Chess Master Hub

## Planning Document

**Project purpose:** Chess Master Hub is an educational chess website for students, beginners, and chess enthusiasts.

**Target audience:** Students, beginner chess players, and chess enthusiasts who need clear explanations and an engaging way to test knowledge.

**Website name:** Chess Master Hub

**Color scheme:** Charcoal, warm white, chessboard green, and muted gold, with a saved light-theme option.

**Typography:** Playfair Display for display headings, DM Sans for interface text, and DM Mono for notation.

**Content plan:** A study-focused homepage, interactive opening studio, player profiles, practical strategy lessons, and a scored quiz.

**Features:** Responsive navigation, saved theme, searchable and filterable opening library, move-by-move board, favorites and progress tracking, flashcards, opening quiz, FEN import/copy, PGN download, JSON study-line import/export, and learning-principle illustrations. Shared interactions use native browser APIs; no JavaScript libraries are required.

**Sources:** Chess.com, FIDE, Chess24, ChessBase, Britannica, and Wikimedia Commons.

## Site Map

```text
Chess Master Hub
├── index.html
│   ├── Study-focused hero
│   ├── Featured opening systems
│   └── Learning principles
├── openings.html
│   ├── Twelve-opening explorer with filters
│   ├── Interactive board and model lines
│   ├── FEN / PGN / JSON study tools
│   ├── Flashcards and quick quiz
│   └── Popularity charts and opening principles
├── players.html
│   ├── Magnus Carlsen
│   ├── Garry Kasparov
│   ├── Bobby Fischer
│   └── Hikaru Nakamura
├── learn.html
│   ├── Beginner tips
│   ├── Strategy guide
│   └── FAQ accordion
└── quiz.html
    └── Ten-question scored quiz
css/
└── study.css       Responsive homepage and opening-studio design
js/
├── script.js       Shared navigation, theme, FAQ, and page behavior
└── openings.js     Opening data and study-studio interactions
```

## Run Locally

Open `index.html` in a browser. Fonts and the homepage photograph are loaded from external providers; the opening data, board, and study controls run locally.

## Homepage Structure

```text
+-------------------------------------------------------+
| Logo                         Navigation | Theme       |
+-------------------------------------------------------+
| HERO / LEARNING PROMISE           | Chess photograph |
| Opening pathways                  |                  |
+-------------------------------------------------------+
| Featured opening systems                              |
+-------------------------------------------------------+
| Study method / chessboard illustration                |
+-------------------------------------------------------+
| Four opening principles                               |
+-------------------------------------------------------+
| Quiz call-to-action                                    |
+-------------------------------------------------------+
| Footer / Credits / External Links                     |
+-------------------------------------------------------+
```

## AI Brainstorming Prompts

1. Generate beginner-friendly explanations of chess opening principles for students aged 12–18.
2. Suggest an accessible responsive layout for an educational chess website with no copyrighted board assets.
3. Create quiz questions that test chess basics without relying on advanced notation.

## Prompt Log Table Template

| Date | AI Tool | Prompt | Useful Result | Change Made |
|---|---|---|---|---|
| YYYY-MM-DD | Tool name | Describe prompt | What worked | Edit or revision |

## Debugging Log

| Issue | Symptoms | Cause | Fix | Verification |
|---|---|---|---|---|
| Dark mode reset | Theme changed briefly, then returned to light | Script did not load saved value | Read `localStorage` before rendering theme | Refresh remains in saved mode |
| Quiz answer counted twice | Score could increase beyond one point per question | Button remained enabled after selection | Disable answer buttons after selection | Score advances only once |
| Mobile menu overlap | Links covered the hero | Navigation did not become a column | Added a breakpoint for `<button>` menu | Links fit on small screens |
| FAQ stayed open | Multiple answers remained expanded | Accordion did not close the previous item | Close open items when another question is selected | Only one answer stays open |
| Search showed every opening | Typing uppercase text found no matches | Search did not normalize text | Normalize query and opening text | Search matches upper/lowercase |
| Imported FEN disappeared | Flipping the board reset the position | Flip action reset the move pointer | Re-render the imported position directly | Imported board remains visible |

## Suggested Commit Messages

1. `Create Chess Master Hub page structure`
2. `Add shared responsive chess design system`
3. `Implement dark mode, navigation, and popup`
4. `Build opening search and FAQ accordion`
5. `Add chess player profiles and statistics`
6. `Create ten-question interactive quiz`