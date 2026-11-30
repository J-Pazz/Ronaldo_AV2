
export default function Home() {
  return (
    <main>
      <h1>Sistema Acadêmico</h1>

      <p>Bem-vindo ao sistema de gerenciamento acadêmico.</p>

      <nav>
        <a href="/alunos">Alunos</a>
        <br />
        <a href="/cursos">Cursos</a>
        <br />
        <a href="/professores">Professores</a>
      </nav>
    </main>
  );
}


"use client";

import { useEffect, useState } from "react";
import { buscarDados, enviarDados } from "../../lib/api";

export default function Alunos() {
  const [alunos, setAlunos] = useState([]);
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [erro, setErro] = useState("");

  async function carregarAlunos() {
    try {
      const dados = await buscarDados("/alunos");
      setAlunos(dados);
      setErro("");
    } catch (error) {
      setErro(error.message);
    }
  }

  useEffect(() => {
    carregarAlunos();
  }, []);

  async function cadastrarAluno(event) {
    event.preventDefault();

    try {
      await enviarDados("/alunos", "POST", {
        nome,
        email
      });

      setNome("");
      setEmail("");

      carregarAlunos();
    } catch (error) {
      setErro(error.message);
    }
  }

  return (
    <main>
      <h1>Gerenciamento de Alunos</h1>

      <form onSubmit={cadastrarAluno}>
        <input
          placeholder="Nome do aluno"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          required
        />

        <input
          placeholder="Email do aluno"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <button type="submit">Cadastrar aluno</button>
      </form>

      {erro && <p>{erro}</p>}

      <h2>Alunos cadastrados</h2>

      {alunos.map((aluno) => (
        <div key={aluno.id}>
          <p>{aluno.nome}</p>
          <p>{aluno.email}</p>
        </div>
      ))}
    </main>
  );
}
