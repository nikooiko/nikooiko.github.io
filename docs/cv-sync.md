# CV sync

The About page is a CV. It has to say what the real CV says.

- **Source of truth:** `nikooiko/mycv`, `CV.md` (readable by agents since 2026-12-15; clone it
  with `git clone --depth 1 https://github.com/nikooiko/mycv`). Its `CV.md` matches `static/CV.pdf`.
- **Current reference:** `static/CV.pdf` (last updated 2025-12-31), also the file behind
  "Download CV".

## How to check

1. Read `mycv/CV.md` (or extract `static/CV.pdf` with `pdftotext -layout`).
2. Compare, section by section, with `src/components/about/` (bio, experience, education).
3. Same facts are fine in different words. Different facts (dates, titles, numbers, employers,
   technologies claimed) are not: record them below and ask in BACKLOG.md.

## Known differences (2026-12-15)

| Topic | Site | CV.pdf | Status |
| --- | --- | --- | --- |
| Years of experience | Computed from the first role (Sep 2016): "10+ years" in December 2026 | "9+ years" (summary, CV dated December 2025, correct then) | Decided by Nikos (2026-12-15): the site computes it from the dates. The PDF needs "10+" in its next update |
| Headline title | "VP of Engineering at Kariera Group" leads | "Principal Software Engineer, Distributed Systems & Platform Architecture" | Decided by Nikos (2026-12-15): VP of Engineering. The PDF headline is older |
| Kariera Group roles | Four roles with dates: Senior Backend Engineer (Jan 2022), Tech Lead (Jul 2022), Principal Engineer (Nov 2023), VP of Engineering (Jan 2025) | One entry "Principal Software Engineer / VP of Engineering, Jan 2022 to Present", progression described in prose | Compatible (site has more detail). Note: the CV says "Progressed from Senior Software Engineer", the site's first role is "Senior Backend Engineer". Keep unless the CV says otherwise |
| Centaur Analytics roles | Intern (Jul 2016), Software Engineer (Sep 2016), Senior Software Engineer (Sep 2018), Director of Engineering (Mar 2021 to Jan 2022) | "Senior Software Engineer / Engineering Leadership, Jul 2016 to Jan 2022", progression in prose | Compatible. Note: the CV says "Progressed from Software Engineer", the site starts at "Software Engineer Intern" (Jul 2016) |
| Kariera stack | NodeJS, NestJS, PostgreSQL, NextJS, Kafka, Elastic, Kubernetes | Adds TypeScript, React, Tailwind, Redis, Azure (AKS), ArgoCD | Site may add these later; no conflict |
| Centaur stack | NodeJS, Loopback, MongoDB, AngularJS, Kubernetes, ZephyrOS | Adds JavaScript, RabbitMQ, AWS, GitLab CI, C | No conflict |
| SEO and frontend architecture work at Kariera | Not mentioned | Prominent in CV | Candidate addition, wording from the CV |
| DTP Tech | On the site (Projects, bio) | Not in CV.pdf | Owner to decide whether the CV gets it |
