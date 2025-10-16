export default function SectionLabel({ id, label, helper }) {
  return (
    <div id={id} className="mx-auto max-w-6xl px-4 md:px-6">
      <div className="flex items-end gap-4">
        <span className="inline-flex rounded-md bg-brand text-brand-foreground px-2 py-1 text-sm font-semibold">
          {label}
        </span>
        {helper ? <p className="text-xs leading-snug text-muted-foreground max-w-[36ch]">{helper}</p> : null}
      </div>
    </div>
  )
}
