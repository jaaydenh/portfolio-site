// A small two-colour sprite, drawn on a 32 × 24 grid.
export default function Runner() {
  return (
    <svg
      className="runner"
      viewBox="0 0 36 26"
      fill="currentColor"
      aria-hidden="true"
      shapeRendering="crispEdges"
    >
      <g className="trail">
        <path d="M3 9h6v1H3zm-3 3h6v1H0zm5 3h4v1H5zm1-9h1v1H6zm24 10h1v1h-1z" />
        <path d="M32 2h1v2h2v1h-2v2h-1V5h-2V4h2zM11 1h1v1h1v1h-1v1h-1V3h-1V2h1z" />
      </g>
      <g className="jumper">
        <path d="M21 1h5v1h2v2h1v2h-1v3h-2v1h-4V9h-2V7h-2V5h1V3h2z" />
        <path fill="var(--paper)" d="M24 5h4v1h-1v2h-3V7h-1V6h1z" />
        <path d="M25 5h1v2h-1zM14 8h6v1h2v2h2v1h2v-2h2V8h3v3h-1v1h-2v2h-1v1h-4v-1h-2v1h-2v1h-7v-2h2v-2h2v-2h-2v1h-2v2H9v-3h2V9h3z" />
        <path d="M13 15h10v1h2v4h-1v2h3v2h-7v-4h1v-2h-5v1h-2v2h-2v1H7v-1H5v-2H3v-2h4v1h3v-1h2v-1h1z" />
        <path fill="var(--paper)" d="M17 10h1v1h-1zm-2 4h2v1h-2zm6 3h2v1h-2z" />
      </g>
    </svg>
  );
}
