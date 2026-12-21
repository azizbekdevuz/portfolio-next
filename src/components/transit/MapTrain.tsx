type Props = { path: string; color: string; duration: number; start: number };

export function MapTrain({ path, color, duration, start }: Props) {
  return (
    <g className="map-train" data-train="">
      <animateMotion path={path} dur={`${duration}s`} begin={`${-start}s`} rotate="auto" repeatCount="indefinite" />
      <path d="M-72 -2h34M-66 2h28" stroke={color} strokeWidth="1.4" strokeLinecap="round" opacity=".46" />
      <path d="M-37 -8h29a4 4 0 0 1 4 4v8a4 4 0 0 1-4 4h-29a4 4 0 0 1-4-4v-8a4 4 0 0 1 4-4Z" fill="#d9e4eb" stroke="#0a1119" strokeWidth="1.5" />
      <path d="M3 -8h29l9 4v8l-9 4H3a4 4 0 0 1-4-4v-8a4 4 0 0 1 4-4Z" fill="#f0f5ef" stroke="#0a1119" strokeWidth="1.5" />
      <path d="M-37 4h28M4 4h31" stroke={color} strokeWidth="2.5" strokeLinecap="round" />
      <path d="M-35 -3h5m3 0h5m3 0h5M5 -3h5m3 0h5m3 0h5m3-2 7 2v4" stroke="#18303f" strokeWidth="3" strokeLinecap="round" />
      <circle cx="39" cy="-3" r="1.8" fill="#fffbb6" /><circle cx="39" cy="3" r="1.8" fill="#fffbb6" />
    </g>
  );
}
