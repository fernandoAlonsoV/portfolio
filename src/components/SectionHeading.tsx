interface SectionHeadingProps {
  title: string
  className?: string
}

export function SectionHeading({ title, className }: SectionHeadingProps) {
  return (
    <div className={className}>
      <h2 className="section-title">{title}</h2>
      <div className="section-title-rule" />
    </div>
  )
}
