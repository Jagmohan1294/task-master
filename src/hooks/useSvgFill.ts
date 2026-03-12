import { useCallback, useState } from 'react';
import { getColor, getShapeIds } from '../utils/common';
import { LOCATION_IDS } from '../constants/floorplan';
import { TColor, TShape } from '../types/common';

const applyFill = (svg: SVGSVGElement, color: TColor, shape: TShape) => {

    // Reset all elements to none
    LOCATION_IDS.forEach((id) => {
        const element = svg.querySelector<SVGElement>(`#${id}`);
        if (element) {
            element.style.fill = 'none';
        }
    });

    getShapeIds(shape)?.forEach((id) => {
        svg.querySelectorAll<SVGElement>(`#${id}`).forEach((element) => {
            element.style.fill = getColor(color);
        });
    });
};

const applyFlip = (svg: SVGSVGElement, flipped: boolean) => {
    svg.style.transform = flipped ? 'rotateX(180deg)' : '';
};

/**
 * Hook to apply fill and flip to the SVG element
 * @param color - The color to apply to the SVG element
 * @param shape - The shape to apply to the SVG element
 * @param flipped - Whether to flip the SVG element
 * @returns A callback ref to the SVG element
 */
export const useSvgFill = (color: TColor, shape: TShape, flipped: boolean) => {
    const [svgElement, setSvgElement] = useState<SVGSVGElement | null>(null);

    const svgCallbackRef = useCallback((node: SVGSVGElement | null) => {
        setSvgElement(node);
    }, []);

    if (svgElement) {
        applyFill(svgElement, color, shape);
        applyFlip(svgElement, flipped);
    }

    return svgCallbackRef;
};
