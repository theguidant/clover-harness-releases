#!/bin/sh
# Adds version 0.49.0 of Clover Harness to the project in whose folder it is run. It moves the folder it is
# in to the version's place on this machine, fetches the Node the harness runs on, and starts the harness's setup.
# What is on the machine already is left as it is. It is part of a release: a change to it is made in the harness.
case "$0" in
  */*) harness_copy=${0%/*} ;;
  *) harness_copy=. ;;
esac
harness_copy=$(CDPATH= cd -- "$harness_copy" && pwd)
# A folder that cannot be entered was named by the shell on the line above.
[ -n "$harness_copy" ] || exit 1
harness_real=$(CDPATH= cd -- "$harness_copy" && pwd -P)
# It sets up the folder it is run in, and that folder is about to be moved when it is the clone.
case "$(pwd -P)"/ in
  "$harness_real"/*)
    printf '%s %s.\n' 'Clover Harness cannot be added: it is run inside the folder this script is in, and it sets up the project in whose folder it is run. Go to the project'\''s folder, then run it from there. The script is in' "$harness_copy" >&2
    exit 1
    ;;
esac
# With no home folder known, the harness's folder would be made at the root of the disk.
case "${XDG_DATA_HOME:-}" in
  /*) ;;
  *)
    if [ -z "${HOME:-}" ]; then
      printf '%s\n' 'Clover Harness cannot be added: no home folder is known to keep the harness in: HOME is not set. Set it, then try again.' >&2
      exit 1
    fi
    ;;
esac
case "${XDG_DATA_HOME:-}" in
  /*) harness_shared="$XDG_DATA_HOME"/clover-harness ;;
  *) harness_shared="$HOME"/.local/share/clover-harness ;;
esac
if [ ! -e "$harness_copy"/.git ]; then
  printf '%s %s.\n' 'Clover Harness cannot be added: the folder this script is in is no git clone of the harness'\''s releases, so a project set up from it could not fetch the harness on another machine. Use the line in the README of the harness'\''s releases. The folder is' "$harness_copy" >&2
  exit 1
fi
harness_earlier="${harness_shared%/*}"/agent-harness
if [ ! -e "$harness_shared" ] && [ -d "$harness_earlier" ] && [ ! -L "$harness_earlier" ]; then
  if ! { mv "$harness_earlier" "$harness_shared" && ln -s "${harness_shared##*/}" "$harness_earlier"; }; then
    printf '%s %s.\n' 'Clover Harness cannot be added: the folder it keeps on this machine could not get its new name. What went wrong is said above. Put that right, then try again. It is' "$harness_earlier" >&2
    exit 1
  fi
fi
if [ -d "$harness_shared"/"harness/0.49.0" ] && [ ! -f "$harness_shared"/"harness/0.49.0/dist/cli.js" ]; then
  printf '%s %s.\n' 'Clover Harness cannot be added: version 0.49.0 is on this machine in part only: its folder holds no program. Remove that folder, then try again. It is' "$harness_shared"/"harness/0.49.0" >&2
  exit 1
fi
if [ ! -f "$harness_shared"/"harness/0.49.0/dist/cli.js" ]; then
  harness_part="$harness_shared"/"harness/0.49.0".$$.part
  # A run that was stopped leaves its folder behind. One under this run's own number is in the way, and is taken away.
  rm -rf "$harness_part"
  if ! mkdir -p "$harness_shared"/"harness" || ! mv "$harness_copy" "$harness_part" || ! mv "$harness_part" "$harness_shared"/"harness/0.49.0"; then
    printf '%s %s.\n' 'Clover Harness cannot be added: version 0.49.0 could not be put at its place on this machine. What went wrong is said above. Its place is' "$harness_shared"/"harness/0.49.0" >&2
    exit 1
  fi
  printf '%s\n' 'Version 0.49.0 of Clover Harness is on this machine now.' >&2
elif [ "$harness_real" != "$(CDPATH= cd -- "$harness_shared"/"harness/0.49.0" && pwd -P)" ]; then
  printf '%s\n' 'Version 0.49.0 of Clover Harness is on this machine already.' >&2
fi
if [ ! -x "$harness_shared"/"data/installs/node/22.24.0/bin/node" ]; then
  printf '%s\n' 'Fetching the Node Clover Harness runs on. This happens once on a machine and can take a few minutes.' >&2
  if ! sh "$harness_shared"/"harness/0.49.0"/"starters/node.sh" "$harness_shared" >&2; then
    printf '%s\n' 'Clover Harness cannot be added: the Node it runs on could not be fetched. What went wrong is said above. Put that right, then try again.' >&2
    exit 1
  fi
fi
if [ ! -x "$harness_shared"/"data/installs/node/22.24.0/bin/node" ] || [ ! -f "$harness_shared"/"harness/0.49.0/dist/cli.js" ]; then
  printf '%s %s.\n' 'Clover Harness cannot be added: version 0.49.0 of its program, or the Node that runs it, is not on this machine, also after it was fetched. It is looked for in' "$harness_shared" >&2
  exit 1
