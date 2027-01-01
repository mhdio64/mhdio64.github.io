# Bilingual BiDi TUI Shell with Modern Typography

## Status
accepted

We are building a bilingual portfolio (English LTR default, Persian RTL mirrored) inspired by a retro TUI window-manager layout. Using a pixel display font like the reference breaks Persian typography and reduces readability across mixed technical text, so we pair `Space Grotesk` and `JetBrains Mono` for English/technical UI with `Vazirmatn` for Persian, enforce `dir="ltr"` isolation on CLI commands, versions, and code tokens, and mirror the sidebar and window controls cleanly in `fa` Locale Mode.

## Considered Options
- **English-only with pixel display font**: simpler CSS, but ignores Mahdi's signature first-class Persian/BiDi engineering across `marko`, `zeno`, `socialize`, and `antigravity-manager`.
- **Single-page bilingual layout**: harder to showcase deep project architecture and decision logs without clutter.
