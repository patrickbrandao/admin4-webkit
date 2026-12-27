# Correções aplicadas em `core/js/81-stdlib.js` — registro de alterações

Registro completo da sessão de trabalho de **14/08/2026**, feita a partir dos relatórios de
defeito em [`tasks/`](../tasks/). Documento destinado a leitura futura e rastreio: este
diretório **não é um repositório git**, não há histórico nem `diff` a consultar.

- **Especificação**: os 48 arquivos `tasks/bug-NN-*.md` (diagnóstico, causa, diff proposto,
  riscos e seção "Como validar" de cada defeito) e o índice `tasks/00-INDEX.md`.
- **Fora de escopo**: `tasks/obs-49-observacoes-menores.md` (24 itens sem patch individual) —
  o pedido foi explicitamente "arquivos com prefixo `bug`".
- **Resultado**: `81-stdlib.js` passou de **2.218 para 4.649 linhas**.

---

## 1. Convenções adotadas

Duas regras valem para **todas** as correções, e devem valer para as próximas:

### 1.1 Comentário `ANTES:` / `AGORA:` na função alterada

Cada função corrigida recebeu, imediatamente acima da definição, um bloco descrevendo o
comportamento anterior, o novo, e — quando havia — o que **não** foi alterado de propósito.
O bloco começa com a etiqueta do relatório de origem, para achar o diagnóstico completo:

```js
	// [BUG-14] toint()
	// ANTES: number e string caiam no mesmo parseInt(). parseInt opera sobre
	//        TEXTO: ... toint(0.00000005) devolvia 5 ...
	// AGORA: number e truncado direto (floor para positivo, ceil para negativo ...)
	// Comportamento antigo preservado em stdlib.toint_legacy().
	toint: function(_mixed_var){ ... },
```

### 1.2 Versão original preservada com sufixo `_legacy`

`sdk.js` é carregado por dezenas de módulos Admin4 fora deste repositório e não há teste
automatizado. O `_legacy` é o mecanismo de reversão pontual: se uma correção quebrar um
módulo em produção, aquele ponto de chamada troca `stdlib.x(...)` por `stdlib.x_legacy(...)`
sem reverter o arquivo inteiro.

Cada `_legacy` traz um cabeçalho com um `ATENCAO:` lembrando **por que** ela é a versão
defeituosa:

```js
	// versao original de toint() - ver BUG-14.
	// Mantida para redirecionamento em caso de regressao.
	// ATENCAO: toint_legacy(0.00000005) = 5 e toint_legacy(1e21) = 1.
	toint_legacy: function(_mixed_var){ ... },
```

**Regra da cadeia legada:** quando uma `_legacy` dependia de outra função que também foi
corrigida, ela chama a `_legacy` correspondente — para reproduzir o comportamento antigo por
inteiro, e não uma mistura de antigo com novo. Exemplos aplicados:

| Função legada | Chama |
|---|---|
| `objjoin_legacy` | `unlink_legacy`, `tobool_legacy`, `objjoin_legacy` (recursão) |
| `unlink_legacy` | `objcopy_legacy` |
| `is_float_legacy` | `trim_legacy`, `eregi_legacy` |
| `size_format_legacy` | `toint_legacy`, `trim_legacy` |
| `style_legacy`, `mkstyle_legacy` | `parse_style_size_legacy`, `nothing_legacy`, `toint_legacy` |
| `perc_legacy`, `int_num_interval_legacy`, `get_px_size_legacy`, `setdomsize_legacy`, `getdommetrics_legacy`, `space_divisor_legacy` | `toint_legacy` |
| `debug_legacy`, `logit_legacy` | `time_legacy` |
| `appendChild_legacy` | `objjoin_legacy` |
| `htmlentities_legacy`, `debugobj_legacy`, `objcopy_legacy` | elas mesmas (recursão legada) |
| `eval_script_legacy` | `nothing_legacy` |

Estruturas de estado seguem a mesma regra: `str2number_legacy` usa o cache próprio
`str2numdb_legacy: {__count: 0}`, separado do `str2numdb` novo, para que as duas numerações
não interfiram uma na outra.

### 1.3 Quando **não** existe `_legacy`

Só quando a função não mudou de comportamento:

| Função | Motivo |
|---|---|
| `instr()` | BUG-19 é aditivo: a função ficou como está (quebraria 4 chamadores + módulos externos) e ganhou `strfind()` ao lado |
| `is_numeric()` | BUG-39 é aditivo: `importxid()` depende do comportamento restrito; ganhou `is_number()` ao lado |
| `getversion()` | BUG-43 só acrescentou comentário; a correção real é no `make.sh` |
| `empty()` | BUG-48 só acrescentou comentário explicando a diferença para `nothing()` |
| `N = stdlib = {}` | BUG-42 não é função — é a declaração do container |

---

## 2. Arquivos alterados

| Arquivo | Correções |
|---|---|
| [`wwwroot/webkit/core/js/81-stdlib.js`](../wwwroot/webkit/core/js/81-stdlib.js) | as 48 correções, 54 funções `_legacy` + `str2numdb_legacy`, 4 funções novas |
| [`make.sh`](../make.sh) | passo **6b**: substituição de `V_003_SDK_VERSION` (BUG-43 parte 2) |
| [`wwwroot/webkit/widgets/jprogress/js/04-jprogress_obj.js`](../wwwroot/webkit/widgets/jprogress/js/04-jprogress_obj.js) | linha 174: `is_float()` → `is_number()` (BUG-13 / BUG-39) |

### 2.1 `make.sh` — passo 6b

Inserido **depois** da concatenação final (passo 6, quando `sdk-core.js` e `sdk.js` já
existem) e **antes** da geração dos pacotes:

```sh
    SDK_VERSION="$(date -u '+%Y%m%d.%H%M')";
    for verfile in "$TMPDIR/web/js/sdk-core.js" "$TMPDIR/web/js/sdk.js"; do
        [ -f "$verfile" ] || continue;
        sed -i "s/V_003_SDK_VERSION/${SDK_VERSION}/g" "$verfile" || \
            _abort "Falha ao gravar a versao em $verfile" 22;
    done
```

