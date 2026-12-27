# MELHORIA: bibliotecas duplicadas do core, uma delas com assinatura incompativel

**Severidade:** MEDIA-ALTA
**Modulo:** `admin4-webkit`
**Arquivos:** `core/webkit/http.php`, `core/webkit/phpb.php`, `core/webkit/ujson.php`

## Descricao

Tres arquivos do webkit tem o mesmo nome de bibliotecas do
`admin4-core/core/common/`. A comparacao mostra tres situacoes distintas:

| Arquivo | Situacao |
|---|---|
| `http.php` | copia praticamente literal (so difere em linhas em branco) |
| `ujson.php` | copia que divergiu e ficou incorreta ([[001-ujson-encode-gera-json-invalido]]) |
| `phpb.php` | arquivo **completamente diferente**, com o mesmo nome |

## Problema 1 — `abort()` com argumentos trocados

O caso mais perigoso. As duas versoes de `phpb.php` definem `abort()`, com
assinaturas **incompativeis e na ordem inversa**:

```php
// admin4-core/core/common/shell.php
function abort($err, $errno=100){ ... }        // (mensagem, codigo)

// admin4-webkit/core/webkit/phpb.php
function abort($_errno=0, $_error=''){ ... }   // (codigo, mensagem)
```

Consequencias:

1. Se os dois arquivos forem carregados na mesma requisicao, o PHP aborta com
   `Fatal error: Cannot redeclare abort()`.
2. Se apenas um for carregado, toda chamada escrita para a outra convencao passa
   os argumentos trocados — a mensagem vira codigo de saida e o codigo vira
   mensagem. Nao ha erro; o comportamento simplesmente fica errado.

O mesmo risco de redeclaracao vale para as dezenas de funcoes de `http.php`
(`request()`, `post()`, `server()`, `cookie()`, ...), duplicadas de forma
literal.

## Problema 2 — defeitos duplicados

Os defeitos catalogados na versao do core existem identicos na copia do webkit:

- `get()` que nunca le a query-string — `admin4-core/tasks/009-*`
- `remember()` que usa `$vname` inexistente (linha 305) — `admin4-core/tasks/010-*`
- `remote_addr()` que aceita `X-Forwarded-For` forjado — `admin4-core/tasks/011-*`

Corrigir so um dos lados deixa o outro quebrado, e a proxima pessoa nao tem como
saber que existem duas copias.

## Problema 3 — `env()` ausente

A versao do webkit de `phpb.php` **nao tem** a funcao `env()`, presente na do
core. Como o `AGENTS.md` estabelece que "variaveis de ambiente tem PRIORIDADE
sobre arquivos .conf", codigo do webkit que dependa dessa regra nao tem como
cumpri-la.

## Sugestao de correcao

1. Eliminar `core/webkit/http.php` e passar a incluir
   `/admin/core/common/http.php`. Nao ha diferenca funcional que justifique a
   copia.
2. Renomear `core/webkit/phpb.php` para algo que descreva o que ele realmente e
   (ex.: `buildtools.php`) — nao e uma versao do `phpb.php`, e outro arquivo. E
   renomear `abort()` para `webkit_abort()`, encerrando o conflito.
3. Corrigir `core/webkit/ujson.php` e, em seguida, avaliar unifica-lo com o do
   core.
4. Proteger as definicoes com `if(!function_exists(...))` enquanto a
   unificacao nao acontece — nao resolve a divergencia de assinatura, mas evita
   o erro fatal de redeclaracao.
5. O modulo tem `AGENTS.md`: registrar la quais bibliotecas sao proprias e quais
   vem do core.

---

## Andamento (2026-08-18)

Item 3 da sugestao (**corrigir `ujson.php` e avaliar unifica-lo com o do core**)
foi feito: `core/webkit/ujson.php` e agora copia literal de
`admin4-core/core/common/ujson.php` — ver
[[001-ujson-encode-gera-json-invalido]]. A divergencia acabou, mas a duplicacao
continua: sao dois arquivos identicos, nao um so.

Continuam pendentes:

- item 1 — eliminar `core/webkit/http.php` em favor do `/admin/core/common/http.php`;
- item 2 — renomear `core/webkit/phpb.php` e o `abort()` conflitante;
- item 4 — reativar as guardas `if(!function_exists(...))`;
- item 5 — registrar no `AGENTS.md` o que e proprio e o que vem do core
  (feito apenas para o `ujson.php`).
