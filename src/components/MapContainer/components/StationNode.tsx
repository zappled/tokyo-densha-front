export default function StationNode({ station, stationToLines, lineMap }) {
  const lineEntries = stationToLines[station.id] || [];

  const linePriority = { JC: 1, JY: 2, JB: 3 };

  lineEntries.sort((a, b) => linePriority[a.lineId] - linePriority[b.lineId]);

  const width = 60;
  const height = 40;
  const baseStroke = 6;

  return (
    <g transform={`translate(${station.x}, ${station.y})`}>
      {/* Multi strokes (outer → inner) */}
      {lineEntries.map((entry, i) => {
        const line = lineMap[entry.lineId];

        const strokeWidth = baseStroke * (lineEntries.length - i);

        return (
          <rect
            key={entry.lineId}
            x={-width / 2}
            y={-height / 2}
            width={width}
            height={height}
            rx={8}
            fill="none"
            stroke={line.color}
            strokeWidth={strokeWidth}
          />
        );
      })}

      {/* Fill */}
      <rect
        x={-width / 2}
        y={-height / 2}
        width={width}
        height={height}
        rx={8}
        fill="white"
      />

      {/* Text */}
      <text
        textAnchor="middle"
        dominantBaseline="middle"
        fontSize="11"
        fontFamily="Inter"
        fontWeight={800}
        fill="#222"
      >
        {station.name}
      </text>
    </g>
  );
}
