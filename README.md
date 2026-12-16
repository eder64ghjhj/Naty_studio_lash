# ✨ Naty Studio Lash — Landing Page

![Status](https://img.shields.io/badge/Status-Conclu%C3%ADdo-DA9F93?style=for-the-badge)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

Landing page comercial desenvolvida sob medida para o **Naty Studio Lash**, com foco em conversão direta de clientes pelo WhatsApp, apresentação visual de portfólio e consulta rápida de valores de procedimentos e manutenções.

🔗 **Acesse o projeto online:** [https://eder64ghjhj.github.io/Naty_studio_lash/](https://eder64ghjhj.github.io/Naty_studio_lash/)

---

## 🎯 Objetivo do Projeto

Criar uma página leve, responsiva e de carregamento rápido (sem dependências de frameworks pesados) que funciona como cartão de visitas digital e funil de agendamento para um estúdio de extensão de cílios, resolvendo as principais dúvidas das clientes antes mesmo do primeiro contato.

---

## 🚀 Funcionalidades Implementadas

- **Identidade Visual Sob Medida:** Paleta construída a partir do tom rosê terroso (`#DA9F93`) combinado com superfícies em off-white quente (`#FCF8F7`) e tipografia editorial (*Cormorant Garamond* + *Plus Jakarta Sans*).
- **Galeria Interativa de Trabalhos (Lightbox):** Grade com 6 registros dos principais estilos (*Volume Brasileiro*, *Brasileiro Marrom*, *Volume Egípcio*, *Volume Luxo*, *Volume 6D* e *Mapping Personalizado*), permitindo ampliar cada foto com descrição e botão direto para agendar aquele estilo.
- **Tabela de Preços Dinâmica por Abas:** Filtro em JavaScript puro que alterna instantaneamente entre **Primeira Aplicação** e **Manutenção** sem recarregar a página.
- **Integração Inteligente com WhatsApp (`wa.me`):** Cada botão dispara uma mensagem pré-formatada via `encodeURIComponent` informando exatamente qual procedimento ou manutenção a cliente escolheu.
- **Animações e Responsividade:** Menu mobile adaptável, barra de navegação com efeito *backdrop-filter* e animações suaves de entrada baseadas na API nativa `IntersectionObserver`.

---

## 🛠️ Tecnologias Utilizadas

- **HTML5 Semântico:** Estruturação otimizada para acessibilidade e SEO local.
- **CSS3 Moderno:** Variáveis CSS (`:root`), CSS Grid, Flexbox, `aspect-ratio` e media queries para adaptação em desktop, tablet e smartphone.
- **JavaScript (ES6+):** Manipulação do DOM, gerenciamento de estado das abas de preços, controle do modal Lightbox, geração dinâmica de links do WhatsApp e `IntersectionObserver`.

---

## 📁 Estrutura de Arquivos

    Naty_studio_lash/
    ├── index.html      # Estrutura semântica da landing page e modal lightbox
    ├── style.css       # Estilização, paleta #DA9F93, grid responsivo e animações
    ├── script.js       # Interações (abas, modal, scroll reveal e disparo WhatsApp)
    ├── hero.webp       # Imagem principal otimizada em formato WebP
    └── README.md       # Documentação do projeto

---

## ⚙️ Como Executar Localmente

1. Clone o repositório:

    git clone https://github.com/eder64ghjhj/Naty_studio_lash.git

2. Acesse a pasta do projeto:

    cd Naty_studio_lash

3. Abra o arquivo `index.html` diretamente no navegador (ou utilize a extensão **Live Server** no VS Code).

---

## 👨‍💻 Autor

Desenvolvido por **Eder Daniel**  
[![GitHub](https://img.shields.io/badge/GitHub-181717?style=flat-square&logo=github&logoColor=white)](https://github.com/eder64ghjhj)
