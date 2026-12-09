export function BackdropOrbit() {
  return (
    <div className="fyura-backdrop" aria-hidden="true">
      <svg
        className="w-full h-full opacity-35 dark:opacity-25"
        viewBox="0 0 1440 900"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
      >
        <circle
          cx="1320"
          cy="140"
          r="240"
          stroke="#06d6c6"
          strokeWidth="1.2"
          strokeDasharray="6 10"
          className="orbit-spin"
        />
        <circle
          cx="1320"
          cy="140"
          r="170"
          stroke="#6842f5"
          strokeWidth="1"
          strokeOpacity="0.6"
        />
        <circle
          cx="110"
          cy="760"
          r="260"
          stroke="#185be8"
          strokeWidth="1.2"
          strokeDasharray="4 12"
          className="orbit-spin-reverse"
        />
      </svg>
    </div>
  );
}
