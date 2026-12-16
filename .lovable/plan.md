# Visual clean-up: remove decorative "AI template" styling

Visual changes only. No text, headings, translations, data, routes, SEO meta, JSON-LD or booking URLs change, and no new effects, gradients, glows, animations, shadows or icons are added.

## What changes

1. **Home page top section**
   - Remove the two blurred aurora glows and the twinkling stars.
   - Photo slideshow, crossfade, dark readability overlay, search and all text stay exactly as they are.

2. **Gradient text and glows**
   - Gradient-coloured text becomes plain solid text in the surrounding text colour.
   - The aurora and turquoise glow shadows are switched off.
   - Feature cards keep only the subtle border colour change on hover.

3. **Tilt effect**
   - Cards no longer tilt or show a glare under the mouse (home page features, company page, accommodation page).

4. **Decorative blur blobs**
   - Remove the glow in the testimonial card.
   - Remove the other purely decorative blurred circles found in the search: the About section (4), the Levi page aurora block (3) and the property guide page (2). Each is checked in context first; anything that acts as an image overlay or a functional element stays.

5. **Subpage background**
   - The animated aurora/snow layers are no longer loaded on any page.
   - The static tinted gradient stays at half its current strength.

6. **Sparkles icons**
   - Removed where they only decorate a heading, label, badge or sentence: guide pages (Summer, Santa Claus, Christmas dinner, Kaamos, New Year's Eve, Best time to visit, Christmas in Lapland), Levi, Northern lights, Last minute, News, the aurora forecast heading, the quiz start label and the admin ski pass and guide screens.
   - Kept where the icon is one of a set of category icons that identifies an item (northern lights in activity lists, planner and Levi facts, New Year in promo banners, the notice type icon). Removing those would leave one item without an icon next to its siblings.
   - No button has Sparkles as its only content, so no replacement icons are needed.

7. **Accommodation cards**
   - Year: plain small grey text instead of a coloured pill.
   - Specs: one text line, `55 m² · 2 BR · 4 beds · 2–6`, no icons.
   - Amenities: one grey text line with only the ones that apply, in the order sauna, fireplace, hot tub, pets, accessible. All badge pills are removed.
   - Highlight: only the first highlight, as a plain label in the top-left corner of the photo (Finnish wording on Finnish pages).
   - Buttons: the booking button stays the primary button, now full width, same link opening in a new tab. The detail button becomes a plain text link with its arrow, placed under the booking button and centred.

8. **Buttons site-wide**
   - Corners go from 6 px to 4 px. Nothing else about buttons changes.

## One thing to confirm

The top-left corner of each card photo already holds the **location label** (pin icon + area name). To put the highlight there without overlap, the plan moves the location label to the **bottom-left** corner of the photo, unchanged in look and wording. The image counter stays bottom-right and the arrows stay at mid-height, so nothing collides. If you would rather drop the location label from the photo or show it as text in the card body, reject the plan with that note.

## Checks after the change

- Home page, /majoitukset, one guide page and one property page at 390 px and on desktop: pages render, no console errors.
- Card photo labels do not overlap the counter or arrows at either size.
- A search of the code confirms nothing uses the twinkle or aurora animations or the screen blend mode any more.
- Booking buttons still open app.moder.fi in a new tab.

## Technical details

- `src/components/Hero.tsx`: delete the aurora block, the `stars` useMemo, `starCount` and the stars render block; drop `decorReady` and the `useMemo` import if nothing else uses them.
- `src/index.css`: `.text-gradient { color: inherit; }`; `.glow-aurora`, `.glow-turquoise` → `box-shadow: none`; remove the box-shadow from `.feature-card-hover:hover`. Remove the `twinkle`, `aurora-1`, `aurora-2` keyframes and their `.animate-*` classes; the search shows Hero.tsx is their only user.
- `src/components/TiltCard.tsx`: plain `div` with `relative` plus the passed className (kept so absolutely positioned children do not shift); props stay in the interface and are ignored; framer-motion import removed.
- `src/components/SubpageBackground.tsx`: remove the lazy import, state, effect and Suspense; alphas 0.22 → 0.11 and 0.18 → 0.09.
- `src/components/PropertyCard.tsx`: as in section 7; highlight label `absolute top-3 left-3 text-xs font-medium px-2 py-1 rounded bg-background/90 text-foreground`; location label `top-3` → `bottom-3`; remove unused lucide imports and the Badge import.
- `src/components/ui/button.tsx`: `rounded-md` → `rounded` in the base class and the `sm` and `lg` sizes.
- Blobs: `Features.tsx:125`, `About.tsx:148–149, 245–246`, `Levi.tsx:711–713`, `PropertyGuide.tsx:178–179`.

## Optional ideas

- Delete `SubpageBackgroundLayers.tsx` and its CSS (`animate-subpage-twinkle` and related), since nothing will load it any more. Not included unless you ask.
