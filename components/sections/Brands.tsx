import SectionHeading from '@/components/ui/SectionHeading'
import type { SkillLogo } from '@/types'

interface BrandsProps {
  data: SkillLogo[]
}

export default function Brands({ data }: BrandsProps) {
  // Group by category, keeping the order categories first appear in the data
  const categories = data.reduce<{ title: string; items: SkillLogo[] }[]>((groups, item) => {
    const group = groups.find((g) => g.title === item.category)
    if (group) group.items.push(item)
    else groups.push({ title: item.category, items: [item] })
    return groups
  }, [])

  return (
    <section className="section brand-section" id="skills">
      <div className="container">
        <SectionHeading
          index="01"
          miniTitle="Technical Skills"
          title="Technologies &amp; tools I work with"
        />
        <div className="skill-categories">
          {categories.map((category) => (
            <div className="skill-category" key={category.title}>
              <div className="skill-category-head">
                <h3>{category.title}</h3>
                <span className="skill-count" aria-label={`${category.items.length} items`}>
                  {category.items.length}
                </span>
              </div>
              <ul className="skill-grid">
                {category.items.map((item) => (
                  <li className="brand-item" key={item.alt}>
                    {/* The logo is a CSS mask so every icon takes the same tint;
                        the visible label carries the name for screen readers */}
                    <span
                      className="brand-icon"
                      aria-hidden="true"
                      style={{ '--brand-icon': `url(${item.src})` } as React.CSSProperties}
                    />
                    <span className="brand-label">{item.alt}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
