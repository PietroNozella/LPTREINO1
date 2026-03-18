/*
 * Varredura de validação concluída. Correções aplicadas:
 * 1. layout.tsx: lang="en" → lang="pt-BR" (página em português).
 * 2. CtaButton: removida variável `text` duplicada (ambos os branches eram "text-base").
 * 3. MockDashboard: indentação JSX corrigida; removido `originY` inválido do initial do Framer Motion.
 * 4. TestimonialCarousel: wrapper com `px-8 sm:px-0` para setas não serem cortadas em mobile.
 * 5. TestimonialCarousel: blockquote min-h aumentado de 80px → 120px para evitar layout jump.
 * 6. HowItWorks/ForWho: ícones desestruturados corretamente (StepIcon / PersonaIcon) como em ProblemCard.
 * Itens validados sem alteração: layout/ordem de seções, responsividade, copy, glassmorphism,
 *   hierarquia tipográfica, CTAs, animações whileInView/viewport once:true, footer com hrefs.
 */
"use client";

import Image from "next/image";
import { motion, AnimatePresence, type Variants } from "framer-motion";
import { useState } from "react";
import {
  Database,
  GitBranch,
  Clock,
  Zap,
  ArrowRight,
  CheckCircle2,
  TrendingUp,
  Users,
  BarChart3,
  ChevronLeft,
  ChevronRight,
  Plug,
  MousePointerClick,
  BotMessageSquare,
  Target,
  RefreshCcw,
  Layers,
} from "lucide-react";

// ─── Imagens (assets em public/; override via process.env) ─────────────────
const HERO_IMG =
  process.env.NEXT_PUBLIC_HERO_IMG || "/nexaflow-hero-dashboard.png";
const HOW_IMG =
  process.env.NEXT_PUBLIC_HOW_IMG || "/nexaflow-how-editor.png";
const PERSONA_IMG =
  process.env.NEXT_PUBLIC_PERSONA_IMG || "/nexaflow-persona-teams.png";

// ─── Animation Variants ───────────────────────────────────────────────────────
const fadeUp: Variants = {
  hidden: { opacity: 0, y: 32 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] },
  }),
};

const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
};

// ─── Shared Styles ────────────────────────────────────────────────────────────
const glassCard =
  "rounded-3xl border border-white/10 bg-white/5 backdrop-blur-md";

const accentTeal = "#00FFFF";
const accentPurple = "#8A2BE2";

// ─── Testimonials Data ────────────────────────────────────────────────────────
const testimonials = [
  {
    initials: "MC",
    name: "Marcos Costa",
    role: "Diretor de Ops · UnicornTech",
    badge: "Case · Operações digitais B2B",
    quote:
      "A gente ficava 3 horas por dia só conciliando dado entre CRM e Financeiro. Com a Nexaflow, isso virou automático em menos de uma semana. Reduzimos 60% do tempo operacional do time e paramos de perder negócio por falta de contexto na hora certa.",
    highlight: "60% do tempo operacional",
  },
  {
    initials: "PL",
    name: "Patricia Lima",
    role: "Head de Receita · ScaleHQ",
    badge: "Case · RevOps B2B",
    quote:
      "Antes, cada lead novo gerava 4 tarefas manuais pro time. Hoje o fluxo inteiro roda sozinho — do CRM até o onboarding financeiro. Crescemos 35% em volume sem contratar mais ninguém para operação.",
    highlight: "35% de crescimento sem headcount",
  },
  {
    initials: "RB",
    name: "Rodrigo Braga",
    role: "CTO · Flowtech",
    badge: "Case · Tech B2B SaaS",
    quote:
      "Tentamos resolver isso internamente por 6 meses. Com a Nexaflow resolvemos em 4 dias. A integração com nosso stack foi absurdamente simples e o time de CS deles garantiu que rodaria desde o primeiro dia.",
    highlight: "4 dias vs. 6 meses internamente",
  },
];

