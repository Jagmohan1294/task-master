import { TFloorplan } from "./common";

export interface Location {
    id: string;
    name: string;
    children?: Location[];
    floorplan?: TFloorplan;
}