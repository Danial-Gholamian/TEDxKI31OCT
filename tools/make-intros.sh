#!/bin/bash
# Builds the 2.6 s intro animation for each year on the Events page from its poster.
# Each one ends on the exact poster. Needs ffmpeg (brew install ffmpeg).
# usage (from the project folder): bash tools/make-intros.sh
# reads images/posters/*.webp, writes videos/intros/<year>.mp4 (640 x 800)
set -euo pipefail
SRC="images/posters"; FINAL="videos/intros"
OUT="$(mktemp -d)"; B="$OUT/base"; mkdir -p "$B" "$FINAL"
trap 'rm -rf "$OUT"' EXIT
ENC=(-c:v libx264 -preset slow -crf 20 -pix_fmt yuv420p -r 30 -movflags +faststart -an)
L=(-loop 1 -framerate 30 -t 2.6)

base() { ffmpeg -loglevel error -y -i "$SRC/$1" -vf "scale=800:1000:flags=lanczos,format=rgb24" "$B/$2.png"; }
base paradox.webp paradox
base momentum.webp momentum
base letters.webp letters
base lights.webp lights
base butterfly.webp butterfly
base ctrl.webp ctrl
base mirage.webp mirage

# ease-out cubic of p in [0,1]: 1-(1-p)^3

# 2027 PARADOX: left half drops in from the top, right half rises from the bottom, they lock at 1.6 s
ffmpeg -loglevel error -y "${L[@]}" -i "$B/paradox.png" -filter_complex "
color=black:s=800x1000:r=30:d=2.6[bg];
[0]split[a][b];
[a]crop=410:1000:0:0[l];
[b]crop=390:1000:410:0[r];
[bg][l]overlay=x=0:y='-1000*pow(1-min(t/1.6,1),3)'[t1];
[t1][r]overlay=x=410:y='1000*pow(1-min(t/1.6,1),3)',format=yuv420p" "${ENC[@]}" "$OUT/2027.mp4"

# 2026 MOMENTUM: the poster ripples out from the pendulum ball, with a red ring on the edge
R="(820*(1-pow(1-min(T/1.9,1),3)))"
D="hypot(X-410,Y-456)"
M="clip(($R-$D)/60,0,1)"
RING="(exp(-pow(($R-$D)/9,2))*(1-min(T/1.9,1)))"
ffmpeg -loglevel error -y "${L[@]}" -i "$B/momentum.png" -vf "format=gbrp,geq=r='min(255,r(X,Y)*$M+235*$RING)':g='g(X,Y)*$M':b='min(255,b(X,Y)*$M+40*$RING)',format=yuv420p" "${ENC[@]}" "$OUT/2026.mp4"

# 2025 UNWRITTEN LETTERS: written on line by line, left to right, like a letter being typed
P="clip((T-floor(Y/125)*0.19)/0.3,0,1)"
W="clip(((1-pow(1-$P,3))*840-X)/40,0,1)"
ffmpeg -loglevel error -y "${L[@]}" -i "$B/letters.png" -vf "format=gbrp,geq=r='r(X,Y)*$W':g='g(X,Y)*$W':b='b(X,Y)*$W',format=yuv420p" "${ENC[@]}" "$OUT/2025.mp4"

# 2024 LIGHTS OUT: dark, then flickers on like a stage light
K="if(lt(T,0.3),0,if(lt(T,0.38),0.85,if(lt(T,0.55),0.04,if(lt(T,0.61),0.55,if(lt(T,0.85),0.02,if(lt(T,0.92),1,if(lt(T,1.02),0.12,if(lt(T,1.7),0.35+0.65*(1-pow(1-(T-1.02)/0.68,3)),1))))))))"
ffmpeg -loglevel error -y "${L[@]}" -i "$B/lights.png" -vf "format=gbrp,geq=r='r(X,Y)*$K':g='g(X,Y)*$K':b='b(X,Y)*$K',format=yuv420p" "${ENC[@]}" "$OUT/2024.mp4"

# 2023 THE BUTTERFLY EFFECT: starts close on the small butterfly and pulls back to the whole poster
ffmpeg -loglevel error -y -i "$B/butterfly.png" -vf "scale=3200:4000:flags=lanczos,zoompan=z='1+5*pow(1-min(on/60,1),3)':x='2344*(1-1/zoom)':y='1504*(1-1/zoom)':d=78:s=800x1000:fps=30,format=yuv420p" "${ENC[@]}" "$OUT/2023.mp4"

# 2022 CTRL+R: glitches like a screen refreshing (shifted bands, colour split), then snaps clean
A="pow(max(0,1-T/1.5),2)"
H1="(sin(floor(Y/31)*12.9898+floor(T*15)*78.233)*43758.5453)"
H2="(sin(floor(Y/31)*93.989+floor(T*15)*67.345)*24634.6345)"
DX="($A*(($H1-floor($H1))-0.5)*560*gt($H2-floor($H2),0.5))"
ffmpeg -loglevel error -y "${L[@]}" -i "$B/ctrl.png" -vf "format=gbrp,geq=r='r(X+$DX+$A*20,Y)':g='g(X+$DX,Y)':b='b(X+$DX-$A*20,Y)',format=yuv420p" "${ENC[@]}" "$OUT/2022.mp4"

# 2021 FROM MIRAGE TO OASIS: fades in through a heat-haze shimmer that settles
AM="(24*pow(max(0,1-T/2.1),2))"
DXM="($AM*sin(Y/14+T*14)+0.5*$AM*sin(Y/37-T*9))"
DYM="(0.4*$AM*sin(X/23+T*11))"
F="min(T/0.6,1)"
ffmpeg -loglevel error -y "${L[@]}" -i "$B/mirage.png" -vf "format=gbrp,geq=r='r(X+$DXM,Y+$DYM)*$F':g='g(X+$DXM,Y+$DYM)*$F':b='b(X+$DXM,Y+$DYM)*$F',format=yuv420p" "${ENC[@]}" "$OUT/2021.mp4"

# final size for the site (the 2022 glitch is noisy, so it gets stronger compression)
for y in 2021 2022 2023 2024 2025 2026 2027; do
  crf=23; [ "$y" = 2022 ] && crf=27
  ffmpeg -loglevel error -y -i "$OUT/$y.mp4" -vf "scale=640:800:flags=lanczos" -c:v libx264 -preset slow -crf "$crf" \
    -profile:v high -pix_fmt yuv420p -movflags +faststart -an "$FINAL/$y.mp4"
done
ls -la "$FINAL"
