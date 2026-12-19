#!/bin/sh
# Música y efectos de los reels POV (Mixkit, licencia gratuita de Mixkit: uso libre en vídeos, también comerciales).
# Los WAV de public/ no se suben al repositorio: este script los vuelve a crear.
set -e
cd "$(dirname "$0")/.."
T=$(mktemp -d)
bajar() { curl -s -m 60 "https://assets.mixkit.co/$1" -o "$T/$2.mp3"; }
bajar music/871/871.mp3 tension            # «Fright Night»
bajar active_storage/sfx/1686/1686-preview.mp3 retumbo     # «Underground explosion impact echo»
bajar active_storage/sfx/2782/2782-preview.mp3 explosion   # «Epic impact afar explosion»
bajar active_storage/sfx/351/351-preview.mp3 gritos        # «Trailer screaming people annihilation»
bajar active_storage/sfx/361/361-preview.mp3 ciudad        # «City downtown crowd ambience»
bajar active_storage/sfx/1278/1278-preview.mp3 trueno      # «Distant thunder explosion»
F="ffmpeg -hide_banner -loglevel error -y"
$F -ss 3.5 -t 60 -i "$T/tension.mp3" -af "afade=t=in:d=0.3" -ar 48000 -ac 2 public/musica/tension.wav
$F -i "$T/retumbo.mp3" -ar 48000 -ac 2 public/sfx/retumbo.wav
$F -i "$T/explosion.mp3" -ar 48000 -ac 2 public/sfx/explosion.wav
$F -t 6 -i "$T/gritos.mp3" -af "afade=t=out:st=4.5:d=1.5" -ar 48000 -ac 2 public/sfx/gritos.wav
$F -ss 10 -t 6 -i "$T/ciudad.mp3" -af "afade=t=in:d=0.4,afade=t=out:st=4.5:d=1.5" -ar 48000 -ac 2 public/sfx/ciudad.wav
$F -t 7 -i "$T/trueno.mp3" -af "afade=t=out:st=5.5:d=1.5" -ar 48000 -ac 2 public/sfx/trueno.wav
rm -rf "$T"
echo "Sonidos POV listos."
