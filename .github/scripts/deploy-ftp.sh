#!/usr/bin/env bash
# Envoi du site compilé (dist/) sur l'hébergement Infomaniak, en FTP chiffré (FTPS).
#
# Principe : on garde sur le serveur un fichier .deploy-manifest qui contient
# l'empreinte (sha256) de chaque fichier envoyé la dernière fois. À chaque
# déploiement on compare avec dist/ et on n'envoie QUE les fichiers nouveaux
# ou modifiés. Rien n'est jamais supprimé sur le serveur.
#
# Ordre d'envoi : d'abord tout ce qui n'est pas du HTML (CSS/JS/images), puis
# les pages HTML, puis le manifeste. Ainsi une page en ligne ne pointe jamais
# vers un CSS pas encore envoyé. Si un envoi échoue, le script s'arrête AVANT
# d'écrire le manifeste : le déploiement suivant renverra tout ce qui manque.
#
# Variables attendues : FTP_HOST, FTP_USER, FTP_PASSWORD, DRY_RUN (true/false)
set -euo pipefail

: "${FTP_HOST:?FTP_HOST manquant}"
: "${FTP_USER:?FTP_USER manquant}"
: "${FTP_PASSWORD:?FTP_PASSWORD manquant}"
DRY_RUN="${DRY_RUN:-true}"

DIST="dist"
WORK="$(mktemp -d)"
MANIFEST=".deploy-manifest"

# Réglages lftp : TLS obligatoire, certificat vérifié, arrêt à la 1re erreur.
LFTP_SETTINGS="set ftp:ssl-force true; set ftp:ssl-protect-data true; set ssl:verify-certificate true; set net:max-retries 3; set net:timeout 30; set cmd:fail-exit true;"

# Échappe une chaîne pour une commande lftp, entre guillemets doubles.
q() { local s="${1//\\/\\\\}"; s="${s//\"/\\\"}"; printf '"%s"' "$s"; }

# Exécute des commandes lftp sur le serveur. Le mot de passe passe par
# l'environnement (LFTP_PASSWORD + --env-password), jamais en argument.
run_lftp() {
  LFTP_PASSWORD="$FTP_PASSWORD" lftp -c "$LFTP_SETTINGS open --env-password -u $(q "$FTP_USER") $(q "$FTP_HOST"); $1"
}

echo "▶ Calcul des empreintes de $DIST/"
( cd "$DIST" && find . -type f ! -name "$MANIFEST" -print0 | sort -z | xargs -0 sha256sum ) > "$WORK/new"
echo "  $(wc -l < "$WORK/new") fichiers dans le build"

echo "▶ Connexion au serveur et lecture du manifeste"
run_lftp "cls -1a" > "$WORK/rootlist"   # s'arrête ici si la connexion ne passe pas
if grep -qxF "$MANIFEST" "$WORK/rootlist"; then
  run_lftp "get $MANIFEST -o $(q "$WORK/old")"
  echo "  manifeste trouvé ($(wc -l < "$WORK/old") fichiers)"
else
  : > "$WORK/old"
  echo "  pas de manifeste : premier déploiement, tous les fichiers seront envoyés"
fi

# Fichiers dont la ligne « empreinte  chemin » n'existe pas dans l'ancien manifeste.
grep -vxF -f "$WORK/old" "$WORK/new" | sed -E 's/^[0-9a-f]{64} [ *]\.\///' > "$WORK/changed" || true
grep -v '\.html$' "$WORK/changed" > "$WORK/assets" || true
grep '\.html$' "$WORK/changed" > "$WORK/pages" || true
COUNT=$(wc -l < "$WORK/changed")

echo "▶ $COUNT fichier(s) à envoyer ($(wc -l < "$WORK/assets") ressources, $(wc -l < "$WORK/pages") pages)"
if [ "$COUNT" -gt 0 ]; then
  SIZE=$(cd "$DIST" && tr '\n' '\0' < "$WORK/changed" | du -ch --files0-from=- | tail -1 | cut -f1)
  echo "  volume : $SIZE"
  sed 's/^/    /' "$WORK/changed"
fi

if [ "$DRY_RUN" = "true" ]; then
  echo
  echo "▶ Fichiers présents sur le serveur mais absents du build (pour info, JAMAIS supprimés) :"
  run_lftp "find ." | sed 's#^\./##' | grep -v '/$' | sort > "$WORK/remote" || true
  ( cd "$DIST" && find . -type f | sed 's#^\./##' | sort ) > "$WORK/local"
  comm -23 "$WORK/remote" "$WORK/local" | grep -vxF "$MANIFEST" | sed 's/^/    /' || true
  echo
  echo "✋ Mode essai (DRY_RUN=true) : rien n'a été envoyé."
  exit 0
fi

if [ "$COUNT" -eq 0 ]; then
  echo "✔ Rien à envoyer, le serveur est déjà à jour."
  exit 0
fi

# Script lftp : création des dossiers, puis envoi (ressources d'abord, pages
# ensuite), puis le nouveau manifeste en tout dernier.
{
  cat "$WORK/assets" "$WORK/pages" | xargs -d '\n' -n1 dirname | sort -u | { grep -vxF '.' || true; } | while read -r d; do
    echo "mkdir -p -f $(q "$d")"
  done
  cat "$WORK/assets" "$WORK/pages" | while read -r f; do
    echo "put -O $(q "$(dirname "$f")") $(q "$DIST/$f")"
  done
  echo "put $(q "$WORK/new") -o $MANIFEST"
} > "$WORK/script.lftp"

echo "▶ Envoi en cours…"
run_lftp "source $(q "$WORK/script.lftp")"
echo "✔ Déploiement terminé : $COUNT fichier(s) envoyé(s)."
