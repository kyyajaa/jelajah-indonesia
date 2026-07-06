#!/usr/bin/env bash
OUT="public/images"
mkdir -p "$OUT"

# filename|unsplash_slug_id
map=(
  "prambanan|OIjcqgL1Y7A"
  "diving|TZF6RDa9Q4s"
  "coral|hn721QnWNQs"
  "kecak|uGJzm_cc8gk"
  "sate|sjZwWcUuqko"
  "surfing|MMqH7YVFkXg"
  "waterfall|cVFjQGaU9DI"
  "bromo-alt|aB46yUmsMp0"
  "gili-boat|ODvfqx-Ek-E"
  "toba-aerial|i1KZqSQyoK8"
  "rice-wide|RxX3tQ9-o6M"
  "padar-path|S7cqMbqwD6o"
  "komodo-alt|XTH4JgHFbqA"
  "ijen-lake|7BtmZv0M4Xk"
)

for entry in "${map[@]}"; do
  IFS='|' read -r name slug <<< "$entry"
  url="https://unsplash.com/photos/${slug}/download?w=1600&q=80&fm=jpg"
  curl -sL --retry 3 -A "Mozilla/5.0" "$url" -o "$OUT/${name}.jpg"
  sz=$(stat -c%s "$OUT/${name}.jpg" 2>/dev/null || echo 0)
  echo "$name -> ${sz} bytes"
done
echo "DONE"