Só toca em `$TMPDIR`. O pacote `sdk-src.*` é gerado a partir de `$PRJDIR` (os fontes), onde o
marcador **precisa** continuar literal — e continua. Em desenvolvimento (`sdk_load`),
`stdlib.getversion()` devolvendo `"V_003_SDK_VERSION"` passa a significar "rodando a partir
do fonte".

**Não testado**: o `make.sh` exige `root`, `/run/`, `/wwwroot/sdk/htdocs/` e as ferramentas do
servidor de compilação. Aqui só foi conferida a sintaxe (`sh -n make.sh`).

### 2.2 `jprogress` — validação do intervalo

```js
// antes: if(!stdlib.is_float(_pgr.interval)||_pgr.interval==0) _pgr.interval = 1;
if(!stdlib.is_number(_pgr.interval) || _pgr.interval <= 0) _pgr.interval = 1;
```

`is_float()` exige `digito(s).digito(s)` — um inteiro **não passa**. Então
`{loadmethod:'function', interval:5}` era silenciosamente reduzido para 1 segundo e o widget
consultava 5x mais que o pedido; só intervalos fracionários sobreviviam. O relatório BUG-13
registra o caso e manda tratá-lo junto com o BUG-39, que criou a `is_number()`.

---

## 3. Índice das 48 correções

| # | Função(ões) | Defeito corrigido | Versão preservada |
|---|---|---|---|
| 01 | `str_replace()` | Laço infinito quando a substituição contém o texto procurado, ou o texto procurado é `''` → `split()/join()` | `str_replace_legacy` |
| 02 | `rtrim()` `ltrim()` `trim()` | Laço infinito com token vazio; `TypeError` com entrada não-string; `ltrim` O(n²) | `rtrim_legacy` `ltrim_legacy` `trim_legacy` |
| 03 | `objjoin()` | Devolvia o protótipo **por referência**; sub-objeto padrão virava `{}` | `objjoin_legacy` |
| 04 | `unlink()` `objcopy()` | Recursão infinita com ciclo; `null` virava `{}`; array virava objeto | `unlink_legacy` `objcopy_legacy` |
| 05 | `debugobj()` | Recursão infinita com objeto circular; `null` como `"{}"`; array indistinguível; aspas sem escape | `debugobj_legacy` |
| 06 | `htmlentities()` | Aspas duplas viravam `&amp;quot;` (ordem do `for..in` numérico) + remoção de código morto | `htmlentities_legacy` |
| 07 | `isarray()` | `TypeError` com `null`/`undefined` → `Array.isArray()` | `isarray_legacy` |
| 08 | `str2number()` | `"toString"`, `"valueOf"`, `"__proto__"` devolviam função/objeto → `Object.create(null)` + `hasOwnProperty` | `str2number_legacy` + `str2numdb_legacy` |
| 09 | `obj_diff_index()` | `TypeError` quando uma das listas é `null` | `obj_diff_index_legacy` |
| 10 | `perc()` | Convertia `_number` no lugar de `_percent`: `perc("200","50")` = 400 | `perc_legacy` |
| 11 | `size_format_bytes()` | `_octets='B'` no lugar de `_greatness='B'`: unidade perdida abaixo de 1 KB | `size_format_bytes_legacy` |
| 11b | `size_format_bits()` | `'TBit'` → `'Tbit'` (cosmética, coerência com Gbit/Mbit/Kbit) | `size_format_bits_legacy` |
| 12 | `eregi()` `ereg()` | Rebaixava o **padrão**, invertendo `\D` `\W` `\S` `\B` → flag `i`; `try/catch` para padrão inválido | `eregi_legacy` `ereg_legacy` |
| 13 | `is_float()` | `'\.'` virava `.` no literal: `is_float("12x34")` = 1 → `'\\.'` | `is_float_legacy` |
| 14 | `toint()` | `parseInt` sobre notação exponencial: `toint(5e-8)` = 5 → truncamento direto | `toint_legacy` |
| 15 | `tobool()` | `null` → `true`; `"0"` → `true` (+ `off`/`no`) | `tobool_legacy` |
| 16 | `number_abrev()` | Separadores trocados; `1000` não abreviava; negativos nunca abreviavam | `number_abrev_legacy` |
| 17 | `size_format()` | Separadores de milhar/decimal trocados na chamada a `number_format()` | `size_format_legacy` |
| 18 | `getvalue()` | Campo com valor `"0"` devolvia string vazia (teste de veracidade) | `getvalue_legacy` |
| 19 | `instr()` | Retorno `0` ambíguo → **aditivo**: nova `strfind()` (devolve -1) | — (inalterada) |
| 20 | `altcss()` `ifcss()` | `TypeError` com DOM inexistente; sem retorno | `altcss_legacy` `ifcss_legacy` |
| 21 | `style()` | `font_size` nunca aplicado; `%` destruído em left/top/right/bottom; shorthand truncado; bloco inalcançável → `cssText` | `style_legacy` |
| 22 | `mkstyle()` | `minheight` gerava `height`; `font-wight`; valor `0` descartado; valores sem escape | `mkstyle_legacy` |
| 23 | `addchild()` | `TypeError` com DOM mãe inexistente + elemento órfão; id duplicado | `addchild_legacy` |
| 24 | `appendChild()` | Manipulador passado como função virava texto via `setAttribute`; `_vle==''` descartava 0 | `appendChild_legacy` |
| 25 | `min_list()` `max_list()` | Sentinela `false` colidia com valor da lista; retorno de tipo variável; comparação textual | `min_list_legacy` `max_list_legacy` |
| 26 | `obj2qs()` | `escape()` corrompia acentuação e não codificava `+` → `encodeURIComponent()` | `obj2qs_legacy` |
| 27 | `httpHelpCode()` | Faixa 3xx ausente; 4xx como "No content"; código 0; grafia | `httpHelpCode_legacy` |
| 28 | `debug()` `logit()` | `console.log` mesmo desligado; HTML injetado no painel; ordem divergente; O(n²) | `debug_legacy` `logit_legacy` |
| 29 | `time()` | `Math.round` devolvia timestamp no futuro em ~50% das chamadas → `floor` | `time_legacy` |
| 30 | `rrandom()` | Devolvia **string** com o 3º parâmetro; faixa invertida; parâmetros em texto | `rrandom_legacy` |
| 31 | `explode()` | Quatro tipos de retorno (`Array`, `{0:''}`, `false`, `null`) → sempre array | `explode_legacy` |
| 32 | `int_num_interval()` | Negativos arredondavam para o lado errado; intervalo 0/negativo sem guarda | `int_num_interval_legacy` |
| 33 | `getdommetrics()` | `right`/`bottom` nunca preenchidos; medidas em `%` viravam pixel; `.width` de não-imagem; + `swidth` | `getdommetrics_legacy` |
| 34 | `substr()` | Devolvia `false` (não string) fora da faixa; variáveis mortas removidas | `substr_legacy` |
| 35 | `get_px_size()` `setdomsize()` | `if(strpos(...))` — posição 0 é falsa; largura/altura 0 ignorada | `get_px_size_legacy` `setdomsize_legacy` |
| 36 | `parse_style_size()` | Destruía `em`, `rem`, `vh`, `calc()` e shorthand: `'1.5em'` virava `'1px'` | `parse_style_size_legacy` |
| 37 | `space_divisor()` `space_alocator()` | Divisão por zero devolvia `Infinity`; chave `real_space` duplicada | `space_divisor_legacy` `space_alocator_legacy` |
| 38 | `int_sep_color()` | `TypeError` com `null`; saída sem sentido com decimais | `int_sep_color_legacy` |
| 39 | `is_numeric()` | Rejeita negativos/decimais/exponencial → **aditivo**: nova `is_number()` | — (inalterada) |
| 40 | `json_parser()` | `eval()` silencioso no fallback → log obrigatório + interruptor `json_relaxed` (etapa 1 de 2) | `json_parser_legacy` |
| 41 | `eval_script()` `js_run()` | Funções duplicadas; `<script src>` ignorado; erro interrompia os demais blocos | `eval_script_legacy` `js_run_legacy` |
| 42 | `N = stdlib = {}` | Globais implícitas — quebrariam sob `"use strict"` no arquivo concatenado → `var stdlib` | — (não é função) |
| 43 | `getversion()` | Marcador `V_003_SDK_VERSION` nunca substituído → passo 6b do `make.sh` | — (sem mudança) |
| 44 | `str2number()` `importxid()` | `_nid` textual colidia com id numérico; cache sem limite → base `1000000` + `str2number_free()` | `str2number_legacy` |
| 45 | `calc_flow_mrate()` | Função vazia que sempre devolvia 0 → implementada (opção A, com *counter wrap*) | `calc_flow_mrate_legacy` |
| 46 | `array_sort_keys()` | Ordenação O(n²) → `Array.prototype.sort` (resultado já estava correto) | `array_sort_keys_legacy` |
| 47 | `domdelete()` | `TypeError` com elemento sem pai; sem retorno | `domdelete_legacy` |
| 48 | `nothing()` | `Date`, `RegExp` e nós DOM classificados como "vazio"; + comentário em `empty()` | `nothing_legacy` |

