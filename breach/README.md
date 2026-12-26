# Data breach watch

Feeds https://www.deeside.com/data-breach-watch/ and the front page strip.

- `breaches.json`: the list. Edit this only. Plain text, no HTML.
- `breach.js`: draws the page list and the strip.
- `check.py`: run `python3 breach/check.py` after every edit. Do not push unless it prints OK.

Fields for each item: name, section, date, what (list of sentences), affected, not_affected, do, link_text, link, password.
`password` is what to show in the "Change your password now" box, or empty.
New items go at the top of their section. When adding one, also set `strip` (latest names, 60 characters at most),
`last_added` (date it was added) and `updated` (date and time, UK). For a change to an existing item, set `updated` only.
The strip hides itself 14 days after `last_added`.
`checked` is the date and time (UK) of the last completed check, set on every run even if nothing changed.
The page and strip show it as "Last checked" when it is later than `updated` and less than 24 hours old.
