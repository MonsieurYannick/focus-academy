#!/usr/bin/env bash
# Chercher et vérifier des vidéos YouTube pour les leçons (::oeuvre{youtube="…"}).
#   scripts/youtube.sh chercher "Battleship Potemkin Odessa steps"   → 4 identifiants, titre et chaîne vérifiés par oEmbed
#   scripts/youtube.sh verifier ID [ID…]                             → titre et chaîne, ou INTROUVABLE
set -u
verifier() {
  for id in "$@"; do
    out=$(curl -s "https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=$id&format=json" | python3 -c "import sys,json;d=json.load(sys.stdin);print(d['title'],'|',d['author_name'])" 2>/dev/null)
    echo "$id  ${out:-INTROUVABLE}"
  done
}
case "${1:-}" in
  chercher)
    q=$(python3 -c "import urllib.parse,sys;print(urllib.parse.quote(sys.argv[1]))" "$2")
    ids=$(curl -s -A "Mozilla/5.0" "https://www.youtube.com/results?search_query=$q" | grep -o '"videoId":"[A-Za-z0-9_-]\{11\}"' | cut -d'"' -f4 | awk '!s[$0]++' | head -6)
    verifier $ids ;;
  verifier) shift; verifier "$@" ;;
  *) echo "usage : $0 chercher \"requête\" | verifier ID…" ;;
esac
