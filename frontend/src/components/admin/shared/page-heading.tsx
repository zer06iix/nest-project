export function PageHeading({
  eyebrow,
  title,
  description,
  action,
}: {
  eyebrow?: string
  title: string
  description?: string
  action?: React.ReactNode
}) {
  return (
    <div className='flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6'>
      <div>
        {eyebrow && (
          <span className='inline-flex items-center gap-1.5 px-2 py-1 rounded-md bg-primary/10 text-primary text-xs font-bold'>
            {eyebrow}
          </span>
        )}
        <h2 className='text-xl font-bold text-foreground mt-1 tracking-tight'>{title}</h2>
        {description && <p className='text-sm text-muted-foreground mt-1'>{description}</p>}
      </div>
      {action && <div className='flex items-center gap-2'>{action}</div>}
    </div>
  )
}
