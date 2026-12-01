import {
  BarChart3,
  Building2,
  ClipboardCheck,
  CloudOff,
  FileSpreadsheet,
  Lock,
  MapPin,
  ShieldCheck,
  Sprout,
  Tractor,
  Users,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export type NavItem = {
  label: string;
  href: string;
};

export type StatItem = {
  value: string;
  label: string;
  detail: string;
};

export type AboutStep = {
  step: string;
  title: string;
  description: string;
  tag: string;
};

export type ProfileItem = {
  id: string;
  icon: LucideIcon;
  role: string;
  badge: string;
  headline: string;
  description: string;
  capabilities: string[];
  metricLabel: string;
  metricValue: string;
  modules: string[];
};

export type FeatureCard = {
  icon: LucideIcon;
  title: string;
  description: string;
  highlight: string;
};

export type PreviewCrop = {
  name: string;
  community: string;
  planned: string;
  harvested: string;
  progress: number;
  status: "Em ritmo" | "Meta próxima" | "Atenção";
};

export type PreviewCommunity = {
  name: string;
  municipality: string;
  producers: number;
  activePlans: number;
  coords: string;
};

export type PreviewHarvestEntry = {
  date: string;
  producer: string;
  crop: string;
  quantity: string;
  technician: string;
};

export type FieldHighlight = {
  icon: LucideIcon;
  title: string;
  description: string;
};

export type FaqItem = {
  question: string;
  answer: string;
};

export const HERO_IMAGE_URL =
  "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?auto=format&fit=crop&w=1920&q=85";

export const FIELD_IMAGE_URL =
  "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=1400&q=80";

export const NAV_ITEMS: NavItem[] = [
  { label: "Início", href: "#inicio" },
  { label: "Sobre", href: "#sobre" },
  { label: "Perfis", href: "#perfis" },
  { label: "Módulos", href: "#modulos" },
  { label: "Dúvidas", href: "#duvidas" },
];

export const STATS: StatItem[] = [
  {
    value: "100%",
    label: "Agricultura familiar",
    detail: "Fluxo desenhado para cooperativas e associações",
  },
  {
    value: "4 perfis",
    label: "Controle RBAC nativo",
    detail: "Admin, Gestor, Técnico e Agricultor na mesma base",
  },
  {
    value: "GPS",
    label: "Geolocalização no campo",
    detail: "Coordenadas e vínculo territorial por comunidade",
  },
  {
    value: "PWA",
    label: "Pronto para o campo",
    detail: "Instalável no celular para uso rápido em visitas",
  },
];

export const ABOUT_STEPS: AboutStep[] = [
  {
    step: "01",
    tag: "Estrutura territorial",
    title: "Organize cooperativas e comunidades",
    description:
      "Estruture organizações, gestores e comunidades rurais em uma hierarquia clara, mantendo o isolamento de dados e a rastreabilidade de cada associado.",
  },
  {
    step: "02",
    tag: "Planejamento técnico",
    title: "Defina safras, culturas e metas",
    description:
      "Técnicos agrícolas (CREA, CFT, CFTA) criam planos de produção com área plantada, calendário produtivo e expectativa de colheita por produtor.",
  },
  {
    step: "03",
    tag: "Decisão em tempo real",
    title: "Compare planejado vs. realizado",
    description:
      "Cada apontamento de colheita atualiza automaticamente os indicadores da comunidade e da cooperativa, eliminando planilhas paralelas.",
  },
];

export const PROFILES: ProfileItem[] = [
  {
    id: "admin",
    icon: ShieldCheck,
    role: "Administrador",
    badge: "Governança global",
    headline: "Visão consolidada de todas as organizações e safras",
    description:
      "Controla a estrutura macro do sistema: cadastra organizações, gerencia o catálogo oficial de culturas e safras e acompanha a auditoria global.",
    capabilities: [
      "Criação e gestão de organizações e gestores",
      "Catálogo padronizado de culturas e ciclos de safra",
      "Gestão de usuários, perfis e trilha de auditoria",
      "Relatórios consolidados de toda a rede",
    ],
    metricLabel: "Escopo de atuação",
    metricValue: "Multi-organização",
    modules: ["Organizações", "Culturas", "Safras", "Usuários", "Relatórios"],
  },
  {
    id: "manager",
    icon: Building2,
    role: "Gestor",
    badge: "Cooperativa",
    headline: "Coordenação completa da sua cooperativa ou associação",
    description:
      "Acompanha comunidades vinculadas, coordena equipes técnicas e monitora a evolução das metas produtivas da safra em tempo real.",
    capabilities: [
      "Gestão de comunidades e agricultores associados",
      "Acompanhamento de metas planejadas × colhidas",
      "Supervisão de técnicos vinculados à organização",
      "Exportação de relatórios gerenciais da cooperativa",
    ],
    metricLabel: "Escopo de atuação",
    metricValue: "Por organização",
    modules: ["Comunidades", "Agricultores", "Planos", "Relatórios"],
  },
  {
    id: "technician",
    icon: ClipboardCheck,
    role: "Técnico Agrícola",
    badge: "Assistência em campo",
    headline: "Registro ágil nas visitas técnicas diretamente do campo",
    description:
      "Profissionais com registro ativo (CREA, CFT ou CFTA) cadastram produtores com geolocalização, elaboram planos de produção e lançam apontamentos.",
    capabilities: [
      "Cadastro completo de agricultores com captura de GPS",
      "Criação e atualização de planos de produção",
      "Lançamento contínuo de apontamentos de colheita",
      "Rastreabilidade vinculada ao registro profissional",
    ],
    metricLabel: "Registros suportados",
    metricValue: "CREA · CFT · CFTA",
    modules: ["Agricultores", "Planos de Produção", "Apontamentos"],
  },
  {
    id: "farmer",
    icon: Sprout,
    role: "Agricultor",
    badge: "Produção familiar",
    headline: "Transparência sobre seus planos e resultados de safra",
    description:
      "Consulta facilmente seus talhões, metas combinadas com a assistência técnica e o histórico de volumes colhidos ao longo das safras.",
    capabilities: [
      "Consulta aos planos de produção ativos",
      "Histórico de colheitas realizadas por cultura",
      "Visibilidade clara de metas e progresso da safra",
      "Integração direta com sua comunidade e cooperativa",
    ],
    metricLabel: "Escopo de atuação",
    metricValue: "Propriedade",
    modules: ["Meus Planos", "Minhas Colheitas", "Histórico"],
  },
];

export const FEATURES: FeatureCard[] = [
  {
    icon: Users,
    title: "Organizações & Comunidades",
    description:
      "Hierarquia cooperativa completa com isolamento seguro por organização, comunidades vinculadas e acompanhamento de associados.",
    highlight: "Governança territorial estruturada",
  },
  {
    icon: MapPin,
    title: "Cadastro de Agricultores com GPS",
    description:
      "Ficha completa do produtor familiar com validação de CPF, vínculo comunitário e coordenadas geográficas coletadas no aparelho.",
    highlight: "Dados confiáveis direto da propriedade",
  },
  {
    icon: Tractor,
    title: "Planos de Produção & Safras",
    description:
      "Calendário produtivo por safra e cultura com área plantada, expectativa de colheita e histórico completo para comparações futuras.",
    highlight: "Planejamento estruturado por safra",
  },
  {
    icon: BarChart3,
    title: "Apontamentos & Relatórios",
    description:
      "Lançamento rápido de colheitas e painéis comparativos de planejado × realizado para apoiar comercialização e assistência técnica.",
    highlight: "Indicadores consolidados em tempo real",
  },
];

export const PREVIEW_CROPS: PreviewCrop[] = [
  {
    name: "Mandioca",
    community: "Comunidade Boa Vista",
    planned: "18,0 t",
    harvested: "15,8 t",
    progress: 88,
    status: "Meta próxima",
  },
  {
    name: "Milho Verde",
    community: "Assentamento Esperança",
    planned: "12,5 t",
    harvested: "10,1 t",
    progress: 81,
    status: "Em ritmo",
  },
  {
    name: "Feijão Carioca",
    community: "Sítio São José",
    planned: "6,0 t",
    harvested: "4,5 t",
    progress: 75,
    status: "Em ritmo",
  },
  {
    name: "Hortaliças Folhosas",
    community: "Vila Palmeiras",
    planned: "4,2 t",
    harvested: "2,6 t",
    progress: 62,
    status: "Atenção",
  },
];

export const PREVIEW_COMMUNITIES: PreviewCommunity[] = [
  {
    name: "Comunidade Boa Vista",
    municipality: "Arapiraca · AL",
    producers: 34,
    activePlans: 48,
    coords: "-9.7525, -36.6611",
  },
  {
    name: "Assentamento Esperança",
    municipality: "Palmeira dos Índios · AL",
    producers: 27,
    activePlans: 39,
    coords: "-9.4068, -36.6285",
  },
  {
    name: "Sítio São José",
    municipality: "União dos Palmares · AL",
    producers: 19,
    activePlans: 24,
    coords: "-9.1628, -36.0322",
  },
];

export const PREVIEW_HARVESTS: PreviewHarvestEntry[] = [
  {
    date: "Hoje · 08:40",
    producer: "Maria das Graças Silva",
    crop: "Mandioca",
    quantity: "1.450 kg",
    technician: "CREA-021849",
  },
  {
    date: "Ontem · 16:15",
    producer: "José Carlos Ferreira",
    crop: "Milho Verde",
    quantity: "920 kg",
    technician: "CFTA-004120",
  },
  {
    date: "Ontem · 11:05",
    producer: "Antônia Bezerra Lima",
    crop: "Feijão Carioca",
    quantity: "640 kg",
    technician: "CFT-098312",
  },
];

export const FIELD_HIGHLIGHTS: FieldHighlight[] = [
  {
    icon: CloudOff,
    title: "Experiência PWA no celular",
    description:
      "Interface leve e instalável no navegador do smartphone, pensada para técnicos que trabalham em movimento.",
  },
  {
    icon: Lock,
    title: "Segurança e auditoria",
    description:
      "Autenticação protegida, controle rigoroso por perfil e registro de auditoria para todas as operações críticas.",
  },
  {
    icon: MapPin,
    title: "Base georreferenciada",
    description:
      "Localização de propriedades e comunidades organizada desde o cadastro para facilitar visitas e relatórios territoriais.",
  },
  {
    icon: FileSpreadsheet,
    title: "Fim das planilhas dispersas",
    description:
      "Todos os dados de safras, produtores e colheitas concentrados em uma única fonte confiável e sempre atualizada.",
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "Como funciona o acesso à plataforma ProduPlan?",
    answer:
      "O acesso é controlado por perfil. Administradores cadastram organizações, gestores e técnicos agrícolas, que por sua vez gerenciam comunidades, agricultores e planos de produção dentro do seu escopo.",
  },
  {
    question: "Quais registros profissionais são aceitos para técnicos agrícolas?",
    answer:
      "O ProduPlan suporta nativamente os registros profissionais CREA, CFT e CFTA, garantindo rastreabilidade técnica nos cadastros e acompanhamentos de safra.",
  },
  {
    question: "Posso usar o ProduPlan pelo celular durante visitas no campo?",
    answer:
      "Sim. A plataforma é responsiva e funciona como Progressive Web App (PWA), podendo ser instalada na tela inicial do celular para acesso rápido em campo.",
  },
  {
    question: "Como os relatórios acompanham o resultado das safras?",
    answer:
      "Conforme os apontamentos de colheita são registrados, o sistema consolida automaticamente o volume realizado frente à expectativa definida no plano de produção, por cultura, comunidade e safra.",
  },
];
