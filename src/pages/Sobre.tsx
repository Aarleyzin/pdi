import { useEffect, useState } from 'react'
import CountUp from '../components/CountUp'

const START = new Date(2026, 0, 1)    // jan 2026 — início dos estudos
const TARGET = new Date(2028, 11, 31) // dez 2028 — formatura / meta

type Diff = { y: number; m: number; d: number }

function diff(a: Date, b: Date): Diff {
  if (b < a) return { y: 0, m: 0, d: 0 }
  let y = b.getFullYear() - a.getFullYear()
  let m = b.getMonth() - a.getMonth()
  let d = b.getDate() - a.getDate()
  if (d < 0) {
    m -= 1
    d += new Date(b.getFullYear(), b.getMonth(), 0).getDate()
  }
  if (m < 0) {
    y -= 1
    m += 12
  }
  return { y, m, d }
}

function Counter({ o }: { o: Diff }) {
  return (
    <>
      <CountUp end={o.y} /><small>a</small>{' '}
      <CountUp end={o.m} delay={150} /><small>m</small>{' '}
      <CountUp end={o.d} delay={300} /><small>d</small>
    </>
  )
}

export default function Sobre() {
  const [today, setToday] = useState(new Date())

  useEffect(() => {
    const id = setInterval(() => setToday(new Date()), 60_000)
    return () => clearInterval(id)
  }, [])

  const periodo =
    START.toLocaleDateString('pt-BR', { month: 'short', year: 'numeric' }) +
    ' — ' +
    TARGET.toLocaleDateString('pt-BR', { month: 'short', year: 'numeric' })

  return (
    <div className="wrap">
      <header className="hero">
        <div className="hero-grid">
          <div>
            <span className="tag">✦ Plano de Desenvolvimento Individual</span>
            <h1>
              Olá, sou o <span>Arlindo</span>.
            </h1>
            <p className="subtitle">
              Estudante de Análise e Desenvolvimento de Sistemas, construindo o caminho para me
              tornar especialista em Backend com Node.js e conquistar uma vaga de Software
              Engineer em uma empresa internacional.
            </p>
            <div className="hero-stack">
              <div className="role">Software Engineer</div>
              <div className="langs">
                <b>React</b> | <b>Next.js</b> | <b>Node.js</b> | <b>TypeScript</b> |{' '}
                <b>React Native</b>
              </div>
            </div>
            <div className="btnrow">
              <a className="btn primary" href="/objetivo">
                Ver objetivo
              </a>
              <a className="btn" href="https://github.com/aarleyzin" target="_blank" rel="noopener noreferrer">
                GitHub
              </a>
              <a className="btn" href="https://www.linkedin.com/in/aarleyzin/" target="_blank" rel="noopener noreferrer">
                LinkedIn
              </a>
            </div>
          </div>

          <div className="profile-card">
            <div className="profile-top">
              <div className="avatar">
                <img src={`${import.meta.env.BASE_URL}avatar.png`} alt="Arlindo Orsini" />
              </div>
              <div>
                <div className="profile-name">Arlindo Orsini</div>
                <div className="profile-role">Estudante · Futuro Software Engineer Backend</div>
              </div>
            </div>
            <div className="profile-meta">
              🎓 <span><b>Formação:</b> Análise e Desenvolvimento de Sistemas — conclusão em 2028</span>
            </div>
            <div className="profile-meta">
              📍 <span><b>Foco:</b> Node.js, Docker, AWS, Microsserviços</span>
            </div>
            <div className="profile-meta">
              🎯 <span><b>Meta:</b> Software Engineer em empresa internacional</span>
            </div>
            <div className="profile-meta">
              🗓️ <span><b>Período:</b> {periodo}</span>
            </div>

            <div className="counters">
              <div className="counter">
                <div className="label">Tempo decorrido</div>
                <div className="value"><Counter o={diff(START, today)} /></div>
              </div>
              <div className="counter">
                <div className="label">Tempo restante</div>
                <div className="value"><Counter o={diff(today, TARGET)} /></div>
              </div>
            </div>
            <div className="updated">
              Última atualização:{' '}
              {today.toLocaleDateString('pt-BR', { day: '2-digit', month: 'long', year: 'numeric' })}
            </div>
          </div>
        </div>
      </header>
    </div>
  )
}
