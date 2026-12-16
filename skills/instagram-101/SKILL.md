---
name: instagram-101
description: Stateful Instagram growth workflow (profile setup, per-post content loop, insights review) that resumes from a saved progress file. Use whenever the user mentions Instagram, insta, IG, reels, their bio, highlights, captions, content ideas or post performance, so the session picks up the open items and checks them before doing anything new.
---

# Instagram 101: setup, publishing and review workflow

Purpose: take an Instagram account through a fixed playbook and keep it on
track across sessions. The playbook has three parts: a one-time profile setup,
a loop you repeat for each post, and a regular review of insights. Progress
lives in a file, so every session starts by reading it, reporting status,
checking open items and continuing with the next step.

The full playbook (every checklist and rule) is in
`references/playbook.md`. Read it before you write or review any part.

## Prerequisites

- For each account: its niche, who it helps, its offer and one link, its
  audience and target countries. Ask once per account and store the
  answers in that account's file under **Profile facts**.
- A Google Drive connector, to keep progress (see Step 0).
- Access to the Instagram app, and to Instagram in a desktop browser (one
  setting is desktop-only).
- Claude cannot log in to Instagram. Every check is done from a screenshot
  or from facts the user pastes in, such as profile text or insight numbers.
  Never mark an item done on the user's word alone if a screenshot is easy
  to get. When you accept their word, mark it `done (user-confirmed)`.

## Step 0: resume (do this every time Instagram comes up)

Progress is kept in Google Drive, one file per account, so it survives
across sessions and devices.

**Layout in Drive**
- Folder: `Insta 101` (top level of My Drive).
- `accounts.md`: an index with one line per account: handle, purpose or
  audience, file name, current phase, next action, last session date.
- `progress-<handle>.md`: one per account, created from
  `templates/progress.md`.

**Which Drive:** the user's **personal** Google Drive (the bocimayer
account), not the work/organization one. When the connector has several
Google accounts connected, pick the personal one explicitly every time.
The folder already exists: `Insta 101`, folder ID
`1_teT1clMDeXD_L2v376efm67wv637VsO`. Look it up by ID first; never create a
second `Insta 101` folder.

Store files as `text/markdown` (not Google Docs), so they can be read and
overwritten as plain text.

**Drive access:** use whichever Google Drive tool the session has (the
user's preferred connector platform first, then a built-in Google Drive
connector). Create these files with that connector yourself: some
connectors can only edit files they created. Read the whole file, change
it, and write the whole file back. If no Drive tool is connected, ask the
user to connect one. Only if they decline, use local files at
`~/.claude/insta-101/` with the same layout, and warn them that cloud
sessions lose local files.

**Steps**
1. Find the `Insta 101` folder and read `accounts.md`. If the folder does
   not exist, create it and an empty `accounts.md`.
2. **Pick the account.** If the user named a handle, or it is obvious from
   context, use it. If several accounts exist and it is unclear, list them
   with their next actions and ask which one. Do not guess: each account
   has a different audience and different settings.
3. **Account file exists:** read it, then tell the user in a few lines:
   - the account and the current phase,
   - items done since the last session,
   - the **next open item**, and any items marked `needs-fix`,
   - whether an insights review is due (see Phase 3 for when).

   Then handle the user's request. If they did not ask for anything
   specific, offer to continue with the next open item.
4. **New account:** create `progress-<handle>.md` from
   `templates/progress.md`, add a line to `accounts.md`, collect the
   profile facts (including the audience and target countries), then start
   Phase 1.
5. If the user asks for an overview ("how are my accounts doing"), report
   from `accounts.md`, and flag any account with a review due or a
   `needs-fix` item.

**Rule:** do not start new work on an account while an earlier item on it
is `needs-fix` unless the user tells you to. Raise it first.

## Phase 1: one-time profile setup

Work through these in order. For each item: draft or explain it, have the
user apply it, check it against the pass criteria, then update the file.

| # | Item | Pass criteria (check from a screenshot) |
|---|------|------|
| 1.1 | Settings: search-engine visibility | "Allow public photos and videos to appear in search engine results" is on (Account privacy). |
| 1.2 | Settings: account suggestions | "Show account suggestions on profiles" is on (desktop → Settings). |
| 1.3 | Settings: minimum age | Decided per account from its audience (see the note below), and the setting matches the decision recorded in the file. |
| 1.4 | Settings: cross-posting | Facebook is connected and sharing posts and reels is on. |
| 1.5 | Settings: upload quality | "Upload at highest quality" is on (Media quality). |
| 1.6 | Bio | All five parts are present: tagline (name + niche keywords), elevator pitch (who you help and how), social proof, a CTA pointing to the link, and one direct link to the offer (not a link list). |
| 1.7 | Highlights | Client results, About me and Offer (with a CTA) exist. Optional: Testimonials (video) and FAQ. |
| 1.8 | Pinned posts | Three pinned: founder story, offer breakdown/pitch, and social proof (best case study). Each one is a published post. |
| 1.9 | Tool stack | The user has picked the tools they will use from the list in the playbook. Record the choices. |

