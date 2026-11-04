/** Original spider mark — not Marvel trademark art */
const SpideyMark = ({ className = '', size = 22 }) => (
  <svg
    className={className}
    width={size}
    height={size}
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <circle cx="16" cy="16" r="15" fill="#0a0a0a" stroke="#e10600" strokeWidth="1.5" />
    <path
      d="M16 7.5c1.2 2.2 1.8 4.4 1.8 6.5 0 2.1-.6 4.3-1.8 6.5-1.2-2.2-1.8-4.4-1.8-6.5 0-2.1.6-4.3 1.8-6.5Z"
      fill="#e10600"
    />
    <ellipse cx="16" cy="14" rx="3.2" ry="3.8" fill="#1e4db7" stroke="#e10600" strokeWidth="0.8" />
    <path
      d="M13.2 12.2 8 9.5M18.8 12.2 24 9.5M12.5 14.5 6.5 14M19.5 14.5 25.5 14M12.8 16.8 7.5 19.5M19.2 16.8 24.5 19.5"
      stroke="#e10600"
      strokeWidth="1.35"
      strokeLinecap="round"
    />
    <circle cx="14.6" cy="13.4" r="0.7" fill="#f5c518" />
    <circle cx="17.4" cy="13.4" r="0.7" fill="#f5c518" />
  </svg>
);

export default SpideyMark;
