const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};

/** The four outlined marks in the step headers. */
export default function StepIcon({ name, size = 22 }) {
  if (name === "camera") {
    return (
      <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true">
        <rect x="4" y="4" width="16" height="13" rx="4" {...stroke} />
        <circle cx="12" cy="10.5" r="3.4" {...stroke} />
        <path d="M9 20h6" {...stroke} />
      </svg>
    );
  }

  if (name === "shield") {
    return (
      <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true">
        <path d="M12 3l7 2.6v6c0 4.6-3 8-7 9.4-4-1.4-7-4.8-7-9.4v-6L12 3z" {...stroke} />
      </svg>
    );
  }

  if (name === "sensor") {
    return (
      <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true">
        <ellipse cx="12" cy="17" rx="7" ry="3" {...stroke} />
        <path d="M6 12.5c1.6-1.6 10.4-1.6 12 0M7.5 8.5c1.4-1.4 7.6-1.4 9 0" {...stroke} />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true">
      {[0, 1, 2].map((row) =>
        [0, 1, 2].map((col) => (
          <circle key={`${row}-${col}`} cx={7 + col * 5} cy={7 + row * 5} r="1.5" fill="currentColor" />
        ))
      )}
    </svg>
  );
}
