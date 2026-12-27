# ঢাকা ডুয়েল
Static HTML/CSS/JS game. All characters and lines are fictional.

## Controls
| Action | Player 1 | Player 2 |
|---|---|---|
| Move / jump | A D / W | Left Right / Up |
| Block / crouch / dodge | S / X / I | Down / 5 / 4 |
| Punch / kick | J / K | 1 / 2 |
| Special: shot, +direction charge, +crouch wave | L | 3 |

Pause: Esc or P. Combo: J hit, then K. Mobile: on-screen buttons (Player 1), landscape recommended.

## GitHub upload and Pages
1. Unzip. On github.com choose New repository (public), then Create.
2. Click "uploading an existing file". Drag the CONTENTS of the dhaka-duel folder (index.html must be at the top level). Commit.
3. Settings > Pages > Deploy from a branch > main, / (root) > Save.
4. After a few minutes open https://USERNAME.github.io/REPOSITORY-NAME/

## Features
Quick fight, 4-stage story, 8-fighter tournament, two-player, training; 8 fighters with 3 specials; 4 animated arenas; 3 AI levels; synth music and effects; settings.

## Known limitations
- Graphics are canvas vector drawings, not sprite sheets; fighters share a body rig and animations.
- No bundled Bengali font; the device's font is used.
- Simple synth audio. Two-player needs a keyboard.
- Other tournament matches are not simulated in play; bracket opponents are preset.
- Balance and real phones are not tested.
