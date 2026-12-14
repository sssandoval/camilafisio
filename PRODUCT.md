# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Two primary audiences, in roughly equal share (confirmed):
- **Families of older adults** (adult children, relatives) arranging physiotherapy at home for a parent or grandparent. They evaluate trust, credentials, safety and convenience on behalf of someone else.
- **Adult patients booking for themselves**: people with pain, injuries, post-operative recovery or sports-related needs who want individual treatment without travelling to a clinic.

Both arrive mostly from Google searches for physiotherapy in São José do Rio Preto and from Instagram, and their job is to decide whether to message the physiotherapist on WhatsApp.

## Product Purpose
The site presents the home-care physiotherapy practice of Dra. Camila Sandoval Maioli in São José do Rio Preto - SP and turns visitors into WhatsApp conversations to schedule an assessment. Success means ranking first for local physiotherapy searches and a steady flow of qualified WhatsApp contacts.

## Positioning
Confirmed differentiators:
1. **Focus on older adults at home**: real specialisation in home-based rehabilitation of older people (mobility, strength, balance, fall prevention, independence).
2. **Attention and closeness**: direct contact with the physiotherapist herself, flexible hours (Monday to Friday, 08:00–20:00) and close follow-up with the patient and family.

Also offered (true, but not positioned as the main differentiator): orthopaedic and sports physiotherapy, myofascial release and elastic taping, Dry Needling, oncology physiotherapy and palliative-care physiotherapy.

## Operating Context
- Care happens in the patient's home in São José do Rio Preto - SP; there is no clinic address to publish.
- Booking and all commercial conversation happen on WhatsApp (17) 99218-7982; e-mail camila.s.maioli@hotmail.com; Instagram @fisiocamilamaioli.
- Every treatment starts with a detailed assessment, followed by an individual plan and session-by-session follow-up.

## Capabilities and Constraints
- Static HTML/CSS/JS site, no build step, deployed by Vercel from the `main` branch (any push to `main` changes the live site; work happens on a separate branch with Vercel previews).
- **Prices, payment methods and health-insurance details are not published on the site** (confirmed). Questions about them are redirected to WhatsApp.
- Neighbourhood coverage within São José do Rio Preto is not defined publicly; the site asks visitors to confirm availability on WhatsApp.
- Content must respect professional-council (COFFITO/CREFITO) advertising norms: no promises of results, no before/after claims.

## Brand Commitments
- Professional name: Dra. Camila Sandoval Maioli, Fisioterapeuta, CREFITO 3/447712-F.
- Graduated in Physiotherapy at Centro Universitário de Rio Preto (UNIRP); specialisation in progress in Trauma-Orthopaedic and Sports Physiotherapy.
- Existing logo (figure/spine mark, `img/logo-mark.webp`, `img/logo-512.webp`) and purple brand colour carried over from the original site.
- Voice: first person ("eu"), warm, clear and professional; Brazilian Portuguese.

## Evidence on Hand
- Professional portrait: `img/dra_camila*.webp`.
- Six real session photos: `img/camila_1` to `camila_6` (upper-limb rehab, balance training at home, band strengthening with an older patient, elastic taping, cupping/manual therapy, sports physiotherapy).
- **No patient testimonials yet.** Do not fabricate testimonials, ratings, patient counts, years of experience or results. A commented-out testimonial template exists in `index.html` for when real, authorised testimonials arrive.

## Product Principles
1. Trust before persuasion: credentials, real photos and plain explanations come before any sales language.
2. Speak to both audiences: every key message works for a family member deciding for a parent and for a patient deciding for themselves.
3. One clear next step: WhatsApp is the single conversion path, always reachable, never pushy.
4. Local first: São José do Rio Preto and home care are named explicitly for search and for clarity.
5. Honest by default: nothing on the site promises outcomes, prices or coverage that have not been confirmed.

## Accessibility & Inclusion
Inferred from the audience, not yet confirmed by the user: many visitors are older adults or are reading on behalf of one, so the site keeps generous text size, high contrast (WCAG 2.1 AA minimum), large tap targets and plain language.
