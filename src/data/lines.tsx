interface ILine {
  name: string;
  stations: { lineName: string; lineCode: string; stationNumber: string }[];
}

export const lineData: ILine[] = [
  {
    name: "Yamanote Line",
    stations: [
      { lineName: "Yamanote Line", lineCode: "JY", stationNumber: "01" },
    ],
  },
];

export const lines = [
  { id: "JY", name: "Yamanote", color: "#85B82D" },
  { id: "JC", name: "Chūō", color: "#FF4500" },
  { id: "JB", name: "Chūō-Sōbu", color: "#FCD405" },
  { id: "JK", name: "Keihin-Tōhoku", color: "#04BCFB" },
  { id: "JU", name: "Utsunomiya", color: "#FFA401" },
  { id: "JT", name: "Chūō", color: "#FFA401" },
];
