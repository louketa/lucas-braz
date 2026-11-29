#!/usr/bin/env bash
# Gera as versoes web (webp/mp4 leves) do portfolio 3D a partir da pasta
# Portfolio_3D da Area de Trabalho. Saida em public/3d/. Idempotente.
set -euo pipefail
SRC="${1:-/mnt/c/Users/blubs/OneDrive/Área de Trabalho/Portfolio_3D}"
OUT="$(cd "$(dirname "$0")/.." && pwd)/public/3d"
mkdir -p "$OUT"/{shotgun,monza,pato,roqueiro,cenarios,models}

img() { # origem destino largura
  ffmpeg -loglevel error -y -i "$1" -vf "scale='min($3,iw)':-2" -c:v libwebp -quality 82 "$2"
}
vid() { # origem destino altura-max crf [extra...]
  local in="$1" out="$2" h="$3" crf="$4"; shift 4
  ffmpeg -loglevel error -y -i "$in" "$@" -vf "scale=-2:'min($h,ih)'" -c:v libx264 -preset slow -crf "$crf" \
    -pix_fmt yuv420p -movflags +faststart "$out"
}
poster() { ffmpeg -loglevel error -y -ss "$3" -i "$1" -frames:v 1 -vf "scale='min(1280,iw)':-2" -c:v libwebp -quality 80 "$2"; }

S="$SRC/05_Royal_Enfield_Shotgun650"
for f in "$S"/renders/*.png; do img "$f" "$OUT/shotgun/$(basename "${f%.png}").webp" 2000; done
mkdir -p "$OUT/shotgun/cores"
for f in "$S"/renders/cores/*.png; do img "$f" "$OUT/shotgun/cores/$(basename "${f%.png}").webp" 1800; done
vid "$S/videos/shotgun650_orbita_1080p.mp4" "$OUT/shotgun/shotgun_orbit.mp4" 1080 27 -an
poster "$OUT/shotgun/shotgun_orbit.mp4" "$OUT/shotgun/shotgun_orbit.webp" 0

M="$SRC/01_Monza_Tubarao"
for f in "$M"/renders/*.png; do img "$f" "$OUT/monza/$(basename "${f%.png}").webp" 1600; done
vid "$M/videos/monza_rua_1080p.mp4" "$OUT/monza/monza_rua.mp4" 720 27 -an
vid "$M/videos/monza_estudio.mp4" "$OUT/monza/monza_estudio.mp4" 720 27 -an
poster "$OUT/monza/monza_rua.mp4" "$OUT/monza/monza_rua.webp" 6

D="$SRC/02_Mascote_Pato_Ensina"
for f in "$D"/02_renders_blender/patinho_gabi/*.png "$D"/02_renders_blender/pato_homem/*.png "$D"/03_poses/*.png; do
  img "$f" "$OUT/pato/$(basename "${f%.png}").webp" 900; done
img "$D/02_renders_blender/folha_expressoes.png" "$OUT/pato/folha_expressoes.webp" 1800
img "$D/banner_pato_ensina_2560x1440.png" "$OUT/pato/banner.webp" 1920
for f in "$D"/05_cenarios_3d/*.png; do img "$f" "$OUT/cenarios/$(basename "${f%.png}").webp" 900; done
vid "$D/06_videos/pato_mascote_16_expressoes.mp4" "$OUT/pato/showcase.mp4" 960 28 -an
poster "$OUT/pato/showcase.mp4" "$OUT/pato/showcase.webp" 3
cp "$D/01_modelos/pato_ensina_gabi_padrao.glb" "$OUT/models/pato_gabi.glb"
cp "$D/01_modelos/pato_ensina_homem.glb" "$OUT/models/pato_homem.glb"

R="$D/07_gta6_pc_pato_roqueiro_e_moto"
for f in "$R"/stills/*.png; do img "$f" "$OUT/roqueiro/$(basename "${f%.png}").webp" 1080; done
vid "$R/clipes/abertura_moto_7s.mp4" "$OUT/roqueiro/abertura_moto.mp4" 1280 26 -c:a aac -b:a 128k
vid "$R/clipes/fecho_pato_roqueiro.mp4" "$OUT/roqueiro/fecho.mp4" 1280 26 -c:a aac -b:a 128k
poster "$OUT/roqueiro/abertura_moto.mp4" "$OUT/roqueiro/abertura_moto.webp" 1.0

du -sh "$OUT"; find "$OUT" -type f | wc -l
