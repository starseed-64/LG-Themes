import * as r from './recipes.mjs';

const TESTED_ON = ['webOS 4.5 (4.10.2) · LG OLED55C97LA'];

const NOIR = { accent: '#ffffff', ribbon: '#000000', system: '#000000', tile: '#000000', tileFocus: '#2a2a2a', row: '#000000' };
const NEON = { pink: '#ff2a6d', cyan: '#05d9e8', ribbon: '#0b0614', system: '#120a24', tile: '#140b28', row: '#0b0614', card: '#1f0f3d' };

export const themes = [
  {
    id: 'oled-noir',
    name: 'OLED Noir',
    kind: 'color',
    description: 'True black for OLED panels. App icons get rounded corners and float on switched-off black pixels, the focused tile lifts as a dark grey card, and focus borders are pure white.',
    patches: [
      ...r.accent(NOIR.accent),
      ...r.systemTiles(NOIR.system),
      ...r.tileColors({ normal: NOIR.tile, focused: NOIR.tileFocus }),
      ...r.titleColor('#ffffff'),
      ...r.roundedIcons(0.22),
      ...r.previewRow(NOIR.row),
      ...r.ribbonBackdrop(NOIR.ribbon, 0.92),
    ],
  },
  {
    id: 'neon-city',
    name: 'Neon City',
    kind: 'color',
    description: 'Cyberpunk night. Violet-black tiles with rounded icons, a hot-pink neon line along the app bar, a cyan line above the preview row, and a hot-pink focused tile.',
    patches: [
      ...r.accent(NEON.cyan),
      ...r.systemTiles(NEON.system),
      ...r.tileColors({ normal: NEON.tile, focused: NEON.pink }),
      ...r.titleColor('#ffffff'),
      ...r.roundedIcons(0.22),
      ...r.previewRow(NEON.row),
      ...r.neonPreviewLine({ color: NEON.cyan }),
      ...r.neonRibbonLine({ color: NEON.pink }),
      ...r.ribbonBackdrop(NEON.ribbon, 1),
    ],
  },
  {
    id: 'glass-dock',
    name: 'Glass Dock',
    kind: 'layout',
    description: 'A floating, rounded glass dock instead of the slanted bar. Rounded app icons with breathing room, the focused icon grows and lifts with its name underneath, and the preview row floats above.',
    patches: [
      ...r.accent('#ffffff'),
      ...r.straightTiles(),
      ...r.tileWidth(122),
      ...r.appIconSize(96),
      ...r.transparentTiles(),
      ...r.roundedIcons(0.24),
      ...r.noRecentBackground(),
      ...r.focusScale(1.18),
      ...r.focusLabel({ color: '#ffffff', size: 20, gap: 10 }),
      ...r.previewRow('transparent'),
      ...r.ribbonBackground(`${r.fadeBackground({ color: '#000000', strength: 0.6, extend: 30 })}
    Rectangle {
        anchors.left: editableArea.left
        anchors.right: editableArea.right
        anchors.leftMargin: 40
        anchors.rightMargin: 40
        anchors.top: editableArea.top
        anchors.topMargin: 34
        height: 182
        radius: 48
        color: "#a60d0d10"
        border.color: "#2effffff"
        border.width: 2
    }
`),
    ],
  },
  {
    id: 'neon-grid',
    name: 'Neon Grid',
    kind: 'layout',
    description: 'Angular cyberpunk cards. Straight square cards with gaps over a violet fade, rounded icons, a neon-pink frame and glow on the focused card, and a cyan rule above the preview row.',
    patches: [
      ...r.accent(NEON.cyan),
      ...r.straightTiles(),
      ...r.tileWidth(174),
      ...r.appIconSize(100),
      ...r.transparentTiles(),
      ...r.cards({ size: 160, color: NEON.tile, focusColor: NEON.card, border: NEON.pink, glow: NEON.pink }),
      ...r.systemCard({ height: 160, color: NEON.tile, line: NEON.cyan }),
      ...r.roundedIcons(0.2),
      ...r.noRecentBackground(),
      ...r.focusScale(1.1),
      ...r.focusLabel({ color: NEON.cyan, size: 20, gap: 40 }),
      ...r.previewRow('transparent'),
      ...r.neonPreviewLine({ color: NEON.cyan }),
      ...r.ribbonBackground(r.fadeBackground({ color: NEON.ribbon, strength: 0.94, extend: 30 })),
    ],
  },
  {
    id: 'side-rail',
    name: 'Side Rail',
    kind: 'layout',
    description: 'A Netflix-style vertical menu. Your apps sit in a slim rail on the left over a dark fade, the focused app grows and shows its name, Up and Down move through the rail and Right jumps into the preview row.',
    patches: [
      ...r.accent('#e50914'),
      ...r.straightTiles(),
      ...r.tileWidth(104),
      ...r.appIconSize(72),
      ...r.transparentTiles(),
      ...r.noRecentBackground(),
      ...r.roundedIcons(0.22),
      ...r.focusScale(1.2),
      ...r.verticalRail({ thickness: 168, labelSize: 30 }),
      ...r.previewRow('transparent'),
      ...r.ribbonBackground(r.fadeBackground({ color: '#000000', strength: 0.92, extend: 280 })),
    ],
  },
].map((t) => ({ ...t, testedOn: TESTED_ON }));
