import { ReactComponent as Floor1 } from "../assets/floor1.svg";
import { ReactComponent as Floor2 } from "../assets/floor2.svg";
import { ReactComponent as Floor3 } from "../assets/floor3.svg";
import { ReactComponent as FloorPlan } from "../assets/floor_plan.svg";
import { TFloorplan } from '../types/common';

type SvgMap = {
    [K in TFloorplan]: React.FC<React.SVGProps<SVGSVGElement>> | null;
}

export const renderSvg = (floorplan: TFloorplan) => {

    const svgMap: SvgMap = {
        'floor1.svg': Floor1,
        'floor2.svg': Floor2,
        'floor3.svg': Floor3,
        'floor_plan.svg': FloorPlan
    }

    const SvgComponent = svgMap[floorplan];
    return SvgComponent ? SvgComponent : null;
}