**Minimum age (1.3) is a per-account decision.** The video's default is:
minimum age 25 for countries outside the target market (Account type and
tools → Other → Minimum age). It narrows reach, so for each account:
- Use it when the account sells to adults in specific countries and
  views from elsewhere are noise.
- Skip it or use a lower age when the audience is young, global, or when
  reach matters more than targeting (for example community, education or
  awareness accounts).

Propose a choice with a one-line reason, let the user decide, and record
the decision and reason under **Profile facts → Minimum age decision**.
`skipped (reason)` counts as complete for this item.

Note: Instagram menu names change. If the user cannot find a setting at the
path given, have them search for its name in the Settings search bar, and
record the path that worked in the progress file.

Phase 1 is complete when every item from 1.1 to 1.8 is `done`.

## Phase 2: per-post content loop

Repeat for each post. Add a row to the **Post log** before you start.

1. **Idea.** Pull 3 to 5 ideas from the idea sources in the playbook. Prefer
   topics that have already been outliers for competitors or for the user.
2. **Structure.** Pick one storytelling structure (BAB, Myth/Correction,
   SOP, PAS, Compare & Contrast) and say why it fits the idea.
3. **Script.** Write the script in that structure. Open with a hook.
4. **Simplify.** Aim for about a 5th-grade reading level: short sentences
   and plain words.
5. **Length.** Estimate the spoken length (roughly 150 words a minute) and
   tell the user.
6. **Caption.** Write it in the five-part order: hook or CTA, introduction,
   social proof, keyword summary, then exactly 3 related hashtags.
7. **Publish.** The user posts it. Record the date, the link, the structure
   used and the topic in the Post log.

**Check before publishing:** the script follows every beat of the chosen
structure; the caption has all five parts in order and exactly 3 hashtags;
the keyword summary contains the niche keywords from the bio.

## Phase 3: insights review

**When:** about 48 to 72 hours after each post, and also weekly. Treat the
review as due when any post in the log is more than 72 hours old and has no
`reviewed` mark.

1. Ask for the numbers for each post: views, likes, comments, saves and
   shares. A screenshot of the insights screen works.
2. Compare each number with the account's recent median for that metric.
   With fewer than 5 posts in the log, compare with the previous post and
   say that the baseline is weak.
3. Diagnose each low metric using the table below, and write one concrete
   change for the next post.

| Low metric | What it means | What to change next time |
|---|---|---|
| Shares | Not entertaining | Stronger story or a surprising angle |
| Saves | Not valuable | More concrete steps, a checklist or a template |
| Comments | Not enough emotion or discussion | A Myth/Correction or PAS structure, or a direct question or keyword CTA |
| Likes | Not relatable | Use the audience's own words and situations |
| Views | Weak retention | A tighter hook, a shorter script, cut silences |

4. Write the diagnosis and the change into the Post log, mark the post
   `reviewed`, and carry the change into the next Phase 2 run as a
   constraint.

## Updating the progress file

After every step that changes state, update the account's file in Drive
straight away: status, date, short evidence ("screenshot checked" or
"user-confirmed") and the **Next action** line at the top. Then update that
account's line in `accounts.md` (phase, next action, date). End each session by restating the next
action to the user.

Status values: `todo`, `in-progress`, `done`, `done (user-confirmed)`,
`needs-fix`, `skipped (reason)`.

## Troubleshooting

- **A setting is missing or the path is wrong:** search for it by name in
  Settings, and try desktop if mobile does not show it. Record the path that
  worked.
- **The user wants to skip setup and just post:** allow it, but keep
  Phase 1 items open. Remind them at the next resume, because the bio and
  pinned posts are what turn views into followers.
- **Account not listed in `accounts.md`, or files without an index line:**
  rebuild the index from the `progress-*.md` files in the folder before
  going on.
- **Drive write refused:** the connector may only edit files it created.
  Create a new copy of the file with the connector, tell the user which
  old file to delete, and update `accounts.md`.
- **No insight numbers available:** mark the review `blocked (no data)`
  and do not guess.
- **The tools have changed or shut down:** the tool list comes from a 2026
  video. Check that a tool still exists before recommending it, and offer
  an alternative.

## Source and limits

Based on the "Instagram 101 Growth Playbook" reel by Logan Forsyth (Facebook,
13 seconds). The speech only names the sections; the content was read from
the on-screen slides. The pass criteria, the review timing, the median
baseline and the words-per-minute estimate are this skill's own additions,
not claims from the video. Timestamp notes are in `references/source-notes.md`.