// ─── CTA Button ───────────────────────────────────────────────────────────────
function CtaButton({ label, size = "md" }: { label: string; size?: "md" | "lg" }) {
  const padding = size === "lg" ? "px-10 py-4" : "px-8 py-4";
  return (
    <motion.button
      whileHover={{ scale: 1.04, y: -2 }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: "spring", stiffness: 400, damping: 20 }}
      className={`group relative inline-flex items-center gap-3 ${padding} text-base rounded-2xl font-bold text-[#050505]`}
      style={{
        background: `linear-gradient(90deg, ${accentTeal}, #00d4d4)`,
        boxShadow: `0 0 32px ${accentTeal}55`,
      }}
    >
      {label}
      <ArrowRight
        size={18}
        className="transition-transform duration-300 group-hover:translate-x-1"
      />
    </motion.button>
  );
}

// ─── Mock Dashboard Component (Hero Right Column) ─────────────────────────────
function MockDashboard() {
  return (
    <motion.div
      animate={{ y: [0, -6, 0] }}
      transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
    >
      <div className={`${glassCard} p-5 flex flex-col gap-4 shadow-2xl`}>
      {/* Header */}
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold tracking-widest text-cyan-400 uppercase">
          Nexaflow · Live View
        </span>
        <span className="flex items-center gap-1.5 text-xs text-emerald-400">
          <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          Ao vivo
        </span>
      </div>

      {/* KPI Row */}
      <div className="grid grid-cols-3 gap-3">
        {[
          { label: "Leads Sync", value: "+184", delta: "+12%", color: "text-cyan-400" },
          { label: "Tarefas Auto", value: "2.4k", delta: "-60%", color: "text-violet-400" },
          { label: "Setup", value: "3 min", delta: "↓ 97%", color: "text-emerald-400" },
        ].map((kpi) => (
          <div
            key={kpi.label}
            className="rounded-2xl bg-white/5 border border-white/10 p-3 flex flex-col gap-1"
          >
            <span className="text-[10px] text-white/50 uppercase tracking-wider">{kpi.label}</span>
            <span className={`text-lg font-bold ${kpi.color}`}>{kpi.value}</span>
            <span className="text-[10px] text-white/40">{kpi.delta}</span>
          </div>
        ))}
      </div>

      {/* Mini Bar Chart */}
      <div className="rounded-2xl bg-white/5 border border-white/10 p-4">
        <div className="flex items-end justify-between gap-2 h-16">
          {[30, 50, 40, 70, 60, 90, 85, 100].map((h, i) => (
            <motion.div
              key={i}
              className="flex-1 rounded-t-md"
              initial={{ scaleY: 0 }}
              animate={{ scaleY: 1 }}
              transition={{ duration: 0.5, delay: 0.8 + i * 0.07, ease: [0.22, 1, 0.36, 1] }}
              style={{
                height: `${h}%`,
                background:
                  i >= 5
                    ? `linear-gradient(to top, ${accentPurple}, ${accentTeal})`
                    : "rgba(255,255,255,0.12)",
                transformOrigin: "bottom",
              }}
            />
          ))}
        </div>
        <p className="text-[10px] text-white/40 mt-2">Processos automatizados / semana</p>
      </div>

      {/* Flow Nodes */}
      <div className="flex items-center justify-between gap-2">
        {["CRM", "→", "Ops", "→", "Financeiro"].map((node, i) => (
          <span
            key={i}
            className={
              node === "→"
                ? "text-violet-400 text-lg font-bold"
                : "text-[11px] font-semibold px-2 py-1 rounded-lg bg-white/10 text-white/80 transition-colors duration-200 hover:bg-white/20 cursor-default"
            }
          >
            {node}
          </span>
        ))}
      </div>
      </div>
    </motion.div>
  );
}

