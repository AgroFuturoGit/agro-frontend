import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Compass,
  Leaf,
  Sprout,
  TrendingUp,
} from "lucide-react";

import { FaqSection } from "@/components/home/faq-section";
import { HomeHeader } from "@/components/home/home-header";
import { PlatformPreview } from "@/components/home/platform-preview";
import { ProfilesShowcase } from "@/components/home/profiles-showcase";
import { ScrollLink } from "@/components/ScrollLink";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  ABOUT_STEPS,
  FEATURES,
  FIELD_HIGHLIGHTS,
  FIELD_IMAGE_URL,
  HERO_IMAGE_URL,
  NAV_ITEMS,
  STATS,
} from "@/data/content";

export default function HomePage() {
  return (
    <div className="light flex min-h-screen flex-col bg-background text-foreground">
      <HomeHeader />

      <main className="flex-1">
        {/* Hero Full-Bleed Cinematográfico */}
        <section
          id="inicio"
          className="relative scroll-mt-20 overflow-hidden bg-emerald-950 text-white"
        >
          <Image
            src={HERO_IMAGE_URL}
            alt="Vista aérea de uma área de plantio acompanhada pelo ProduPlan"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
          <div
            aria-hidden
            className="absolute inset-0 bg-gradient-to-r from-emerald-950/95 via-emerald-950/80 to-emerald-950/55"
          />
          <div
            aria-hidden
            className="absolute inset-0 bg-gradient-to-t from-emerald-950 via-transparent to-emerald-950/40"
          />

          <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 pt-16 pb-24 sm:px-6 md:pt-24 md:pb-32 lg:grid-cols-12 lg:gap-10 lg:px-8">
            <div className="lg:col-span-7">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-xs font-medium text-emerald-100 backdrop-blur-md">
                <Leaf className="size-3.5 text-emerald-300" />
                <span>Plataforma de Gestão para Agricultura Familiar</span>
              </div>

              <h1 className="text-4xl font-bold tracking-tight text-white text-balance sm:text-5xl lg:text-6xl lg:leading-[1.06]">
                Gestão inteligente para o campo,{" "}
                <span className="text-emerald-300">do plantio à colheita.</span>
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-relaxed text-emerald-50/85 text-pretty sm:text-lg">
                Conecte cooperativas, comunidades, técnicos agrícolas e
                produtores em uma única plataforma. Planeje safras, acompanhe
                apontamentos no campo e tome decisões com dados reais.
              </p>

              <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Link
                  href="/login"
                  className={buttonVariants({
                    size: "lg",
                    className:
                      "h-12 w-full justify-center gap-2 bg-white px-7 text-sm font-semibold text-emerald-950 shadow-md hover:bg-emerald-50 sm:w-auto",
                  })}
                >
                  Entrar no sistema
                  <ArrowRight className="size-4" />
                </Link>

                <ScrollLink
                  href="#modulos"
                  className={buttonVariants({
                    variant: "outline",
                    size: "lg",
                    className:
                      "h-12 w-full cursor-pointer justify-center border-white/25 bg-white/10 px-7 text-sm font-medium text-white backdrop-blur-sm hover:bg-white/20 hover:text-white sm:w-auto",
                  })}
                >
                  Explorar prévia interativa
                </ScrollLink>
              </div>
            </div>

            {/* Painel Glassmorphism de Indicadores Vivos */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-white/15 bg-white/10 p-5 shadow-2xl backdrop-blur-md sm:p-6">
                <div className="flex items-center justify-between gap-3 border-b border-white/15 pb-4">
                  <div className="flex items-center gap-2.5">
                    <span className="grid size-9 place-items-center rounded-lg bg-emerald-400/20 text-emerald-200">
                      <Sprout className="size-5" />
                    </span>
                    <div>
                      <p className="text-xs font-medium text-emerald-100/80">
                        Safra 2025/2026
                      </p>
                      <p className="text-sm font-semibold text-white">
                        Consolidado da cooperativa
                      </p>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-400/20 px-2.5 py-1 text-xs font-semibold text-emerald-200">
                    <TrendingUp className="size-3.5" />
                    83%
                  </span>
                </div>

                <div className="mt-5 grid grid-cols-2 gap-3">
                  <div className="rounded-xl border border-white/10 bg-emerald-950/45 p-3.5">
                    <p className="text-[11px] font-medium text-emerald-100/70">
                      Volume colhido
                    </p>
                    <p className="mt-1 text-2xl font-bold text-white">33,0 t</p>
                    <p className="mt-0.5 text-[11px] text-emerald-300">
                      de 40,7 t planejadas
                    </p>
                  </div>
                  <div className="rounded-xl border border-white/10 bg-emerald-950/45 p-3.5">
                    <p className="text-[11px] font-medium text-emerald-100/70">
                      Comunidades ativas
                    </p>
                    <p className="mt-1 text-2xl font-bold text-white">12</p>
                    <p className="mt-0.5 text-[11px] text-emerald-300">
                      80 produtores vinculados
                    </p>
                  </div>
                </div>

                <div className="mt-5 space-y-2.5">
                  <div className="flex items-center justify-between text-xs text-emerald-100/90">
                    <span>Meta geral de colheita</span>
                    <span className="font-semibold text-white">83% atingido</span>
                  </div>
                  <div className="h-2.5 w-full overflow-hidden rounded-full bg-white/15">
                    <div className="h-full w-[83%] rounded-full bg-emerald-400" />
                  </div>
                  <div className="flex flex-wrap gap-2 pt-2">
                    {["Mandioca · 88%", "Milho Verde · 81%", "Feijão · 75%"].map(
                      (tag) => (
                        <span
                          key={tag}
                          className="rounded-md border border-white/10 bg-white/10 px-2.5 py-1 text-[11px] font-medium text-emerald-50"
                        >
                          {tag}
                        </span>
                      ),
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Faixa Elevada de Pilares */}
        <section className="relative z-10 mx-auto -mt-12 max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-4 rounded-2xl border border-border bg-card p-6 shadow-md sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-border/70 lg:p-0">
            {STATS.map((stat) => (
              <div
                key={stat.label}
                className="flex flex-col justify-between lg:p-6"
              >
                <span className="text-2xl font-bold tracking-tight text-primary sm:text-3xl">
                  {stat.value}
                </span>
                <span className="mt-1.5 text-sm font-semibold text-foreground-strong">
                  {stat.label}
                </span>
                <span className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  {stat.detail}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Sobre / Bento Grid */}
        <section
          id="sobre"
          className="scroll-mt-20 mx-auto max-w-7xl px-4 py-20 sm:px-6 md:py-28 lg:px-8"
        >
          <div className="max-w-2xl">
            <Badge variant="secondary" className="mb-3">
              Sobre o ProduPlan
            </Badge>
            <h2 className="text-3xl font-bold tracking-tight text-foreground-strong text-balance sm:text-4xl">
              Uma arquitetura desenhada para a realidade das cooperativas
            </h2>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">
              Do cadastro territorial ao fechamento da safra, cada informação
              nasce padronizada e pronta para gerar visibilidade para técnicos,
              gestores e agricultores.
            </p>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-12">
            {/* Card Fotográfico Destaque */}
            <div className="relative overflow-hidden rounded-2xl border border-border bg-emerald-950 min-h-[340px] lg:col-span-5 lg:min-h-[440px]">
              <Image
                src={FIELD_IMAGE_URL}
                alt="Lavoura acompanhada por assistência técnica agrícola"
                fill
                sizes="(min-width: 1024px) 42vw, 100vw"
                className="object-cover"
              />
              <div
                aria-hidden
                className="absolute inset-0 bg-gradient-to-t from-emerald-950/90 via-emerald-950/35 to-transparent"
              />
              <div className="relative flex h-full flex-col justify-between p-6 text-white sm:p-8">
                <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-medium backdrop-blur-sm">
                  <Compass className="size-3.5 text-emerald-300" />
                  Rastreabilidade de ponta a ponta
                </span>

                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-emerald-300">
                    Hierarquia integrada
                  </p>
                  <h3 className="mt-2 text-2xl font-bold leading-snug text-balance">
                    Organização → Comunidade → Produtor → Safra
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-emerald-50/85">
                    Cada apontamento de colheita herda automaticamente o vínculo
                    comunitário, a cultura e o técnico responsável.
                  </p>
                </div>
              </div>
            </div>

            {/* 3 Passos Estruturados */}
            <div className="grid gap-4 lg:col-span-7">
              {ABOUT_STEPS.map((item) => (
                <Card
                  key={item.step}
                  className="flex flex-col gap-4 rounded-2xl border-border bg-card p-6 shadow-none transition-colors hover:border-primary/40 sm:flex-row sm:items-start"
                >
                  <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl bg-secondary text-base font-bold text-secondary-foreground">
                    {item.step}
                  </span>
                  <div className="min-w-0">
                    <span className="text-xs font-semibold uppercase tracking-wider text-primary">
                      {item.tag}
                    </span>
                    <h3 className="mt-1 text-lg font-semibold tracking-tight text-foreground-strong">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                      {item.description}
                    </p>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Perfis Integrados Interativos (RBAC) */}
        <section
          id="perfis"
          className="scroll-mt-20 border-y border-border/70 bg-card py-20 md:py-28"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <Badge variant="secondary" className="mb-3">
                Perfis integrados (RBAC)
              </Badge>
              <h2 className="text-3xl font-bold tracking-tight text-foreground-strong text-balance sm:text-4xl">
                Cada papel com as ferramentas certas para sua rotina
              </h2>
              <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                Selecione um perfil abaixo para explorar como administradores,
                gestores, técnicos agrícolas e agricultores utilizam o
                ProduPlan no dia a dia.
              </p>
            </div>

            <ProfilesShowcase />
          </div>
        </section>

        {/* Módulos e Showcase Interativo da Plataforma */}
        <section
          id="modulos"
          className="scroll-mt-20 mx-auto max-w-7xl px-4 py-20 sm:px-6 md:py-28 lg:px-8"
        >
          <div className="max-w-2xl">
            <Badge variant="secondary" className="mb-3">
              Módulos e prévia interativa
            </Badge>
            <h2 className="text-3xl font-bold tracking-tight text-foreground-strong text-balance sm:text-4xl">
              Veja como a operação ganha clareza em um único painel
            </h2>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">
              Navegue pelas visões reais do sistema e conheça os quatro pilares
              funcionais que sustentam o acompanhamento da produção familiar.
            </p>
          </div>

          <div className="mt-10">
            <PlatformPreview />
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {FEATURES.map((feature) => {
              const Icon = feature.icon;
              return (
                <Card
                  key={feature.title}
                  className="flex flex-col justify-between rounded-2xl border-border bg-card p-6 shadow-none transition-colors hover:border-primary/40"
                >
                  <div>
                    <div className="mb-4 inline-flex size-10 items-center justify-center rounded-xl bg-secondary text-secondary-foreground">
                      <Icon className="size-5" />
                    </div>
                    <h3 className="text-base font-semibold tracking-tight text-foreground-strong">
                      {feature.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {feature.description}
                    </p>
                  </div>
                  <div className="mt-5 flex items-center gap-2 border-t border-border/70 pt-4 text-xs font-medium text-primary">
                    <CheckCircle2 className="size-4 shrink-0" />
                    <span>{feature.highlight}</span>
                  </div>
                </Card>
              );
            })}
          </div>
        </section>

        {/* Bloco Escuro de Diferenciais de Campo */}
        <section className="bg-emerald-950 py-20 text-white md:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-medium text-emerald-200">
                Preparado para o campo
              </span>
              <h2 className="mt-4 text-3xl font-bold tracking-tight text-balance sm:text-4xl">
                Construído para funcionar onde a produção acontece
              </h2>
              <p className="mt-3 text-base leading-relaxed text-emerald-100/80">
                Tecnologia leve, segura e auditável para suportar visitas
                técnicas, gestão cooperativa e prestação de contas.
              </p>
            </div>

            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {FIELD_HIGHLIGHTS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xs"
                  >
                    <span className="inline-flex size-10 items-center justify-center rounded-xl bg-emerald-400/15 text-emerald-300">
                      <Icon className="size-5" />
                    </span>
                    <h3 className="mt-4 text-base font-semibold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-emerald-100/75">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* FAQ / Dúvidas Frequentes */}
        <section
          id="duvidas"
          className="scroll-mt-20 mx-auto max-w-7xl px-4 py-20 sm:px-6 md:py-28 lg:px-8"
        >
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <Badge variant="secondary" className="mb-3">
                Dúvidas frequentes
              </Badge>
              <h2 className="text-3xl font-bold tracking-tight text-foreground-strong text-balance sm:text-4xl">
                Perguntas comuns sobre o ProduPlan
              </h2>
              <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                Entenda rapidamente como funciona o acesso, o registro de
                técnicos e o acompanhamento de safras na plataforma.
              </p>

              <div className="mt-6">
                <Link
                  href="/login"
                  className={buttonVariants({
                    size: "lg",
                    className: "gap-2",
                  })}
                >
                  Acessar minha conta
                  <ArrowRight className="size-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7">
              <FaqSection />
            </div>
          </div>
        </section>

        {/* CTA Final */}
        <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 md:pb-28 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl border border-border bg-emerald-950 px-6 py-14 text-white shadow-lg sm:px-12 md:py-16">
            <Image
              src={HERO_IMAGE_URL}
              alt=""
              aria-hidden
              fill
              sizes="100vw"
              className="object-cover opacity-25"
            />
            <div
              aria-hidden
              className="absolute inset-0 bg-gradient-to-r from-emerald-950/95 via-emerald-950/85 to-emerald-900/70"
            />

            <div className="relative flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
              <div className="max-w-xl">
                <p className="inline-flex items-center gap-2 text-xs font-medium text-emerald-200">
                  <Sprout className="size-4" />
                  ProduPlan · Plataforma Integrada
                </p>
                <h2 className="mt-3 text-3xl font-bold tracking-tight text-balance sm:text-4xl">
                  Pronto para acompanhar sua safra com dados reais?
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-emerald-100/80 sm:text-base">
                  Entre agora para gerenciar organizações, comunidades,
                  agricultores, planos de produção e apontamentos de colheita.
                </p>
              </div>

              <Link
                href="/login"
                className={buttonVariants({
                  size: "lg",
                  className:
                    "h-12 w-full shrink-0 justify-center gap-2 bg-white px-8 text-sm font-semibold text-emerald-950 shadow-md hover:bg-emerald-50 sm:w-auto",
                })}
              >
                Acessar plataforma
                <ArrowRight className="size-4" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border bg-card py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-12">
            <div className="md:col-span-5">
              <div className="flex items-center gap-2.5 text-base font-bold text-foreground-strong">
                <span className="grid size-8 place-items-center rounded-lg bg-primary text-primary-foreground">
                  <Sprout className="size-4" />
                </span>
                <span>ProduPlan</span>
              </div>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted-foreground">
                Plataforma integrada de planejamento e acompanhamento da
                produção agrícola familiar, conectando cooperativas, técnicos e
                produtores.
              </p>
            </div>

            <div className="md:col-span-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-foreground-strong">
                Navegação
              </p>
              <nav
                aria-label="Links do rodapé"
                className="mt-3 grid grid-cols-2 gap-2 text-sm text-muted-foreground"
              >
                {NAV_ITEMS.map((item) => (
                  <ScrollLink
                    key={item.href}
                    href={item.href}
                    className="transition-colors hover:text-foreground-strong"
                  >
                    {item.label}
                  </ScrollLink>
                ))}
              </nav>
            </div>

            <div className="md:col-span-3">
              <p className="text-xs font-semibold uppercase tracking-wider text-foreground-strong">
                Acesso
              </p>
              <p className="mt-3 text-sm text-muted-foreground">
                Já possui credenciais da sua cooperativa ou organização?
              </p>
              <Link
                href="/login"
                className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-primary transition-colors hover:text-primary-hover"
              >
                Entrar no sistema
                <ArrowRight className="size-4" />
              </Link>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-start justify-between gap-2 border-t border-border/70 pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center">
            <p>
              © {new Date().getFullYear()} ProduPlan. Todos os direitos
              reservados.
            </p>
            <p>Gestão inteligente para a agricultura familiar</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
