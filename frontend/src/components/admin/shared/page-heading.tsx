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
    <div className='flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between'>
      <div>
        {eyebrow && (
          <span className='inline-flex items-center gap-1.5 rounded-full border border-[#eadfdb] bg-[#fff0ed] px-2.5 py-0.5 text-xs font-semibold text-[#a52f47]'>
            {eyebrow}
          </span>
        )}
        <h2 className='mt-2 text-2xl font-bold tracking-tight text-[#241d20]'>{title}</h2>
        {description && <p className='mt-1 text-sm text-[#6b6065]'>{description}</p>}
      </div>
      {action && <div className='flex shrink-0 items-center gap-2'>{action}</div>}
    </div>
  )
}
