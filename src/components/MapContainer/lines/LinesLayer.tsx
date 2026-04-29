import { lineStyles } from "../../../data/stations";

export default function LinesLayer({ edges, stations }) {
  const getStation = (id) => stations.find((s) => s.id === id);

  return (
    <g>
      {edges.map((edge, i) => {
        const from = getStation(edge.from);
        const to = getStation(edge.to);

        if (!from || !to) return null;

        const stroke = lineStyles[edge.line]?.color || "#999";

        // Straight line
        if (edge.type === "straight") {
          return (
            <line
              key={i}
              x1={from.x}
              y1={from.y}
              x2={to.x}
              y2={to.y}
              stroke={stroke}
              strokeWidth={6}
              fill="none"
            />
          );
        }

        // Curved line (quadratic Bézier)
        if (edge.type === "curve") {
          const { x: cx, y: cy } = edge.control;

          return (
            <path
              key={i}
              d={`M ${from.x} ${from.y} Q ${cx} ${cy} ${to.x} ${to.y}`}
              stroke={stroke}
              strokeWidth={6}
              fill="none"
            />
          );
        }

        return null;
      })}
    </g>
  );
}
