# Manual do KanaVoice Studio

O KanaVoice Studio transforma roteiros em voz usando o Gemini, do Google. Serve para locução, spots de rádio, vídeos, aulas, audiobooks e diálogos com vários personagens. Funciona no Windows e no macOS.

Dentro do programa, a tecla **F1** abre esta mesma ajuda.

## 1. Primeiro uso

1. Abra o programa. O assistente pede o idioma da interface.
2. Cole a key do Gemini e clique em **Testar key**. A key é grátis no [Google AI Studio](https://aistudio.google.com/apikey). O teste só lista um modelo e não gasta cota.
3. Escolha **Abrir um exemplo** ou **Começar do zero**.

A key fica guardada no cofre do sistema: o Gerenciador de Credenciais no Windows, as Chaves no Mac. Ela nunca vai para um arquivo nem para o log. Para trocar ou apagar a key, use **Configurações → Key do Gemini**.

## 2. A tela principal

| Área | O que faz |
|---|---|
| Barra do topo | Mostra o menu **Arquivo**, o nome do projeto › o nome do roteiro aberto (dá pra editar os dois ali) e se o projeto está salvo. Tem também **Gerar tudo** e **Exportar**. |
| Navegação (esquerda) | Leva à lista de **Roteiros**, aos blocos do roteiro aberto (logo abaixo, com o nome dele), às Vozes e aos Exemplos. Embaixo ficam Ajuda, tema e Configurações. |
| Roteiro (centro) | Guarda os blocos de texto. Cada bloco vira um trecho de áudio. |
| Painel de voz (direita) | Mostra a voz do bloco selecionado, os personagens, a voz padrão e a pausa entre blocos. |
| Linha do tempo (rodapé) | Mostra o roteiro inteiro com a duração de cada bloco. Clique para tocar a partir daquele ponto. |

## 3. Vários roteiros num projeto

Um projeto pode ter vários roteiros: por exemplo, as versões de 30 e de 15 segundos de um spot, ou os episódios de uma série. Cada roteiro tem seus blocos, sua pausa entre blocos e seus áudios. Personagens, pronúncia e voz padrão são do projeto e valem para todos os roteiros.

- Em **Roteiros** (navegação à esquerda) fica a lista. Clique num roteiro para abrir os blocos dele.
- **Novo roteiro** cria um roteiro vazio e já abre.
- No menu **⋯** de cada roteiro: renomear, duplicar (a cópia aproveita os áudios já gerados), mover para cima ou para baixo e apagar. Também dá para arrastar pela alça. Apagar pede confirmação e pode ser desfeito logo em seguida.
- Enquanto um áudio está sendo gerado, não dá para trocar de roteiro. Espere terminar ou cancele.
- Projetos antigos, de antes dessa função, abrem como um projeto de um roteiro só.

## 4. Escrever o roteiro

- **Novo bloco**: Ctrl+N (⌘N no Mac). Ele entra logo abaixo do bloco selecionado.
- **Mudar a ordem**: arraste o bloco pela alça.
- **Importar** um `.txt` ou `.md`: cada parágrafo vira um bloco.
- **Buscar e substituir**: Ctrl+F. Vale para o roteiro inteiro.
- **Desfazer e refazer**: Ctrl+Z e Ctrl+Shift+Z. No Windows, Ctrl+Y também refaz. Valem para o roteiro inteiro, não só para o campo em que você está digitando.
- **Tags de emoção** entre colchetes mudam o jeito de falar só naquele trecho. Exemplos: `[sussurrando]`, `[rindo]`, `[empolgado]`. Elas não aparecem nas legendas.

## 5. Vozes e perfis

Um **perfil** junta uma voz do Gemini com uma instrução de estilo: ritmo, energia, tom, pausas, emoção e sotaque.

- A **biblioteca** tem dezenas de perfis prontos, separados por categoria: Locução, Atendimento, Conteúdo, Personagens, Emoções e Sotaques. Clique em ▶ para ouvir. As prévias prontas não gastam cota.
- **Usar no bloco** aplica o perfil ao bloco selecionado.
- **Duplicar e personalizar** cria uma cópia sua do perfil, que você pode editar.
- No editor, **Descreva a voz → Gerar instrução com IA** escreve a instrução a partir de uma descrição sua, por exemplo: "locutor de rodeio animado, voz grave".
- **Comparar** toca até 4 perfis em sequência com o mesmo texto.
- **Exportar perfil** gera um arquivo `.kvperfil` para compartilhar. Para receber perfis de alguém, use **Importar perfil**, por arquivo ou por link.

### Criar uma voz nova

Use **Criar minha voz**:

1. Descreva a voz que você quer.
2. Ouça as 3 vozes geradas.
3. Escolha uma. As outras são apagadas da sua conta.

### Clonar a sua voz

Use **Clonar minha voz**. Precisa de conta paga do Gemini (Tier 1 ou acima).

1. Grave de 10 a 30 segundos lendo o texto da tela, num lugar silencioso.
2. Grave a frase de autorização.
3. Dê um nome para a voz.

Vozes da conta que ficam 1 ano sem uso expiram.

## 6. Gerar e ouvir

- **Gerar áudio** gera o bloco selecionado (Ctrl+Enter). **Gerar tudo** gera todos os blocos pendentes (Ctrl+Shift+Enter) e mostra o progresso, com opção de **Cancelar**.
- Cada bloco mostra um estado:
  - *sem áudio*: ainda não foi gerado.
  - *gerando*: a geração está em andamento.
  - *pronto*: o áudio está em dia com o texto.
  - *desatualizado*: o texto ou a voz mudou depois de gerar.
  - *erro*: a geração falhou e a mensagem diz o motivo.
- **Outra versão** gera o bloco de novo sem apagar a versão anterior. A versão escolhida é a que toca e a que sai na exportação.
- O mesmo texto com a mesma voz não é gerado duas vezes: o áudio vem do cache.

## 7. Exportar

Para exportar, use Ctrl+E ou o botão **Exportar**. As opções são:

| Opção | Valores |
|---|---|
| O que exportar | O roteiro aberto num arquivo, os blocos separados numa pasta (`01_texto.mp3`…), só o bloco selecionado ou, com mais de um roteiro no projeto, **Todos os roteiros**: um arquivo por roteiro, na ordem da lista (`01_spot-30s.mp3`, `02_spot-15s.mp3`…), juntos num `.zip`. |
| Formato | WAV, MP3 (128, 192 ou 320 kbps), FLAC ou OGG. |
| Volume igual | Iguala o volume de todos os blocos: Internet (-16 LUFS, para YouTube, podcast e Spotify) ou Rádio e TV (-23 LUFS). |
| Velocidade | De 0,75× a 1,5×, sem afinar a voz. |
| Trilha de fundo | Uma música ou vinheta que toca por baixo da voz. Ela abaixa sozinha quando a voz entra e some no final. |
| Legendas | Arquivos `.srt` e `.vtt` com os tempos reais do áudio. |

O nome dos blocos separados segue o modelo definido em **Configurações → Exportação**. O modelo aceita `{numero}`, `{texto}`, `{titulo}` e `{personagem}`.

MP3, FLAC, OGG, velocidade, volume igual e trilha de fundo precisam do ffmpeg, que já vem com a versão instalada. Sem ele, o programa exporta só WAV.

## 8. Projetos

- O programa **guarda o trabalho sozinho** enquanto você usa. Se ele fechar de repente, até no meio de uma geração, o projeto volta quando você abrir o programa de novo.
- **Arquivo → Salvar** (Ctrl+S) grava um arquivo `.kvoice` com todos os roteiros, a pronúncia e todos os áudios gerados. Use esse arquivo para levar o projeto para outro computador.
- **Recentes** lista os últimos 10 projetos abertos.
- **Cópias de segurança**: o programa guarda as 5 últimas versões de cada arquivo salvo, na pasta do programa, em `copias/`.

Um `.kvoice` é um zip comum. Dentro dele, `projeto.json` guarda os roteiros e a pasta `takes/` guarda os áudios em WAV. Um áudio usado em dois roteiros (depois de duplicar) é guardado uma vez só.

## 9. Configurações

| Seção | O que dá para mudar |
|---|---|
| Geral | Idioma da interface, tema claro/escuro/sistema, interface compacta e tamanho do texto. |
| Roteiro | Pausa padrão entre blocos e se a duração estimada aparece. |
| Exportação | Pasta padrão, modelo de nome, formato padrão e volume padrão. |
| Atalhos | Todos os atalhos podem ser trocados. Se você escolher um atalho que já é de outra ação, a outra volta para o atalho padrão dela. |
| Key do Gemini | Salvar, testar ou remover a key. |

## 10. Atalhos padrão

| Ação | Windows | Mac |
|---|---|---|
| Novo bloco | Ctrl+N | ⌘N |
| Gerar bloco | Ctrl+Enter | ⌘Enter |
| Gerar tudo | Ctrl+Shift+Enter | ⌘⇧Enter |
| Exportar | Ctrl+E | ⌘E |
| Buscar e substituir | Ctrl+F | ⌘F |
| Desfazer / refazer | Ctrl+Z / Ctrl+Shift+Z | ⌘Z / ⌘⇧Z |
| Salvar / salvar como | Ctrl+S / Ctrl+Shift+S | ⌘S / ⌘⇧S |
| Abrir projeto | Ctrl+O | ⌘O |
| Novo projeto | Ctrl+Shift+N | ⌘⇧N |
| Ajuda | F1 | F1 |

## 11. Privacidade

- A key do Gemini fica só no cofre do sistema.
- O texto de cada bloco vai para o Google só na hora de gerar o áudio. As gravações da sua voz vão só quando você cria ou clona uma voz.
- O programa não tem telemetria. Ele não manda nada para ninguém além do Gemini.
- Projetos, áudios e o log ficam no seu computador.

## 12. Problemas comuns

| Problema | O que fazer |
|---|---|
| Key recusada | Confira se a key foi copiada inteira e sem espaços. Teste em Configurações → Key do Gemini. |
| Limite de uso | O Gemini grátis tem cota por minuto e por dia. Espere um pouco ou gere menos blocos por vez. |
| Só exporta WAV | O ffmpeg não foi encontrado. Reinstale o programa. |
| Clonar dá erro de conta | A clonagem exige conta paga do Gemini (Tier 1 ou acima). |
| Outro erro | Em **Ajuda → Sobre**, use **Exportar log** e mande o arquivo. O log nunca tem a key nem o texto inteiro do roteiro. |
