import { useState } from 'react'
import './style.css'
import Lixeira from '../../assets/lixeira.png'
function Home() {
  const [count, setCount] = useState(0)

  const alunos = [
    {
      id: '0000001',
      name: 'Rodolfo',
      curso: 'Ciência da Computação',
    },
  ];

const professores = [
    {
      id: '0000001',
      name: 'Cleber',
      area: 'Ciência da Computação',
    },
  ];


  const cursos = [
    {
      id: '0000001',
      name: 'Ciência da Computação',
      duracao: 5,
    },
  ];



  return (<>
  
    <div className="aluno">
      <form>
        <h1>aluno</h1>
        <input name="ID do aluno" type="number" />
        <input name="Nome do aluno" type="text" />
        <input name="Curso" type="text" />
        <button type="button">cadastras aluno</button>
      </form>
      {alunos.map((aluno) => (

        <div>
          <div>
            <p>ID do aluno: {aluno.id}</p>
            <p>Nome do aluno: {aluno.name}</p>
            <p>Curso: {aluno.curso} </p>
          </div>
          <button>
            <img src={Lixeira} alt="lixeira" />
          </button>
        </div>
      ))}
    </div>,

<div className="professor">
      <form>
        <h1>professor</h1>
        <input name="ID do professor" type="number" />
        <input name="Nome do professor" type="text" />
        <input name="area" type="text" />
        <button type="button">cadastras professor</button>
      </form>
      {professores.map((professor) => (<div key={professor.id}>
        <div>
          <p>ID do professor: {professor.id}</p>
          <p>Nome do professor: {professor.name}</p>
          <p>area: {professor.area}</p>
        </div>
        <button>
          <img src={Lixeira} alt="lixeira" />
        </button>
      </div>)
      )}
    </div>








    <div className="curso">
      <form>
        <h1>curso</h1>
        <input name="ID do curso" type="number" />
        <input name="Nome do curso" type="text" />
        <input name="duracao" type="text" />
        <button type="button">cadastras curso</button>
      </form>
      {cursos.map((curso) => (<div key={curso.id}>
        <div>
          <p>ID do curso: {curso.id}</p>
          <p>Nome do curso: {curso.name}</p>
          <p>duracao: {curso.duracao}</p>
        </div>
        <button>
          <img src={Lixeira} alt="lixeira" />
        </button>
      </div>))}
    </div>


  </>
  )


}

export default Home
