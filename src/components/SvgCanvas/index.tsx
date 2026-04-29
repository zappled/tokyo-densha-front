export default function SvgCanvas({ children }) {
  return (
    <svg width="100%" height="100%" viewBox="0 0 1000 800">
      <g>{children}</g>
    </svg>
  );
}
