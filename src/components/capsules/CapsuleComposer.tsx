import { FormEvent, useMemo, useState } from 'react'
import dayjs from 'dayjs'
import { searchPixabayByTheme } from '@/lib/pixabayClient'
import type { Capsule, CapsuleAudience } from '@/types/capsule'
import './CapsuleComposer.css'

const themes = ['현재의 자신', '육아', '연인', '부모', '자식'] // Editable: 테마 카테고리를 여기에 추가/수정하세요.

interface CapsuleComposerProps {
  onSubmit: (capsule: Partial<Capsule>) => Promise<void>
}

export function CapsuleComposer({ onSubmit }: CapsuleComposerProps) {
  const [selectedTheme, setSelectedTheme] = useState(themes[0])
  const [images, setImages] = useState<string[]>([])
  const [selectedImage, setSelectedImage] = useState<string>()
  const [body, setBody] = useState('')
  const [title, setTitle] = useState('소중한 나에게')
  const [sealed, setSealed] = useState(false)
  const [openDate, setOpenDate] = useState(dayjs().add(30, 'day').format('YYYY-MM-DD'))
  const [audience, setAudience] = useState<CapsuleAudience>('self')

  const fetchImages = async (theme: string) => {
    setSelectedTheme(theme)
    const hits = await searchPixabayByTheme(theme)
    const urls = hits.map((hit) => hit.webformatURL)
    setImages(urls)
    setSelectedImage(urls[0])
  }

  const previewCaption = useMemo(() => (body ? `${body.slice(0, 80)}...` : '메시지를 입력해 주세요.'), [body])

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault()
    await onSubmit({
      title,
      currentTheme: selectedTheme,
      targetTheme: audience,
      audience,
      sealed,
      openAt: openDate,
      entries: [
        {
          id: crypto.randomUUID(),
          body,
          pixabayImageUrl: selectedImage ?? '',
          createdAt: new Date().toISOString(),
        },
      ],
      eventTags: [selectedTheme],
      shareScope: 'private',
    })
    setBody('')
  }

  return (
    <section className="capsule-composer">
      <header>
        <div>
          <p className="composer-label">픽사베이 테마 선택</p>
          <p className="composer-desc">현재의 자신, 육아, 연인, 부모, 자식 등 테마를 고르고 이미지를 선택하세요.</p>
        </div>
        <div className="theme-tabs">
          {themes.map((theme) => (
            <button key={theme} className={theme === selectedTheme ? 'active' : ''} onClick={() => fetchImages(theme)}>
              {theme}
            </button>
          ))}
        </div>
      </header>

      <div className="composer-body">
        <form onSubmit={handleSubmit}>
          <label>
            제목
            <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="결혼 1주년 기념" />
          </label>
          <label>
            메시지
            <textarea value={body} onChange={(e) => setBody(e.target.value)} placeholder="미래의 나에게 전하고 싶은 말을 적어보세요." />
          </label>
          <label>
            개봉 예정일
            <input type="date" value={openDate} onChange={(e) => setOpenDate(e.target.value)} />
          </label>
          <label>
            대상
            <select value={audience} onChange={(e) => setAudience(e.target.value as CapsuleAudience)}>
              <option value="self">현재의 나</option>
              <option value="partner">연인/배우자</option>
              <option value="parents">부모님</option>
              <option value="children">자녀</option>
              <option value="friends">친구</option>
            </select>
          </label>
          <label className="seal-row">
            <input type="checkbox" checked={sealed} onChange={(e) => setSealed(e.target.checked)} />
            봉인(수정 불가) 모드
          </label>
          <button type="submit" className="primary-btn">
            작성 내용 저장
          </button>
        </form>

        <div className="image-grid">
          {images.map((image) => (
            <button key={image} className={image === selectedImage ? 'selected' : ''} onClick={() => setSelectedImage(image)}>
              <img src={image} alt={selectedTheme} loading="lazy" />
            </button>
          ))}
        </div>
      </div>

      <div className="composer-preview">
        <p className="preview-title">미리보기</p>
        {selectedImage ? (
          <div className="preview-card">
            <img src={selectedImage} alt="선택된 이미지" />
            <div className="preview-overlay">
              <p>{title}</p>
              <p>{previewCaption}</p>
            </div>
          </div>
        ) : (
          <p>테마 이미지를 선택하면 카드가 생성됩니다.</p>
        )}
      </div>
    </section>
  )
}

