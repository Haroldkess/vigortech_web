export default function CourseArt({ slug }: { slug: string }) {
  const agents = slug === "ai-agent-teams",
    security = slug === "mobile-security";
  const color = agents ? "#80f5b7" : security ? "#92dbfb" : "#e3ef8e";
  return (
    <svg
      aria-hidden="true"
      className="course-art"
      viewBox="0 0 400 200"
      style={{
        color,
        background:
          "radial-gradient(ellipse at center," +
          color +
          "21, transparent 72%),#0d1613",
      }}
      fill="none"
      stroke="currentColor"
    >
      {Array.from({ length: 19 }, (_, i) => (
        <g key={i} opacity={0.12 + i * 0.025}>
          {agents ? (
            <ellipse
              cx="200"
              cy="100"
              rx="139"
              ry={21 + i * 2}
              transform={"rotate(" + (i - 9) * 3 + " 200 100)"}
            />
          ) : security ? (
            <path
              transform={"translate(200 96) scale(" + (1 - i * 0.041) + ")"}
              d="M0 -80 Q39 -58 83 -54 Q83 47 0 88 Q-83 47 -83 -54 Q-39 -58 0 -80Z"
            />
          ) : (
            <path
              d={
                "M-10 " +
                (132 + i * 2) +
                " C70 " +
                (160 - i * 6) +
                " 86 " +
                (4 + i * 5) +
                " 160 " +
                (81 + i * 4) +
                " S260 " +
                (4 + i * 3) +
                " 308 " +
                (53 + i * 3) +
                " S360 " +
                (12 + i * 4) +
                " 420 24"
              }
            />
          )}
        </g>
      ))}
      {agents &&
        [
          [200, 100],
          [80, 62],
          [320, 138],
          [157, 153],
          [243, 47],
        ].map(([cx, cy]) => (
          <circle
            key={cx}
            cx={cx}
            cy={cy}
            r={cx === 200 ? 7 : 4}
            fill="currentColor"
          />
        ))}
      {security && <path d="M186 97l10 10 19-21" strokeWidth="3" />}
    </svg>
  );
}
