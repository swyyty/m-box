import { useEffect } from 'react'
import type { Capsule } from '@/types/capsule'
import './ShareModal.css'

interface ShareModalProps {
  capsule: Capsule | null
  onClose: () => void
  onSave: (options: { scope: Capsule['shareScope']; invitedProfiles: string[] }) => void
}

const scopeOptions: Capsule['shareScope'][] = ['private', 'friends', 'public']

export function ShareModal({ capsule, onClose, onSave }: ShareModalProps) {
  useEffect(() => {
    const handler = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [onClose])

  if (!capsule) return null

  const handleSave = (scope: Capsule['shareScope']) => {
    onSave({ scope, invitedProfiles: [] })
  }

  return (
    <div className="share-modal-backdrop" role="dialog" aria-modal="true">
      <div className="share-modal">
        <header>
          <h3>{capsule.title} 공유 설정</h3>
          <button onClick={onClose}>닫기</button>
        </header>
        <p>전체 소셜 피드에 노출하거나 선택적으로 공유할 수 있어요.</p>
        <div className="share-options">
          {scopeOptions.map((scope) => (
            <button
              key={scope}
              className={scope === capsule.shareScope ? 'active' : ''}
              onClick={() => handleSave(scope)}
            >
              {scope === 'public' ? '전체 공개' : scope === 'friends' ? '선택 공유' : '비공개'}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

