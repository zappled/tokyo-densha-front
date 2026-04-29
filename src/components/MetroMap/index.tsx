import { stations } from "../../data/stations";
import { edges } from "../../data/stations";
import SvgCanvas from "../SvgCanvas";
import LinesLayer from "../MapContainer/lines/LinesLayer";
import StationsLayer from "../MapContainer/components/StationsLayer";

export default function MetroMap() {
  return (
    <div style={{ width: "100%", height: "100%" }}>
      <SvgCanvas>
        <LinesLayer edges={edges} stations={stations} />
        <StationsLayer />
      </SvgCanvas>
    </div>
  );
}
