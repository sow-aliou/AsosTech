import Icon from './Icon'

export default function SectionTitle({ eyebrow, icon, title, description, align = 'left' }) {
  return (
    <header className={`section-heading section-heading--${align}`}>
      {eyebrow && <p className="eyebrow">{icon && <Icon name={icon} size={24} />}{eyebrow}</p>}
      <h2 className="section-title">{title}</h2>
      {description && <p className="section-description">{description}</p>}
    </header>
  )
}
