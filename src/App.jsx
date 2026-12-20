const env = import.meta.env

const raw = [
  { url: env.VITE_TEAM1_URL, name: env.VITE_TEAM1_NAME, fallback: '제주 바다 플로깅' },
  { url: env.VITE_TEAM2_URL, name: env.VITE_TEAM2_NAME, fallback: '오늘의 탄소배출량' },
  { url: env.VITE_TEAM3_URL, name: env.VITE_TEAM3_NAME, fallback: '제주그린루틴' },
  { url: env.VITE_TEAM4_URL, name: env.VITE_TEAM4_NAME, fallback: '에코볼' },
]

const teams = raw.map(({ url, name, fallback }, i) => {
  const href = (url || '').trim()
  return {
    no: `${i + 1}조`,
    name: (name || '').trim() || fallback,
    href: /^https?:\/\//i.test(href) ? href : '',
  }
})

export default function App() {
  return (
    <main className="page">
      <h1 className="title rise" style={{ '--i': 0 }}>
        제주여고 AI 캠프
      </h1>
      <nav className="grid" aria-label="조별 결과물">
        {teams.map((t, i) => {
          const ready = Boolean(t.href)
          const sub = ready ? t.name : '준비 중'
          return (
            <a
              key={t.no}
              className="tile rise"
              style={{ '--i': i + 1 }}
              href={ready ? t.href : undefined}
              target={ready ? '_blank' : undefined}
              rel={ready ? 'noopener noreferrer' : undefined}
              aria-disabled={ready ? undefined : 'true'}
              role={ready ? undefined : 'link'}
            >
              <span className="tile-no">{t.no}</span>
              {sub && <span className="tile-name">{sub}</span>}
            </a>
          )
        })}
      </nav>
    </main>
  )
}
