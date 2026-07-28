const stages = [
  {
    n: 1,
    title: 'Software Engineer em Formação',
    badge: 'Atual',
    focus:
      'Node.js, TypeScript, PostgreSQL, MongoDB, Docker, APIs REST e fundamentos de arquitetura backend.',
  },
  {
    n: 2,
    title: 'Desenvolvedor Backend Júnior',
    focus:
      'APIs escaláveis, autenticação, testes automatizados, Clean Architecture, CI/CD e integração com serviços AWS.',
  },
  {
    n: 3,
    title: 'Desenvolvedor Backend Pleno',
    focus:
      'Microsserviços, mensageria, arquitetura em nuvem, observabilidade e sistemas distribuídos.',
  },
  {
    n: 4,
    title: 'Desenvolvedor Backend Sênior',
    focus:
      'Arquitetura de software, decisões técnicas, performance, escalabilidade e liderança técnica.',
  },
  {
    n: 5,
    title: 'Staff Engineer / Tech Lead',
    focus:
      'Arquitetura de soluções, Inteligência Artificial aplicada a produtos, mentoria e definição da estratégia técnica.',
  },
]

const metasEmAndamento = [
  'Aprofundar conhecimentos em Node.js e TypeScript',
  'Dominar AWS aplicada a projetos reais',
  'Aprender Terraform e Infrastructure as Code',
  'Construir APIs escaláveis utilizando Docker e arquitetura em microsserviços',
  'Integrar LLMs e Inteligência Artificial em aplicações reais',
  'Evoluir em bancos de dados SQL e NoSQL (PostgreSQL e MongoDB)',
  'Preparar a certificação AWS Cloud Practitioner, seguida pela AWS Developer Associate',
  'Desenvolver projetos completos para o portfólio com foco em Backend, Cloud e IA',
]

export default function Objetivo() {
  return (
    <div className="wrap">
      <header className="pagehead">
        <span className="eyebrow">Trajetória</span>
        <h1>Objetivo de Carreira</h1>
      </header>

      <section>
        <p className="objective-statement">
          Construir uma carreira como Software Engineer especializado em Backend, Cloud Computing
          e Inteligência Artificial, desenvolvendo aplicações escaláveis e de alto impacto para
          empresas globais.
        </p>

        <div className="stages">
          {stages.map((s) => (
            <div key={s.n} className={`stage${s.badge ? ' current' : ''}`}>
              <div className="n">{s.n}</div>
              <div>
                <h4>
                  {s.title}
                  {s.badge && <span className="badge">{s.badge}</span>}
                </h4>
                <p>Foco: {s.focus}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section>
        <span className="eyebrow">Foco atual</span>
        <h2>Metas em andamento</h2>
        <div className="card">
          <ul className="goals">
            {metasEmAndamento.map((m) => (
              <li key={m}>
                <span className="check">◆</span>
                <span>{m}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  )
}
