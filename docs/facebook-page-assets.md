# Facebook Page assets — Incrementally AI

Built from the design system (Geist, `--ground` #0a0b0d, `--signal` #ccff3f), so the Page matches the ads.
Files are in `public/brand/` and also served from the site.

| File | Size | Use |
|---|---|---|
| `profile-lime-1080.png` | 1080 × 1080 | Profile picture. Lime ground, dark mark. Recommended: highest contrast at the 40–60px size Facebook actually shows in feed. |
| `profile-dark-1080.png` | 1080 × 1080 | Profile picture, alternate. Dark ground, lime mark. Matches the ads more closely but reads softer when small. |
| `cover-a-1640x856.png` | 1640 × 856 | Cover banner. "We call, quote and book the leads you already pay for." |
| `cover-b-1640x856.png` | 1640 × 856 | Cover banner, alternate. "More surveys from the leads you already pay for." |
| `share-1200x630.png` | 1200 × 630 | Link preview / first pinned post image. |

## Cover safe zones

Facebook shows one image three different ways, so both covers keep every word inside the
area all three crops share:

- Uploaded: 1640 × 856
- Desktop: crops to roughly 1640 × 624, taking 116px off the top and bottom
- Mobile: crops to roughly 1522 × 856, taking 59px off each side

All text sits inside a centred 1340 × 410 block, well within both crops. The composition is
centred rather than left-aligned so the profile picture, which overlaps the lower-left on
desktop, never covers anything.

## Uploading

1. Page → Edit profile → Profile picture → upload `profile-lime-1080.png`. Do not let Facebook
   zoom in; the mark is already sized for the circle crop.
2. Same screen → Cover photo → upload a cover. Choose "Reposition" and leave it centred.
3. Pin a first post using `share-1200x630.png` and a link to start.incrementally.io.

Regenerate after a design system change:

```bash
node /tmp/claude-0/s/560204303609/scratchpad/adrender/scripts/brand.cjs
```
