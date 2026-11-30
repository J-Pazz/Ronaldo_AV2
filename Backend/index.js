import express from "express";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// DADOS
const alunos = [];

const cursos = [
  { id: 1, nome: "Sistemas de Informação", duracao: "4 anos" },
  { id: 2, nome: "ADS", duracao: "2,5 anos" },
];

const professores = [
  { id: 1, nome: "Marcos", area: "Desenvolvimento Web" },
  { id: 2, nome: "Juliana", area: "Banco de Dados" },
];

// O servidor controla os IDs
let proximoIdAluno = 1;
let proximoIdCurso = 3;
let proximoIdProfessor = 3;

// ALUNOS

// Listar todos
app.get("/alunos", (req, res) => {
  res.json(alunos);
});

// Buscar por ID
app.get("/alunos/:id", (req, res) => {
  const id = Number(req.params.id);
  const aluno = alunos.find((a) => a.id === id);

  if (!aluno) {
    return res.status(404).json({ erro: "Aluno não encontrado" });
  }
  res.json(aluno);
});

// Cadastrar
app.post("/alunos", (req, res) => {
  const { nome, curso } = req.body;

  if (!nome || !curso) {
    return res.status(400).json({ erro: "Informe nome e curso" });
  }

  const novoAluno = { id: proximoIdAluno, nome, curso };
  proximoIdAluno++;
  alunos.push(novoAluno);

  res.status(201).json(novoAluno);
});

// Atualizar
app.put("/alunos/:id", (req, res) => {
  const id = Number(req.params.id);
  const aluno = alunos.find((a) => a.id === id);

  if (!aluno) {
    return res.status(404).json({ erro: "Aluno não encontrado" });
  }

  const { nome, curso } = req.body;
  if (nome) aluno.nome = nome;
  if (curso) aluno.curso = curso;

  res.json(aluno);
});

// Excluir
app.delete("/alunos/:id", (req, res) => {
  const id = Number(req.params.id);
  const posicao = alunos.findIndex((a) => a.id === id);

  if (posicao === -1) {
    return res.status(404).json({ erro: "Aluno não encontrado" });
  }

  alunos.splice(posicao, 1);
  res.json({ mensagem: "Aluno excluído com sucesso" });
});

// CURSOS

// Listar todos
app.get("/cursos", (req, res) => {
  res.json(cursos);
});

// Buscar por ID
app.get("/cursos/:id", (req, res) => {
  const id = Number(req.params.id);
  const curso = cursos.find((c) => c.id === id);

  if (!curso) {
    return res.status(404).json({ erro: "Curso não encontrado" });
  }
  res.json(curso);
});

// Cadastrar
app.post("/cursos", (req, res) => {
  const { nome, duracao } = req.body;

  if (!nome || !duracao) {
    return res.status(400).json({ erro: "Informe nome e duracao" });
  }

  const novoCurso = { id: proximoIdCurso, nome, duracao };
  proximoIdCurso++;
  cursos.push(novoCurso);

  res.status(201).json(novoCurso);
});

// Atualizar
app.put("/cursos/:id", (req, res) => {
  const id = Number(req.params.id);
  const curso = cursos.find((c) => c.id === id);

  if (!curso) {
    return res.status(404).json({ erro: "Curso não encontrado" });
  }

  const { nome, duracao } = req.body;
  if (nome) curso.nome = nome;
  if (duracao) curso.duracao = duracao;

  res.json(curso);
});

// Excluir
app.delete("/cursos/:id", (req, res) => {
  const id = Number(req.params.id);
  const posicao = cursos.findIndex((c) => c.id === id);

  if (posicao === -1) {
    return res.status(404).json({ erro: "Curso não encontrado" });
  }

  cursos.splice(posicao, 1);
  res.json({ mensagem: "Curso excluído com sucesso" });
});

// PROFESSORES

// Listar todos
app.get("/professores", (req, res) => {
  res.json(professores);
});

// Buscar por ID
app.get("/professores/:id", (req, res) => {
  const id = Number(req.params.id);
  const professor = professores.find((p) => p.id === id);

  if (!professor) {
    return res.status(404).json({ erro: "Professor não encontrado" });
  }
  res.json(professor);
});

// Cadastrar
app.post("/professores", (req, res) => {
  const { nome, area } = req.body;

  if (!nome || !area) {
    return res.status(400).json({ erro: "Informe nome e area" });
  }

  const novoProfessor = { id: proximoIdProfessor, nome, area };
  proximoIdProfessor++;
  professores.push(novoProfessor);

  res.status(201).json(novoProfessor);
});

// Atualizar
app.put("/professores/:id", (req, res) => {
  const id = Number(req.params.id);
  const professor = professores.find((p) => p.id === id);

  if (!professor) {
    return res.status(404).json({ erro: "Professor não encontrado" });
  }

  const { nome, area } = req.body;
  if (nome) professor.nome = nome;
  if (area) professor.area = area;

  res.json(professor);
});

// Excluir
app.delete("/professores/:id", (req, res) => {
  const id = Number(req.params.id);
  const posicao = professores.findIndex((p) => p.id === id);

  if (posicao === -1) {
    return res.status(404).json({ erro: "Professor não encontrado" });
  }

  professores.splice(posicao, 1);
  res.json({ mensagem: "Professor excluído com sucesso" });
});

// FRONTEND (mantido igual)
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const frontendPath = path.join(__dirname, "../Frontend/react/dist");

app.use(express.static(frontendPath));

app.get("/{*splat}", (req, res) => {
  res.sendFile(path.join(frontendPath, "index.html"));
});

// SERVIDOR
app.listen(3001, () => {
  console.log("API rodando em http://localhost:3001");
});