---

## 4. Funções e propriedades novas

| Nome | Origem | Para que serve |
|---|---|---|
| `stdlib.strfind(str, sub, case_sensitive, start)` | BUG-19 | Busca com retorno não-ambíguo: posição **absoluta** ou `-1`. Substitui `instr()` em código novo |
| `stdlib.trim_ws(str)` | BUG-02b | Remove todo whitespace (espaço, tab, CR, LF, FF, NBSP) das duas pontas — o `trim()` do PHP. **Não** altera `trim()` |
| `stdlib.is_number(v)` | BUG-39 | Teste numérico completo: aceita sinal, decimal e exponencial |
| `stdlib.str2number_free(str)` | BUG-44 | Libera uma string do cache de `_nid`; chamar no `_cleanup` do widget quando o id for gerado dinamicamente |
| `stdlib.debug_console` (0) | BUG-28 | `1` = espelhar o log no console do navegador |
| `stdlib.debug_maxlines` (500) | BUG-28 | Limite de linhas do painel `#debug` |
| `stdlib.json_relaxed` (1) | BUG-40 | `0` = recusar JSON malformado em vez de cair no `eval()` |
| `stdlib.str2numdb_base` (1000000) | BUG-44 | Início da faixa de `_nid` gerados a partir de texto |
| `stdlib.str2numdb_count` (0) | BUG-08 | Contador, antes `str2numdb.__count` |
| campo `swidth` em `getdommetrics()` | BUG-33 | Grafia correta de `switdh`, que **continua existindo** por compatibilidade |

---

## 5. As 54 funções `_legacy`

```
addchild_legacy         altcss_legacy            appendChild_legacy      array_sort_keys_legacy
calc_flow_mrate_legacy  debug_legacy             debugobj_legacy         domdelete_legacy
ereg_legacy             eregi_legacy             eval_script_legacy      explode_legacy
get_px_size_legacy      getdommetrics_legacy     getvalue_legacy         htmlentities_legacy
httpHelpCode_legacy     ifcss_legacy             int_num_interval_legacy int_sep_color_legacy
is_float_legacy         isarray_legacy           js_run_legacy           json_parser_legacy
logit_legacy            ltrim_legacy             max_list_legacy         min_list_legacy
mkstyle_legacy          nothing_legacy           number_abrev_legacy     obj2qs_legacy
obj_diff_index_legacy   objcopy_legacy           objjoin_legacy          parse_style_size_legacy
perc_legacy             rrandom_legacy           rtrim_legacy            setdomsize_legacy
size_format_bits_legacy size_format_bytes_legacy size_format_legacy      space_alocator_legacy
space_divisor_legacy    str2number_legacy        str_replace_legacy      style_legacy
substr_legacy           time_legacy              tobool_legacy           toint_legacy
trim_legacy             unlink_legacy
```

Mais a estrutura de estado `str2numdb_legacy` (cache próprio de `str2number_legacy`).

Para listar de novo depois de futuras alterações:

```bash
grep -oE '^	[A-Za-z_][A-Za-z0-9_]*_legacy' wwwroot/webkit/core/js/81-stdlib.js | tr -d '\t' | sort
```

⚠️ **Aviso sobre `str_replace_legacy`, `rtrim_legacy`, `ltrim_legacy` e `trim_legacy`**: elas
**travam o navegador** (laço infinito) nos casos descritos em BUG-01 e BUG-02. Existem para
comparação e reversão pontual, não para uso corrente.

---

## 6. Onde a implementação divergiu do relatório

