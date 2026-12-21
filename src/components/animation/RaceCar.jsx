export default function RaceCar({ carRef, id }) {
  return (
    <g ref={carRef} id={id} className="svg-car" aria-hidden="true">
      <rect x="-5" y="-8" width="4" height="6" rx="1" />
      <rect x="1" y="-8" width="4" height="6" rx="1" />
      <rect x="-5" y="3" width="4" height="6" rx="1" />
      <rect x="1" y="3" width="4" height="6" rx="1" />
      <path d="M0 -12 L2 -5 3 6 2 11 -2 11 -3 6 -2 -5 Z" fill="#ba3827" />
      <ellipse cy="-1" rx="1.5" ry="3" fill="#f3e7d1" />
      <rect x="-6" y="8" width="12" height="3" rx=".5" fill="#ba3827" />
    </g>
  );
}
