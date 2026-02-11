# Language Evolution Simulator

A browser-based tool for simulating phonological and semantic change in a small lexicon. It supports lemma grouping, polysemy splitting, probabilistic merging, and script-based spelling generation.

## Features
- IPA parsing and pronunciation evolution
- Lemma grouping with variants and inflections
- Polysemy splitting and probabilistic merging
- Script-based spelling output (modern and ancient scripts)
- History timeline and event log

## Input Format
Each line uses the following format:

```
word | ipa | lemma-word | meaning | pos | inflection-type | gender | layer
```

Meanings can be comma-separated to represent polysemy (e.g. `water,river`).

## Running
Open [index.html](index.html) in a browser. If you use VS Code, you can launch with the provided debugger configs in [.vscode/launch.json](.vscode/launch.json).

## Notes
- Spellings are generated from pronunciation based on the selected writing system.
- Inflection spellings are generated dynamically for the current script.

## License
MIT
