# CV PDF: timeline dots are back

- **Report:** Nikos saw that the PDF lost the dots of the earlier roles and left gaps in the line.
- **Cause:** the dots are a background color, which browsers skip when printing; their page-colored
  border still printed and cut the line.
- **Change:** in print the dot is drawn entirely with its border. The screen is unchanged.
- **QA:** typecheck, build, cv:pdf (2 pages), check, smoke; looked at both PDF pages.
