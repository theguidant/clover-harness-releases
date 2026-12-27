#!/bin/sh
# Written by Clover Harness when this version was released. It is part of the version: do not change it.
# Puts the Node the harness runs on into the shared folder named as its one argument, on a machine that has
# neither mise nor that Node. mise's own starter beside this script fetches the pinned mise when it is not
# there, and mise installs the Node on the harness's tool list, checked against the list's lock file.
set -eu
shared=$1
case "$0" in
  */*) here=${0%/*} ;;
  *) here=. ;;
esac
here=$(CDPATH= cd -- "$here" && pwd)
list=$(CDPATH= cd -- "$here"/../"catalog/tools" && pwd)
# The person's own mise variables are dropped, and every folder mise keeps is inside the shared folder.
for name in $(env | sed -n 's/^\(MISE_[A-Za-z0-9_]*\)=.*/\1/p'); do
  unset "$name"
done
export HOME="$shared"/"home"
export XDG_CACHE_HOME="$shared"/"home/.cache"
export XDG_CONFIG_HOME="$shared"/"home/.config"
export XDG_DATA_HOME="$shared"/"home/.local/share"
export XDG_STATE_HOME="$shared"/"home/.local/state"
export MISE_DATA_DIR="$shared"/"data"
export MISE_CACHE_DIR="$shared"/"cache"
export MISE_STATE_DIR="$shared"/"state"
export MISE_CONFIG_DIR="$shared"/"config"
export MISE_GLOBAL_CONFIG_FILE="$shared"/"config/mise.toml"
export MISE_SYSTEM_CONFIG_DIR="$shared"/"system"
export MISE_TRUSTED_CONFIG_PATHS="$list"
export MISE_CEILING_PATHS="${list%/*}"
export MISE_YES=1
mkdir -p "$HOME"
mise="$shared"/"mise/2026.12.5/mise"
if [ -x "$mise" ]; then
  exec "$mise" --cd "$list" install --locked --quiet node
fi
if ! command -v bash >/dev/null 2>&1; then
  printf '%s\n' 'The Node Clover Harness runs on cannot be fetched: the fetch needs bash, and no bash program is on the PATH.' >&2
  exit 1
fi
# mise's starter writes the program to the place it is told, piece by piece. Two fetches at once would write the
# same file, so each is told a place of its own beside the real one, and puts its file there in one step.
part="$mise".$$.part
trap 'rm -f "$part"' EXIT
MISE_INSTALL_PATH="$part" bash "$here"/mise --cd "$list" install --locked --quiet node
mv -f "$part" "$mise"
