import { getSourceLabel } from '@/lib/sources'

type SourceItem = {
  href: string
  label: string
}

export default function SourceLinks({
  items,
  className = 'mt-4',
  prefix = 'Source:',
}: {
  items: SourceItem[]
  className?: string
  prefix?: string
}) {
  return (
    <p className={`source-note ${className}`}>
      <span>{prefix} </span>
      {items.map((item, index) => (
        <span key={item.href}>
          <a href={item.href} target="_blank" rel="noreferrer" className="source-link">
            {getSourceLabel(item.href, item.label)}
          </a>
          {index < items.length - 1 ? '; ' : ''}
        </span>
      ))}
    </p>
  )
}
