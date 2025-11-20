# API&MCP CONNET

기억상자 프로젝트의 API 연동 및 MCP 연동 가이드

---

## 목차

1. [글자 수정 방법](#글자-수정-방법)
2. [SNS API 연동 방법](#sns-api-연동-방법)
3. [MCP (Model Context Protocol) 연동](#mcp-model-context-protocol-연동)
4. [API 연동 가이드](#api-연동-가이드)

---

## 글자 수정 방법

앱의 모든 텍스트는 각 컴포넌트 파일에서 직접 수정할 수 있습니다.

### 주요 수정 위치

#### 1. 헤더
**파일 경로:** `src/components/layout/AppHeader.tsx`

- 브랜드명: "기억상자"
- 서브타이틀: "시간을 담다, 캐럿 열다"

```tsx
// 예시: 헤더 브랜드명 수정
<p className="brand-title">기억상자</p>  // 여기 수정
<p className="brand-sub">시간을 담다, 캐럿 열다</p>  // 여기 수정
```

#### 2. 히어로 섹션
**파일 경로:** `src/components/hero/HeroSection.tsx`

- 메인 타이틀: "시간을 담다, 캐럿 열다"
- 설명 텍스트

```tsx
// 히어로 텍스트 수정
<h1>시간을 담다, 캐럿 열다</h1>
<p>소중한 기억을 봉인하고, 약속한 날에 다시 만나보세요...</p>
```

#### 3. 페이지별 텍스트

- **타임라인:** `src/pages/Timeline.tsx`
  ```tsx
  <h2>내 캡슐</h2>
  <p>작성된 글과 이미지는 작성 날짜가 표시되고...</p>
  ```

- **소셜 피드:** `src/pages/SocialFeed.tsx`
  ```tsx
  <h1>소셜 캡슐</h1>
  <p>다양한 작성자가 참여한 타임캡슐을 감상하고...</p>
  ```

- **FAQ:** `src/pages/FAQPage.tsx`

#### 4. 버튼 텍스트
**파일 경로:** `src/components/compose/ActionButtons.tsx`

```tsx
// 예시: 버튼 텍스트 수정
<button onClick={onChange}>
  <RefreshCw size={18} />
  <span>변경</span>  // 여기 수정
</button>
```

### 수정 방법

1. 해당 파일을 열어서 텍스트를 찾습니다
2. 원하는 텍스트로 수정합니다
3. 저장하면 개발 서버가 자동으로 반영합니다

---

## SNS API 연동 방법

소셜 미디어 공유 기능을 실제로 작동시키려면 각 플랫폼의 API를 연동해야 합니다.

### 1. 카카오톡 공유

**설정 방법:**
1. https://developers.kakao.com 접속
2. 내 애플리케이션 > 애플리케이션 추가하기
3. JavaScript 키 복사
4. Kakao SDK 스크립트 추가 (`public/index.html`)
   ```html
   <script src="https://developers.kakao.com/sdk/js/kakao.js"></script>
   ```
5. `Kakao.init('YOUR_JAVASCRIPT_KEY')` 호출

**파일 경로:** `src/services/socialShareService.ts`

```typescript
export async function shareToKakao(data: ShareData): Promise<void> {
  if (typeof window !== 'undefined' && window.Kakao) {
    try {
      window.Kakao.Share.sendDefault({
        objectType: 'feed',
        content: {
          title: data.title,
          description: data.description,
          imageUrl: data.imageUrl || '',
          link: {
            mobileWebUrl: data.url,
            webUrl: data.url,
          },
        },
      })
    } catch (error) {
      console.error('카카오톡 공유 실패:', error)
    }
  }
}
```

### 2. 페이스북 공유

**설정 방법:**
1. https://developers.facebook.com 접속
2. 앱 생성
3. Facebook SDK 설치 (선택사항): `npm install react-facebook`

```typescript
export async function shareToFacebook(data: ShareData): Promise<void> {
  const shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(data.url)}`
  window.open(shareUrl, '_blank', 'width=600,height=400')
}
```

### 3. 트위터 공유

**설정 방법:**
1. https://developer.twitter.com 접속
2. 앱 생성 및 API 키 발급 (선택사항 - Web Intent는 키 불필요)

```typescript
export async function shareToTwitter(data: ShareData): Promise<void> {
  const text = `${data.title} - ${data.description}`
  const shareUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(data.url)}`
  window.open(shareUrl, '_blank', 'width=600,height=400')
}
```

### 4. 인스타그램 공유

**설정 방법:**
1. https://developers.facebook.com 접속
2. 앱 생성 및 Instagram Basic Display API 설정
3. OAuth 인증 구현

**참고:** 인스타그램은 직접 공유 API가 제한적입니다. 모바일에서는 Instagram 앱으로 이미지를 공유하는 방식 사용

```typescript
export async function shareToInstagram(data: ShareData): Promise<void> {
  if (data.imageUrl && navigator.share) {
    try {
      await navigator.share({
        title: data.title,
        text: data.description,
        url: data.imageUrl,
      })
    } catch (error) {
      console.error('인스타그램 공유 실패:', error)
    }
  }
}
```

### 5. 라인 공유

**설정 방법:**
1. https://developers.line.biz 접속
2. 채널 생성 및 Channel Access Token 발급
3. LINE Login 또는 Messaging API 설정

```typescript
export async function shareToLine(data: ShareData): Promise<void> {
  const shareUrl = `https://social-plugins.line.me/lineit/share?url=${encodeURIComponent(data.url)}`
  window.open(shareUrl, '_blank', 'width=600,height=400')
}
```

### 6. SMS 공유

**설정 방법:**
- Web Share API 사용 (모바일)
- 또는 SMS Gateway 서비스 연동

```typescript
export async function shareToSMS(data: ShareData): Promise<void> {
  if (navigator.share) {
    try {
      await navigator.share({
        title: data.title,
        text: `${data.description}\n${data.url}`,
      })
    } catch (error) {
      console.error('SMS 공유 실패:', error)
    }
  }
}
```

### 통합 공유 함수 사용

**파일 경로:** `src/components/share/SocialShareModal.tsx`

```typescript
import { shareToSocial } from '@/services/socialShareService'

const handleShare = async (app: SocialApp) => {
  const shareData = {
    title: '기억상자 캡슐',
    description: '소중한 기억을 공유해보세요',
    imageUrl: imageUrl,
    url: window.location.href,
  }
  
  await shareToSocial(app, shareData)
  onShare([app])
}
```

---

## MCP (Model Context Protocol) 연동

MCP는 AI 모델과 외부 시스템 간의 통신을 위한 프로토콜입니다. 기억상자 프로젝트에서 MCP를 사용하여 환경 변수나 설정을 동적으로 주입할 수 있습니다.

### MCP 연동 방법

#### 1. MCP 서버 설정
- MCP 서버를 통해 환경 변수나 설정을 제공
- 예: .env 파일의 API 키를 MCP를 통해 주입

#### 2. 클라이언트 연동
- MCP 클라이언트 라이브러리 설치
- MCP 서버와 연결 설정

#### 3. 환경 변수 주입
- MCP를 통해 Supabase, Pixabay 등의 API 키 주입
- 보안을 위해 민감한 정보는 MCP로 관리

#### 4. 사용 예시
- 개발 환경: MCP를 통해 로컬 설정 주입
- 프로덕션: MCP 서버를 통해 안전하게 설정 관리

### 구현 예시

**파일 경로:** `src/lib/mcpClient.ts` (새로 생성)

```typescript
// MCP 클라이언트 설정

interface MCPConfig {
  supabaseUrl?: string
  supabaseKey?: string
  pixabayKey?: string
}

export async function getMCPConfig(): Promise<MCPConfig> {
  // MCP 서버에서 설정 가져오기
  // 실제 구현은 MCP 서버 구조에 따라 다릅니다
  
  try {
    const response = await fetch('/api/mcp/config')
    const config = await response.json()
    return config
  } catch (error) {
    console.error('MCP 설정 로드 실패:', error)
    return {}
  }
}
```

### Supabase와 MCP 연동

**파일 경로:** `src/lib/supabaseClient.ts`

```typescript
import { getMCPConfig } from './mcpClient'

export async function initSupabaseWithMCP() {
  const mcpConfig = await getMCPConfig()
  
  if (mcpConfig.supabaseUrl && mcpConfig.supabaseKey) {
    return createClient(mcpConfig.supabaseUrl, mcpConfig.supabaseKey)
  }
  
  // MCP 설정이 없으면 환경 변수 사용
  return createClient(
    import.meta.env.VITE_SUPABASE_URL,
    import.meta.env.VITE_SUPABASE_ANON_KEY
  )
}
```

### 앱 초기화에서 MCP 사용

**파일 경로:** `src/main.tsx`

```typescript
import { getMCPConfig } from '@/lib/mcpClient'

async function initApp() {
  const mcpConfig = await getMCPConfig()
  
  // MCP에서 가져온 설정을 환경 변수로 주입
  if (mcpConfig.supabaseUrl) {
    import.meta.env.VITE_SUPABASE_URL = mcpConfig.supabaseUrl
  }
  
  if (mcpConfig.pixabayKey) {
    import.meta.env.VITE_PIXABAY_API_KEY = mcpConfig.pixabayKey
  }
  
  // ... 앱 초기화
}
```

### 주의사항

- ⚠️ MCP 서버는 안전하게 보호되어야 합니다
- ⚠️ API 키는 절대 클라이언트 코드에 하드코딩하지 마세요
- ⚠️ MCP 연결은 HTTPS를 통해 이루어져야 합니다

---

## API 연동 가이드

기억상자 프로젝트에서 사용하는 주요 API 연동 방법입니다.

### 1. Supabase API

**파일 경로:** `src/lib/supabaseClient.ts`

- **기능:** 인증, 데이터베이스, 스토리지 연동
- **환경 변수:**
  - `VITE_SUPABASE_URL`
  - `VITE_SUPABASE_ANON_KEY`

**설정 방법:**
1. https://supabase.com 접속
2. 새 프로젝트 생성
3. 프로젝트 설정에서 URL과 Anon Key 복사
4. `.env` 파일에 추가
5. SQL Editor에서 `supabase/schema.sql` 실행
6. Authentication → Providers → Email 활성화

### 2. Pixabay API

**파일 경로:** `src/lib/pixabayClient.ts`

- **기능:** 이미지 검색 및 가져오기
- **환경 변수:** `VITE_PIXABAY_API_KEY`

**설정 방법:**
1. https://pixabay.com/api/docs/ 접속
2. 무료 계정 생성
3. API 키 발급
4. `.env` 파일에 `VITE_PIXABAY_API_KEY` 추가
5. 프로젝트 재시작

### 3. 토스 결제 API

**파일 경로:** `src/lib/supabaseClient.ts` (토스 허브 스텁)

- **기능:** 결제 연동 (향후 구현)
- **환경 변수:**
  - `VITE_TOSS_CLIENT_KEY`
  - `VITE_TOSS_SECRET_KEY`

### 4. 소셜 공유 API

**파일 경로:** `src/components/share/SocialShareModal.tsx`, `src/services/socialShareService.ts`

- **기능:** 각 플랫폼별 SDK 연동 필요
- **자세한 내용:** 위의 "SNS API 연동 방법" 섹션 참고

### 5. 백엔드 스케줄러

- **기능:** 봉인된 캡슐의 해제 날짜에 자동 전송
- **구현 방법:**
  - Supabase Edge Functions 또는 별도 서버 필요
  - cron job 설정 필요

### API 연동 예시 구조

```typescript
// 1. 환경 변수 확인
const apiKey = import.meta.env.VITE_PIXABAY_API_KEY

// 2. API 호출
async function fetchData() {
  const response = await fetch(`https://api.example.com/data?key=${apiKey}`)
  return response.json()
}

// 3. 에러 처리
try {
  const data = await fetchData()
} catch (error) {
  console.error('API 호출 실패:', error)
}

// 4. MCP를 통한 동적 설정 (선택사항)
import { getMCPConfig } from '@/lib/mcpClient'
const mcpConfig = await getMCPConfig()
const dynamicKey = mcpConfig.pixabayKey || apiKey
```

### 환경 변수 설정

**파일 경로:** `.env` (프로젝트 루트)

```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your_anon_key_here
VITE_PIXABAY_API_KEY=your_api_key_here
VITE_TOSS_CLIENT_KEY=your_toss_key
VITE_TOSS_SECRET_KEY=your_toss_secret
```

---

## 참고 사항

### 파일 구조

```
src/
├── components/          # 컴포넌트 파일
│   ├── layout/         # 레이아웃 컴포넌트
│   ├── compose/        # 작성 관련 컴포넌트
│   └── share/          # 공유 관련 컴포넌트
├── pages/              # 페이지 파일
├── lib/                # 라이브러리 및 클라이언트
│   ├── supabaseClient.ts
│   ├── pixabayClient.ts
│   └── mcpClient.ts    # MCP 클라이언트 (새로 생성)
└── services/           # 서비스 파일
    └── socialShareService.ts
```

### 팁

- ✅ 텍스트를 수정한 후 저장하면 즉시 반영됩니다
- ✅ 컴포넌트 파일은 `src/components/` 폴더에 있습니다
- ✅ 페이지 파일은 `src/pages/` 폴더에 있습니다
- ✅ 스타일 파일은 각 컴포넌트와 같은 이름의 `.css` 파일에 있습니다
- ✅ 환경 변수를 수정한 후에는 개발 서버를 재시작해야 합니다
- ✅ API 키는 절대 Git에 커밋하지 마세요 (`.gitignore`에 `.env` 추가)

---

**문의:** 추가 도움이 필요하시면 프로젝트 이슈를 생성해주세요.