// ─── Problem Card ─────────────────────────────────────────────────────────────
function ProblemCard({
  icon: Icon,
  title,
  problem,
  solution,
  index,
}: {
  icon: React.ElementType;
  title: string;
  problem: string;
  solution: string;
  index: number;
}) {
  return (
    <motion.div
      variants={fadeUp}
      custom={index}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-60px" }}
      whileHover={{
        y: -6,
        boxShadow: `0 16px 40px rgba(138,43,226,0.25), 0 0 0 1px rgba(0,255,255,0.2)`,
        transition: { type: "spring", stiffness: 300, damping: 22 },
      }}
      whileTap={{ scale: 0.98 }}
      className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-md p-6 flex flex-col gap-4 cursor-default"
    >
      <motion.div
        whileHover={{ rotate: [0, -8, 8, 0], transition: { duration: 0.4 } }}
        className="w-11 h-11 rounded-xl flex items-center justify-center"
        style={{
          background: `linear-gradient(135deg, ${accentPurple}33, ${accentTeal}22)`,
          border: `1px solid ${accentPurple}44`,
        }}
      >
        <Icon size={20} className="text-cyan-400" />
      </motion.div>
      <h3 className="text-sm font-semibold text-white leading-snug">{title}</h3>
      <p className="text-xs text-slate-400 leading-relaxed">{problem}</p>
      <div className="flex items-start gap-2 pt-2 border-t border-white/10">
        <Zap size={13} className="text-cyan-400 mt-0.5 shrink-0" />
        <p className="text-[11px] text-cyan-300/80 leading-relaxed">{solution}</p>
      </div>
    </motion.div>
  );
}

// ─── Testimonial Carousel ─────────────────────────────────────────────────────
function TestimonialCarousel() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);

  const go = (next: number) => {
    setDirection(next > current ? 1 : -1);
    setCurrent(next);
  };
  const prev = () => go(current === 0 ? testimonials.length - 1 : current - 1);
  const next = () => go(current === testimonials.length - 1 ? 0 : current + 1);

  const t = testimonials[current];

  const slideVariants: Variants = {
    enter: (d: number) => ({ opacity: 0, x: d * 40 }),
    center: { opacity: 1, x: 0, transition: { duration: 0.42, ease: [0.22, 1, 0.36, 1] } },
    exit: (d: number) => ({ opacity: 0, x: d * -40, transition: { duration: 0.3, ease: [0.22, 1, 0.36, 1] } }),
  };

  return (
    <motion.div
      variants={fadeUp}
      custom={1}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-60px" }}
      className="max-w-2xl mx-auto"
    >
      {/* Card wrapper: px-8 em mobile dá espaço para as setas não serem cortadas */}
      <div className="relative px-8 sm:px-0">
        <div
          className={`${glassCard} p-8 relative overflow-hidden`}
          style={{ boxShadow: `0 0 60px ${accentPurple}30, 0 0 120px ${accentTeal}10` }}
        >
          {/* Glow Ring */}
          <div
            className="absolute inset-0 rounded-3xl pointer-events-none"
            style={{ background: `linear-gradient(135deg, ${accentPurple}18, ${accentTeal}0A)` }}
          />

          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={current}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              className="relative z-10 flex flex-col gap-5"
            >
              {/* Badge */}
              <span
                className="self-start text-[10px] uppercase tracking-[0.18em] font-semibold px-3 py-1 rounded-full"
                style={{
                  background: `${accentPurple}22`,
                  border: `1px solid ${accentPurple}44`,
                  color: "#c084fc",
                }}
              >
                {t.badge}
              </span>

              {/* Quote */}
              <blockquote className="text-sm md:text-[15px] text-slate-300 leading-relaxed min-h-[120px]">
                &ldquo;
                {(() => {
                  const parts = t.quote.split(t.highlight);
                  return parts.map((part, i) => (
                    <span key={i}>
                      {part}
                      {i < parts.length - 1 && (
                        <strong className="text-cyan-300 font-semibold">{t.highlight}</strong>
                      )}
                    </span>
                  ));
                })()}
                &rdquo;
              </blockquote>

              {/* Author */}
              <div className="flex items-center gap-4 pt-4 border-t border-white/10">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-xs shrink-0"
                  style={{ background: `linear-gradient(135deg, ${accentPurple}, ${accentTeal})` }}
                >
                  {t.initials}
                </div>
                <div>
                  <p className="font-semibold text-white text-sm leading-snug">{t.name}</p>
                  <p className="text-[11px] text-slate-500 mt-0.5">{t.role}</p>
                </div>
                <div className="ml-auto flex items-center gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-cyan-400 text-xs">★</span>
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Side Nav Arrows */}
        <button
          onClick={prev}
          aria-label="Anterior"
          className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-5 w-9 h-9 rounded-full flex items-center justify-center border border-white/10 bg-white/5 backdrop-blur-sm text-white/50 hover:text-white hover:border-white/30 transition-all duration-200 hover:scale-110"
        >
          <ChevronLeft size={16} />
        </button>
        <button
          onClick={next}
          aria-label="Próximo"
          className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-5 w-9 h-9 rounded-full flex items-center justify-center border border-white/10 bg-white/5 backdrop-blur-sm text-white/50 hover:text-white hover:border-white/30 transition-all duration-200 hover:scale-110"
        >
          <ChevronRight size={16} />
        </button>
      </div>

      {/* Dots */}
      <div className="flex items-center justify-center gap-2 mt-5">
        {testimonials.map((_, i) => (
          <button
            key={i}
            onClick={() => go(i)}
            aria-label={`Depoimento ${i + 1}`}
            className="transition-all duration-300 rounded-full"
            style={{
              width: i === current ? "24px" : "8px",
              height: "8px",
              background:
                i === current
                  ? `linear-gradient(90deg, ${accentTeal}, ${accentPurple})`
                  : "rgba(255,255,255,0.2)",
            }}
          />
        ))}
      </div>
    </motion.div>
  );
}

