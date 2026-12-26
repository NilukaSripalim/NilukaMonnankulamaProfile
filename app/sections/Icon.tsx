export type IconName = 'browser' | 'cloud' | 'shield' | 'network' | 'terminal' | 'graduation' | 'award' | 'people'

const paths: Record<IconName, React.ReactNode> = {
  browser: (
    <>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <path d="M3 9h18M6.5 6.5h.01M9 6.5h.01" />
      <path d="M8 14l2 2 4-4" />
    </>
  ),
  cloud: (
    <>
      <path d="M7 18h10.5a4 4 0 0 0 .4-7.98A6 6 0 0 0 6.2 9.2 4.5 4.5 0 0 0 7 18z" />
      <path d="M12 12v4M10 14l2 2 2-2" />
    </>
  ),
  shield: (
    <>
      <path d="M12 3l7.5 3v5.5c0 4.6-3.1 8.2-7.5 9.5-4.4-1.3-7.5-4.9-7.5-9.5V6L12 3z" />
      <path d="M9 12l2 2 4-4" />
    </>
  ),
  network: (
    <>
      <circle cx="12" cy="12" r="3" />
      <circle cx="4.5" cy="5" r="1.8" />
      <circle cx="19.5" cy="5" r="1.8" />
      <circle cx="4.5" cy="19" r="1.8" />
      <circle cx="19.5" cy="19" r="1.8" />
      <path d="M6 6.3l3.8 3.6M18 6.3l-3.8 3.6M6 17.7l3.8-3.6M18 17.7l-3.8-3.6" />
    </>
  ),
  people: (
    <>
      <circle cx="9" cy="8" r="3" />
      <path d="M3.5 19c0-3 2.5-5.5 5.5-5.5s5.5 2.5 5.5 5.5" />
      <circle cx="17" cy="9" r="2.4" />
      <path d="M15.6 13.8c.5-.2 1-.3 1.4-.3 2.3 0 4 1.9 4 4.5" />
    </>
  ),
  graduation: (
    <>
      <path d="M12 4L2.5 9 12 14l9.5-5L12 4z" />
      <path d="M6.5 11.2v4.3c0 1.4 2.5 2.9 5.5 2.9s5.5-1.5 5.5-2.9v-4.3" />
      <path d="M21.5 9v5" />
    </>
  ),
  award: (
    <>
      <circle cx="12" cy="9" r="5.5" />
      <path d="M9.7 9l1.6 1.6L14.5 7.4" />
      <path d="M8.5 13.4L7 21l5-2.6 5 2.6-1.5-7.6" />
    </>
  ),
  terminal: (
    <>
      <rect x="2.5" y="4" width="19" height="12.5" rx="1.5" />
      <path d="M8 20.5h8M12 16.5v4" />
      <path d="M7 10.5l2 1.5-2 1.5M11 13.5h4" />
    </>
  ),
}

export default function Icon({ name }: { name: IconName }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  )
}
