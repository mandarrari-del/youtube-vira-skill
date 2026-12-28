# 📺 YouTube vira skill

**Cole o link de um vídeo do YouTube e o Claude Code transforma o que ele ensina em uma skill pronta para usar.**
Cada regra vem com o minuto do vídeo de onde saiu, para você conferir.

```
Você     Transforme estes vídeos em uma skill: <link 1> <link 2> <link 3>
Claude   Lê as transcrições inteiras
         Compara os vídeos e separa passos, regras e números
         Monta a skill, confere as citações e testa
         Pergunta se pode instalar
```

> Adaptação em português do [youtube-to-agent](https://github.com/JensHeitmann/youtube-to-agent), criado por **Jens Heitmann** (licença MIT). O motor é dele. Aqui estão o guia, os pedidos e os ajustes para usar em português.

## 🆕 Atualizações recentes

| Data | O que chegou | Onde |
| --- | --- | --- |
| 28/12/2026 | Lançamento: guia em português, pedidos prontos e skill que responde em português | [SKILL.md](skills/youtube-to-agent/SKILL.md) · [Pedidos prontos](docs/pedidos-prontos.md) |

Histórico completo em [NOVIDADES.md](NOVIDADES.md).

## Instalar

Você precisa do [Claude Code](https://claude.com/claude-code), de Python 3.9 ou mais novo e de git. Funciona em Mac e Linux. Não precisa de chave de API.

**Baixou o ZIP?** Descompacte e cole no Claude Code:

```
Instala a skill da pasta youtube-vira-skill que está em Downloads: roda ./install.sh --whisper none e me avisa quando estiver pronta
```

**Pelo terminal, versão leve** (recomendada para começar). Lê vídeos que têm legenda, inclusive a automática do YouTube:

```bash
git clone https://github.com/mandarrari-del/youtube-vira-skill.git
cd youtube-vira-skill && ./install.sh --whisper none
```

**Versão completa.** Também transcreve vídeos sem legenda. Baixa um modelo de voz e pode ocupar uns 3 GB:

```bash
./install.sh
```

Depois, feche e abra o Claude Code.

## Usar

1. Escolha 3 ou 4 vídeos **sobre o mesmo assunto**. Com um só também funciona, mas com vários ele separa o que se repete do que é opinião de uma pessoa.
2. Cole no Claude Code:

```
Transforme estes vídeos em uma skill:
[link 1]
[link 2]
[link 3]

Quando eu usar essa skill, quero entregar [o que você tem] e receber [o que você quer].
```

3. Responda se quer **skill**, **agente** ou os dois.
4. Peça uma tarefa real e veja se o resultado serve.

Mais exemplos em [pedidos prontos](docs/pedidos-prontos.md).

### Skill ou agente?

| | Skill | Agente |
| --- | --- | --- |
| Quando o vídeo ensina | um passo a passo | a avaliar e decidir |
| Você pede | "faça do jeito que eles ensinam" | "revise isto e diga o que arrumar primeiro" |

## Bom saber

- **Os vídeos têm dono.** Use para aprender e trabalhar. Antes de vender ou publicar uma skill feita com o vídeo de outra pessoa, peça autorização.
- **Confira antes de confiar.** A ferramenta mostra o minuto da regra, mas não garante que o vídeo está certo.
- **Roda no seu computador.** As ferramentas ficam em `~/.yt2agent`. O texto dos vídeos é lido pelo Claude, como qualquer arquivo que você abre nele.

## Remover

```bash
./install.sh --uninstall
```

## Mais

- [Documentação original, em inglês](docs/README-original.md)
- [Opções de instalação](docs/install.md) · [Problemas comuns](skills/youtube-to-agent/references/troubleshooting.md)
- [Licença MIT](LICENSE)

Projeto independente, sem ligação com o YouTube, o Google ou a Anthropic.