fi
case "${XDG_BIN_HOME:-}" in
  /*) harness_bin=$XDG_BIN_HOME ;;
  *) harness_bin=${HOME:+$HOME/.local/bin} ;;
esac
harness_command="$harness_bin"/harness
if [ -z "$harness_bin" ]; then
  printf '%s\n' 'The harness command is not put on this machine: no folder is known for it, as HOME is not set. So `harness add` is not on this machine; the line in the README of the harness'\''s releases still adds the harness.' >&2
elif [ -e "$harness_command" ] && ! { IFS= read -r harness_line && IFS= read -r harness_line && { [ "$harness_line" = '# Clover Harness'\''s command, put here by its add script, which replaces it on each run.' ] || [ "$harness_line" = '# The agent harness'\''s command, put here by its add script, which replaces it on each run.' ]; }; } < "$harness_command"; then
  printf '%s %s.\n' 'A program named harness that is not Clover Harness'\''s is in the way, and is left as it is. So `harness add` is not on this machine; the line in the README of the harness'\''s releases still adds the harness. It is' "$harness_command" >&2
elif ! { mkdir -p "$harness_bin" && printf '%s' '#!/bin/sh
# Clover Harness'\''s command, put here by its add script, which replaces it on each run.
# harness add, in the folder of a project: adds the newest release of Clover Harness to it.
# harness update, in any folder: puts the newest release on this machine, for the dashboard and the app, and in every project on it.
# harness dashboard and harness app, in any folder: open the dashboard in the browser, or as an app.
case "${1:-}" in
  add)
    shift
    (d=$(mktemp -d) && trap '\''rm -rf "$d"'\'' EXIT && git -c http.lowSpeedLimit=1000 -c http.lowSpeedTime=60 clone --quiet --depth 1 --branch releases -- '\''https://github.com/theguidant/clover-harness-releases.git'\'' "$d"/harness && sh "$d"/harness/add.sh "$@")
    ;;
  update)
    (d=$(mktemp -d) && trap '\''rm -rf "$d"'\'' EXIT && git -c http.lowSpeedLimit=1000 -c http.lowSpeedTime=60 clone --quiet --depth 1 --branch releases -- '\''https://github.com/theguidant/clover-harness-releases.git'\'' "$d"/harness && sh "$d"/harness/add.sh --every-project)
    ;;
  dashboard | app)
    case "${XDG_DATA_HOME:-}" in
      /*) harness_shared="$XDG_DATA_HOME"/clover-harness ;;
      *) harness_shared="$HOME"/.local/share/clover-harness ;;
    esac
    if [ ! -x "$harness_shared"/"data/installs/node/22.24.0/bin/node" ] || [ ! -f "$harness_shared"/"harness/0.49.0/dist/cli.js" ]; then
      printf '\''%s\n'\'' '\''Clover Harness cannot run: version 0.49.0 of its program, or the Node that runs it, is not on this machine. Run harness update, then try again.'\'' >&2
      exit 1
    fi
    exec "$harness_shared"/"data/installs/node/22.24.0/bin/node" "$harness_shared"/"harness/0.49.0/dist/cli.js" "$@"
    ;;
  *)
    printf '\''%s\n'\'' '\''Usage:'\'' >&2
    printf '\''%s\n'\'' '\''  harness add        adds the newest release of Clover Harness to the project in this folder'\'' >&2
    printf '\''%s\n'\'' '\''  harness update     puts the newest release on this machine, for the dashboard and the app, and in every project on it'\'' >&2
    printf '\''%s\n'\'' '\''  harness dashboard  opens the dashboard of every project in the browser'\'' >&2
    printf '\''%s\n'\'' '\''  harness app        puts the dashboard'\''\'\'''\''s app in /Applications and opens it'\'' >&2
    exit 2
    ;;
esac
' > "$harness_command.$$" && chmod 755 "$harness_command.$$" && mv -f "$harness_command.$$" "$harness_command"; }; then
  rm -f "$harness_command.$$"
  printf '%s %s.\n' 'The harness command could not be put on this machine. What went wrong is said above. So `harness add` is not on this machine; the line in the README of the harness'\''s releases still adds the harness. Its place is' "$harness_command" >&2
else
  case ":$PATH:" in
    *:"$harness_bin":*) ;;
    *)
      printf '%s\n' 'To run `harness add` in any project, add the folder of the harness command to your PATH, with a line such as this one in your shell'\''s settings:' >&2
      printf '    export PATH="%s:$PATH"\n' "$harness_bin" >&2
      ;;
  esac
fi
case "${1:-}" in
  --every-project | --machine-only)
    exec "$harness_shared"/"data/installs/node/22.24.0/bin/node" "$harness_shared"/"harness/0.49.0/dist/cli.js" projects update
    ;;
esac
exec "$harness_shared"/"data/installs/node/22.24.0/bin/node" "$harness_shared"/"harness/0.49.0/dist/cli.js" setup "$@"
