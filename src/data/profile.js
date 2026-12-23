import { FaReact, FaJava, FaGitAlt, FaHtml5, FaCss3Alt, FaDatabase, FaHospital } from 'react-icons/fa'
import {
  SiVite, SiSupabase, SiSpringboot, SiJavascript, SiVercel, SiTypescript,
  SiTailwindcss, SiNodedotjs, SiFirebase, SiFlyway, SiGithub, SiCapacitor,
  SiCloudinary, SiPostman,
} from 'react-icons/si'


export const WHATSAPP = 'https://wa.me/5555991975065?text=Olá%20Daniel,%20vim%20pelo%20seu%20portfólio!'

export const SKILLS = [
  {
    title: 'Front-end',
    items: [
      { name: 'React', icon: FaReact, color: '#61DAFB' },
      { name: 'Vite', icon: SiVite, color: '#A78BFA' },
      { name: 'JavaScript', icon: SiJavascript, color: '#F7DF1E' },
      { name: 'TypeScript', icon: SiTypescript, color: '#3178C6' },
      { name: 'HTML', icon: FaHtml5, color: '#E34F26' },
      { name: 'CSS', icon: FaCss3Alt, color: '#1572B6' },
      { name: 'Tailwind', icon: SiTailwindcss, color: '#38BDF8' },
    ],
  },
  {
    title: 'Back-end',
    items: [
      { name: 'Java', icon: FaJava, color: '#F89820' },
      { name: 'Spring Boot', icon: SiSpringboot, color: '#6DB33F' },
      { name: 'Node.js', icon: SiNodedotjs, color: '#5FA04E' },
      { name: 'APIs REST', icon: SiPostman, color: '#FF6C37' },
    ],
  },
  {
    title: 'Dados',
    items: [
      { name: 'SQL', icon: FaDatabase, color: '#F29111' },
      { name: 'Supabase', icon: SiSupabase, color: '#3ECF8E' },
      { name: 'Firebase', icon: SiFirebase, color: '#FFCA28' },
      { name: 'JPA / H2', icon: FaDatabase, color: '#9CA3AF' },
      { name: 'Flyway', icon: SiFlyway, color: '#CC0200' },
    ],
  },
  {
    title: 'Ferramentas',
    items: [
      { name: 'ERP MV · SOUL / PEP', icon: FaHospital, color: '#6ee7b7' },
      { name: 'Git', icon: FaGitAlt, color: '#F05032' },
      { name: 'GitHub', icon: SiGithub, color: '#FFFFFF' },
      { name: 'Vercel', icon: SiVercel, color: '#FFFFFF' },
      { name: 'Capacitor', icon: SiCapacitor, color: '#53B9FF' },
      { name: 'Cloudinary', icon: SiCloudinary, color: '#3448C5' },
    ],
  },
]

export const WORK = [
  {
    date: 'Set 2026 — Atual',
    role: 'Desenvolvedor Web Freelancer',
    place: 'Autônomo · Santa Maria, RS',
    bullets: [
      'Sistema de agendamento e gestão da Rezenha Barbearia, em uso pelo cliente',
      'Landing pages e propostas para negócios locais',
      'Nukze, SaaS de site e agendamento multiempresa',
    ],
  },
  {
    date: 'Ago 2018 — Atual',
    role: 'Técnico de Enfermagem',
    place: 'Complexo Hospitalar Astrogildo de Azevedo · Santa Maria, RS',
    bullets: [
      'Uso diário do ERP MV PEP: prontuário eletrônico, prescrições e evolução',
      'Farmácia hospitalar com o módulo MV SOUL: estoque e dispensação',
      'Suporte a novos colaboradores no uso dos sistemas',
      'Promovido internamente após concluir o curso técnico',
      'Vivência que inspirou o TurnoZen e o Aferi',
    ],
  },
]

export const EDU = [
  {
    date: 'Out 2025 — 2029',
    role: 'Engenharia de Software',
    place: 'UNOPAR',
    status: 'cursando',
  },
  {
    date: '2026',
    role: 'Imersão IA em Engenharia de Software',
    place: 'Alura',
    status: 'concluído',
  },
]
