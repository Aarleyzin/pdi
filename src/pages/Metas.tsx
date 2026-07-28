import CountUp from '../components/CountUp'

type Meta = {
  title: string
  category: string
  description: string
  progress: number
  priority: 'Alta' | 'Média'
  status: 'Em progresso' | 'Planejado' | 'Concluído'
}

const metas: Meta[] = [
  {
    title: 'Desenvolver uma API completa com Node.js e TypeScript',
    category: 'Backend',
    description:
      'Criar uma API REST com autenticação JWT, PostgreSQL, testes automatizados e deploy em produção.',
    progress: 45,
    priority: 'Alta',
    status: 'Em progresso',
  },
  {
    title: 'Dominar AWS na prática',
    category: 'Cloud',
    description: 'Utilizar serviços como EC2, S3, RDS, Lambda e IAM em projetos reais.',
    progress: 35,
    priority: 'Alta',
    status: 'Em progresso',
  },
  {
    title: 'Aprender Docker e Kubernetes',
    category: 'DevOps',
    description: 'Containerizar aplicações e compreender orquestração para ambientes de produção.',
    progress: 20,
    priority: 'Alta',
    status: 'Em progresso',
  },
  {
    title: 'Aprofundar na prática com IA',
    category: 'Inteligência Artificial',
    description:
      'Aprender sobre LLMs, Agents, MCP, Prompt Engineering e integração de IA em aplicações reais.',
    progress: 55,
    priority: 'Média',
    status: 'Em progresso',
  },
  {
    title: 'Construir projetos para o portfólio',
    category: 'Projetos',
    description: 'Finalizar e publicar aplicações completas com documentação, testes e deploy.',
    progress: 40,
    priority: 'Alta',
    status: 'Em progresso',
  },
  {
    title: 'Conquistar a certificação AWS Cloud Practitioner',
    category: 'Cloud',
    description: 'Consolidar os fundamentos de computação em nuvem e obter a primeira certificação AWS.',
    progress: 25,
    priority: 'Alta',
    status: 'Em progresso',
  },
  {
    title: 'Aprender Terraform e Infrastructure as Code',
    category: 'Cloud',
    description: 'Automatizar infraestrutura na AWS utilizando Terraform.',
    progress: 10,
    priority: 'Média',
    status: 'Planejado',
  },
  {
    title: 'Estudar arquitetura de microsserviços',
    category: 'Arquitetura',
    description:
      'Aprofundar conhecimentos em comunicação entre serviços, mensageria, escalabilidade e padrões arquiteturais.',
    progress: 15,
    priority: 'Média',
    status: 'Planejado',
  },
  {
    title: 'Publicar meu portfólio profissional',
    category: 'Carreira',
    description:
      'Organizar projetos, documentação e estudos em um portfólio moderno para oportunidades internacionais.',
    progress: 100,
    priority: 'Alta',
    status: 'Concluído',
  },
]

const statusClass: Record<Meta['status'], string> = {
  'Em progresso': 'progresso',
  Planejado: 'planejado',
  Concluído: 'concluido',
}
const prioClass: Record<Meta['priority'], string> = {
  Alta: 'alta',
  Média: 'media',
}

export default function Metas() {
  const total = metas.length
  const emProgresso = metas.filter((m) => m.status === 'Em progresso').length
  const concluidas = metas.filter((m) => m.status === 'Concluído').length

  return (
    <div className="wrap">
      <header className="pagehead">
        <span className="eyebrow">Planejamento</span>
        <h1>Metas com Prazos</h1>
        <p>
          Objetivos técnicos definidos por prioridade para evoluir como Backend Engineer,
          fortalecendo meu portfólio e me preparando para oportunidades internacionais.
        </p>
      </header>

      <section>
        <div className="metas-stats">
          <div className="stat"><div className="num"><CountUp end={total} /></div><div className="lbl">Total de Metas</div></div>
          <div className="stat"><div className="num"><CountUp end={emProgresso} delay={120} /></div><div className="lbl">Em Progresso</div></div>
          <div className="stat"><div className="num"><CountUp end={concluidas} delay={240} /></div><div className="lbl">Concluídas</div></div>
        </div>

        {metas.map((m, i) => (
          <div key={m.title} className={`card meta-card${m.status === 'Concluído' ? ' done' : ''}`}>
            <div className="meta-top">
              <h4>{m.title}</h4>
              <span className="meta-cat">{m.category}</span>
            </div>
            <p>{m.description}</p>
            <div className="progress-bar">
              <span style={{ ['--w' as string]: `${m.progress}%`, animationDelay: `${0.15 + i * 0.05}s` }} />
            </div>
            <div className="meta-foot">
              <span><CountUp end={m.progress} suffix="% concluído" delay={150 + i * 50} /></span>
              <div className="meta-tags">
                <span className={`pill-prio ${prioClass[m.priority]}`}>{m.priority}</span>
                <span className={`pill-status ${statusClass[m.status]}`}>{m.status}</span>
              </div>
            </div>
          </div>
        ))}
      </section>
    </div>
  )
}
