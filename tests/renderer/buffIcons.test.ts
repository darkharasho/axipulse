import { describe, it, expect } from 'vitest';
import { BUFF_ICON_NAMES, getBuffIcon } from '../../src/renderer/buffIcons';

describe('buffIcons', () => {
    it('maps all 26 boon/condition ids to a bundled icon', () => {
        expect(Object.keys(BUFF_ICON_NAMES)).toHaveLength(26);
        for (const id of Object.keys(BUFF_ICON_NAMES)) {
            const url = getBuffIcon(id);
            expect(url, `id ${id}`).toBeTruthy();
            expect(url).toMatch(/\.svg/);
        }
    });

    it('accepts string or number ids', () => {
        expect(getBuffIcon('740')).toBe(getBuffIcon(740));
    });

    it('falls back to the supplied icon for other ids', () => {
        expect(getBuffIcon(12345, 'https://x/y.png')).toBe('https://x/y.png');
        expect(getBuffIcon(12345)).toBeUndefined();
    });
});
