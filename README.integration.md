# LG e-Koku local report bridge (v0.6.0 candidate)

The original report layout, weekly fields, Sivik, MADANI, KBAT, photo slots and PDF rendering are retained. New local JSON import accepts lg-ekoku-kokoreport/v1 aggregates from finalized meetings, locks source fields, derives academic year and removes sample activity/reflection text and fixed reviewer name. Fill actual objective, impact, details, reflection and other manual fields. Download PDF locally and return it to e-Koku for archive/review. The old no-cors Drive request is not used in this branch. No source/target secrets or pupil-level roster data.

Run `node --test tests/integration-context.test.cjs`. Parser tests cover scope of contract, strict fields, malformed/private extras, date/count validation and category mapping. Rendering and original multi-page PDF layout require protected browser UAT; one-page fit is not guaranteed. Third-party CDN JavaScript still loads as in existing app: use fictional data/photos only until security review and school authorization. No live deployment or change to main; never upload real JSON/PDF to this public repository.

PDF pages keep the signatures and other `avoid-break` blocks whole. Enter the reviewer's name in the form; if left blank the line is empty for handwriting. LG e-Koku v1.0.0 accepts PDFs up to 3 MB.
