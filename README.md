# Clover Harness releases

Each commit of this branch is one version of Clover Harness as a machine runs it: the built program, its catalog and the scripts that put it on a machine. The source is on the other branches.

## Adding the harness to a project

Run this in the project's folder, in a terminal:

    (d=$(mktemp -d) && trap 'rm -rf "$d"' EXIT && git -c http.lowSpeedLimit=1000 -c http.lowSpeedTime=60 clone --quiet --depth 1 --branch releases -- 'https://github.com/theguidant/clover-harness-releases.git' "$d"/harness && sh "$d"/harness/add.sh)

The line fetches the newest commit of this branch and runs `add.sh` from there. The script does four things.

1. It moves the copy to your own data folder, `~/.local/share/clover-harness` unless `XDG_DATA_HOME` names another. This happens once for each version.
2. It fetches the Node the harness runs on into the same folder. This happens once on a machine and can take a few minutes.
3. It puts the `harness` command in `~/.local/bin`, unless `XDG_BIN_HOME` names another folder. When that folder is not on your PATH, it prints the line to add to your shell's settings; it changes none of them itself.
4. It runs the harness's setup in the project, which asks its questions in the terminal.

After the first time, `harness add` in a project's folder does the same with the newest version.

`harness update`, in any folder, puts the newest version on your machine for the dashboard and the app, and runs its setup in every project on your machine. Commit the harness files it changes in each project.

`harness dashboard`, in any folder, opens the dashboard of all your projects in the browser. On a Mac, `harness app` opens it as an app.

The dashboard's server and the app write their logs in the same data folder, in `logs/harness` and `logs/app`, a file per day.

Commit what setup writes. A copy of the project on another machine then fetches the harness by itself, the first time the harness runs there.

The line needs git, signed in so that it may read this repository.

On a machine that signs in to github.com with an SSH key only, run this once first. It makes git read the HTTPS addresses of github.com over SSH.

    git config --global url."git@github.com:".insteadOf "https://github.com/"

## Moving a project from an earlier version

Run `harness add`, or the same line, in the project's folder.
