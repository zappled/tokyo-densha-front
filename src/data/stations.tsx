interface IStation {
  name: string;
  lines: { lineName: string; lineCode: string; stationNumber: string }[];
}

export const stationData: IStation[] = [
  {
    name: "Tokyo Station",
    lines: [{ lineName: "Yamanote Line", lineCode: "JY", stationNumber: "01" }],
  },
];

export const stations = [
  { id: "tokyo", name: "Tokyo", x: 500, y: 400 },
  { id: "kanda", name: "Kanda", x: 600, y: 380 },
];

// edges.js
export const edges = [
  { from: "JY01", to: "JY02", line: "JY", type: "straight" },
  {
    from: "JY01",
    to: "JC01",
    line: "JC",
    type: "curve",
    control: { x: 520, y: 250 },
  },
];

// line colors
export const lineStyles = {
  JY: { color: "#7CFC00" }, // Yamanote
  JC: { color: "#FF4500" }, // Chuo
  JB: { color: "#FFD700" }, // Sobu
};
