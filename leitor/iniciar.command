#!/bin/bash
cd "$(dirname "$0")" || exit 1
# Tem mais de uma conta do Claude? Escolha a do leitor em conta.local (não vai para o GitHub).
[ -f conta.local ] && . ./conta.local
exec python3 leitor.py
