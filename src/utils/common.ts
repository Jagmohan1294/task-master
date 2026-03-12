import { cssColors } from '../constants/colors';
import { LOCATION_IDS } from '../constants/floorplan';

export const getShapeIds = (shape: string) => {
    return {
        'stars': [LOCATION_IDS[2]],
        'rectangles': [LOCATION_IDS[0], LOCATION_IDS[1] , LOCATION_IDS[3]],
        'circles': [LOCATION_IDS[4], LOCATION_IDS[5]],
        'all': LOCATION_IDS,
    }[shape];
}   


export const getColor = (color: string) => {
    return cssColors[color as keyof typeof cssColors];
}