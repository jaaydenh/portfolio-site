# Workshop media

The room layout in `app/ui/room-media.ts` uses coordinates on the 1672 × 941 artwork. Each preview and its close-up share a screen. The optional `area` sets the hit target. The optional `focus` gives the camera a wider shot, such as the pair of Chroma Snap prints.

## Hooks

The December 26, 2026 captures show [Trading Sharks](https://hooks.store/tradingsharks). The storefront and coaching offer use full-page mobile screenshots at 430 CSS pixels and 2× device scale. The desktop screenshot uses a 1280-pixel viewport. Hooks sends `X-Frame-Options: SAMEORIGIN`, so the live store opens in its own tab. No checkout data was submitted.

After refreshing the captures, check the highlights on the coaching row, offer and back button in `interior.css`. The checkout start position is a fraction of the full offer image height.

## Coder Agents

The silent product clip comes from [Coder’s AI agents guide](https://github.com/coder/coder/blob/main/docs/images/guides/ai-agents/coder-agents-ui.mp4). The two project screenshots come from Jaayden’s pull requests [30294](https://github.com/coder/coder/pull/30294) and [30740](https://github.com/coder/coder/pull/30740).

## Chroma Snap

The sample uses two 282 × 140 captures of the portfolio’s button example. [Chroma Snap](https://github.com/jaaydenh/chroma-snap) produced the pixel diff and read-only report with `apps/worker/src/diff.ts` and `apps/web/src/render.ts`. Keep the report and its three local PNGs together. The report uses sample build metadata.

## Creator Twin, writing and games

The chat captures come from [Creator Twin’s assets](https://github.com/jaaydenh/creator-twin/tree/main/assets), using `nextjs-front.png` and `streamlit-front.png`. The typewriter loads [the original article](https://jaayden.com/blog/ai-for-frontend-dev) when opened. The arcade reuses the portfolio’s existing game images and outbound links in `app/ui/games.ts`.
