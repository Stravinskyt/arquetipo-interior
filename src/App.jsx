export default function App() {
  const tipos = [
    {
      nome: 'Introvertido Sensitivo',
      resumo: 'Focado na experiência interna, na memória, nos detalhes e na estabilidade.',
    },
    {
      nome: 'Introvertido Intuitivo',
      resumo: 'Voltado a símbolos, significados profundos, padrões invisíveis e visão interior.',
    },
    {
      nome: 'Introvertido Reflexivo',
      resumo: 'Analítico, conceitual, reservado e orientado por coerência lógica interna.',
    },
    {
      nome: 'Introvertido Sentimental',
      resumo: 'Profundo afetivamente, discreto e guiado por valores internos.',
    },
    {
      nome: 'Extrovertido Sensitivo',
      resumo: 'Prático, concreto, atento ao ambiente e à experiência imediata.',
    },
    {
      nome: 'Extrovertido Intuitivo',
      resumo: 'Explorador de possibilidades, novidades, mudanças e oportunidades.',
    },
    {
      nome: 'Extrovertido Reflexivo',
      resumo: 'Estruturado, objetivo, organizado e voltado a resultados externos.',
    },
    {
      nome: 'Extrovertido Sentimental',
      resumo: 'Relacional, expressivo, sociável e atento ao clima humano.',
    },
  ]

  const artigos = [
    'O que são tipos psicológicos?',
    'A diferença entre introversão e timidez',
    'Como a intuição atua na vida real',
    'Os tipos psicológicos no trabalho',
    'Por que autoconhecimento não é rótulo',
    'Função dominante e função inferior',
  ]

  return (
    <div className="site">
      <header className="header">
        <div className="container nav-wrap">
          <div>
            <h1 className="brand">Arquétipo Interior</h1>
            <p className="brand-sub">Psicologia analítica, tipos psicológicos e autoconhecimento</p>
          </div>
          <nav className="nav">
            <a href="#inicio">Início</a>
            <a href="#tipos">Tipos</a>
            <a href="#introvertido-intuitivo">Introvertido Intuitivo</a>
            <a href="#funcoes">Funções</a>
            <a href="#artigos">Artigos</a>
            <a href="#sobre">Sobre</a>
          </nav>
        </div>
      </header>

      <main>
        <section id="inicio" className="section hero">
          <div className="container hero-grid">
            <div>
              <p className="eyebrow">Psicologia Analítica • Jung • Personalidade • Autoconhecimento</p>
              <h2 className="hero-title">
                Descubra como os tipos psicológicos ajudam a entender a mente, a personalidade e os padrões humanos.
              </h2>
              <p className="hero-text">
                Arquétipo Interior é um projeto de divulgação em Psicologia voltado à compreensão dos tipos psicológicos,
                das funções psíquicas e da singularidade humana. A proposta é oferecer conteúdo claro, sofisticado e
                reflexivo para quem busca autoconhecimento com profundidade.
              </p>
              <div className="hero-actions">
                <a className="button primary" href="#tipos">Explorar os tipos</a>
                <a className="button secondary" href="#artigos">Começar a leitura</a>
              </div>
            </div>

            <div className="cards-grid">
              <div className="card card-highlight full">
                <p className="label">Slogan</p>
                <p className="highlight-text">Compreender a mente é ampliar a consciência sobre a vida.</p>
              </div>
              <div className="card">
                <p className="label">Foco inicial</p>
                <p className="value">Tipos Psicológicos</p>
              </div>
              <div className="card">
                <p className="label">Abordagem</p>
                <p className="value">Didática e profunda</p>
              </div>
              <div className="card">
                <p className="label">Base teórica</p>
                <p className="value">Carl Gustav Jung</p>
              </div>
              <div className="card">
                <p className="label">Objetivo</p>
                <p className="value">Autoconhecimento real</p>
              </div>
            </div>
          </div>
        </section>

        <section id="tipos" className="section">
          <div className="container">
            <div className="section-head narrow">
              <h3>Tipos Psicológicos</h3>
              <p>
                Jung propôs que a personalidade pode ser observada a partir de atitudes psíquicas e funções dominantes.
                O resultado é um conjunto de oito formas fundamentais de orientação psicológica.
              </p>
            </div>

            <div className="grid four">
              {tipos.map((tipo) => (
                <article key={tipo.nome} className="card">
                  <h4>{tipo.nome}</h4>
                  <p>{tipo.resumo}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="introvertido-intuitivo" className="section">
          <div className="container">
            <div className="section-head wide">
              <p className="eyebrow">Destaque inicial</p>
              <h3>O tipo Introvertido Intuitivo</h3>
              <p>
                Entre os tipos psicológicos, o Introvertido Intuitivo costuma ser um dos mais difíceis de descrever de
                forma superficial. Seu centro de gravidade não está no mundo concreto imediato, mas nas imagens
                interiores, nas possibilidades futuras, nos símbolos e nas conexões profundas que escapam ao olhar comum.
              </p>
            </div>

            <div className="grid intro-grid">
              <div className="card large">
                <h4>Como esse tipo percebe o mundo</h4>
                <p>
                  O Introvertido Intuitivo tende a captar significados latentes, atmosferas psicológicas, tendências
                  invisíveis e possibilidades que ainda estão se formando. Em vez de se prender ao que está evidente,
                  sua atenção frequentemente mergulha no que está por trás, abaixo ou além da aparência.
                </p>
                <p>
                  Por isso, pode parecer silencioso, complexo, enigmático ou até distante. No entanto, internamente,
                  sua mente costuma estar extremamente ativa, ligando ideias, interpretando padrões e tentando
                  compreender o sentido mais profundo das coisas.
                </p>
                <p>
                  Esse funcionamento favorece visão estratégica, leitura simbólica, criatividade conceitual e grande
                  capacidade de antecipação, mas também pode gerar afastamento do presente concreto e dificuldade de
                  traduzir suas percepções para uma linguagem simples e imediata.
                </p>
              </div>

              <div className="card large">
                <h4>Essência do tipo</h4>
                <p>Interioridade, visão, simbolismo, profundidade, originalidade e busca de sentido.</p>
              </div>
            </div>

            <div className="grid four top-gap">
              <div className="card">
                <h4>Forças frequentes</h4>
                <p>Visão de longo prazo, leitura simbólica, profundidade mental, originalidade e percepção de padrões.</p>
              </div>
              <div className="card">
                <h4>Riscos comuns</h4>
                <p>Isolamento excessivo, abstração demais, dificuldade de execução prática e sensação de não ser compreendido.</p>
              </div>
              <div className="card">
                <h4>Nas relações</h4>
                <p>Costuma valorizar profundidade, autenticidade, conexão mental e espaço interior para existir sem invasão.</p>
              </div>
              <div className="card">
                <h4>No trabalho</h4>
                <p>Pode se destacar em análise, estratégia, escrita, pesquisa, criação conceitual e interpretação de cenários complexos.</p>
              </div>
            </div>

            <div className="grid two top-gap">
              <div className="card large">
                <h4>Quando está equilibrado</h4>
                <p>
                  Quando esse tipo consegue unir profundidade interior com alguma forma de expressão prática,
                  torna-se alguém capaz de oferecer visão, interpretação, clareza estratégica e ideias originais de alto valor.
                </p>
              </div>
              <div className="card large">
                <h4>Quando está em desequilíbrio</h4>
                <p>
                  Em desequilíbrio, pode se fechar demais, perder contato com a realidade concreta, tornar-se excessivamente subjetivo
                  ou viver preso em hipóteses sem construção prática.
                </p>
              </div>
            </div>

            <div className="card card-highlight top-gap">
              <h4>Síntese</h4>
              <p>
                O Introvertido Intuitivo é um tipo voltado à profundidade, ao invisível e ao sentido. Quando amadurece,
                pode se tornar alguém que enxerga antes, interpreta melhor e contribui com visão real em meio ao ruído comum.
              </p>
            </div>
          </div>
        </section>

        <section className="section section-tight">
          <div className="container">
            <div className="card band">
              <p className="eyebrow">Para quem este projeto é útil</p>
              <h3>Um espaço para leitores profundos, curiosos e reflexivos</h3>
              <p>
                Este site é especialmente valioso para pessoas interessadas em personalidade, relações humanas,
                autoconhecimento, desenvolvimento intelectual e compreensão das diferenças psicológicas.
              </p>
            </div>
          </div>
        </section>

        <section id="funcoes" className="section">
          <div className="container">
            <div className="section-head narrow">
              <h3>Funções Psíquicas</h3>
              <p>As funções psicológicas descrevem maneiras diferentes pelas quais a mente percebe e julga a realidade.</p>
            </div>

            <div className="grid four">
              <div className="card">
                <h4>Sensação</h4>
                <p>Percepção do concreto, do detalhe, do que é captado pelos sentidos.</p>
              </div>
              <div className="card">
                <h4>Intuição</h4>
                <p>Percepção de possibilidades, padrões, tendências e significados futuros.</p>
              </div>
              <div className="card">
                <h4>Pensamento</h4>
                <p>Avaliação por lógica, estrutura, coerência, critérios e racionalidade.</p>
              </div>
              <div className="card">
                <h4>Sentimento</h4>
                <p>Avaliação por valor, impacto humano, afinidade e significado afetivo.</p>
              </div>
            </div>
          </div>
        </section>

        <section id="artigos" className="section">
          <div className="container">
            <div className="section-head narrow">
              <h3>Artigos e conteúdos</h3>
              <p>
                Esta área pode crescer com textos explicativos, comparações entre tipos, análises aplicadas ao trabalho,
                relacionamentos, vocação e desenvolvimento pessoal.
              </p>
            </div>

            <div className="grid three">
              {artigos.map((artigo) => (
                <article key={artigo} className="card">
                  <p className="label">Artigo</p>
                  <h4>{artigo}</h4>
                  <p>Conteúdo introdutório pensado para explicar conceitos de forma clara, profunda e útil para o leitor.</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="sobre" className="section">
          <div className="container grid two">
            <div className="card large">
              <h3>Sobre o projeto</h3>
              <p>
                Arquétipo Interior é um projeto de divulgação psicológica voltado ao estudo dos tipos psicológicos,
                da personalidade e do autoconhecimento. A proposta é unir clareza, profundidade e beleza visual em um
                espaço acessível para reflexão séria sobre a mente humana.
              </p>
            </div>
            <div className="card large">
              <h3>Aviso importante</h3>
              <p>
                O conteúdo deste site tem finalidade educativa e reflexiva. Ele não substitui diagnóstico,
                psicoterapia nem acompanhamento com profissional de Psicologia.
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-wrap">
          <p>© 2026 Arquétipo Interior — Psicologia analítica e tipos psicológicos.</p>
          <p>Projeto editorial inicial pronto para expansão.</p>
        </div>
      </footer>
    </div>
  )
}