import type { Capsule } from '@/types/capsule'
import { CapsuleCard } from './CapsuleCard'
import './CapsuleGrid.css'

interface CapsuleGridProps {
  capsules: Capsule[]
  onEdit: (capsule: Capsule) => void
  onDelete: (id: string) => void
  onShare: (capsule: Capsule) => void
}

export function CapsuleGrid({ capsules, ...handlers }: CapsuleGridProps) {
  return (
    <section className="capsule-grid">
      {capsules.map((capsule) => (
        <CapsuleCard key={capsule.id} capsule={capsule} {...handlers} />
      ))}
    </section>
  )
}

