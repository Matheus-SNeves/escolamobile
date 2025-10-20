export interface Professor {
  id: number;
  nome: string;
  email: string;
}

export interface Turma {
  id: number;
  nomeTurma: string;
  professorId: number;
}

export interface Atividade {
  id: number;
  descricao: string;
  turmaId: number;
}

export type Screen = 'login' | 'dashboard' | 'atividades';

export const API_BASE_URL = 'http://localhost:3001';