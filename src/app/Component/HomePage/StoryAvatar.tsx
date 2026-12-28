// Decorative editorial illustrations, not portraits of the speakers.
const styles = [
  ["#e5bd85", "#a45939", "#f3ab70", "#214f46"],
  ["#95ceba", "#793a2b", "#d78555", "#283248"],
  ["#a9bfe4", "#994e32", "#efa573", "#753d30"],
  ["#eab3a6", "#6d352b", "#cc7750", "#3c3054"],
];
export default function StoryAvatar({ index }: { index: number }) {
  const [bg, skin, light, shirt] = styles[index];
  return (
    <svg aria-hidden="true" viewBox="0 0 80 80" className="vt-portrait">
      <rect width="80" height="80" fill={bg} />
      <g transform={index % 2 ? "translate(80 0) scale(-1 1)" : undefined}>
        <circle cx="56" cy="27" r="22" fill="#fff" opacity=".25" />
        <g fill="#201b20">
          {index === 0 && (
            <>
              <circle cx="23" cy="23" r="15" />
              <circle cx="19" cy="33" r="13" />
            </>
          )}
          {index === 3 && (
            <path d="M14 63Q5 55 13 30T39 9Q61 10 61 39T67 68Z" />
          )}
          <ellipse cx="38" cy="31" rx="20" ry="21" />
        </g>
        <path
          fill={skin}
          d="M28 36L49 17Q58 22 57 34L62 42L58 44Q57 48 56 53Q55 57 46 55L46 66H25Q32 55 28 36"
        />
        <path fill={light} d="M52 21Q58 26 57 34L62 42L57 43L54 35L48 31Z" />
        <path d="M33 45Q37 52 46 55V61Q36 57 33 45" fill="#361c22" />
        <path
          fill="#201b20"
          d={
            index === 3
              ? "M18 43Q15 6 43 10Q60 12 59 27L48 21Q44 32 31 40L29 55Z"
              : index === 0
                ? "M16 32Q21 9 45 11L57 19Q44 19 38 35L30 37L28 48Z"
                : "M19 34Q14 10 35 9T57 21L39 23L35 35L29 43Z"
          }
        />
        {index === 2 && (
          <path
            fill="#201b20"
            d="M17 34Q8 31 15 24Q10 14 20 14Q21 5 30 9Q36 2 42 8Q51 4 54 12Q65 14 58 22L32 25Z"
          />
        )}
        {index === 1 && (
          <path
            fill="#291b20"
            d="M36 37Q44 51 51 46L57 45L55 55Q42 61 36 45Z"
          />
        )}
        <ellipse cx="33" cy="38" rx="4.5" ry="6" fill={skin} />
        <path
          d="M32 39q-1-5 3-2M48 32l6-1M51 35h2M54 47h3"
          stroke="#241a1b"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
        {index === 2 && (
          <g stroke="#191822" strokeWidth="1.8" fill="none">
            <circle cx="52" cy="36" r="6" />
            <path d="M46 35H36" />
          </g>
        )}
        {(index === 0 || index === 3) && (
          <circle cx="33" cy="44" r="2" fill="#ffe594" />
        )}
        <path
          fill={shirt}
          d="M4 82Q8 68 26 61L29 56L47 61L50 65Q65 70 69 82Z"
        />
        <path d="M26 61L44 68L47 62" stroke={bg} strokeWidth="2" fill="none" />
      </g>
    </svg>
  );
}
