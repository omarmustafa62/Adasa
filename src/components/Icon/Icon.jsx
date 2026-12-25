const fontAwesomeIcons = {
  book: "fa-solid fa-book-open",
  camera: "fa-solid fa-camera",
  chevronLeft: "fa-solid fa-chevron-left",
  clock: "fa-regular fa-clock",
  folder: "fa-solid fa-folder-open",
  light: "fa-solid fa-sun",
  link: "fa-solid fa-link",
  mountain: "fa-solid fa-mountain-sun",
  newspaper: "fa-solid fa-newspaper",
  pencil: "fa-solid fa-pen-nib",
  play: "fa-solid fa-play",
  settings: "fa-solid fa-sliders",
  user: "fa-solid fa-user",
  users: "fa-solid fa-users",
  github: "fa-brands fa-github",
  linkedin: "fa-brands fa-linkedin-in",
  share: "fa-solid fa-share-nodes",
  tags: "fa-solid fa-tags",
  twitter: "fa-brands fa-x-twitter",
  whatsapp: "fa-brands fa-whatsapp",
  youtube: "fa-brands fa-youtube",
};

const svgIcons = {
  arrowLeft: <path d="M20 12H4m0 0 7-7m-7 7 7 7" />,
  arrowRight: <path d="M4 12h16m0 0-7-7m7 7-7 7" />,
  close: <path d="m18 6-12 12M6 6l12 12" />,
  info: <path d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />,
  clock: <path d="M12 8v4l3 3m6-3a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />,
  grid: (
    <path d="M4 6a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6Zm10 0a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2h-2a2 2 0 0 1-2-2V6ZM4 16a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-2Zm10 0a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2h-2a2 2 0 0 1-2-2v-2Z" />
  ),
  list: <path d="M4 6h16M4 12h16M4 18h16" />,
  newspaperOutline: (
    <path d="M19 20H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v1m2 13a2 2 0 0 1-2-2V7m2 13a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8Z" />
  ),
  search: <path d="M21 21l-6-6m2-5a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z" />,
};

export default function Icon({ name, className = "h-5 w-5", strokeWidth = 2 }) {
  const fontAwesomeIcon = name === "clock" ? undefined : fontAwesomeIcons[name];

  if (fontAwesomeIcon) {
    const sizeClass = className.match(/\bh-(\d+(?:\.\d+)?)\b/)?.[1];
    const size = sizeClass ? `${Number(sizeClass) * 0.25}rem` : undefined;

    return (
      <i
        aria-hidden="true"
        className={`${fontAwesomeIcon} inline-flex shrink-0 items-center justify-center ${className}`}
        style={size ? { fontSize: size } : undefined}
      />
    );
  }

  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={strokeWidth}
      viewBox="0 0 24 24"
    >
      {svgIcons[name]}
    </svg>
  );
}
