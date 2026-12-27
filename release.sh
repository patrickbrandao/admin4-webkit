#!/bin/sh

# Publicar a main no GitHub e lancar uma release
#
# Uso, depois do commit da alteracao:
#   ./release.sh                      notas = mensagens dos commits desde a ultima release
#   ./release.sh "Titulo da release"  idem, com titulo proprio
#
# Regras em specs/001-publicacao-e-release.md

    REPO="patrickbrandao/admin4-webkit";
    _abort(){ echo; echo "Erro: $1"; exit $2; };

    cd "$(dirname "$0")" || exit 10;

# 1 - conferencias: so publica a main, sem nada pendente
    [ "$(git branch --show-current)" = "main" ] || _abort "a release sai apenas da branch main" 11;
    [ "x$(git status --porcelain)" = "x" ] || _abort "ha alteracoes sem commit (git status)" 12;
    gh auth status >/dev/null 2>&1 || _abort "gh sem login no GitHub (gh auth login)" 13;

    # arquivos retidos por licenca nunca podem entrar no repositorio
    held="$(git ls-files -ci --exclude-standard)";
    [ "x$held" = "x" ] || _abort "arquivos ignorados estao versionados: $held" 14;

    git fetch -q --tags origin || _abort "sem acesso ao GitHub" 15;

# 2 - versao = data e hora UTC, no mesmo formato que o make.sh grava no SDK
    LAST="$(git describe --tags --abbrev=0 2>/dev/null)";
    if [ "x$LAST" != "x" ] && [ "$(git rev-parse "$LAST^{commit}")" = "$(git rev-parse HEAD)" ]; then
        echo "Nada novo desde $LAST";
        exit 0;
    fi;
    TAG="v$(date -u '+%Y%m%d.%H%M')";
    TITLE="${1:-$(git log -1 --format=%s)}";

    if [ "x$LAST" = "x" ]; then
        NOTES="$(git log --reverse --format='- %s')";
    else
        NOTES="$(git log --reverse --format='- %s' "$LAST..HEAD")";
    fi;

# 3 - publicar somente a main e a tag desta release (nunca --all: ha branch local privada)
    git push origin refs/heads/main:refs/heads/main || _abort "push da main recusado" 16;
    git tag -a "$TAG" -m "$TITLE" || _abort "falha ao criar a tag $TAG" 17;
    git push origin "refs/tags/$TAG" || _abort "push da tag $TAG recusado" 18;

# 4 - release
    printf '%s\n' "$NOTES" | \
        gh release create "$TAG" --repo "$REPO" --verify-tag --latest \
            --title "$TAG - $TITLE" --notes-file - || _abort "falha ao criar a release $TAG" 19;

exit 0;
