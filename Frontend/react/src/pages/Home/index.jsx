import { useState } from 'react'
import './style.css'
import Lixeira from '../../assets/lixeira.png'
function Home() {
  const [count, setCount] = useState(0)

  const alunos = [
    {
      id: '2342asdasds',
      name: 'Rodolfo',
      curso: 33,
    },
  ];


  const professores = [
    {
      id: '2342asdasds',
      name: 'Rodolfo',
      area: 'Ciência da Computação',
    },
  ];


  const cursos = [
    {
      id: '2342asdasds',
      name: 'Rodolfo',
      duracao: 33,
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
            <p>ID do aluno:</p>
            <p>Nome do aluno:</p>
            <p>Curso:</p>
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
      {professores.map((professor) => (<div>
        <div>
          <p>ID do professor:</p>
          <p>Nome do professor:</p>
          <p>area:</p>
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
      {cursos.map((curso) => (<div>
        <div>
          <p>ID do curso:</p>
          <p>Nome do curso:</p>
          <p>duracao:</p>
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
