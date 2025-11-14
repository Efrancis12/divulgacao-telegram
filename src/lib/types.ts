export type Category = 
  | "Adulto (+18)"
  | "Notícias"
  | "Investimentos"
  | "Esportes"
  | "Promoções & Cupons"
  | "Cursos & Estudos"
  | "Tecnologia"
  | "Criptomoedas"
  | "Conversas & Amizades"
  | "Games"
  | "Vendas"
  | "Saúde & Fitness"
  | "Humor"
  | "Bots & Ferramentas"
  | "Outros";

export type PlanType = "basico" | "destaque" | "premium";

export type GroupStatus = "ativo" | "expirado";

export interface Group {
  id: string;
  nome: string;
  categoria: Category;
  descricao: string;
  linkTelegram: string;
  emailDono: string;
  dataCriacao: Date;
  dataExpiracao: Date;
  status: GroupStatus;
  plano: PlanType;
}

export interface Plan {
  id: PlanType;
  nome: string;
  preco: number;
  duracao: number; // dias
  descricao: string;
  destaque: boolean;
}
