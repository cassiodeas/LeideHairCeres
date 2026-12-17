import { LogoFio } from './componentes/LogoFio'
import { textos } from './textos'

export function App() {
  const { salao, inicio } = textos
  return (
    <main className="pagina">
      <header className="topo">
        <LogoFio />
        <div>
          <h1>{salao.nome}</h1>
          <p>
            {salao.endereco} · {salao.soComHora}
          </p>
        </div>
      </header>
      <p className="aviso">{inicio.emBreve}</p>
    </main>
  )
}
