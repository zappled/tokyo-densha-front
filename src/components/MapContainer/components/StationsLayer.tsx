import StationNode from "./StationNode";
import { lineStyles } from "../../../data/stations";
import { buildLookups } from "../../../helper/buildLookups";
import { stations } from "../../../data/stations";
import { lines } from "../../../data/lines";
import { lineStations } from "../../../data/lineStations";

export default function StationsLayer() {
  const { stationToLines, lineMap } = buildLookups({
    stations,
    lines,
    lineStations,
  });

  return (
    <g>
      {stations.map((station) => (
        <StationNode
          key={station.id}
          station={station}
          stationToLines={stationToLines}
          lineMap={lineMap}
        />
      ))}
    </g>
  );
}
