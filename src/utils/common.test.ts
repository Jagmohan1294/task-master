import { getShapeIds, getColor } from './common';
import { LOCATION_IDS } from '../constants/floorplan';
import { cssColors } from '../constants/colors';

describe('getShapeIds', () => {
    it('returns all location IDs for "all"', () => {
        expect(getShapeIds('all')).toEqual(LOCATION_IDS);
    });

    it('returns only the star ID for "stars"', () => {
        expect(getShapeIds('stars')).toEqual(['path1529']);
    });

    it('returns rectangle IDs for "rectangles"', () => {
        expect(getShapeIds('rectangles')).toEqual(['rect1408', 'rect1410', 'rect1412']);
    });

    it('returns circle IDs for "circles"', () => {
        expect(getShapeIds('circles')).toEqual(['path1585', 'path15851']);
    });

    it('returns undefined for an unknown shape', () => {
        expect(getShapeIds('hexagons')).toBeUndefined();
    });
});

describe('getColor', () => {
    it('returns the correct hex for a known color', () => {
        expect(getColor('red')).toBe('#ff0000');
        expect(getColor('emerald')).toBe('#50c878');
        expect(getColor('black')).toBe('#000000');
    });

    it('returns the correct hex for multi-word color names', () => {
        expect(getColor('dark sky blue')).toBe('#8db6cd');
        expect(getColor('yellow-green')).toBe('#9acd32');
    });

    it('returns undefined for an unknown color', () => {
        expect(getColor('nonexistent')).toBeUndefined();
    });

    it('maps every color in cssColors correctly', () => {
        for (const [name, hex] of Object.entries(cssColors)) {
            expect(getColor(name)).toBe(hex);
        }
    });
});
