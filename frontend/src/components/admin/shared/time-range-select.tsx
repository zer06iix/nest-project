export function TimeRangeSelect({
  value,
  onChange,
  options,
}: {
  value: string
  onChange: (value: string) => void
  options: { label: string; value: string }[]
}) {
  return (
    <select
      className='admin-select'
      value={value}
      onChange={e => onChange(e.target.value)}
    >
      {options.map(opt => (
        <option
          key={opt.value}
          value={opt.value}
        >
          {opt.label}
        </option>
      ))}
    </select>
  )
}
