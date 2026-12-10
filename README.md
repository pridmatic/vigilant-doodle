# Chess Master Hub

## Planning Document

**Project purpose:** Chess Master Hub is an educational chess website for students, beginners, and chess enthusiasts.

**Target audience:** Students, beginner chess players, and chess enthusiasts who need clear explanations and an engaging way to test knowledge.

**Website name:** Chess Master Hub

**Color scheme:** Charcoal black, warm white, chessboard gold, and forest green.

**Typography:** Georgia for headings and a modern sans-serif system font for body text.

**Content plan:** A home overview, searchable opening guide, player profiles, practical strategy lessons, and a scored quiz.

**Features:** Responsive navigation, localStorage dark mode, jQuery FAQ accordion, jQuery opening search, smooth scrolling, welcome popup, image slideshow, and interactive quiz.

**Sources:** Chess.com, FIDE, Chess24, ChessBase, Britannica, and Wikimedia Commons.

## Site Map

```text
Chess Master Hub
├── index.html
│   ├── Introduction
│   ├── Featured openings
│   ├── Benefits
│   └── Image slideshow
├── openings.html
│   ├── Opening search
│   ├── Opening table
│   └── Opening descriptions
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
```

## Homepage Wireframe

```text
+-------------------------------------------------------+
| Logo                         Navigation | Theme       |
+-------------------------------------------------------+
| HERO TEXT                         | Chessboard Image |
| Welcome heading                    |                  |
| Introduction                      | Call-to-action   |
+-------------------------------------------------------+
| Featured Opening Cards (3)                            |
+-------------------------------------------------------+
| Benefits of Chess (4-column feature area)             |
+-------------------------------------------------------+
| Slideshow                                             |
+-------------------------------------------------------+
| CTA Banner                                            |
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
| FAQ stayed open | Accordion clicked but answer did not animate | jQuery loaded after custom script | Put jQuery CDN before `script.js` | Smooth slide animation works |
| Search showed every opening | Typing uppercase text found no matches | Search did not normalize text | Convert query and name to lowercase | Search matches upper/lowercase |

## Suggested Commit Messages

1. `Create Chess Master Hub page structure`
2. `Add shared responsive chess design system`
3. `Implement dark mode, navigation, and popup`
4. `Build opening search and FAQ accordion`
5. `Add chess player profiles and statistics`
6. `Create ten-question interactive quiz`