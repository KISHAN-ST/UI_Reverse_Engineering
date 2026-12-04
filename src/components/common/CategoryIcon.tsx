import { Cable, Headphones, Laptop, Smartphone, Tablet, Watch, type LucideProps } from 'lucide-react'
import type { CategorySlug } from '../../types'

const icons: Record<CategorySlug, React.ComponentType<LucideProps>> = {
  smartphones: Smartphone,
  laptops: Laptop,
  headphones: Headphones,
  smartwatches: Watch,
  tablets: Tablet,
  accessories: Cable,
}

export function CategoryIcon({ slug, ...props }: { slug: CategorySlug } & LucideProps) {
  const Icon = icons[slug]
  return <Icon aria-hidden="true" {...props} />
}
