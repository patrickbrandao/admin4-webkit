# BUG: ujson_encode() do webkit gera JSON invalido para arrays numericos

**Severidade:** ALTA
**Modulo:** `admin4-webkit`
**Arquivo:** `core/webkit/ujson.php`
**Linhas:** 33-66

## Descricao

A versao do webkit divergiu da versao do core. Ela tenta distinguir array
simples de objeto:

```php
/* verificar se todos os indices sao numericos */
$_asobject = 0;
$_i = 0;
foreach($_input as $_k=>$_v){
    if($_k!==$_i){ $_asobject = 1; break; }
    $_i++;
}
if($_asobject) $_ret .= "{";
...
if($_asobject){
    $_ret .= implode(',', $_values) . "}";   // objeto
}else{
    $_ret = "{" . implode(',', $_values) . "}";   // <- array simples... com chaves!
}
```

A deteccao funciona, mas **os dois ramos emitem chaves `{}`**. O ramo do array
simples deveria emitir colchetes `[]`. O resultado nao e JSON:

```
ujson_encode(array(1,2,3))  =>  {1,2,3}      json_decode() = NULL
```

Verificado com PHP 8.5.

Para comparacao, a versao do core (`admin4-core/core/common/ujson.php`) nao
tenta detectar array simples e sempre emite objeto com as chaves numericas
convertidas em string, o que produz JSON valido:

```
ujson_encode(array(1,2,3))  =>  {"0":1,"1":2,"2":3}    valido
```

Ou seja: a logica de deteccao do webkit e inteiramente inutil — ela existe,
funciona, e nao muda o resultado a nao ser para torna-lo invalido.

## Sugestao de correcao

1. Fechar o array simples com `[` e `]`:
   ```php
   $_ret = "[" . implode(',', $_values) . "]";
   ```
2. Corrigir tambem `$_ret .= "{"` antes do laco — hoje o `{` do ramo objeto e
   concatenado antes e de novo depois, o que so funciona porque `$_ret` comeca
   vazio; e fragil.
3. Aplicar antes a correcao de escape descrita em
   `admin4-core/tasks/008-ujson-escape-nao-escapa-barra-invertida.md`, que vale
   igualmente para esta copia: `ujson_escape()` aqui tambem nao escapa barra
   invertida.
4. Ver [[002-bibliotecas-duplicadas-do-core]] — a raiz do problema e a
   duplicacao.

---

## Correcao aplicada (2026-08-18)

**Estado:** CORRIGIDO — por substituicao, nao por remendo

`core/webkit/ujson.php` passou a ser **copia literal** de
`admin4-core/core/common/ujson.php` (ja corrigido pela task
`admin4-core/tasks/008-*`). Conferencia:

```
diff admin4-webkit/core/webkit/ujson.php admin4-core/core/common/ujson.php   # saida vazia
```

Isso resolve os dois defeitos de uma vez:

1. **Array numerico** — a deteccao `$_asobject` deixou de existir. Como a
   propria task apontou, ela nao mudava o resultado a nao ser para torna-lo
   invalido: os dois ramos emitiam `{}`. A versao do core sempre emite objeto
   com as chaves numericas em string, o que e JSON valido:
   `ujson_encode(array(1,2,3))` => `{"0":1,"1":2,"2":3}`.
2. **Escape** — barra invertida, TAB, CR, demais caracteres de controle e bytes
   UTF-8 invalidos, conforme `admin4-core/tasks/008-*`.

Os itens 1 e 2 da secao "Sugestao de correcao" (emitir `[` `]` e arrumar o
`$_ret .= "{"`) **nao** foram aplicados: adotar os colchetes manteria as duas
copias divergentes, que e a causa raiz apontada em
[[002-bibliotecas-duplicadas-do-core]]. A saida para lista passou de `{1,2,3}`
(invalido) para `{"0":1,"1":2,"2":3}` (valido) em vez de `[1,2,3]`.

### Verificacao

- A bateria de 22 casos de `admin4-core/bin/core/test-ujson.php` foi executada
  apontando para a copia do webkit: **0 falhas**.
- Os 11 endpoints `wwwroot/webkit/web/samples/json-*.php` foram executados antes
  e depois. Os 7 que chamam `ujson_encode()` produziam JSON valido antes e
  continuam produzindo depois; os outros 4 (`json-jchart`, `json-jinterface`,
  `json-jmainmenu`, `json-jprogress`) nao usam a funcao — emitem objeto
  JavaScript escrito a mao, que nunca foi JSON valido.
- Nenhum sample chega a exercitar o ramo de lista: os tres arrays 0-based que
  aparecem sao vazios (`array()`), que gera `{}` nas duas versoes. Ou seja, a
  troca nao altera a saida de nenhum exemplo existente.

### Risco que permanece

As duas copias agora sao identicas, entao carregar as duas na mesma requisicao
da `Fatal error: Cannot redeclare ujson_escape()`. Hoje isso nao acontece — quem
inclui a copia do webkit (`wwwroot/webkit/index.php` e os samples) nunca inclui
a do core. As guardas `if(!function_exists(...))` continuam comentadas no
arquivo, como no core. Ver [[002-bibliotecas-duplicadas-do-core]].