Três pontos em que o diff proposto e a seção "Como validar" do próprio relatório não fechavam.
Registrados aqui porque quem reler `tasks/bug-*.md` vai encontrar a divergência.

### 6.1 BUG-35 — `get_px_size('%50', 200)`

O relatório manda trocar `if(stdlib.strpos(x,'%'))` por `!== false` e afirma que o resultado
passa a ser `100`. **Só isso não basta**: entrando no ramo de porcentagem, `toint('%50')` é
`0` (o `parseInt` para no primeiro caractere), então o resultado continuaria `0`. Foi preciso
retirar o `%` antes de converter:

```js
	var _pc=stdlib.toint(stdlib.str_replace('%','',_input_size));
```

### 6.2 BUG-38 — `int_sep_color(null)`

O relatório manda usar `stdlib.toint(_bytes)` e afirma que `null` passa a produzir `"0"`.
Mas `toint(null)` é **1** (`typeof null === 'object'`, e o ramo de objeto devolve 1 — está
documentado no cabeçalho de `toint()`). Foi acrescentada a guarda explícita:

```js
	if(_bytes===null || 'undefined'==typeof(_bytes)) _bytes = 0;
	var _x = stdlib.toint(_bytes).toString();
```

### 6.3 BUG-04 — saída de `objcopy()` com referência circular

O relatório diz que `objcopy(a)` com `a.self = a` deve devolver `{n:1,self:{n:1}}`. O patch
proposto (aplicado como está) devolve **`{n:1,self:{}}`** — ao detectar o ciclo, a função
devolve o objeto/array vazio recém-criado. O que importa (e foi verificado) é não estourar a
pilha. Aqui o **código** está certo e a **expectativa escrita no relatório** é que estava
errada; nada foi alterado por causa disso.

---

## 7. O que **não** foi aplicado

Itens que os próprios relatórios marcam como opcionais, condicionais ou "decisão de projeto".
Ficam disponíveis caso se decida aplicá-los depois:

| Origem | Item deixado de fora | Motivo registrado no relatório |
|---|---|---|
| BUG-09 | Trocar `typeof(lista[idx])=='undefined'` por `hasOwnProperty` | Muda comportamento (chave com valor `undefined` deixa de ser "removida"); "aplicar só se for o comportamento desejado" |
| BUG-13 | Ampliar o regex de `is_float()` para aceitar sinal (`^-?[0-9]+\.[0-9]+$`) | "não incluída no patch acima" |
| BUG-14 | Respeitar notação exponencial também no ramo `'string'` de `toint()` | "Correção opcional, com mudança de comportamento (avaliar antes)" |
| BUG-17 | Casas decimais parametrizáveis; tratar tamanho negativo; sufixo com `B` | Decisão de layout/produto |
| BUG-19 | Trocar o retorno de `instr()` para `-1` | Quebraria 4 chamadores locais + módulos Admin4 fora do repositório |
| BUG-26 | Serializar sub-objeto em vez de `"[object Object]"` | Mudança de contrato |
| BUG-31 | Suporte a `_limit` negativo / `_limit = 0` como no PHP | Nenhum chamador usa `_limit` |
| BUG-33 | `getBoundingClientRect()` no lugar do laço de `offsetParent` | Muda posicionamento de `wide`, `jsmenu`, `udialog`; exige teste visual dedicado |
| BUG-37 | Limitar `_obj_space` negativo | Decisão de layout |
| BUG-39 | Unificar `is_numeric()` com `is_number()` | Mudaria o `_nid` de componentes via `importxid()` |
| BUG-40 | **Etapa 2**: trocar o padrão para `json_relaxed: 0` e remover o `eval()` | Exige inventário dos endpoints que caem no fallback — usar o log da etapa 1 |
| BUG-43 | Formato definitivo da versão (data, build ou hash) | Decisão do projeto; hoje é `AAAAMMDD.HHMM` UTC |
| BUG-11 | Uniformizar o espaço entre número e unidade em `size_format_bytes` | Mudaria **toda** a saída da função; decisão de layout |

---

## 8. Mudanças de comportamento que exigem atenção

Ordenadas por probabilidade de aparecer em produção:

1. **`debug()` deixou de escrever no console com `debug_enable = 0`** — são 66 chamadas no
   webkit. Para investigar algo: `stdlib.debug_enable=1; stdlib.debug_console=1;`.
   `debug()` também passou a anexar no **fim** do painel (antes inseria no topo), igual a
   `logit()`.
2. **`tobool("0")` e `tobool(null)` agora são `false`** — passa por todo `objjoin()` que
   declare flag booleana no protótipo, ou seja, praticamente toda configuração de widget.
3. **`explode()` sempre devolve array** — `[]` é *truthy*: o teste de erro passa a ser
   `if(!r.length)`, nunca `if(!r)`.
4. **`min_list()` / `max_list()` devolvem sempre número** — lista vazia agora é `0`, não
   `false`; lista de strings devolve número.
5. **`setdomsize(id, 0, 0)` agora colapsa o elemento** — antes o zero era ignorado.
6. **`_nid` de id textual mudou de `1,2,3...` para `1000001,1000002,...`** — só quebra código
   que assuma `_nid` pequeno (nenhum encontrado; os `_nid` são recriados a cada carga).
7. **`js_run()` passa a carregar `<script src>` de verdade** — respostas de servidor com tags
   externas que nunca rodaram passarão a rodar.
8. **`getdommetrics().width/.height`** passam a vir de `offsetWidth/offsetHeight` (medida
   real) em vez do estilo inline; muda o valor para elementos com largura em `%`.
9. **`addchild()` recusa id duplicado** (devolve `0`), em vez de criar um segundo elemento
   inacessível.
10. **`obj2qs()` passa a emitir UTF-8** — endpoint PHP legado escrito para desfazer o
    `escape()` (`utf8_encode` após `urldecode`) receberá acentuação dupla; nesse caso use
    `obj2qs_legacy()` naquele ponto.

---

## 9. Verificação executada

### 9.1 Sintaxe

```bash
node --check wwwroot/webkit/core/js/81-stdlib.js
cat $(ls -1 wwwroot/webkit/core/js/*.js | sort) > /tmp/sdk-core.js && node --check /tmp/sdk-core.js
sh -n make.sh
```

Todos OK — inclusive o arquivo **concatenado** na ordem do `make.sh`, que é o que vai para
produção.

