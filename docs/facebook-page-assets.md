# Facebook Page assets — Incrementally AI

Files are in `public/brand/` and also served from the site.

The profile pictures are built from the supplied brand icon (navy #1e3a4c, cream #fff8f0,
orange #e0663a). Cover B carries the supplied white wordmark. Cover A and the share image
still come from the design system (Geist, `--ground` #0a0b0d, `--signal` #ccff3f) and carry
the previous drawn mark.

| File | Size | Use |
|---|---|---|
| `profile-1080.png` | 1080 × 1080 | Profile picture. The supplied icon, corners filled with the brand navy. Recommended. |
| `profile-zoom-1080.png` | 1080 × 1080 | Profile picture, alternate. Same artwork, mark enlarged to 68% of the frame so it carries further at the 40–60px size Facebook shows in feed. |
| `cover-a-1640x856.png` | 1640 × 856 | Cover banner, alternate. "We call, quote and book the leads you already pay for." Still the old drawn mark. |
| `cover-b-1640x856.png` | 1640 × 856 | Cover banner. "More surveys from the leads you already pay for." Supplied white wordmark, 290 × 56. In use. |
| `share-1200x630.png` | 1200 × 630 | Link preview / first pinned post image. |

## Profile picture

Facebook crops a profile picture to a circle. The supplied icon is a rounded square, so its
transparent corners are filled with the icon's own navy before export: a square render never
shows a checkerboard, and the circle crop is solid navy edge to edge. Both files were checked
as circles at 320, 170, 60 and 40px.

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

1. Page → Edit profile → Profile picture → upload `profile-1080.png`. Do not let Facebook
   zoom in; the mark is already sized for the circle crop.
2. Same screen → Cover photo → upload a cover. Choose "Reposition" and leave it centred.
3. Pin a first post using `share-1200x630.png` and a link to start.incrementally.io.

Regenerate cover B on its own:

```bash
node /tmp/claude-0/s/560204303609/scratchpad/adrender/scripts/cover-b.cjs
```

Regenerate every cover and the share image after a design system change. Note this rebuilds
cover A and the share image from the design system, so they keep the old drawn mark:

```bash
node /tmp/claude-0/s/560204303609/scratchpad/adrender/scripts/brand.cjs
```

The profile pictures are generated from the supplied icon rather than the design system, so
that script does not rebuild them.
