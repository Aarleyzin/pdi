type Skill = { icon: string; title: string; text: string }

const jaPratico: Skill[] = [
  { icon: '📚', title: 'Aprendizado contínuo', text: 'Busco aprender constantemente por meio de estudos, cursos, documentação e projetos práticos.' },
  { icon: '🚀', title: 'Proatividade', text: 'Procuro identificar oportunidades de melhoria e agir antes que os problemas aconteçam.' },
  { icon: '🗂️', title: 'Organização', text: 'Planejo estudos, projetos e tarefas para manter consistência e produtividade.' },
  { icon: '🔍', title: 'Resolução de problemas', text: 'Gosto de investigar, testar soluções e encontrar a melhor abordagem para cada desafio.' },
  { icon: '🔁', title: 'Adaptabilidade', text: 'Aprendo rapidamente novas tecnologias e me adapto a diferentes ferramentas e contextos.' },
  { icon: '🧠', title: 'Curiosidade tecnológica', text: 'Tenho interesse constante em explorar novas tecnologias, principalmente nas áreas de Backend, Cloud e Inteligência Artificial.' },
]

const emDesenvolvimento: Skill[] = [
  { icon: '📝', title: 'Comunicação técnica', text: 'Aprimorando a capacidade de explicar soluções técnicas de forma clara para diferentes públicos.' },
  { icon: '🧑‍🏫', title: 'Liderança técnica', text: 'Desenvolvendo habilidades para orientar projetos, compartilhar conhecimento e apoiar outros desenvolvedores.' },
  { icon: '🏗️', title: 'Arquitetura de Software', text: 'Evoluindo na tomada de decisões arquiteturais para aplicações escaláveis e de fácil manutenção.' },
  { icon: '🧩', title: 'Pensamento sistêmico', text: 'Buscando compreender o impacto das decisões no sistema como um todo.' },
  { icon: '⏱️', title: 'Priorização', text: 'Melhorando a capacidade de equilibrar estudos, projetos e entregas de acordo com impacto e urgência.' },
  { icon: '🌎', title: 'Comunicação em inglês técnico', text: 'Fortalecendo a comunicação para colaborar com equipes e empresas internacionais.' },
]

function SkillGrid({ items, pillClass }: { items: Skill[]; pillClass: string }) {
  return (
    <div className="grid grid-3">
      {items.map((s) => (
        <div className="card skill-card" key={s.title}>
          <span className="icon">{s.icon}</span>
          <h4>{s.title}</h4>
          <p>{s.text}</p>
          <span className={`pill ${pillClass}`}>
            {pillClass === 'dev' ? 'Em desenvolvimento' : 'Já pratico'}
          </span>
        </div>
      ))}
    </div>
  )
}

export default function SoftSkills() {
  return (
    <div className="wrap">
      <header className="pagehead">
        <span className="eyebrow">Comportamental</span>
        <h1>Soft Skills</h1>
        <p>
          As competências comportamentais que impulsionam meu crescimento como desenvolvedor e
          fortalecem minha atuação em equipes e projetos.
        </p>
      </header>

      <section>
        <span className="eyebrow">Habilidades</span>
        <h2>Já pratico</h2>
        <SkillGrid items={jaPratico} pillClass="" />
      </section>

      <section>
        <span className="eyebrow">Em evolução</span>
        <h2>Em desenvolvimento</h2>
        <SkillGrid items={emDesenvolvimento} pillClass="dev" />
      </section>
    </div>
  )
}