### 9.2 Testes funcionais em Node

Script com os casos "Como validar" dos 48 relatórios **mais** testes das `_legacy`
(confirmando que a versão antiga continua reproduzindo o defeito):

```
TOTAL: 219   OK: 219   FALHAS: 0
```

O script completo está no **Anexo A** deste documento.

### 9.3 Navegador (`http://localhost:8080`)

- As **21 páginas de exemplo** carregadas em iframes: **0 erros de JS**, todos os registries
  de widget populados.
- Conferência visual de `?page=wide` (janelas posicionadas, `jtable` dentro da janela) e
  `?page=uform` (todos os campos, slider, cor, data) — sem quebra de layout.
- Testes de DOM real (37 asserções): `altcss`/`ifcss` com DOM inexistente devolvendo 0;
  `getvalue` de campo com `"0"`; `style` aplicando `font-size`, `left:50%` e
  `padding:10px 20px`; `addchild` recusando id duplicado; `appendChild` com handler funcional
  que dispara; `getdommetrics.right === left+width`; `setdomsize(0,0)`; `domdelete` duplo;
  `logit` escapando `<b>oi</b>`; `js_run` contando blocos e sobrevivendo a erro de sintaxe.
- Casos reais nos widgets:
  - **jgrid**: 27 grids / 66 células — nenhuma célula compartilha objeto com outra nem com
    `stdcell` (BUG-03 confirmado no widget).
  - **uform**: `polegada 5"` sobrevive a dois redesenhos; a `htmlentities_legacy` ainda
    devolve `polegada 5&quot;` no mesmo teste (contraste antes/depois).
  - **jslider**: `int_num_interval(-99,10)` → `-100` na página do widget.
  - **udialog**: caixa abre normalmente (exercita `objjoin`, `mkstyle`, `style`).
  - **jprogress**: intervalos preservados após a troca por `is_number()`.

### 9.4 Buscas de dependência feitas antes de aplicar

`switdh`, `str2numdb`, `min_list`/`max_list`, `stdlib.appendChild`, `explode`, `setdomsize`,
`getdommetrics`, `tobool`, `eval_script` — nenhum uso externo que quebrasse com as correções.
`stdlib.appendChild` e `min_list`/`max_list` **não têm nenhum chamador** no webkit hoje.

---

## 10. Como revalidar depois de mexer no arquivo

```bash
node --check wwwroot/webkit/core/js/81-stdlib.js
```

```bash
curl -s -o /dev/null -w '%{http_code}\n' 'http://localhost:8080/?page=jgauge'
```

Depois abrir `http://localhost:8080/?page=<widget>` e conferir o console. Os widgets mais
sensíveis a estas correções são `uform` (BUG-06, BUG-18), `jgrid` (BUG-03), `jtable` e `jgrid`
(BUG-46), `wide` e `udialog` (BUG-21, BUG-22, BUG-35) e `jslider` (BUG-32).

Para rodar o conjunto de 219 asserções, salve o Anexo A como `dev/test-stdlib.js` e execute
**da raiz do projeto**:

```bash
node dev/test-stdlib.js wwwroot/webkit/core/js/81-stdlib.js
```

---

## Anexo A — script de verificação (219 asserções)

Reproduz os casos "Como validar" de cada `tasks/bug-*.md` e confirma que as `_legacy`
continuam reproduzindo o comportamento antigo. Usa um *stub* mínimo de `document`
(`getElementById` sempre nulo), que exercita justamente os caminhos de guarda das funções DOM.

