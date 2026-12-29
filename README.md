![YouTube vira skill](docs/imagens/capa.png)

# YouTube vira skill

**O Claude lê o vídeo inteiro, explica o conteúdo dentro do YouTube e transforma o método em uma skill que ele mesmo passa a executar.**

Grátis, em português e sem chave de API. Usa o Claude Code que você já tem no computador.

**[Baixar o ZIP](https://github.com/mandarrari-del/youtube-vira-skill/archive/refs/heads/main.zip)** · [Instalar](#instalar) · [Como usar](#como-usar) · [Dúvidas](#dúvidas)

## 🆕 Atualizações recentes

| Data | O que chegou | Onde |
| --- | --- | --- |
| 29/12/2026 | **Extensão Meus estudos 1.10.1**: a página inicial do YouTube volta a ser só do YouTube, e o painel aparece quando você abre um vídeo | [extensao/](extensao) · [Novidades](NOVIDADES.md) |
| 28/12/2026 | **Extensão Meus estudos 1.10**: lê o vídeo sozinha, faz mapa mental, relatório em PDF, imagens do vídeo e cria a skill sem sair do YouTube | [extensao/](extensao) · [leitor/](leitor) · [Instalar](#instalar) |
| 28/12/2026 | Lançamento: guia em português, pedidos prontos e skill que responde em português | [SKILL.md](skills/youtube-to-agent/SKILL.md) · [Pedidos prontos](docs/pedidos-prontos.md) |

Histórico completo em [NOVIDADES.md](NOVIDADES.md).

## O que tem aqui

| | Para que serve | Pasta |
| --- | --- | --- |
| **Extensão do Chrome** | Painel ao lado do vídeo, com explicação, anotações e o botão de criar skill | [`extensao/`](extensao) |
| **Leitor** | Programa que liga o painel ao seu Claude Code | [`leitor/`](leitor) |
| **Skill** | Para pedir direto no Claude Code, com vários vídeos, playlist ou canal | [`skills/`](skills) |

*As imagens abaixo usam uma aula de exemplo.*

### 1. Entenda o vídeo

Abra um vídeo e o painel já começa a ler. Você recebe o resumo, os pontos principais e o passo a passo. Cada ponto traz a explicação, o exemplo e como aplicar, com o minuto para conferir.

![Painel Entender ao lado do vídeo](docs/imagens/entender.png)

### 2. Veja tudo em um mapa mental

Os assuntos abrem um por um. Clique no minuto para voltar ao trecho do vídeo.

![Mapa mental com os assuntos do vídeo](docs/imagens/mapa-mental.png)

### 3. Transforme o aprendizado em skill

O Claude monta a skill com os passos do vídeo, tira o que não tem apoio na legenda e instala no Claude Code quando você mandar. Depois é só pedir a tarefa.

![Aba Skill com os passos criados](docs/imagens/skill.png)

### 4. Organize o que você estuda

Módulos, próxima aula, meta diária e anotações com o minuto salvo.

![Página Meus estudos](docs/imagens/meus-estudos.png)

**E mais:**

- Relatório do vídeo, com cortes de imagem e opção de salvar em PDF.
- Perguntas sobre o vídeo, respondidas com o minuto.
- Vídeos em outros idiomas, explicados em português.
- Skill de um vídeo só ou de um módulo com até 12.
- Painel que alarga, minimiza e tem versão branca e preta.

## Instalar

**Você precisa de:**

- Mac ou Linux. No Windows, o caminho é o WSL, e a extensão ainda não foi testada nele.
- [Claude Code](https://claude.com/claude-code) instalado e com login, em um plano ativo.
- Google Chrome no computador.
- Python 3.9 ou mais novo.

### Passo 1: baixe e instale

[Baixe o ZIP](https://github.com/mandarrari-del/youtube-vira-skill/archive/refs/heads/main.zip), descompacte em um lugar definitivo e cole no Claude Code:

```
Instala o projeto da pasta youtube-vira-skill-main que está em Downloads: roda bash install.sh --whisper none e me avisa quando estiver pronto
```

Prefere o terminal?

```bash
git clone https://github.com/mandarrari-del/youtube-vira-skill.git
cd youtube-vira-skill
bash install.sh --whisper none
```

### Passo 2: coloque a extensão no Chrome

1. Abra `chrome://extensions`.
2. Ligue o **Modo do desenvolvedor**, no canto de cima.
3. Clique em **Carregar sem compactação** e escolha a pasta `extensao`.

Não apague nem mude essa pasta de lugar: o Chrome lê a extensão dali.

### Passo 3: ligue o leitor

No terminal, dentro da pasta do projeto:

```bash
bash leitor/iniciar.command
```

Deixe essa janela aberta enquanto usa. Ligue de novo quando reiniciar o computador.

### Passo 4: abra um vídeo

Recarregue o YouTube e abra um vídeo com legenda. O painel aparece do lado direito.

## Como usar

**No YouTube:** abra o vídeo, leia a aba **Entender** e, se quiser que o Claude faça aquilo por você, vá na aba **Skill** e clique em **Criar skill deste vídeo**. Depois de instalar, o painel mostra o comando para chamar no Claude Code.

**No Claude Code:** para juntar vários vídeos do mesmo assunto, cole:

```
Transforme estes vídeos em uma skill:
[link 1]
[link 2]
[link 3]

Quando eu usar essa skill, quero entregar [o que você tem] e receber [o que você quer].
```

Esse caminho é mais demorado e mais completo: compara os vídeos, separa o que se repete do que é opinião de uma pessoa e testa a skill antes de entregar. Mais exemplos em [pedidos prontos](docs/pedidos-prontos.md).

## Dúvidas

<details><summary><b>É grátis mesmo?</b></summary>

O projeto é grátis e aberto. O que ele usa é o seu plano do Claude: cada leitura gasta uma parte do seu limite. Para gastar menos, desligue **Ler cada vídeo sozinho** em Ajustes.
</details>

<details><summary><b>Funciona com qualquer vídeo?</b></summary>

O vídeo precisa ter legenda, mesmo que seja a automática do YouTube. O Claude lê a fala. O que só aparece na tela, sem ninguém falar, não entra na explicação. Para vídeos sem legenda, use a skill no Claude Code e instale a versão completa com `bash install.sh`, que baixa um modelo de voz e pode ocupar uns 3 GB.
</details>

<details><summary><b>Funciona no celular?</b></summary>

Não. A extensão é do Chrome no computador.
</details>

<details><summary><b>Para onde vão os meus dados?</b></summary>

Não existe servidor nosso. Módulos e anotações ficam no seu navegador. Legendas e skills ficam em `~/.yt2agent/estudos`. A legenda, as suas perguntas e as anotações vão para o Claude responder, pela sua conta.

O leitor só atende o seu computador, e o Claude roda sem ferramentas no painel: um texto malicioso na legenda não mexe nos seus arquivos.
</details>

<details><summary><b>O painel diz que o leitor está desligado</b></summary>

Rode `bash leitor/iniciar.command` na pasta do projeto e deixe a janela aberta. Sem ele, módulos e anotações continuam funcionando.
</details>

<details><summary><b>Fechei o painel. Como volto?</b></summary>

No vídeo, clique em **Abrir Meus estudos**, no canto de baixo. Em qualquer página do YouTube, o ícone da extensão também abre.
</details>

<details><summary><b>Como atualizo?</b></summary>

Baixe a versão nova por cima da mesma pasta, rode o passo 1 de novo e, no painel, vá em **Ajustes** e **Atualizar extensão**. Não remova a extensão, porque remover apaga módulos e anotações. Baixe uma cópia em Ajustes antes.
</details>

<details><summary><b>Posso vender ou publicar a skill que eu criar?</b></summary>

O conteúdo é de quem gravou o vídeo. Use para aprender e trabalhar. Antes de vender ou publicar uma skill feita com o vídeo de outra pessoa, peça autorização.
</details>

<details><summary><b>Posso confiar em tudo que ele diz?</b></summary>

Confira. A ferramenta mostra o minuto de cada ponto, mas a IA pode errar e o vídeo também.
</details>

## Remover

```bash
bash install.sh --uninstall
```

A extensão sai em `chrome://extensions`, no botão **Remover**.

## Créditos

- O motor da skill é o [youtube-to-agent](https://github.com/JensHeitmann/youtube-to-agent), criado por **Jens Heitmann** (licença MIT). Este projeto é uma adaptação em português, com o painel e o leitor feitos aqui.
- A ideia de estudar com um painel dentro do YouTube veio do **Nando** ([@nando0x_](https://x.com/nando0x_)).
- Fonte do painel: [Inter](https://github.com/rsms/inter), licença [SIL OFL](extensao/LICENCA-INTER.txt).
- Feito por [Felipe Mandarrari](https://www.instagram.com/felipemandarrari/).

[Licença MIT](LICENSE) · [Documentação original, em inglês](docs/README-original.md) · [Opções de instalação](docs/install.md) · [Problemas comuns](skills/youtube-to-agent/references/troubleshooting.md)

Projeto independente, sem ligação com o YouTube, o Google ou a Anthropic.
