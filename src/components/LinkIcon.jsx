export default function LinkIcon({ id }) {
  const icons = {
    volunteer: <path d="M12 20v-8M12 13C5 13 3 9 3 4c5 0 9 3 9 9ZM12 12c0-6 4-9 9-9 0 5-2 9-9 9ZM5 21h14" />,
    pick: <path d="M4 10h16l-2 10H6L4 10ZM2 10h20M8 10l4-7 4 7M9 14v2m6-2v2" />,
    instagram: <><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><path d="M17.5 6.5h.01" /></>,
    website: <><circle cx="12" cy="12" r="9" /><ellipse cx="12" cy="12" rx="4" ry="9" /><path d="M3 12h18" /></>,
    contact: <><rect x="3" y="5" width="18" height="14" rx="3" /><path d="m4 7 8 6 8-6" /></>,
    donate: <path d="M20 8c0 4-8 9-8 9S4 12 4 8a4 4 0 0 1 8-1 4 4 0 0 1 8 1ZM4 21h16" />,
  }

  return (
    <span className="icon" aria-hidden="true">
      <svg viewBox="0 0 24 24" focusable="false">{icons[id]}</svg>
    </span>
  )
}