```js
// Testes das correcoes aplicadas em 81-stdlib.js
// Executa os casos "Como validar" de cada arquivo tasks/bug-*.md
const fs = require('fs');
// stub minimo de DOM: getElementById sempre nulo (testa os caminhos de guarda)
global.document = { getElementById: function(){ return null; } };
eval(fs.readFileSync(process.argv[2] || 'wwwroot/webkit/core/js/81-stdlib.js', 'utf8'));
// silenciar o console durante os testes de json_parser
const _clog = console.log; let _quiet = false;
console.log = function(){ if(!_quiet) _clog.apply(console, arguments); };

let ok = 0, fail = 0;
function eq(label, got, want){
	const g = JSON.stringify(got), w = JSON.stringify(want);
	if(g === w){ ok++; }
	else { fail++; console.log('FALHOU  ' + label + '  obtido=' + g + '  esperado=' + w); }
}
function isT(label, cond){ if(cond){ ok++; } else { fail++; console.log('FALHOU  ' + label); } }

// BUG-01 str_replace
eq('01 a', stdlib.str_replace('o','0','foo bar'), 'f00 bar');
eq('01 b', stdlib.str_replace('a','aa','abc'), 'aabc');
eq('01 c', stdlib.str_replace('','x','abc'), 'abc');
eq('01 d', stdlib.str_replace('#','','#ff0000'), 'ff0000');

// BUG-02 trim
eq('02 a', stdlib.trim('  ola  '), 'ola');
eq('02 b', stdlib.trim('', ''), '');
eq('02 c', stdlib.rtrim(12345), '12345');
eq('02 d', stdlib.ltrim('...ok','.'), 'ok');
eq('02b trim_ws', stdlib.trim_ws('\t ola \n'), 'ola');

// BUG-03 objjoin
var P={w:100,cfg:{a:1,b:2}};
var r=stdlib.objjoin(undefined,P); r.w=999;
eq('03 a', P.w, 100);
eq('03 b', stdlib.objjoin({cfg:5},P), {cfg:{a:1,b:2},w:100});
eq('03 c', stdlib.objjoin({w:'50'},P), {w:50,cfg:{a:1,b:2}});

// BUG-04 objcopy / unlink
var a={n:1}; a.self=a;
// o ciclo e' cortado devolvendo objeto vazio (nao estoura a pilha)
eq('04 a', stdlib.objcopy(a), {n:1,self:{}});
eq('04 b', stdlib.unlink(null), null);
isT('04 c', Array.isArray(stdlib.unlink([1,2,3])) && stdlib.unlink([1,2,3]).join()==='1,2,3');
eq('04 d', stdlib.objcopy({d:null}), {d:null});

// BUG-05 debugobj
var c={}; c.s=c;
eq('05 a', stdlib.debugobj(c), '{s:{*circular*}}');
eq('05 b', stdlib.debugobj(null), 'null');
eq('05 c', stdlib.debugobj([1,2]), '[0:1,1:2]');

// BUG-06 htmlentities
eq('06 a', stdlib.htmlentities('a"b'), 'a&quot;b');
eq('06 b', stdlib.htmlentities('a&b'), 'a&amp;b');
eq('06 c', stdlib.htmlentities('<a href="x">'), '&lt;a href=&quot;x&quot;&gt;');
eq('06 d', stdlib.htmlentities("o'k"), 'o&#039;k');

// BUG-07 isarray
eq('07 a', stdlib.isarray([]), true);
eq('07 b', stdlib.isarray({}), false);
eq('07 c', stdlib.isarray(null), false);
eq('07 d', stdlib.isarray('abc'), false);

// BUG-08 str2number chaves de prototype
eq('08 a', typeof stdlib.str2number('toString'), 'number');
eq('08 b', typeof stdlib.str2number('__proto__'), 'number');
eq('08 c', stdlib.str2number('abc')===stdlib.str2number('abc'), true);

// BUG-09 obj_diff_index
eq('09 a', stdlib.obj_diff_index(null,{a:1}), {a:1});
eq('09 b', stdlib.obj_diff_index({a:1},null), {a:2});
eq('09 c', stdlib.obj_diff_index({a:1},{b:2}), {a:2,b:1});
eq('09 d', stdlib.obj_diff_index({a:1},{a:9,b:2}), {a:0,b:1});

// BUG-10 perc
eq('10 a', stdlib.perc("200","50"), 100);
eq('10 b', stdlib.perc(80,25), 20);
eq('10 c', stdlib.perc("1000","7"), 70);
eq('10 d', stdlib.perc("1000","7",true), 70);

// BUG-11 size_format_bytes / bits
eq('11 a', stdlib.size_format_bytes(512), '512B');
eq('11 b', stdlib.size_format_bytes(2048), '2KB');
eq('11 c', stdlib.size_format_bytes(0), '0B');
eq('11 d', stdlib.size_format_bits(2e12), '1.82 Tbit');

// BUG-12 eregi / ereg
eq('12 a', stdlib.eregi('\\D+','123'), 0);
eq('12 b', stdlib.eregi('\\d+','123'), 1);
eq('12 c', stdlib.eregi('[A-Z]+','abc'), 1);
eq('12 d', stdlib.ereg('[A-Z]+','abc'), 0);
eq('12 e', stdlib.eregi('[','abc'), 0);

// BUG-13 is_float
eq('13 a', stdlib.is_float("12.34"), 1);
eq('13 b', stdlib.is_float("12x34"), 0);
eq('13 c', stdlib.is_float("1234"), 0);

// BUG-14 toint
eq('14 a', stdlib.toint(1e21), 1e21);
eq('14 b', stdlib.toint(0.00000005), 0);
eq('14 c', stdlib.toint(122.4), 122);
eq('14 d', stdlib.toint(-3.9), -3);
eq('14 e', stdlib.toint("122a"), 122);
eq('14 f', stdlib.toint(true), 1);
eq('14 g', stdlib.toint({}), 1);

// BUG-15 tobool
eq('15 a', stdlib.tobool(null), false);
eq('15 b', stdlib.tobool("0"), false);
eq('15 c', stdlib.tobool("1"), true);
eq('15 d', stdlib.tobool("false"), false);
eq('15 e', stdlib.tobool("oi"), true);
eq('15 f', stdlib.tobool({}), true);

// BUG-16 number_abrev
eq('16 a', stdlib.number_abrev(1500000), '1,50M');
eq('16 b', stdlib.number_abrev(1000), '1,00K');
eq('16 c', stdlib.number_abrev(-1500000), '-1,50M');
eq('16 d', stdlib.number_abrev(1500000,'.',','), '1,50M');
eq('16 e', stdlib.number_abrev(1500000,',','.'), '1.50M');
eq('16 f', stdlib.number_abrev(999), '999,00');

// BUG-17 size_format
eq('17 a', stdlib.size_format(1536), '1,500 K');
eq('17 b', stdlib.size_format(1536,'.',','), '1,500 K');
eq('17 c', stdlib.size_format(1536,',','.'), '1.500 K');
eq('17 d', stdlib.size_format(1048576), '1 M');
eq('17 e', stdlib.size_format(500), '500');

// BUG-19 strfind
eq('19 a', stdlib.strfind("abc","a"), 0);
eq('19 b', stdlib.strfind("abc","z"), -1);
eq('19 c', stdlib.strfind("hello world","world"), 6);
eq('19 d', stdlib.strfind("Hello","hello"), 0);
eq('19 e', stdlib.strfind("Hello","hello",true), -1);
eq('19 f', stdlib.strfind("abcabc","b",false,2), 4);

// BUG-22 mkstyle
eq('22 a', stdlib.mkstyle({minheight:20}), 'min-height:20px;');
eq('22 b', stdlib.mkstyle({fontweight:'bold'}), 'font-weight:bold;');
eq('22 c', stdlib.mkstyle({top:0,left:10}), 'top:0px;left:10px;');
eq('22 d', stdlib.mkstyle({background:'red" onclick="x'}), 'background:red onclick=x;');

// BUG-25 min_list / max_list
eq('25 a', stdlib.min_list([5,3,9]), 3);
eq('25 b', stdlib.max_list([5,3,9]), 9);
eq('25 c', stdlib.min_list(["10","9"]), 9);
eq('25 d', stdlib.min_list({}), 0);
eq('25 e', stdlib.min_list(null), 0);
eq('25 f', stdlib.max_list([0]), 0);

// BUG-26 obj2qs
eq('26 a', stdlib.obj2qs({nome:'João'}), 'nome=Jo%C3%A3o');
eq('26 b', stdlib.obj2qs({a:'1+2'}), 'a=1%2B2');
eq('26 c', stdlib.obj2qs({a:1,b:2}), 'a=1&b=2');
eq('26 d', stdlib.obj2qs({a:1,b:2},':',';'), 'a:1;b:2');

// BUG-27 httpHelpCode
eq('27 a', stdlib.httpHelpCode(200), '200 - Successful');
eq('27 b', stdlib.httpHelpCode(304), '304 - Redirection');
eq('27 c', stdlib.httpHelpCode(404), '404 - Client error');
eq('27 d', stdlib.httpHelpCode(500), '500 - Server error');
eq('27 e', stdlib.httpHelpCode(0), '0 - Sem resposta do servidor');

// BUG-29 time
eq('29 a', stdlib.time(), Math.floor(Date.now()/1000));

// BUG-30 rrandom
eq('30 a', typeof stdlib.rrandom(1,10,2), 'number');
isT('30 b', stdlib.rrandom(10,1) >= 1 && stdlib.rrandom(10,1) <= 10);
isT('30 c', stdlib.rrandom("1","10") >= 1 && stdlib.rrandom("1","10") <= 10);

// BUG-31 explode
eq('31 a', stdlib.explode(',','a,b'), ['a','b']);
eq('31 b', stdlib.explode(',',null), []);
eq('31 c', stdlib.explode('','ab'), []);
eq('31 d', stdlib.explode(','), []);
eq('31 e', stdlib.explode(',','a,b,c',2), ['a','b,c']);

// BUG-32 int_num_interval
eq('32 a', stdlib.int_num_interval(99,10), 100);
eq('32 b', stdlib.int_num_interval(94,10), 90);
eq('32 c', stdlib.int_num_interval(-99,10), -100);
eq('32 d', stdlib.int_num_interval(-94,10), -90);
eq('32 e', stdlib.int_num_interval(7,3), 9);
eq('32 f', stdlib.int_num_interval(50,0), 50);
eq('32 g', stdlib.int_num_interval(50,1), 50);

// BUG-34 substr
eq('34 a', stdlib.substr("abcdef",1,3), 'bcd');
eq('34 b', stdlib.substr("abcdef",-2), 'ef');
eq('34 c', stdlib.substr("abc",5), '');
eq('34 d', stdlib.substr("abc",3), '');
eq('34 e', stdlib.substr("abc",-10), 'abc');
eq('34 f', stdlib.substr("abcdef",1,-2), 'bcd');

// BUG-35 get_px_size
eq('35 a', stdlib.get_px_size('50%',200), 100);
eq('35 b', stdlib.get_px_size('%50',200), 100);
eq('35 c', stdlib.get_px_size('80',200), 80);

// BUG-36 parse_style_size
eq('36 a', stdlib.parse_style_size(100), '100px');
eq('36 b', stdlib.parse_style_size('50%'), '50%');
eq('36 c', stdlib.parse_style_size('1.5em'), '1.5em');
eq('36 d', stdlib.parse_style_size('2rem'), '2rem');
eq('36 e', stdlib.parse_style_size('auto'), 'auto');
eq('36 f', stdlib.parse_style_size('10px 20px'), '10px 20px');
eq('36 g', stdlib.parse_style_size('calc(100% - 10px)'), 'calc(100% - 10px)');
eq('36 h', stdlib.parse_style_size('12'), '12px');
eq('36 i', stdlib.parse_style_size('  30  '), '30px');

// BUG-37 space_divisor / space_alocator
eq('37 a', stdlib.space_alocator(100,0,0.1,0.05,0).obj_space, 0);
eq('37 b', stdlib.space_divisor(100,0,0.1,0.05).obj_space, 0);
var sd = stdlib.space_divisor(100,3,0.1,0.05);
eq('37 c', [sd.main_space, sd.real_space, sd.border_space, Math.round(sd.obj_space*100)/100, sd.blank_space, sd.start_value],
           [100, 80, 10, 23.33, 5, 10]);

// BUG-38 int_sep_color
isT('38 a', stdlib.int_sep_color(null).indexOf('>0<') > -1);
isT('38 b', stdlib.int_sep_color(1234567).split('span style').length === 4);
isT('38 c', stdlib.int_sep_color(12.5).indexOf('>12<') > -1);

// BUG-39 is_number
eq('39 a', stdlib.is_numeric("123"), 1);
eq('39 b', stdlib.is_numeric(-5), 0);
eq('39 c', stdlib.is_number(-5), 1);
eq('39 d', stdlib.is_number("1.5"), 1);
eq('39 e', stdlib.is_number("1e3"), 1);
eq('39 f', stdlib.is_number("12a"), 0);
eq('39 g', stdlib.is_number(""), 0);
eq('39 h', stdlib.is_number(NaN), 0);

// BUG-40 json_parser
_quiet = true;
eq('40 a', stdlib.json_parser('{"a":1}'), {a:1});
eq('40 b', stdlib.json_parser('{a:1}'), {a:1});
eq('40 c', stdlib.json_parser('lixo'), {});
stdlib.json_relaxed = 0;
eq('40 d', stdlib.json_parser('{a:1}'), {});
stdlib.json_relaxed = 1;
_quiet = false;

// funcoes DOM: caminhos de guarda (getElementById devolve null no stub)
eq('20 a', stdlib.altcss('nao_existe','a','b'), 0);
eq('20 b', stdlib.ifcss('nao_existe',1,'a','b'), 0);
eq('18 a', stdlib.getvalue('nao_existe'), '');
eq('21 a', stdlib.style('nao_existe',{left:'50%'}), 0);
eq('23 a', stdlib.addchild('nao_existe','x',{html:'oi'}), 0);
eq('35 d', stdlib.setdomsize('nao_existe',0,0), false);
eq('47 a', stdlib.domdelete('nao_existe'), false);
eq('33 a', stdlib.getdommetrics('nao_existe').found, 0);

// BUG-42 globais
eq('42 a', typeof stdlib, 'object');
eq('42 b', (N === stdlib), true);

// BUG-43 getversion
eq('43 a', stdlib.getversion(), 'V_003_SDK_VERSION');

// BUG-44 str2number faixa
stdlib.str2numdb = Object.create(null); stdlib.str2numdb_count = 0;
eq('44 a', stdlib.str2number('a'), 1000001);
eq('44 b', stdlib.str2number('a'), 1000001);
eq('44 c', stdlib.str2number('b'), 1000002);
eq('44 d', stdlib.importxid('2'), 2);
eq('44 e', stdlib.str2number_free('a'), 1);
eq('44 f', stdlib.str2number('a'), 1000003);

// BUG-45 calc_flow_mrate
eq('45 a', stdlib.calc_flow_mrate(2000, 1000, 10000, 9000), 1000);
eq('45 b', Math.round(stdlib.calc_flow_mrate(100, 4294967000, 2000, 1000)), 396);
eq('45 c', stdlib.calc_flow_mrate(2000, 1000, 9000, 9000), 0);

// BUG-46 array_sort_keys
eq('46 a', stdlib.array_sort_keys({a:3,b:1,c:2}), {0:'b',1:'c',2:'a'});
eq('46 b', stdlib.array_sort_keys({a:3,b:1,c:2},false), {0:'a',1:'c',2:'b'});
eq('46 c', stdlib.array_sort_keys({x:'banana',y:'abacaxi'}), {0:'y',1:'x'});
eq('46 d', stdlib.array_sort_keys({}), {});
eq('46 e', stdlib.array_sort_keys(null), {});

// BUG-48 nothing
eq('48 a', stdlib.nothing(new Date()), false);
eq('48 b', stdlib.nothing(/x/), false);
eq('48 c', stdlib.nothing({}), true);
eq('48 d', stdlib.nothing(0), true);
eq('48 e', stdlib.nothing(null), true);

// ---- funcoes _legacy: comportamento antigo preservado ----
eq('L03', stdlib.objjoin_legacy(undefined,P) === P, true);
eq('L04', stdlib.unlink_legacy(null), {});
eq('L05', stdlib.debugobj_legacy(null), '{}');
eq('L06', stdlib.htmlentities_legacy('a"b'), 'a&amp;quot;b');
eq('L10', stdlib.perc_legacy("200","50"), 400);
eq('L11', stdlib.size_format_bytes_legacy(512), '512');
eq('L12', stdlib.eregi_legacy('\\D+','123'), 1);
eq('L13', stdlib.is_float_legacy("12x34"), 1);
eq('L14', stdlib.toint_legacy(0.00000005), 5);
eq('L15', stdlib.tobool_legacy("0"), true);
eq('L16', stdlib.number_abrev_legacy(1000), '1.000,00');
eq('L17', stdlib.size_format_legacy(1536,'.',','), '1.500 K');
eq('L25', stdlib.min_list_legacy({}), false);
eq('L27', stdlib.httpHelpCode_legacy(404), '404 - No content');
eq('L30', typeof stdlib.rrandom_legacy(1,10,2), 'string');
eq('L31', stdlib.explode_legacy(',',null), {0:''});
eq('L32', stdlib.int_num_interval_legacy(-99,10), -90);
eq('L34', stdlib.substr_legacy("abc",5), false);
eq('L35', stdlib.get_px_size_legacy('%50',200), 0);
eq('L36', stdlib.parse_style_size_legacy('1.5em'), '1px');
isT('L37', stdlib.space_divisor_legacy(100,0,0.1,0.05).obj_space === Infinity);
eq('L39', stdlib.is_numeric(-5), 0);
eq('L46', stdlib.array_sort_keys_legacy({a:3,b:1,c:2}), {0:'b',1:'c',2:'a'});
eq('L48', stdlib.nothing_legacy(new Date()), true);
eq('L22', stdlib.mkstyle_legacy({minheight:20}), 'height:20px;');
eq('L22b', stdlib.mkstyle_legacy({top:0,left:10}), 'left:10px;');
eq('L29', typeof stdlib.time_legacy(), 'number');
eq('L45', stdlib.calc_flow_mrate_legacy(2000,1000,10000,9000), 0);
eq('L26', stdlib.obj2qs_legacy({a:'1+2'}), 'a=1+2');
eq('L07', (function(){ try{ stdlib.isarray_legacy(null); return 'sem erro'; }catch(e){ return 'TypeError'; } })(), 'TypeError');
eq('L09', (function(){ try{ stdlib.obj_diff_index_legacy(null,{a:1}); return 'sem erro'; }catch(e){ return 'TypeError'; } })(), 'TypeError');
eq('L02', (function(){ try{ stdlib.rtrim_legacy(12345); return 'sem erro'; }catch(e){ return 'TypeError'; } })(), 'TypeError');
eq('L08', typeof stdlib.str2number_legacy('toString'), 'function');
eq('L44', stdlib.str2number_legacy('zzz'), 1);
eq('L40', typeof stdlib.json_parser_legacy, 'function');
eq('L41', typeof stdlib.js_run_legacy, 'function');
eq('L41b', stdlib.eval_script === stdlib.js_run, true);
eq('L05b', stdlib.debugobj_legacy([1,2]), '{0:1,1:2}');

console.log('');
console.log('TOTAL: ' + (ok+fail) + '   OK: ' + ok + '   FALHAS: ' + fail);
process.exit(fail ? 1 : 0);
```

