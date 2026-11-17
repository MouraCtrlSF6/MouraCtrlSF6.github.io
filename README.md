# Portfólio de Lucas Moura da Silva

<img src="public/logo.svg" alt="Monograma LM de Lucas Moura" width="240">

Site pessoal com currículo interativo e links para projetos e contatos.

## 🎯 Por que existe

Reúne minha trajetória profissional e meus projetos em um só lugar para facilitar a consulta e o contato.

## 📖 O que disponibiliza

- Currículo em formato de livro, com navegação, zoom e download do PDF original.
- Links para o repositório e a demonstração do Órbita Matemática.
- Contato por e-mail, LinkedIn e Instagram.

## 🛠️ Tecnologias

Versões registradas no `package-lock.json`.

| Tecnologia | Versão |
| --- | --- |
| React e React DOM | 19.3.1 |
| TypeScript | 5.9.3 |
| Vite | 7.3.8 |
| Tailwind CSS | 4.3.5 |
| React-PDF e PDF.js | 10.5.0 e 5.4.296 |
| react-pageflip e react-zoom-pan-pinch | 2.0.3 e 4.2.0 |
| Radix UI Icons | 1.3.2 |

## ⚙️ Configuração

- Use Node.js 20.19+ na linha 20.x ou 22.12+.
- Para atualizar o currículo, substitua [docs/Resume.pdf](docs/Resume.pdf) mantendo o caminho.
- Para publicar no GitHub Pages, use o conteúdo de `dist/` gerado pelo build. O Vite usa caminhos relativos definidos em `vite.config.ts`.

## 💻 Comandos

| Comando | Ação |
| --- | --- |
| `npm ci` | Instala as dependências do lockfile. |
| `npm run dev` | Inicia o servidor de desenvolvimento. |
| `npm run build` | Verifica o TypeScript e gera `dist/`. |
| `npm run preview` | Serve o build localmente. |
