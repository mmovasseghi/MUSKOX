#!/bin/sh
# Vendored, pinned third-party WebGL engine. Run only on a development or build machine.
set -eu
mkdir -p vendor
base="https://cdn.jsdelivr.net/npm/three@0.187.0/build"
curl --fail --location --silent --show-error "$base/three.module.js" -o vendor/three.module.js
curl --fail --location --silent --show-error "$base/three.core.js" -o vendor/three.core.js
printf 'Downloaded Three.js r187; review license at https://github.com/mrdoob/three.js/blob/master/LICENSE\n'
