import CountUp from '../components/CountUp'

type Level = 'ok' | 'mid' | 'todo'
type Item = { name: string; level: Level }

const dotLabel: Record<Level, string> = {
  ok: 'Já pratiquei',
  mid: 'Estudando',
  todo: 'Próximo passo',
}

function Group({ title, items }: { title: string; items: Item[] }) {
  return (
    <div className="stack-group">
      <h4>{title}</h4>
      <div className="stack-items">
        {items.map((it) => (
          <span className="stack-item" key={it.name} title={dotLabel[it.level]}>
            <span className={`dot ${it.level}`} />
            {it.name}
          </span>
        ))}
      </div>
    </div>
  )
}

const backend: Item[] = [
  { name: 'Node.js', level: 'ok' },
  { name: 'TypeScript', level: 'ok' },
  { name: 'Express.js', level: 'ok' },
  { name: 'APIs REST', level: 'ok' },
  { name: 'NestJS', level: 'mid' },
  { name: 'Clean Architecture', level: 'mid' },
  { name: 'Microsserviços', level: 'todo' },
  { name: 'Testes automatizados', level: 'todo' },
]

const ia: Item[] = [
  { name: 'OpenAI API / LLM Integration', level: 'ok' },
  { name: 'AI Agents', level: 'mid' },
  { name: 'Prompt Engineering', level: 'mid' },
  { name: 'MCP (Model Context Protocol)', level: 'mid' },
]

const cloud: Item[] = [
  { name: 'AWS Cloud Practitioner', level: 'ok' },
  { name: 'AWS S3', level: 'ok' },
  { name: 'AWS Lambda', level: 'ok' },
  { name: 'IAM', level: 'ok' },
  { name: 'EC2', level: 'mid' },
  { name: 'RDS', level: 'mid' },
  { name: 'Terraform', level: 'todo' },
]

const db: Item[] = [
  { name: 'PostgreSQL', level: 'ok' },
  { name: 'MongoDB', level: 'ok' },
  { name: 'Prisma ORM', level: 'ok' },
  { name: 'SQL', level: 'ok' },
]

const devops: Item[] = [
  { name: 'Git & GitHub', level: 'ok' },
  { name: 'Docker', level: 'ok' },
  { name: 'GitHub Actions (CI/CD)', level: 'ok' },
  { name: 'Kubernetes', level: 'mid' },
]

const frontend: Item[] = [
  { name: 'HTML', level: 'ok' },
  { name: 'CSS', level: 'ok' },
  { name: 'JavaScript', level: 'ok' },
  { name: 'React', level: 'ok' },
  { name: 'Next.js', level: 'ok' },
]

const certificacoes: Item[] = [
  { name: 'AWS Cloud Practitioner', level: 'mid' },
  { name: 'AWS Developer Associate', level: 'todo' },
  { name: 'Terraform Associate', level: 'todo' },
]

export default function Roadmap() {
  return (
    <div className="wrap">
      <header className="pagehead">
        <span className="eyebrow">Stack</span>
        <h1>Roadmap Técnico</h1>
        <p>
          Tecnologias que utilizo, estudo e pretendo dominar para atuar como Backend Engineer,
          com foco em Cloud e Inteligência Artificial.
        </p>
      </header>

      <section>
        <div className="stack-stats">
          <div className="stat"><div className="num"><CountUp end={18} suffix="/28" /></div><div className="lbl">Tecnologias que domino</div></div>
          <div className="stat"><div className="num"><CountUp end={6} suffix="/28" delay={120} /></div><div className="lbl">Estudando</div></div>
          <div className="stat"><div className="num"><CountUp end={4} suffix="/28" delay={240} /></div><div className="lbl">Próximos passos</div></div>
        </div>

        <div className="card">
          <Group title="Backend" items={backend} />
          <Group title="Inteligência Artificial" items={ia} />
          <Group title="Cloud" items={cloud} />
          <Group title="Banco de Dados" items={db} />
          <Group title="DevOps" items={devops} />
          <Group title="Frontend" items={frontend} />
          <Group title="Certificações" items={certificacoes} />
        </div>
      </section>
    </div>
  )
}
