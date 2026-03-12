import { createContext, useState } from "react";
import { Location } from "../types/locations";
import { TColor, TShape } from "../types/common";

export const StateContext = createContext<{
  color: TColor;
  shape: TShape;
  setColor: (color: TColor) => void;
  setShape: (shape: TShape) => void;
  location: Location;
  setLocation: (location: Location) => void;
  flipped: boolean;
  toggleFlipped: () => void;
}>({
  color: "",
  shape: "",
  setColor: () => {},
  setShape: () => {},
  location: { id: "", name: "", children: [], floorplan: "" },
  setLocation: () => {},
  flipped: false,
  toggleFlipped: () => {},
});

export const StateProvider = ({ children }: { children: React.ReactNode }) => {
  const [color, setColor] = useState<TColor>("black");
  const [shape, setShape] = useState<TShape>("all");
  const [location, setLocation] = useState<Location>({ id: "", name: "Select location", children: [], floorplan: "" });
  const [flipped, setFlipped] = useState(false);
  const toggleFlipped = () => setFlipped((prev) => !prev);

  return (
    <StateContext.Provider value={{ color, shape, setColor, setShape, location, setLocation, flipped, toggleFlipped }}>
      {children}
    </StateContext.Provider>
  );
};