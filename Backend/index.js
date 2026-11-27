import express from "express";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

const PORT = 3001;

const alunos = [
  { id: 1, nome: "João", idade: 20 },
  { id: 2, nome: "Rebeca", idade: 22 },
  { id: 3, nome: "Ravi", idade: 19 },
   { id: 3, nome: "Marcos", idade: 19 },
];

const cursos = [
  { id: 1, nome: "S.I", duracao: "4 anos" },
  { id: 2, nome: "Engenharia de Software", duracao: "4 anos" },
  { id: 3, nome: "Ciencias da Computação", duracao: "4 anos" },
  { id: 3, nome: "ADS", duracao: "2,5 anos" },
];

const professores = [
  { id: 1, nome: "Thiago", disciplina: "banco de dados" },
  { id: 2, nome: "Pedro", disciplina: "cyber segurança" },
  { id: 3, nome: "Lucas", disciplina: "Logica a programação" },
  { id: 3, nome: "Sabrina", disciplina: "Desenvolvimento Web" },
];

//aaaa