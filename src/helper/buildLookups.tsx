export function buildLookups({ stations, lines, lineStations }) {
  const stationMap = Object.fromEntries(stations.map((s) => [s.id, s]));

  const lineMap = Object.fromEntries(lines.map((l) => [l.id, l]));

  const stationToLines = {};

  lineStations.forEach((ls) => {
    if (!stationToLines[ls.stationId]) {
      stationToLines[ls.stationId] = [];
    }
    stationToLines[ls.stationId].push(ls);
  });

  return { stationMap, lineMap, stationToLines };
}
