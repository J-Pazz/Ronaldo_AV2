
import { StrictMode, useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'

import './index.css'
import './style.css'

import Lixeira from './assets/lixeira.png'
import { buscarAlunos, cadastrarAluno, excluirAluno } from './services/api'

  function Home() {
  const [alunos, setAlunos] = useState([])
  const [professores, setProfessores] = useState([])
  const [cursos, setCursos] = useState([])

  const [id, setId] = useState('')
  const [nome, setNome] = useState('')
  const [curso, setCurso] = useState('')

  const [erro, setErro] = useState('')
  const [mensagem, setMensagem] = useState('')

  // Dados dos professores

  // Dados dos cursos
 
  // Buscar alunos no Backend
  async function carregarAlunos() {
    try {
      const dados = await buscarAlunos()
      setAlunos(dados)
      setErro('')
    } catch (error) {
      console.error('Erro ao buscar alunos:', error)
      setErro('Não foi possível carregar os alunos.')
    }
  }

  useEffect(() => {
    carregarAlunos()
  }, [])

  // Cadastrar aluno no Backend
  async function handleCadastroAluno(event) {
    event.preventDefault()

    try {
      await cadastrarAluno({
        id: Number(id),
        nome,
        curso
      })

      setId('')
      setNome('')
      setCurso('')
      setMensagem('Aluno cadastrado com sucesso!')

      await carregarAlunos()
    } catch (error) {
      console.error('Erro ao cadastrar aluno:', error)
      setMensagem('Não foi possível cadastrar o aluno.')
    }
  }

  // Excluir aluno do Backend
  async function handleExcluirAluno(id) {
    try {
      await excluirAluno(id)
      setMensagem('Aluno excluído com sucesso!')
      await carregarAlunos()
    } catch (error) {
      console.error('Erro ao excluir aluno:', error)
      setMensagem('Não foi possível excluir o aluno.')
    }
  }

  return (
    <>
      <div className="aluno">
        <form onSubmit={handleCadastroAluno}>
          <h1>Aluno</h1>

          <input
            type="number"
            placeholder="ID do aluno"
            value={id}
            onChange={(event) => setId(event.target.value)}
            required
          />

          <input
            type="text"
            placeholder="Nome do aluno"
            value={nome}
            onChange={(event) => setNome(event.target.value)}
            required
          />

          <input
            type="text"
            placeholder="Curso"
            value={curso}
            onChange={(event) => setCurso(event.target.value)}
            required
          />

          <button type="submit">Cadastrar aluno</button>
        </form>

        {erro && <p>{erro}</p>}
        {mensagem && <p>{mensagem}</p>}

        {alunos.map((aluno) => (
          <div key={aluno.id}>
            <div>
              <p>ID do aluno: {aluno.id}</p>
              <p>Nome do aluno: {aluno.nome}</p>
              <p>Curso: {aluno.curso}</p>
            </div>

            <button
              type="button"
              onClick={() => handleExcluirAluno(aluno.id)}
            >
              <img src={Lixeira} alt="Excluir aluno" />
            </button>
          </div>
        ))}
      </div>

      <div className="professor">
        <form>
          <h1>Professor</h1>
          <input name="id" type="number" placeholder="ID do professor" />
          <input name="nome" type="text" placeholder="Nome do professor" />
          <input name="area" type="text" placeholder="Área" />
          <button type="button">Cadastrar professor</button>
        </form>

        {professores.map((professor) => (
          <div key={professor.id}>
            <div>
              <p>ID do professor: {professor.id}</p>
              <p>Nome do professor: {professor.name}</p>
              <p>Área: {professor.area}</p>
            </div>

            <button type="button">
              <img src={Lixeira} alt="Excluir professor" />
            </button>
          </div>
        ))}
      </div>

      <div className="curso">
        <form>
          <h1>Curso</h1>
          <input name="id" type="number" placeholder="ID do curso" />
          <input name="nome" type="text" placeholder="Nome do curso" />
          <input name="duracao" type="text" placeholder="Duração" />
          <button type="button">Cadastrar curso</button>
        </form>

        {cursos.map((curso) => (
          <div key={curso.id}>
            <div>
              <p>ID do curso: {curso.id}</p>
              <p>Nome do curso: {curso.name}</p>
              <p>Duração: {curso.duracao} anos</p>
            </div>

            <button type="button">
              <img src={Lixeira} alt="Excluir curso" />
            </button>
          </div>
        ))}
      </div>
    </>
  )
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Home />
  </StrictMode>,
)
