# Novidades

## 29/12/2026 · Meus estudos 1.10.1

- A página inicial do YouTube volta a ser só do YouTube. O painel aparece quando você abre um vídeo, e o Meus estudos abre pelo ícone da extensão ou pelo botão do painel.

## 28/12/2026 · Meus estudos 1.10

- Extensão do Chrome em `extensao/`: módulos, próxima aula, meta diária, sequência e anotações com o minuto.
- Importa a playlist aberta e aceita links colados.
- Aba "Entender": mapa mental, resumo, pontos, passo a passo e perguntas, tudo com o minuto do vídeo.
- "Transformar aprendizado em skill", só do vídeo aberto ou do módulo inteiro: lê tudo, cria a skill com mapa mental, confere cada ideia com a legenda e instala no Claude Code.
- Versão branca e versão escura.
- Conteúdo completo de cada ponto: explicação, exemplo do vídeo e como aplicar.
- Relatório do vídeo, com opção de salvar em PDF.
- Vídeos em outros idiomas, explicados em português.
- Mapa mental que abre por assunto, com uma cor para cada um.
- Desfazer ao apagar, uso completo pelo teclado e mapa que se ajusta a telas estreitas.
- Leitor local em `leitor/`, que liga o painel ao Claude Code do computador.
- Lê cada vídeo sozinha ao abrir. Dá para desligar em Ajustes.
- Aba "Skill" própria, com o andamento no topo do painel, e "Entender de novo".
- Imagens do vídeo ilustrando as ideias, e cortes no relatório e no PDF.
- Segunda leitura, que procura o que faltou na primeira.
- A skill leva o conteúdo completo em `references/conteudo.md`.
- Painel que alarga pela borda, minimiza e mostra o título do vídeo. Ajustes refeito.
- README novo, com imagens e guia de instalação em 4 passos.
- Testes em `tests/extensao.test.mjs` (`node --test tests/extensao.test.mjs`) e `tests/test_leitor.py` (`python3 tests/test_leitor.py`).

## 28/12/2026 · Lançamento

- Adaptação do [youtube-to-agent](https://github.com/JensHeitmann/youtube-to-agent) 1.0.1, de Jens Heitmann (MIT).
- Guia de instalação e uso em português, com versão leve e completa.
- A skill reconhece pedidos em português e responde no idioma de quem pede.
- Página de pedidos prontos.
- O histórico do projeto original está em [docs/CHANGELOG-original.md](docs/CHANGELOG-original.md).
