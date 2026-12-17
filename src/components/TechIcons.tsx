export function TechIcon({ id }: { id: string }) {
  switch (id) {
    case 'flutter':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5" aria-hidden="true">
          <path fill="#38BDF8" d="M14.314 2L4 12.314l3.182 3.182L20.678 2h-6.364z" />
          <path fill="#0284C7" d="M14.314 11.157l-5.536 5.536 3.182 3.182 2.354-2.354 6.364-6.364h-6.364z" />
          <path fill="#7DD3FC" d="M11.96 19.875l2.354 2.125h6.364l-5.536-5.307-3.182 3.182z" />
        </svg>
      );
    case 'dart':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5" aria-hidden="true">
          <path fill="#38BDF8" d="M5.5 7.5L12 2l8.5 8.5v7l-5 4.5H9.5l-4-4V7.5z" opacity="0.2" />
          <path fill="#0EA5E9" d="M7.2 5.2L15.6 5.2L20.5 10.1V17.4L15.5 21.5H9.2L4.5 16.8V8.1L7.2 5.2Z" />
          <path fill="#7DD3FC" d="M7.2 5.2L15.6 5.2L11.5 11.5L4.5 8.1L7.2 5.2Z" />
        </svg>
      );
    case 'android':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5" aria-hidden="true">
          <path
            fill="#4ADE80"
            d="M17.6 9.48l1.84-3.18a.4.4 0 10-.69-.4l-1.87 3.24a10.4 10.4 0 00-9.76 0L5.25 5.9a.4.4 0 10-.69.4L6.4 9.48A9.85 9.85 0 002 17.5h20a9.85 9.85 0 00-4.4-8.02zM8.5 14.5a1 1 0 110-2 1 1 0 010 2zm7 0a1 1 0 110-2 1 1 0 010 2z"
          />
        </svg>
      );
    case 'typescript':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="3" fill="#3178C6" />
          <path
            fill="#FFFFFF"
            d="M10.8 11.8H8.6v6.7H6.8v-6.7H4.6v-1.5h6.2v1.5zm6.6 4.7c0 1.4-1.1 2.2-2.8 2.2-1.1 0-2.1-.3-2.7-.8v-1.7c.7.6 1.6 1 2.5 1 .9 0 1.3-.3 1.3-.8 0-.5-.4-.7-1.4-1.1-1.4-.5-2.3-1.1-2.3-2.4 0-1.3 1-2.2 2.7-2.2.9 0 1.7.2 2.3.5v1.6c-.6-.4-1.4-.7-2.2-.7-.7 0-1.1.3-1.1.7 0 .5.4.7 1.4 1.1 1.5.5 2.3 1.2 2.3 2.3z"
          />
        </svg>
      );
    case 'sqlite':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5" aria-hidden="true">
          <ellipse cx="12" cy="6.5" rx="7.5" ry="3" fill="none" stroke="#38BDF8" strokeWidth="1.6" />
          <path
            d="M4.5 6.5v5c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3v-5M4.5 11.5v6c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3v-6"
            fill="none"
            stroke="#38BDF8"
            strokeWidth="1.6"
          />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5 text-zinc-200" fill="currentColor" aria-hidden="true">
          <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
        </svg>
      );
  }
}

export function FurqanEmblem() {
  return (
    <svg viewBox="0 0 40 40" className="w-10 h-10 shrink-0" aria-hidden="true">
      <rect width="40" height="40" rx="8" fill="#0E241E" />
      <rect
        x="0.75"
        y="0.75"
        width="38.5"
        height="38.5"
        rx="7.25"
        fill="none"
        stroke="#D4A853"
        strokeOpacity="0.45"
      />
      <path
        d="M12 31V18.5C12 13.8 15.5 10 20 8.5C24.5 10 28 13.8 28 18.5V31"
        fill="none"
        stroke="#D4A853"
        strokeWidth="1.6"
      />
      <path
        d="M15.5 31V19.2C15.5 16.1 17.4 13.6 20 12.4C22.6 13.6 24.5 16.1 24.5 19.2V31"
        fill="none"
        stroke="#E8C87A"
        strokeWidth="1.2"
        strokeOpacity="0.7"
      />
      <path
        d="M20 15.8L21 18.2L23.5 18.5L21.5 20.1L22.1 22.5L20 21.1L17.9 22.5L18.5 20.1L16.5 18.5L19 18.2L20 15.8Z"
        fill="#D4A853"
      />
    </svg>
  );
}
