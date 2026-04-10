export type ClienteStatus = "ativo" | "morno" | "esquecido" | "perdido";
export type ResultadoContato =
  | "nenhum"
  | "enviado"
  | "respondeu"
  | "comprou_depois"
  | "nao_comprou"
  | "parar_mensagens";

export type Cliente = {
  id: string;
  nome: string;
  telefone: string;
  ultimaCompra: string;
  totalGasto: number;
  quantidadePedidos: number;
  ultimoContato: string;
  statusUltimoContato: ResultadoContato;
  aceitaCampanhas: boolean;
  observacoes: string;
};

export type Campanha = {
  id: string;
  nome: string;
  filtroDias: number;
  mensagem: string;
  imagemUrl?: string;
  status: "rascunho" | "em_andamento" | "finalizada";
  totalClientes: number;
  enviados: number;
  respostas: number;
};

export const clientes: Cliente[] = [
  {
    id: "cli_1",
    nome: "João Rocha",
    telefone: "77999991111",
    ultimaCompra: "2026-02-12",
    totalGasto: 148,
    quantidadePedidos: 6,
    ultimoContato: "2026-04-01",
    statusUltimoContato: "comprou_depois",
    aceitaCampanhas: true,
    observacoes: "Gosta de combo com pastel"
  },
  {
    id: "cli_2",
    nome: "Maria Souza",
    telefone: "77999992222",
    ultimaCompra: "2026-03-20",
    totalGasto: 64,
    quantidadePedidos: 3,
    ultimoContato: "2026-03-22",
    statusUltimoContato: "respondeu",
    aceitaCampanhas: true,
    observacoes: "Prefere açaí 500ml"
  },
  {
    id: "cli_3",
    nome: "Carlos Santos",
    telefone: "77999993333",
    ultimaCompra: "2026-01-25",
    totalGasto: 210,
    quantidadePedidos: 9,
    ultimoContato: "2026-03-10",
    statusUltimoContato: "nao_comprou",
    aceitaCampanhas: true,
    observacoes: "Atende melhor no fim da tarde"
  },
  {
    id: "cli_4",
    nome: "Ana Lima",
    telefone: "77999994444",
    ultimaCompra: "2025-12-30",
    totalGasto: 96,
    quantidadePedidos: 4,
    ultimoContato: "2026-02-18",
    statusUltimoContato: "parar_mensagens",
    aceitaCampanhas: false,
    observacoes: "Não deseja receber campanhas"
  },
  {
    id: "cli_5",
    nome: "Patrícia Alves",
    telefone: "77999995555",
    ultimaCompra: "2026-02-05",
    totalGasto: 320,
    quantidadePedidos: 14,
    ultimoContato: "2026-03-01",
    statusUltimoContato: "enviado",
    aceitaCampanhas: true,
    observacoes: "Cliente VIP"
  }
];

export const campanhas: Campanha[] = [
  {
    id: "camp_1",
    nome: "Reativação 45 dias",
    filtroDias: 45,
    mensagem: "Fala, {nome}! 😄 Hoje tem promoção especial aqui na Açaistel 🍧🔥 Se quiser, já separo o seu.",
    status: "em_andamento",
    totalClientes: 28,
    enviados: 11,
    respostas: 4
  },
  {
    id: "camp_2",
    nome: "Volta VIP",
    filtroDias: 60,
    mensagem: "Oi, {nome}! Passando para te avisar que hoje liberamos uma condição especial na Açaistel. Quer que eu te mande o cardápio?",
    status: "rascunho",
    totalClientes: 12,
    enviados: 0,
    respostas: 0
  }
];

export const filaEnvio = [
  { nome: "João Rocha", telefone: "77999991111", status: "enviado", horario: "10:01" },
  { nome: "Maria Souza", telefone: "77999992222", status: "enviado", horario: "10:02" },
  { nome: "Carlos Santos", telefone: "77999993333", status: "na fila", horario: "10:03" },
  { nome: "Patrícia Alves", telefone: "77999995555", status: "na fila", horario: "10:04" }
];

export function diffDays(dateString: string) {
  const now = new Date("2026-04-10T12:00:00");
  const past = new Date(dateString + "T00:00:00");
  return Math.floor((now.getTime() - past.getTime()) / (1000 * 60 * 60 * 24));
}

export function getClienteStatus(ultimaCompra: string): ClienteStatus {
  const days = diffDays(ultimaCompra);
  if (days <= 19) return "ativo";
  if (days <= 44) return "morno";
  if (days <= 59) return "esquecido";
  return "perdido";
}

export function formatCurrency(value: number) {
  return new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(value);
}

export function formatDate(value: string) {
  return new Intl.DateTimeFormat("pt-BR").format(new Date(value + "T00:00:00"));
}
