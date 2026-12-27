# Review-collection kit

The site ships with no reviews, ratings or testimonials, because none exist yet. This folder holds what is needed to collect real ones and switch the testimonial section on.

- `templates.md`: text message and email wording for asking a customer for a review.
- `/public/brand/review-card.svg`: a printable leave-behind card with a QR code to `/leave-a-review/`.
- `/leave-a-review/` (page): sends the customer to the review site set in `src/config.ts` (`reviewUrl`), and has a form for written feedback with a permission box.

## Publishing a review on the site

1. Use only a review that was really received, from a real customer, and only if they ticked the permission box or posted it publicly on a named platform.
2. Open `src/data/proof.json` and add an entry to `testimonials`:

   ```json
   { "text": "The review, word for word. It may be shortened but not reworded.", "name": "First name and last initial", "city": "Neighborhood or city", "source": "Google", "date": "2027-03" }
   ```

3. Rebuild and redeploy. The testimonial section appears on the homepage the first time the list is not empty.

Rules: no incentives for reviews, no editing beyond shortening, no reviews written by the business, and no review or rating schema is ever added to the pages.

## Other dormant sections

`proof.json` also has `stats`, `credentials` and `team`. Each renders nothing while empty and appears when real, verifiable entries are added:

- `stats`: `{ "value": "214", "label": "yards completed since 2027" }` (only numbers that can be backed up)
- `credentials`: `{ "label": "CSLB C-27 license 1234567" }` (only real licenses, certifications and memberships)
- `team`: `{ "name": "Real name", "label": "Role" }` (only real people, with their consent)
