(function () {
  const palettes = [
    ["#8ba8bb", "#123945", "#dffaf5", "#2f6373"],
    ["#7dc9b0", "#193b42", "#f7fffe", "#2a7064"],
    ["#e0a96d", "#203244", "#fff7ed", "#8a5a28"],
    ["#d989a6", "#2a2438", "#fff0f5", "#7f3651"],
    ["#8fa8ff", "#1b2540", "#eef2ff", "#3f548f"],
    ["#70c7d4", "#102f3a", "#edfeff", "#22717e"],
    ["#c4d06f", "#26351d", "#fcfff0", "#6c782c"],
    ["#a58ad8", "#262238", "#f8f2ff", "#584180"]
  ];

  const hashFor = (value) => {
    const text = String(value || "UPTREND user");
    let hash = 2166136261;
    for (let index = 0; index < text.length; index += 1) {
      hash ^= text.charCodeAt(index);
      hash = Math.imul(hash, 16777619);
    }
    return hash >>> 0;
  };

  const labelFor = (profile) =>
    String((profile && (profile.nickname || profile.displayName || profile.email || profile.userId || profile.id)) || "UPTREND user").trim();

  const initialsFor = (profile) => {
    const label = labelFor(profile);
    const parts = label.replace(/[_-]+/g, " ").split(/\s+/).filter(Boolean);
    const initials = parts.length > 1
      ? `${parts[0][0] || ""}${parts[1][0] || ""}`
      : label.slice(0, 2);
    return initials.toUpperCase() || "U";
  };

  const escapeSvg = (value) =>
    String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/"/g, "&quot;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");

  const defaultAvatarUrl = (profile) => {
    const label = labelFor(profile);
    const hash = hashFor(label);
    const [base, deep, light, accent] = palettes[hash % palettes.length];
    const initials = escapeSvg(initialsFor(profile));
    const rotate = hash % 360;
    const offset = 18 + (hash % 24);
    const ring = 36 + ((hash >>> 5) % 18);
    const shape = hash % 3;
    const motif = shape === 0
      ? `<circle cx="${92 - offset}" cy="${38 + offset / 3}" r="${ring}" fill="${accent}" opacity=".46"/>
         <path d="M18 104h92l-17 24H4z" fill="${light}" opacity=".2"/>`
      : shape === 1
        ? `<rect x="${8 + offset / 3}" y="${12 + offset / 5}" width="92" height="92" rx="26" fill="${accent}" opacity=".45" transform="rotate(${rotate} 64 64)"/>
           <circle cx="96" cy="102" r="24" fill="${light}" opacity=".18"/>`
        : `<path d="M0 92c21-19 38-25 58-16 22 10 35 4 70-28v80H0z" fill="${accent}" opacity=".5"/>
           <circle cx="34" cy="30" r="${18 + (hash % 12)}" fill="${light}" opacity=".2"/>`;

    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128" role="img" aria-label="Default avatar">
      <defs>
        <linearGradient id="bg" x1="15" y1="8" x2="113" y2="120" gradientUnits="userSpaceOnUse">
          <stop stop-color="${base}"/>
          <stop offset="1" stop-color="${deep}"/>
        </linearGradient>
      </defs>
      <rect width="128" height="128" rx="64" fill="url(#bg)"/>
      ${motif}
      <circle cx="64" cy="64" r="39" fill="${deep}" opacity=".34"/>
      <text x="64" y="73" text-anchor="middle" font-family="Inter, Arial, sans-serif" font-size="34" font-weight="900" fill="${light}">${initials}</text>
    </svg>`;

    return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg.replace(/\s+/g, " ").trim())}`;
  };

  window.uptrendAvatar = {
    defaultAvatarUrl,
    initialsFor
  };
})();
