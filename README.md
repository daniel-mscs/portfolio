<div align="center">

<img src="public/og-image.png" alt="Daniel Alves — Desenvolvedor Web" width="100%" />

# daniel<span>.dev</span>

**Portfólio pessoal de Daniel Alves** — técnico de enfermagem e estudante de Engenharia de Software,
criando sistemas para negócios locais e ferramentas para a área da saúde.

[![Site](https://img.shields.io/badge/site-daniel--alvesdev.com.br-6ee7b7?style=for-the-badge&logo=vercel&logoColor=black)](https://daniel-alvesdev.com.br)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-daniel--mscs-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/daniel-mscs/)
[![GitHub](https://img.shields.io/badge/GitHub-daniel--mscs-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/daniel-mscs)

![React](https://img.shields.io/badge/React_18-20232A?style=flat-square&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite_5-646CFF?style=flat-square&logo=vite&logoColor=white)
![CSS Modules](https://img.shields.io/badge/CSS_Modules-1572B6?style=flat-square&logo=css3&logoColor=white)
![Vercel](https://img.shields.io/badge/Deploy-Vercel-000000?style=flat-square&logo=vercel&logoColor=white)

</div>

---

## 👋 Sobre

Sou técnico de enfermagem e estudante de **Engenharia de Software (2025–2029)**.
A rotina no hospital me ensinou a trabalhar sob pressão, a ter atenção aos detalhes e a entender o problema de quem está do outro lado,
e é isso que levo para o código.

Hoje meu foco é **back-end com Java e Spring Boot**, e busco uma vaga de **estágio ou júnior**.

## ✨ O que tem no site

| Seção | Destaque |
| --- | --- |
| **00 · Hero** | Terminal estilo Windows com comandos sendo digitados em loop |
| **01 · Projetos** | Case em destaque, números, filtros por área e cartões que abrem os detalhes |
| **02 · Habilidades** | Front-end, Back-end, Dados e Ferramentas |
| **03 · Sobre** | Crachá que balança, com dados de contato |
| **04 · Trajetória** | Linha do tempo de experiência e formação |
| **05 · Contato** | Chamada para conversar, currículo e links |

**Detalhes de interação**

- Céu estrelado em canvas, com parallax no scroll
- Seções reveladas no scroll, com entradas pelos lados e em sequência
- Brilho que segue o mouse e explosão de partículas e símbolos de código no clique
- Barra e contador de progresso de leitura
- Logo com extensão digitando (`.dev` → `.html` → `.css` → `.js` → `.java`)
- Respeita `prefers-reduced-motion` e tem layout próprio para celular

## 🗂️ Projetos em destaque

| Projeto | O que resolve | Stack | Status |
| --- | --- | --- | --- |
| [**Rezenha Barbearia**](https://barbeariarezenha.com.br) | Agendamento online, painel de gestão e lembretes automáticos no WhatsApp | React · Supabase · WhatsApp API | 🟢 em uso pelo cliente |
| [**Nukze**](https://nukze.com.br) | Site sob medida, agendamento online e lembretes no WhatsApp para pequenos negócios | React · Supabase · Cloudflare | 🟢 no ar |
| [**DayForge**](https://dayforge-web.vercel.app) | Treino, cardio, rotina e sono num app só, com avatar RPG | React · Supabase · Capacitor | 🟢 no ar · Android |
| [**Aferi**](https://aferi-saude.vercel.app) | Registro de pressão, glicemia e peso, com PDF para levar ao médico | React · Firebase · PWA | 🟢 no ar |
| [**TurnoZen**](https://github.com/daniel-mscs/turnozen) | Escala de plantões para quem tem mais de um emprego | React · Supabase · Capacitor | ⚪ desativado |
| [**CadastroDeNinjas**](https://github.com/daniel-mscs/CadastroDeNinjas) | API REST em camadas para estudo de back-end | Java · Spring Boot · JPA · Flyway | 🟠 em andamento |

> A lista completa, com o problema, o público e a stack de cada um, está no [site](https://daniel-alvesdev.com.br/#projetos).

## 🚀 Rodando localmente

```bash
git clone https://github.com/daniel-mscs/portfolio.git
cd portfolio
npm install
npm run dev
```

Build de produção:

```bash
npm run build
npm run preview
```

## 📁 Estrutura

```
src/
├── components/
│   ├── Navbar.jsx        # menu com seção ativa + logo digitando
│   ├── Hero.jsx          # apresentação + terminal
│   ├── About.jsx         # sobre + crachá + componente Terminal
│   ├── Stack.jsx         # habilidades em grupos
│   ├── Projects.jsx      # destaque, filtros, grade e detalhes
│   ├── SectionHead.jsx   # título padrão das seções
│   ├── Starfield.jsx     # fundo estrelado
│   ├── Timeline.jsx      # experiência e formação
│   ├── Contact.jsx       # cartões de contato
│   ├── Footer.jsx
│   ├── CursorFX.jsx      # brilho e partículas do cursor
│   └── ScrollProgress.jsx
├── data/
│   └── projects.js       # lista de projetos: edite aqui
├── hooks/
│   └── useScrollReveal.js
├── assets/               # prints dos projetos
└── index.css             # variáveis, reveal e animações globais
```

## 📬 Contato

- **E-mail:** daniel.mth1996@gmail.com
- **LinkedIn:** [in/daniel-mscs](https://www.linkedin.com/in/daniel-mscs/)
- **Local:** Santa Maria, RS · aberto a remoto

---

<div align="center">
  <sub>Feito com React, café ☕ e alguns plantões no meio.</sub>
</div>