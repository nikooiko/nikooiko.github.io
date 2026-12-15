# Travel map out of the Tab order

- **PR:** from the roadmap, approved by Nikos.
- **Problem:** react-simple-maps gives every country path `tabIndex=0`. A keyboard user had to press
  Tab more than 80 times to get past the map, through countries with no focus style and no action.
- **Change:**
  - `tabIndex={-1}` on each country.
  - `aria-hidden` on the map: it is a picture of the same list the flag buttons already give,
    and those buttons are the way in for keyboard and screen reader users.
- **QA:**
  - In the browser: 177 paths and 0 focusable, so 19 Tab presses reach the first flag (was 81+).
  - build, check, smoke.
