# Virtual Card Moz — Página de Vendas e Brochura Comercial

Plataforma de marketing digital do curso **Virtual Card Moz — Curso Prático de Criação, Recargas e Transferências** (Tutora Moçambique).

## Como fazer Deploy no GitHub e Vercel

### 1. Criar um Repositório no GitHub
1. Vai a [github.com/new](https://github.com/new) e cria um novo repositório (ex: `virtual-card-moz`).
2. No teu terminal local, inicializa o git e envia o código:
   ```bash
   git init
   git add .
   git commit -m "feat: Virtual Card Moz sales page & A4 brochure"
   git branch -M main
   git remote add origin https://github.com/TEU_UTILIZADOR/virtual-card-moz.git
   git push -u origin main
   ```

### 2. Importar na Vercel
1. Vai a [vercel.com/new](https://vercel.com/new).
2. Seleciona o repositório `virtual-card-moz` do GitHub.
3. A Vercel deteta automaticamente que é um projeto Vite.
4. Clica em **Deploy**. A aplicação estará online em segundos!
