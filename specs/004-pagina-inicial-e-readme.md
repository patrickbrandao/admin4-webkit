# 004 — Página inicial e README

**A página inicial da demonstração e o `README.md` explicam o projeto com o mesmo conteúdo. Mudou
um, mude o outro.**

| Assunto | Página inicial (`index.php`, `$mode=='home'`) | `README.md` |
|---|---|---|
| O que é e para que serve | topo e "O que é" | abertura |
| Exemplo mínimo com `wide()` | bloco com o botão Executar | primeiro bloco de código |
| Como ver e como usar | "Como começar" | "Ver a demonstração" e "Usar no seu projeto" |
| Baixar | seção "Baixar", só no container ([005](005-container-webkit-bundle.md)) | tabela de pacotes da release |
| Componentes | cartões gerados pelo catálogo | tabela escrita à mão |
| Licença e créditos | última seção | última seção |

- A página inicial conta componentes e exemplos sozinha. O README não cita números, para não vencer.
- Componente novo aparece na página inicial pelo `_widget.php`; acrescente-o à tabela do README.
- O estilo fica em `samples/_shared/page.css` (classes `hero`, `about` e `cat`).
- O endereço do repositório está em `SAMPLES_REPOSITORY`, em `samples/_lib.php`.
- Só escreva o que funciona num clone limpo: comandos e caminhos citados devem ser testados.
- A lista completa de créditos fica no `CREDITS.md`; as duas páginas resumem e apontam para ele.
