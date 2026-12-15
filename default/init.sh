# shellcheck shell=bash
if command -v mise &> /dev/null; then
  eval "$(mise activate bash)"
fi

if command -v starship &> /dev/null; then
  eval "$(starship init bash)"
fi

# Ctrl-R searches the history with fzf. The empty commands leave Ctrl-T and
# Alt-C on their readline defaults.
if command -v fzf &> /dev/null; then
  FZF_CTRL_T_COMMAND='' FZF_ALT_C_COMMAND='' eval "$(fzf --bash)"
fi
