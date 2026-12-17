export function OrchardMark() {
  return (
    <svg
      className="orchard-mark"
      aria-hidden="true"
      width="55"
      height="57"
      viewBox="0 0 60 60"
      fill="currentColor"
    >
      <path d="M27 53c3-8 2-15-3-21L13 21l12 8 4 5-1-19 4 15c6-4 10-8 16-16-2 8-10 15-14 20-3 7-2 13 1 19l9 2H17z" />
      <path d="M26 23C17 21 14 16 15 9c7 1 12 5 11 14ZM30 18Q24 8 32 2q6 8-2 16ZM35 21Q33 9 46 7q0 10-11 14ZM17 23Q5 25 4 14q10-2 13 9ZM44 27q3-10 14-9-1 10-14 9ZM17 34Q7 40 1 29q10-5 16 5ZM39 34q9-7 18-1-8 9-18 1ZM25 41q-8 7-15 1 6-8 15-1ZM36 42q6-5 14 1-7 5-14-1Z" />
      <g fill="#d78225">
        <circle cx="21" cy="27" r="4" />
        <circle cx="51" cy="12" r="3.5" />
        <circle cx="36" cy="26" r="3.5" />
        <circle cx="10" cy="9" r="3" />
        <circle cx="21" cy="36" r="2.5" />
      </g>
    </svg>
  );
}
const linework = [
  <g key="fruit">
    <path d="M22 17C18 10 10 11 6 19S4 39 15 41c9 1 17-8 16-16-1-6-4-9-9-8ZM20 16Q24 8 31 5M22 12Q14 14 11 5q8-1 11 7ZM26 10q8-4 16 6-10 1-16-6ZM9 22q-3 9 3 13M32 20c15-3 14 18 3 19q-4 1-7-2" />
  </g>,
  <g key="ice">
    <path d="m5 20 16-8 15 8-16 9zM5 20v15l15 9 16-9V20M20 29v15M10 26v6l6 4M31 2v13M25 5l12 7M25 12l12-7M39 12v6m-3-3h6" />
  </g>,
  <g key="grain">
    <path d="M6 44 36 14M12 37Q2 34 6 23q9 5 6 14ZM19 30Q9 26 13 16q9 5 6 14ZM26 23Q16 20 20 9q9 6 6 14ZM31 18Q29 7 42 5q-1 12-11 13ZM13 37q12-3 14 6-10 3-14-6ZM20 30q12-3 14 6-10 3-14-6ZM27 23q12-4 14 6-10 3-14-6Z" />
  </g>,
  <g key="jar">
    <path d="M12 6h24v6H12zm3 6v4q-6 3-6 8v15q0 4 4 4h22q4 0 4-4V24q0-5-6-8v-4M9 22h30M9 38h30M14 17h20M19 33q-1-8 10-7 0 9-10 7Zm0 0 6-4M16 8v2m4-2v2m4-2v2m4-2v2m4-2v2" />
  </g>,
  <g key="bottle">
    <path d="M9 5h12v5H9zm2 5v9q-6 4-6 10v12q0 2 3 2h14q3 0 3-2V29q0-6-6-10v-9M6 28h18M6 38h18M30 17h12v5H30zm1 5-2 5v14q0 2 2 2h10q3 0 3-2V27l-3-5M29 29h15M29 38h15M9 23l4-3" />
  </g>,
];
export function RangeIcon({ index }: { index: number }) {
  return (
    <svg
      width="44"
      height="44"
      aria-hidden="true"
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {linework[index]}
    </svg>
  );
}
