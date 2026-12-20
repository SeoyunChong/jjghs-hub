# 제주여고 AI 캠프 허브

4개 조 결과물로 연결되는 단일 페이지입니다. (Vite + React, `jjghs.afe-ai.com`)

## 로컬 실행

```bash
npm install
cp .env.example .env.local   # 값 채우기
npm run dev
```

## Vercel 배포 및 값 설정

1. Vercel에서 이 저장소를 Import합니다. Framework Preset은 Vite로 자동 인식됩니다.
2. 프로젝트의 **Settings > Environment Variables**를 엽니다.
3. `.env.example`의 변수 8개를 추가합니다.
   - `VITE_TEAM1_URL` ~ `VITE_TEAM4_URL`: 각 조의 Vercel 주소 (`https://...`)
   - `VITE_TEAM1_NAME` ~ `VITE_TEAM4_NAME`: 버튼에 표시할 서비스 이름 (선택, 비우면 기본 이름 사용)
4. **Deployments** 탭에서 최신 배포의 `...` > **Redeploy**를 누릅니다.

> `VITE_` 변수는 빌드할 때 코드에 들어갑니다. 값을 바꾼 뒤에는 반드시 Redeploy해야 반영됩니다.

주소가 비어 있는 조는 버튼이 "준비 중"으로 비활성화됩니다.

## 도메인

**Settings > Domains**에서 `jjghs.afe-ai.com`을 추가하고, 안내되는 DNS 레코드(CNAME)를 도메인 관리 쪽에 등록합니다.
