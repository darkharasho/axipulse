// src/renderer/buffIcons.ts
//
// Renderer-side override for boon/condition art: GW2 buff id -> bundled SVG
// from `gw2-class-icons` (replaces ArenaNet's render.guildwars2.com PNGs that
// axilog's `catalogs.buffs[id].icon` carries). Kept out of `src/shared/` so
// the main/worker processes never import renderer-only asset URLs.

const boonModules = import.meta.glob<string>(
    '../../node_modules/gw2-class-icons/boons/svg/*.svg',
    { eager: true, query: '?url', import: 'default' }
);
const conditionModules = import.meta.glob<string>(
    '../../node_modules/gw2-class-icons/conditions/svg/*.svg',
    { eager: true, query: '?url', import: 'default' }
);

const urlsByName: Record<string, string> = {};
for (const mods of [boonModules, conditionModules]) {
    for (const [filePath, url] of Object.entries(mods)) {
        urlsByName[filePath.split('/').pop()!.replace('.svg', '')] = url;
    }
}

/** GW2 buff id -> gw2-class-icons file name. */
export const BUFF_ICON_NAMES: Record<number, string> = {
    // Boons
    740: 'might', 725: 'fury', 1187: 'quickness', 30328: 'alacrity',
    717: 'protection', 718: 'regeneration', 726: 'vigor', 743: 'aegis',
    1122: 'stability', 719: 'swiftness', 26980: 'resistance', 873: 'resolution',
    // Conditions
    736: 'bleeding', 737: 'burning', 861: 'confusion', 723: 'poison',
    19426: 'torment', 720: 'blind', 722: 'chilled', 721: 'crippled',
    791: 'fear', 727: 'immobile', 26766: 'slow', 27705: 'taunt',
    738: 'vulnerability', 742: 'weakness',
};

/**
 * Icon URL to render for a buff/skill id. Returns the bundled SVG for the 26
 * known boons/conditions, otherwise the supplied fallback (the catalog's
 * icon), so unknown ids keep their ArenaNet art.
 */
export function getBuffIcon(id: number | string, fallback?: string): string | undefined {
    const name = BUFF_ICON_NAMES[Number(id)];
    return (name && urlsByName[name]) || fallback;
}
