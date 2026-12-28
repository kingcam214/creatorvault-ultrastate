Source commit: `419198296f5d4c0fb3b7e29baa245349d56b10ac` | Date: 2026-12-28 UTC | Purpose: Full-file records for legacy dance, fitness and lifestyle creator categories

# Three full-file records

These are distinct fully read files, not a single inferred duplicate. Their old category imports remain in App, but the routes and subscription destination redirect; neither the declared rosters nor their quoted prices establish real people, accounts, sales or currently offered subscriptions. The owner has attested consent; no identity or media was independently checked.

## `client/src/pages/greatest-show/EliteDancers.tsx` — 14,018 bytes, 330 lines

**Status: DEAD as the named route; SIMULATED roster.** `/greatest-show/dance` redirects home (`client/src/App.tsx:162,549`). A six-entry array is expressly labeled mock and supplies fixed names, specialties, followers, posts, engagement, photos and individual prices (`:5-86`); aggregate totals and the $45 monthly group offer derive from that static array (`:124-169`). Profile cards link to legacy numeric creator URLs (`:174-180`), and both subscription buttons point to `/greatest-show/subscribe`, now redirected home (`:165-169,321-325`; `App.tsx:552`). Descriptions of world-class dancers and subscriber content are not evidence of available products, real delivery or payment (`:271-319`). No backend is called by this page.

## `client/src/pages/greatest-show/FitnessGoddesses.tsx` — 14,063 bytes, 330 lines

**Status: DEAD as the named route; SIMULATED roster.** `/greatest-show/fitness` redirects home (`client/src/App.tsx:159,546`). The source calls its six-person dataset mock, including an entry labeled Maily with fixed statistics and price (`:5-86`); that entry is not evidence that the real creator's statistics or subscription match it. The page computes totals and promotes $40 per month for the group (`:124-169`). Its Maily card points to an alias that now redirects to `/creators/maily`, while other cards use legacy numeric profile links (`:178-180`; `App.tsx:536`). Both subscription buttons point to a route redirected home (`FitnessGoddesses.tsx:165-169,321-325`; `App.tsx:552`). Claims about daily media, certified trainers, subscriber count and content classification (`:271-319`) are static copy and not independent verification. No checkout or backend call is present.

## `client/src/pages/greatest-show/LifestyleGoddesses.tsx` — 14,129 bytes, 330 lines

**Status: DEAD as the named route; SIMULATED roster.** `/greatest-show/lifestyle` redirects home (`client/src/App.tsx:161,548`). A six-entry array explicitly called mock holds fixed names, photos, follower counts, posts, engagement and prices (`:5-86`); aggregate values and the $50 group offer are derived or hardcoded in the component (`:124-169`). Cards link to legacy numeric creator paths (`:174-180`), and subscription buttons use the route that now redirects home (`:165-169,321-325`; `App.tsx:552`). Claimed access to travel, fashion and other content (`:271-319`) has no backing API in this file and is not proof of current products or customers. No external image, checkout or account was contacted.
