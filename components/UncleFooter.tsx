// Links back to this app's page on vibeuncle.com and to a few related apps
const RELATED = [
  { name: 'Picaku', href: 'https://vibeuncle.com/apps/picaku' },
  { name: 'Quiet Question', href: 'https://vibeuncle.com/apps/quiet-question' },
]

export function UncleFooter() {
  return (
    <nav aria-label="More from VibeUncle" className="mt-4 text-xs leading-relaxed text-[var(--ink-mute)]">
      <a href="https://vibeuncle.com/apps/tokonoma" target="_blank" rel="noopener" className="underline underline-offset-2 hover:opacity-80">About Tokonoma</a>
      {' · More free apps: '}
      {RELATED.map((app, i) => (
        <span key={app.href}>
          {i > 0 && ', '}
          <a href={app.href} target="_blank" rel="noopener" className="underline underline-offset-2 hover:opacity-80">{app.name}</a>
        </span>
      ))}
    </nav>
  )
}
