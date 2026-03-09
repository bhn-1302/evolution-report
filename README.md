# FitLeads Evolution Report

O **FitLeads Evolution Report** é uma ferramenta web que permite que personal trainers e profissionais de fitness gerem **relatórios de evolução física de seus alunos** de forma rápida e visual.

A aplicação gera um relatório com dados do aluno, evolução de peso, gráfico de progresso e observações do treinador, podendo ser exportado em **PDF** para envio ao aluno.

Este projeto foi desenvolvido como uma aplicação **100% front-end**, focada em simplicidade, utilidade real e boa experiência de uso.

---

📸 Preview da aplicação

## Formulário preenchendo dados

<img src="./src/assets/Screenshots/img1.png" alt="Preenchimento dos Dados">

## Relatório gerado

<img src="./src/assets/Screenshots/img2.png" alt="Relatório">

## Gráfico de evolução

<img src="./src/assets/Screenshots/img3.png" alt="Gráfico de Evolução">

--- 

# 🚀 Funcionalidades

* Geração de relatório de evolução do aluno
* Cálculo automático da evolução de peso
* Animação dos números para melhor visualização
* Gráfico de evolução do peso
* Campo de observações do treinador
* Controle de semana de acompanhamento
* Exportação do relatório em PDF
* Layout responsivo (funciona bem no celular)

---

# 🛠 Tecnologias utilizadas

Este projeto foi desenvolvido utilizando:

* React
* Vite
* TypeScript
* Styled Components
* Chart.js
* react-chartjs-2
* react-countup
* html2canvas
* jsPDF

---

# 📄 O relatório gerado inclui

* Logo da marca
* Data do relatório
* Semana de acompanhamento
* Informações do aluno
* Peso inicial e peso atual
* Evolução do peso
* Gráfico de evolução
* Observações do treinador

---

# ⚙️ Executando o projeto localmente

```bash
npm install
npm run dev
```

Depois abra no navegador:

http://localhost:5173

---

# 📁 Estrutura do projeto

```
src
│
├ components
│   ├ Form
│   │   EvolutionForm.tsx
│   │   FormStyles.ts
│   │
│   ├ Report
│   │   ReportPreview.tsx
│   │   ReportStyles.ts
│   │
│   └ Chart
│       EvolutionChart.tsx
│
├ styles
│   GlobalStyles.ts
│
├ types
│   Student.ts
│
├ utils
│   calculateEvolution.ts
│
├ App.tsx
└ main.tsx
```

---

# 🎯 Objetivo do projeto

Este projeto foi desenvolvido com o objetivo de praticar desenvolvimento front-end criando **uma ferramenta simples e útil para profissionais de fitness**, permitindo gerar relatórios rápidos de evolução para alunos.

---

# 👨‍💻 Autor

Projeto desenvolvido por **FitLeads Studio (Brenno Henrique do Nascimento)**.

