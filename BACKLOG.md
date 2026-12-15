# Backlog για τον Νίκο

Πράγματα που χρειάζονται εσένα: μια απόφαση, ένα στοιχείο ή μια ματιά. Τα γράφουν και τα
κλείνουν οι agents. Όταν απαντήσεις (σε ένα session ή σε comment στο PR), ο agent εφαρμόζει
την απάντηση και σημειώνει το item ως done.

Μορφή: `- [ ] (ημερομηνία) Τι χρειάζεται. Γιατί. Πού απαντάς.`

## Ανοιχτά

- [ ] (2026-12-15) **Δες την πρόταση για νέο design (PR #20).** Το site στο ύφος του
      dtptech.studio (χαρτί/μελάνι, Newsreader, λεπτές γραμμές). Έχει εικόνες πριν/μετά μέσα στο PR.
      Απάντησε στο PR: ναι, όχι ή τι να αλλάξει (και στις 3 ερωτήσεις στο τέλος).
      https://github.com/nikooiko/nikooiko.github.io/pull/20
- [ ] (2026-12-15) **Δες την πρόταση για νέα δομή περιεχομένου (PR #21).** Home με "Now" και
      τελευταία άρθρα, ξεχωριστή σελίδα /cv/ με όλο το βιογραφικό, μενού Home, CV, Projects,
      Writing. Εικόνες πριν/μετά μέσα στο PR. Απάντησε στο PR.
      https://github.com/nikooiko/nikooiko.github.io/pull/21
- [ ] (2026-12-15) **Διάλεξε logo για το site (PR #26).** Το favicon και το εικονίδιο του
      site, φτιαγμένα με τον ίδιο τρόπο που φτιάχτηκε το "One stem" του studio. Προτείνω το
      Bowed N. Απάντησε στο PR με τον αριθμό που θέλεις ή με αλλαγές.
      https://github.com/nikooiko/nikooiko.github.io/pull/26
- [ ] (2026-12-15) **Δώσε στον Claude πρόσβαση στο repo `nikooiko/mycv`.** Χωρίς αυτό δεν
      μπορώ να συγχρονίζω το site με το πραγματικό CV (προς το παρόν συγκρίνω με το `static/CV.pdf`).
      Πώς: στο https://github.com/apps/claude/installations/select_target πρόσθεσε το `mycv`
      στα repositories του Claude GitHub App.
- [ ] (2026-12-15) **Διατύπωση για το DTP Tech.** Στο site γράφω "An independent studio in Greece that I run
      with Chrisa" και "I also run DTP Tech" στο bio. Είναι σωστό; Θες κάποιο τίτλο (Founder,
      Co-founder) ή άλλη διατύπωση; Επίσης: το Shuttered Hearth το δείχνω "In development" όπως
      είπες, αν και το dtptech.studio δεν του βάζει status.
- [ ] (2026-12-15) **Προστασία του `master` (2 λεπτά, προαιρετικό αλλά συνιστάται).** Οι agents
      κάνουν merge μόνο με πράσινο CI, αλλά το GitHub δεν το επιβάλλει. Πώς: Settings > Branches >
      Add rule για `master` > "Require status checks to pass" > επίλεξε "Build and QA". Προαιρετικά
      και Settings > General > "Automatically delete head branches".
- [ ] (2026-12-15) **Google Search Console και Bing (10 λεπτά, σημαντικό για SEO).** Πρόσθεσε το
      `nikooiko.com` στο https://search.google.com/search-console (επιλογή "Domain", επιβεβαίωση με
      DNS TXT record στον registrar σου) και κάνε submit το `https://nikooiko.com/sitemap-index.xml`.
      Μετά στο https://www.bing.com/webmasters κάνε "Import from Google Search Console".
      Πες μου αν προτιμάς επιβεβαίωση με meta tag, να το προσθέσω εγώ.
- [ ] (2026-12-15) **Φωτογραφία σε καλύτερη ανάλυση.** Η τωρινή είναι 283x283 και φαίνεται θολή στα share
      images. Προτείνεται τουλάχιστον 800x800 (τετράγωνη, ίδιο ύφος). Ανέβασέ τη στο repo ή δώσε link.
- [ ] (2026-12-15) **Λογαριασμοί για τα structured data.** Τώρα δηλώνω GitHub, LinkedIn, Medium. Έχεις
      άλλους που θες να συνδέονται με το όνομά σου (X/Twitter, Bluesky, Mastodon, Instagram, Steam, itch.io);
- [ ] (2026-12-15) **Βάλε το `https://nikooiko.com` ως website** στα προφίλ σου σε LinkedIn, GitHub και
      Medium. Βοηθάει το Google να συνδέσει τα προφίλ με το site (στο GitHub και στο Medium επιβεβαιώνει και τα `rel="me"`).
- [ ] (2026-12-15) **Δημόσια στοιχεία στα structured data: ΟΚ;** Δηλώνω jobTitle "VP of Engineering". Την
      τοποθεσία (Volos) την έβγαλα μέχρι να μου πεις: θες να φαίνεται στη σελίδα About και στα
      structured data; (υπάρχει ήδη στο CV.pdf). Θες και δημόσιο email; (τώρα δεν δείχνω κανένα)

## Done

- [x] (2026-12-15) **Χρόνια εμπειρίας.** Απάντησες: 10+, από την πρώτη θέση (Σεπτέμβριος 2016).
      Το site τα υπολογίζει πλέον από τις ημερομηνίες του experience, και ο έλεγχος αποτυγχάνει αν
      ο αριθμός μείνει πίσω. Το CV.pdf (Δεκ. 2025) λέει 9+, που ίσχυε τότε: στην επόμενη έκδοσή του
      βάλε 10+.
- [x] (2026-12-15) **Κύριος τίτλος.** Απάντησες: VP of Engineering. Μπαίνει πρώτος στο bio, στον
      τίτλο της αρχικής και στο Google.

