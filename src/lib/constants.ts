import { Category, Plan } from "./types";

export const CATEGORIES: Category[] = [
  "Adulto (+18)",
  "Notícias",
  "Investimentos",
  "Esportes",
  "Promoções & Cupons",
  "Cursos & Estudos",
  "Tecnologia",
  "Criptomoedas",
  "Conversas & Amizades",
  "Games",
  "Vendas",
  "Saúde & Fitness",
  "Humor",
  "Bots & Ferramentas",
  "Outros",
];

export const ADULT_CATEGORIES: Category[] = ["Adulto (+18)"];

export const PLANS: Plan[] = [
  {
    id: "basico",
    nome: "Plano Básico",
    preco: 9.9,
    duracao: 30,
    descricao: "Seu grupo aparece na listagem geral",
    destaque: false,
  },
  {
    id: "destaque",
    nome: "Plano Destaque",
    preco: 19.9,
    duracao: 30,
    descricao: "Seu grupo fica no topo da categoria",
    destaque: true,
  },
  {
    id: "premium",
    nome: "Plano Premium",
    preco: 49.9,
    duracao: 30,
    descricao: "Primeira posição do site com selo especial",
    destaque: true,
  },
];

export const FREE_TRIAL_DAYS = 7;
