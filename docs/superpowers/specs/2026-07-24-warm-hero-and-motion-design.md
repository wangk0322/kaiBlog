# Warm Hero and Motion Redesign

## Goal

Redesign the blog homepage to feel warm, gentle, and personal, using
`https://linzyblog.netlify.app/` as the visual and motion reference. Replace the
current technical brand imagery rather than adapting it.

The first implementation targets desktop web. Existing content routes,
analytics, search, SEO, and Netlify deployment behavior remain unchanged.

## Site Identity

The public-facing site name becomes `kai的知识库`. This exact casing and wording
is used consistently in the navigation brand, hero heading, document title
template, default SEO and Open Graph metadata, RSS title, structured data, and
footer attribution. Existing URLs and the GitHub profile URL do not change.

Descriptions may continue to position the site around open source, AI, and
engineering, but must not use `wangk0322-blog`, `wangk0322 的知识库`, or the
reference site's `Linzy 知识库` as visible branding.

## Visual Direction

The homepage hero uses a newly generated, full-width hand-painted illustration.
The scene is a quiet study in soft daylight:

- warm sunlight enters through a window on the right;
- soft green trees and a pale blue sky are visible outside;
- a wooden desk, bookshelves, open books, a mug, and a restrained computer
  suggest a personal knowledge workspace;
- sage green, sky blue, natural wood, and warm white form the main palette;
- saturation and contrast remain low enough to feel calm rather than glossy;
- no people, logos, watermarks, embedded text, or recognizable brands appear.

The image is composed for a desktop-wide crop. Detailed objects sit mainly near
the left and right edges, while the center remains visually quiet for the page
title and subtitle. The source image should be at least 2048 x 1152 pixels.

## Hero Presentation

The hero fills the first viewport, with a small hint of the article section
remaining visible at common desktop heights. The generated illustration uses
`object-fit: cover` and a stable focal point so wide-screen cropping does not
remove the window, desk, or central negative space.

A light, low-opacity neutral overlay improves text readability without making
the scene dark. The title remains centered and prominent. The subtitle uses a
typewriter effect. A downward arrow at the bottom scrolls to the latest-posts
section.

The existing `hero.png`, avatar, and horizontal brand image are not reused in
the new hero. Article covers may continue to reference the old image only until
separate article artwork is available; this change does not generate six new
article covers.

## Motion System

Motion should make the page feel alive while remaining gentle:

1. On initial load, the hero illustration fades in while scaling from 1.03 to
   1.00 over approximately 1.2 seconds.
2. The navigation fades and moves down into place over approximately 600 ms.
3. The title fades in with a small scale transition over approximately 800 ms.
4. The subtitle types once after the title arrives. It must settle into static
   text and remain readable to assistive technology.
5. The down arrow loops through a slow vertical movement of no more than 8 px.
6. Homepage article cards and sidebar sections reveal once as they enter the
   viewport, moving upward no more than 20 px with a short stagger.
7. Article images scale to at most 1.04 on hover, while cards translate upward
   no more than 4 px.
8. The author avatar performs one slow rotation on hover, not continuously.
9. After scrolling past the hero threshold, the navigation changes from a
   transparent light-on-image style to a translucent warm-white surface.

Animation uses CSS transitions and keyframes where possible. A small
IntersectionObserver directive or composable handles one-time scroll reveals.
No animation framework is required.

## Accessibility and Performance

- `prefers-reduced-motion: reduce` disables entrance transforms, looping arrow
  motion, typewriter timing, smooth scrolling, and hover rotation.
- Hero text exists as normal DOM text throughout the typewriter animation.
- The decorative hero image has empty alternative text.
- The generated image is exported as WebP, with a PNG or JPEG fallback only if
  necessary, and kept reasonably compressed for Netlify delivery.
- Layout dimensions are stable before the image and client-side motion load.
- Motion code runs only on the client and disconnects observers after reveal.

## Components and Files

Expected implementation scope:

- replace the hero asset under `public/images/brand/` with a newly named asset;
- update `HomeHero.vue` for the centered composition and entrance sequence;
- update `SiteHeader.vue` for hero-aware transparent and scrolled states;
- update global site metadata, RSS, structured data, and footer copy to use
  `kai的知识库` consistently;
- add a focused reveal directive or composable;
- apply reveal and hover states to homepage cards and sidebar sections;
- extend global CSS with shared motion tokens and reduced-motion handling;
- update homepage Open Graph image metadata if the new asset is suitable.

## Verification

The implementation is complete when:

- the new hero contains the approved warm study scene and no old hero artwork;
- all public site-name surfaces display `kai的知识库` consistently;
- title and navigation remain readable across supported desktop widths;
- all specified motions are visible but do not shift layout;
- scrolling toggles the navigation state reliably;
- reduced-motion mode presents all content immediately and stops loops;
- keyboard navigation and the hero scroll link still work;
- unit tests cover any extracted motion-state logic;
- Playwright verifies hero loading, the scroll target, and reduced-motion mode;
- desktop screenshots confirm the image crop and lack of overlap.

Dependency-based checks remain contingent on the user completing the requested
local dependency installation.
