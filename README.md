# Odysseys

A scroll-driven homepage for a venture studio, painted entirely in the browser. One scroll moves a camera through a single continuous journey:

1. An eye looks out through a torn sky.
2. A ship in a bottle rests on a checkered terrace by the sea.
3. The camera dives through the glass, past the frigate's rigging, onto a captain's table on deck. Its chessboard becomes the big board.
4. A pawn crosses the board through Discover, Shape, Build, Launch and Grow, and becomes a queen.
5. The camera rises through the queen's crown into a desert arcade of founders and their companies.
6. A door opens into a quiet room holding what the founder keeps.
7. The window gives onto a night sea under the moon, with a founder's quote.
8. The sky tears open, a letter slides out through the tear, and the footer rests on the water.

Every scene is a pure function of the scroll position, so scrolling back plays everything in reverse.

## Running

```bash
bun install
bun dev
```

Open http://localhost:3000.

## How it is put together

- `lib/painter/`: procedural canvas painters (sky, sea, terrace, eye, hands, torn paper, clouds) and the three.js scenes in `scene3d.js` (the bottle, ship and table; the board and queen; the arcade; the room's queen). They load client-side in order and extend `window.Painter` / `window.Scene3D`. Heavy plates are painted in two web workers and kept in the browser's cache for returning visitors.
- `components/home/engine.js`: maps scroll to a timeline `t`, paints each world into its canvases, then moves cameras, masks and copy every frame.
- `components/home/Stage.tsx`: the world markup the engine drives, including the room's six drawn objects.
- `components/home/Copy.tsx`: headings, stage slips, company cards, contact and footer that fade in on their stretch of the timeline.
- `components/home/content.ts`: studio name, stages, companies, what the founder keeps and the social profiles (each shows as a link once its `url` is filled in).

Phones and portrait tablets (under 820px wide, or under 1100px and taller than wide) use the narrow layout. With reduced motion turned on, the scenes hold still and step between moments.

## Links into the page

`/#how-we-build`, `/#companies` and `/#start` open the page at the board, the arcade and the contact. The menu links use the same fragments, and changing the fragment in the address bar moves the page there.

## Debug parameters

| Param | Effect |
| --- | --- |
| `?at=19.4` | Freeze the timeline at a moment (also paints only nearby worlds) |
| `?t=8` | Start scrolled to a moment |
| `?noloader=1` | Skip the torn-paper intro |
| `?notes=1` | Show motion notes for the current world |
| `?nogl=1` | Disable the three.js scenes |
| `?open=f1` | Open a founder's panel |