> **Cuidado ao editar o anexo**: os testes das `_legacy` de BUG-01 e BUG-02 propositalmente
> **não** exercitam os casos de laço infinito (`str_replace_legacy('a','aa','abc')`,
> `trim_legacy('','')`) — se acrescentar, o processo trava.

---

## Anexo B — trechos usados na verificação em navegador

Executados no console de `http://localhost:8080/?page=<widget>` durante a validação.
Registrados para repetir a conferência depois de alterações futuras.

```js
// BUG-03: celulas do jgrid nao podem compartilhar o objeto stdcell (?page=jgrid)
var nids = Object.keys(jgrid_list), g = jgrid_list[nids[0]], ids = Object.keys(g.list||{});
console.log(g.list[ids[0]] === g.list[ids[1]], g.list[ids[0]] === g.stdcell);   // false false

// BUG-06: valor com aspas deve sobreviver ao redesenho (?page=uform)
var esc = stdlib.htmlentities('polegada 5"');
var box = document.createElement('div'); box.innerHTML = '<input value="'+esc+'">';
console.log(box.firstChild.value);                                             // polegada 5"
var escL = stdlib.htmlentities_legacy('polegada 5"');
box.innerHTML = '<input value="'+escL+'">';
console.log(box.firstChild.value);                                             // polegada 5&quot;

// BUG-42: container global e aliases
console.log(typeof stdlib, N === stdlib, window.stdlib === stdlib);            // object true true

// contagem de funcoes _legacy carregadas
console.log(Object.keys(stdlib).filter(k => /_legacy$/.test(k)).length);       // 55 (54 + str2numdb_legacy)
```

---

*Documento gerado em 14/08/2026, ao final da aplicação das correções.*