// ─── How It Works ─────────────────────────────────────────────────────────────
// Posição: após Problema/Solução. Reduz objeção de complexidade.
const steps = [
  {
    icon: Plug,
    number: "01",
    title: "Conecte seus sistemas",
    desc: "Integre CRM, ERP, planilhas e ferramentas em poucos cliques — sem código, sem aguardar TI.",
  },
  {
    icon: MousePointerClick,
    number: "02",
    title: "Monte fluxos no editor visual",
    desc: "Arraste, solte e defina as regras de negócio. O que levava meses de dev, você faz em horas.",
  },
  {
    icon: BotMessageSquare,
    number: "03",
    title: "Ative e deixe a IA cuidar do resto",
    desc: "Dados fluem, tarefas disparam e relatórios atualizam automaticamente — enquanto você cresce.",
  },
];

function HowItWorks() {
  return (
    <section className="relative z-10 max-w-7xl mx-auto px-5 md:px-10 py-20 md:py-28">
      {/* ══ SEÇÃO: COMO FUNCIONA ══ */}
      <motion.div
        variants={fadeUp}
        custom={0}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        className="text-center mb-14"
      >
        <p className="text-[10px] uppercase tracking-[0.22em] font-semibold text-cyan-500 mb-3">
          Sem complicação
        </p>
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-[-0.02em] leading-tight mb-4">
          Do seu CRM ao resultado{" "}
          <span
            style={{
              background: `linear-gradient(90deg, ${accentTeal}, ${accentPurple})`,
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            em 3 passos.
          </span>
        </h2>
        <p className="text-slate-400 text-sm md:text-base max-w-xl mx-auto leading-relaxed">
          Não precisa de dev interno, consultoria cara ou projeto de 6 meses.
          Você configura e já roda — no mesmo dia.
        </p>
      </motion.div>

      <div className="flex flex-col lg:flex-row gap-10 lg:gap-14 items-center">
        {/* Steps */}
        <div className="flex flex-col gap-6 flex-1">
          {steps.map(({ icon: StepIcon, number, title, desc }, i) => (
            <motion.div
              key={number}
              variants={fadeUp}
              custom={i + 1}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              whileHover={{ x: 6, transition: { type: "spring", stiffness: 300, damping: 22 } }}
              className="flex gap-5 items-start group cursor-default"
            >
              {/* Number + connector line */}
              <div className="flex flex-col items-center shrink-0">
                <div
                  className="w-10 h-10 rounded-2xl flex items-center justify-center font-black text-xs"
                  style={{
                    background: `linear-gradient(135deg, ${accentPurple}44, ${accentTeal}33)`,
                    border: `1px solid ${accentTeal}33`,
                    color: accentTeal,
                  }}
                >
                  {number}
                </div>
                {i < steps.length - 1 && (
                  <div
                    className="w-px h-8 mt-1"
                    style={{ background: `linear-gradient(to bottom, ${accentTeal}30, transparent)` }}
                  />
                )}
              </div>

              {/* Content */}
              <div
                className={`${glassCard} flex-1 p-5 flex items-start gap-4 group-hover:border-cyan-400/25 transition-colors duration-300`}
              >
                <div
                  className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0 mt-0.5"
                  style={{
                    background: `${accentPurple}22`,
                    border: `1px solid ${accentPurple}33`,
                  }}
                >
                  <StepIcon size={16} className="text-cyan-400" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-white leading-snug mb-1">{title}</p>
                  <p className="text-xs text-slate-400 leading-relaxed">{desc}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Image */}
        <motion.div
          variants={fadeUp}
          custom={4}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="flex-1 w-full max-w-lg mx-auto lg:mx-0"
        >
          <div
            className="relative rounded-3xl overflow-hidden border border-white/10"
            style={{ boxShadow: `0 0 50px ${accentPurple}25, 0 0 100px ${accentTeal}0A` }}
          >
            <Image
              src={HOW_IMG}
              alt="Editor visual de fluxos da Nexaflow mostrando integração entre sistemas"
              width={800}
              height={480}
              className="w-full h-auto object-cover"
              unoptimized
            />
            {/* Overlay gradient bottom */}
            <div
              className="absolute inset-x-0 bottom-0 h-16 pointer-events-none"
              style={{ background: "linear-gradient(to top, #050505, transparent)" }}
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// ─── For Who ──────────────────────────────────────────────────────────────────
// Posição: após Prova Social / antes do CTA final. Aumenta relevância por persona.
const personas = [
  {
    icon: Target,
    role: "RevOps & Vendas",
    gain: "Leads saem do CRM e viram tarefas, onboardings e cobranças — automaticamente, sem perder contexto.",
    metric: "+35% em velocidade de pipeline",
  },
  {
    icon: RefreshCcw,
    role: "Customer Success & Ops",
    gain: "Churn não acontece por falta de follow-up. Com fluxos automáticos, seu CS age antes do problema aparecer.",
    metric: "−28% de churn em 60 dias",
  },
  {
    icon: Layers,
    role: "Growth & Implementação",
    gain: "Escale operações sem escalar headcount. Cada processo novo é um fluxo visual — não um ticket de TI.",
    metric: "3× mais projetos entregues por sprint",
  },
];

function ForWho() {
  return (
    <section className="relative z-10 max-w-7xl mx-auto px-5 md:px-10 py-20 md:py-28">
      {/* ══ SEÇÃO: PARA QUEM É ══ */}
      <div className="flex flex-col lg:flex-row gap-10 lg:gap-14 items-center">
        {/* Image */}
        <motion.div
          variants={fadeUp}
          custom={0}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="flex-1 w-full max-w-lg mx-auto lg:mx-0 order-2 lg:order-1"
        >
          <div
            className="relative rounded-3xl overflow-hidden border border-white/10"
            style={{ boxShadow: `0 0 50px ${accentTeal}15, 0 0 100px ${accentPurple}0F` }}
          >
            <Image
              src={PERSONA_IMG}
              alt="Times de RevOps, CS e Growth usando a Nexaflow para alinhar operações"
              width={760}
              height={420}
              className="w-full h-auto object-cover"
              unoptimized
            />
            <div
              className="absolute inset-x-0 bottom-0 h-16 pointer-events-none"
              style={{ background: "linear-gradient(to top, #050505, transparent)" }}
            />
          </div>
        </motion.div>

        {/* Content */}
        <div className="flex flex-col gap-6 flex-1 order-1 lg:order-2">
          <motion.div
            variants={fadeUp}
            custom={0}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
          >
            <p className="text-[10px] uppercase tracking-[0.22em] font-semibold text-violet-400 mb-3">
              Para quem é
            </p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-[-0.02em] leading-tight mb-4">
              Feito para times onde{" "}
              <span
                style={{
                  background: `linear-gradient(90deg, ${accentPurple}, ${accentTeal})`,
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                CRM e Ops precisam falar a mesma língua.
              </span>
            </h2>
            <p className="text-slate-400 text-sm leading-relaxed">
              Se o seu time vive apagando incêndio entre sistemas, a Nexaflow é
              para você.
            </p>
          </motion.div>

          <div className="flex flex-col gap-4">
            {personas.map(({ icon: PersonaIcon, role, gain, metric }, i) => (
              <motion.div
                key={role}
                variants={fadeUp}
                custom={i + 1}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
                whileHover={{
                  x: 6,
                  boxShadow: `0 8px 28px rgba(138,43,226,0.2)`,
                  transition: { type: "spring", stiffness: 300, damping: 22 },
                }}
                className={`${glassCard} p-5 flex gap-4 items-start cursor-default`}
              >
                <div
                  className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0 mt-0.5"
                  style={{
                    background: `linear-gradient(135deg, ${accentPurple}33, ${accentTeal}22)`,
                    border: `1px solid ${accentPurple}44`,
                  }}
                >
                  <PersonaIcon size={15} className="text-cyan-400" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between gap-3 mb-1 flex-wrap">
                    <p className="text-sm font-semibold text-white">{role}</p>
                    <span
                      className="text-[10px] font-semibold px-2 py-0.5 rounded-full"
                      style={{
                        background: `${accentTeal}14`,
                        border: `1px solid ${accentTeal}30`,
                        color: accentTeal,
                      }}
                    >
                      {metric}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed">{gain}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── PAGE ─────────────────────────────────────────────────────────────────────
export default function NexaflowPage() {
  return (
    <main
      className="min-h-screen text-white antialiased overflow-x-hidden"
      style={{ backgroundColor: "#050505" }}
    >
      {/* Ambient Gradient Background */}
      <div
        className="fixed inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 50% at 50% -20%, rgba(138,43,226,0.18) 0%, transparent 70%), radial-gradient(ellipse 60% 40% at 80% 80%, rgba(0,255,255,0.07) 0%, transparent 60%)",
        }}
      />

      {/* ══════════════════════════════════════════════════
          HERO — Dobra principal com headline, CTA e mockup
         ══════════════════════════════════════════════════ */}
      <section className="relative z-10 max-w-7xl mx-auto px-5 md:px-10 pt-20 pb-24 md:pt-28 md:pb-32">
        {/* Pill Badge */}
        <motion.div
          variants={fadeUp}
          custom={0}
          initial="hidden"
          animate="visible"
          className="flex justify-center md:justify-start mb-8"
        >
          <span
            className="inline-flex items-center gap-2 text-xs font-semibold px-4 py-1.5 rounded-full border"
            style={{
              borderColor: `${accentTeal}33`,
              background: `${accentTeal}0F`,
              color: accentTeal,
            }}
          >
            <Zap size={11} />
            <span className="uppercase tracking-[0.2em] text-[10px] font-bold">
              IA + Automação Low-Code · 2025
            </span>
          </span>
        </motion.div>

        <div className="flex flex-col md:flex-row md:items-center gap-12 md:gap-16">
          {/* Left: Copy */}
          <div className="flex-1 flex flex-col gap-6 text-center md:text-left">
            <motion.h1
              variants={fadeUp}
              custom={1}
              initial="hidden"
              animate="visible"
              className="text-[2.6rem] sm:text-5xl md:text-[3.75rem] font-bold leading-[1.06] tracking-[-0.02em]"
            >
              Chega de perder horas{" "}
              <span
                style={{
                  background: `linear-gradient(90deg, ${accentTeal}, ${accentPurple})`,
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                colando dado de CRM em planilha
              </span>{" "}
              na mão.
            </motion.h1>

            <motion.p
              variants={fadeUp}
              custom={2}
              initial="hidden"
              animate="visible"
              className="text-sm md:text-base text-slate-400 leading-relaxed max-w-xl mx-auto md:mx-0"
            >
              Seu time conecta CRM, Ops e Financeiro em minutos — sem dev
              interno, sem projeto de meses. A automação cuida do resto enquanto
              você foca em crescer.
            </motion.p>

            {/* CTA */}
            <motion.div
              variants={fadeUp}
              custom={3}
              initial="hidden"
              animate="visible"
              className="flex flex-col items-center md:items-start gap-3"
            >
              <CtaButton label="Ver minha operação rodando na Nexaflow" />
              <p className="text-[11px] text-slate-500 leading-snug">
                Teste com seus dados reais em menos de 5 min · Sem dev interno
              </p>
            </motion.div>

            {/* Micro Benefits */}
            <motion.ul
              variants={fadeUp}
              custom={4}
              initial="hidden"
              animate="visible"
              className="flex flex-col sm:flex-row flex-wrap gap-3 justify-center md:justify-start"
            >
              {["Sem cartão de crédito", "14 dias grátis", "Cancela com 1 clique"].map(
                (item) => (
                  <li key={item} className="flex items-center gap-2 text-xs text-slate-500">
                    <CheckCircle2 size={14} className="text-cyan-400 shrink-0" />
                    {item}
                  </li>
                )
              )}
            </motion.ul>
          </div>

          {/* Right: Hero Image + Mock Dashboard */}
          <motion.div
            variants={fadeIn}
            initial="hidden"
            animate="visible"
            className="flex-1 max-w-lg mx-auto md:mx-0 w-full flex flex-col gap-4"
          >
            {/* Hero product image */}
            <div
              className="relative rounded-3xl overflow-hidden border border-white/10 w-full"
              style={{ boxShadow: `0 0 48px ${accentPurple}25, 0 0 80px ${accentTeal}0A` }}
            >
              <Image
                src={HERO_IMG}
                alt="Dashboard da Nexaflow mostrando fluxos automáticos entre CRM, Ops e Financeiro"
                width={900}
                height={580}
                className="w-full h-auto object-cover"
                priority
                unoptimized
              />
              <div
                className="absolute inset-x-0 bottom-0 h-20 pointer-events-none"
                style={{ background: "linear-gradient(to top, #050505, transparent)" }}
              />
            </div>
            <MockDashboard />
          </motion.div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          PROBLEMA / SOLUÇÃO — Bento Grid com 3 cards
         ══════════════════════════════════════════════════ */}
      <section className="relative z-10 max-w-7xl mx-auto px-5 md:px-10 py-20 md:py-28">
        <motion.div
          variants={fadeUp}
          custom={0}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="text-center mb-14"
        >
          <p className="text-[10px] uppercase tracking-[0.22em] font-semibold text-violet-400 mb-3">
            Por que times perdem produtividade
          </p>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-[-0.02em] leading-tight mb-4">
            Seu time está{" "}
            <span
              style={{
                background: `linear-gradient(90deg, ${accentPurple}, ${accentTeal})`,
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              perdendo horas todo dia
            </span>{" "}
            em tarefas que deveriam ser automáticas.
          </h2>
          <p className="text-slate-400 text-sm md:text-base max-w-2xl mx-auto leading-relaxed">
            Um lead entra no CRM, mas vira tarefa no Ops só 3 dias depois — se
            alguém lembrar. Esses buracos custam negócios fechados e energia do
            seu time.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          <ProblemCard
            index={0}
            icon={Database}
            title="Dados que não conversam entre si"
            problem="Um lead fecha no CRM — mas o Financeiro descobre só na semana seguinte. Enquanto isso, seu time reconcilia planilhas à mão e erra nos números."
            solution="Conecte CRM, Ops e Financeiro em tempo real. O dado entra uma vez e flui para onde precisa ir."
          />
          <ProblemCard
            index={1}
            icon={GitBranch}
            title="Tarefas que seu time não deveria fazer"
            problem="Exportar relatório, colar no sheet, mandar pro gestor, corrigir o que ficou errado. Todo dia. Isso não é trabalho — é desperdício de gente boa."
            solution="Mapeie o fluxo no editor visual e deixe a automação cuidar das partes chatas. Seu time foca no que gera resultado."
          />
          <ProblemCard
            index={2}
            icon={Clock}
            title="Decisões lentas por falta de dado"
            problem="Quando o relatório fica pronto, a janela de decisão já fechou. Você gerencia o passado enquanto o mercado se move no presente."
            solution="Dashboards em tempo real, sem esperar o analista montar. Decida mais rápido com o que está acontecendo agora."
          />
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          COMO FUNCIONA — 3 passos + imagem do editor
         ══════════════════════════════════════════════════ */}
      <HowItWorks />

      {/* ══════════════════════════════════════════════════
          PROVA SOCIAL — Destaque de resultado + depoimento
         ══════════════════════════════════════════════════ */}
      <section className="relative z-10 max-w-7xl mx-auto px-5 md:px-10 py-20 md:py-28">
        {/* Big Stat */}
        <motion.div
          variants={fadeUp}
          custom={0}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="text-center mb-14"
        >
          <p className="text-[10px] uppercase tracking-[0.22em] font-semibold text-cyan-500 mb-5">
            Resultado real de clientes
          </p>
          <div className="flex items-center justify-center gap-3 mb-3">
            <TrendingUp size={28} className="text-cyan-400" />
            <span
              className="text-5xl md:text-7xl font-black tracking-tight"
              style={{
                background: `linear-gradient(90deg, ${accentTeal}, ${accentPurple})`,
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              +40%
            </span>
          </div>
          <h2 className="text-lg md:text-xl font-semibold text-slate-200 mb-3">
            de eficiência operacional em média
          </h2>
          <p className="text-slate-500 text-xs md:text-sm max-w-xl mx-auto leading-relaxed">
            Times que conectaram CRM, Ops e Financeiro na Nexaflow reportaram
            esse ganho em menos de 7 dias de uso — sem nenhuma linha de código.
          </p>
        </motion.div>

        {/* ── Testimonial Carousel ── */}
        <TestimonialCarousel />

        {/* Stats Row */}
        <motion.div
          variants={fadeUp}
          custom={2}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-5 mt-10 max-w-2xl mx-auto"
        >
          {[
            { icon: Users, value: "500+", label: "Equipes ativas" },
            { icon: BarChart3, value: "12M+", label: "Processos/mês" },
            { icon: Zap, value: "< 5 min", label: "Tempo de setup" },
          ].map((stat) => (
            <motion.div
              key={stat.label}
              whileHover={{ y: -4, boxShadow: `0 8px 24px rgba(138,43,226,0.2)` }}
              transition={{ type: "spring", stiffness: 300, damping: 22 }}
              className={`${glassCard} p-5 flex flex-col items-center gap-2 text-center cursor-default`}
            >
              <stat.icon size={20} className="text-violet-400" />
              <span className="text-2xl font-extrabold text-white">{stat.value}</span>
              <span className="text-xs text-white/45">{stat.label}</span>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* ══════════════════════════════════════════════════
          PARA QUEM É — Personas + imagem de contexto
         ══════════════════════════════════════════════════ */}
      <ForWho />

      {/* ══════════════════════════════════════════════════
          CTA FINAL — Seção de fechamento e rodapé
         ══════════════════════════════════════════════════ */}
      <section className="relative z-10 max-w-7xl mx-auto px-5 md:px-10 py-20 md:py-28">
        <motion.div
          variants={fadeUp}
          custom={0}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className={`${glassCard} p-10 md:p-16 text-center relative overflow-hidden`}
          style={{
            boxShadow: `0 0 80px ${accentPurple}25, 0 0 160px ${accentTeal}08`,
          }}
        >
          {/* Background Glow */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: `radial-gradient(ellipse 70% 60% at 50% 100%, ${accentPurple}20 0%, transparent 70%)`,
            }}
          />

          <div className="relative z-10 flex flex-col items-center gap-6">
            <p className="text-[10px] uppercase tracking-[0.22em] font-semibold text-violet-400">
              Pronto para começar
            </p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-[-0.02em] leading-tight">
              Seu time merece parar de{" "}
              <span
                style={{
                  background: `linear-gradient(90deg, ${accentTeal}, ${accentPurple})`,
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                fazer no braço o que a máquina faz melhor.
              </span>
            </h2>

            <p className="text-slate-400 text-sm max-w-md leading-relaxed">
              Conecte seus sistemas, defina os fluxos no editor visual e veja
              a operação rodar — sem projeto de meses, sem dev interno, sem
              contrato longo.
            </p>

            <CtaButton label="Ver minha operação rodando na Nexaflow" size="lg" />

            <p className="text-xs font-semibold text-slate-300">
              14 dias grátis · Risco zero · Sem precisar de dev
            </p>

            <p className="text-[11px] text-slate-600 -mt-2">
              Sem cartão de crédito &nbsp;•&nbsp; Cancela em 1 clique &nbsp;•&nbsp; Suporte incluso
            </p>
          </div>
        </motion.div>

        {/* Footer */}
        <div className="mt-16 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/30">
          <span>© 2025 Nexaflow.io · Todos os direitos reservados.</span>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-white/60 transition-colors duration-200">
              Política de Privacidade
            </a>
            <a href="#" className="hover:text-white/60 transition-colors duration-200">
              Termos de Uso
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
