import { CalendarDays, Edit3, Share2, Trash2, Bookmark } from 'lucide-react'
import dayjs from 'dayjs'
import type { Capsule } from '@/types/capsule'
import './CapsuleCard.css'

interface CapsuleCardProps {
  capsule: Capsule
  onEdit: (capsule: Capsule) => void
  onDelete: (id: string) => void
  onShare: (capsule: Capsule) => void
  onSave?: (capsule: Capsule) => void
}

export function CapsuleCard({ capsule, onEdit, onDelete, onShare, onSave }: CapsuleCardProps) {
  const latestEntry = capsule.entries[0]

  return (
    <article className="capsule-card">
      <div className="capsule-media">
        <img src={latestEntry?.pixabayImageUrl} alt={capsule.title} loading="lazy" />
        <div className="capsule-overlay">
          <p className="capsule-overlay-title">{capsule.title}</p>
          <p className="capsule-overlay-body">{latestEntry?.body}</p>
        </div>
        <div className="capsule-date-chip">
          <CalendarDays size={14} />
          <span>D-{dayjs(capsule.openAt).diff(dayjs(), 'day')}</span>
        </div>
        {capsule.sealed && <span className="capsule-sealed">봉인됨</span>}
      </div>
      <div className="capsule-meta">
        <span>{dayjs(capsule.createdAt).format('YYYY.MM.DD')}</span>
        <span>{capsule.eventTags.join(' · ')}</span>
        <span>{capsule.shareScope === 'public' ? '전체 공개' : capsule.shareScope === 'friends' ? '선택 공유' : '비공개'}</span>
      </div>
      <div className="capsule-actions">
        <button onClick={() => onDelete(capsule.id)}>
          <Trash2 size={16} />
          삭제
        </button>
        <button onClick={() => onEdit(capsule)}>
          <Edit3 size={16} />
          수정
        </button>
        <button onClick={() => onShare(capsule)}>
          <Share2 size={16} />
          공유
        </button>
        <button onClick={() => onSave?.(capsule)}>
          <Bookmark size={16} />
          저장
        </button>
      </div>
    </article>
  )
}

