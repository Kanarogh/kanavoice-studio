# KanaVoice Studio

Estúdio de locução para Windows, macOS e navegador: escreva o roteiro em blocos, escolha (ou crie, ou clone) a voz e exporte o áudio pronto. A voz vem do Gemini, do Google.

- 60 perfis de voz prontos, editor de perfil, criar voz por descrição e clonar a própria voz.
- Gerar, ouvir e escolher versões de cada bloco.
- Exportar em WAV, MP3, FLAC e OGG, com volume igual, trilha de fundo e legendas `.srt`/`.vtt`.
- Vários roteiros por projeto (cada um com seus blocos e áudios; personagens, pronúncia e voz padrão valem pro projeto todo) e exportar um roteiro ou todos num `.zip`.
- Projetos `.kvoice` com salvamento automático e recuperação.
- Português, inglês e espanhol.

O manual completo está em [docs/MANUAL.md](MANUAL.md).

## Usar no navegador

Abra **[kanarogh.github.io/kanavoice-studio](https://kanarogh.github.io/kanavoice-studio/)** e entre com Google ou com e-mail e senha. Não precisa instalar nada.

- Cada conta tem os próprios projetos, vozes e preferências. Tudo fica salvo sozinho na nuvem, inclusive os áudios gerados, e aparece em qualquer navegador onde você entrar.
- **Meus projetos** (no lugar do menu Arquivo) cria, abre, renomeia, duplica e apaga projetos. Também importa e baixa arquivos `.kvoice`, que abrem no programa do computador.
- Exportar baixa o arquivo (vários blocos viram um `.zip`). Na primeira exportação em MP3, FLAC ou OGG, o navegador baixa o conversor de áudio (ffmpeg.wasm, uns 30 MB) uma vez só.
- O espaço grátis é pequeno: o site avisa quando você passa de 200 MB de áudio guardado.
- O programa do computador continua separado: ele não entra na conta nem sincroniza com o site.

## Instalar

Baixe a versão mais nova em **[Releases](https://github.com/Kanarogh/kanavoice-studio/releases/latest)**.

Você precisa de uma key da API do Gemini: crie em [aistudio.google.com/apikey](https://aistudio.google.com/apikey). O programa pede a key na primeira vez que abre.

### Windows

1. Baixe `KanaVoiceStudio-x.y.z-setup.exe`.
2. Abra o arquivo. Se aparecer **"O Windows protegeu o computador"**, clique em **Mais informações** e depois em **Executar assim mesmo**. O aviso aparece porque o instalador ainda não tem assinatura digital.
3. Siga o instalador. Não precisa ser administrador.

O ffmpeg, usado pra exportar, já vem junto. Projetos `.kvoice` abrem com dois cliques.

### macOS

1. Baixe o `.dmg` do seu Mac:
   - **Apple Silicon** (M1, M2, M3, M4…): `KanaVoiceStudio-x.y.z-apple-silicon.dmg`
   - **Intel**: `KanaVoiceStudio-x.y.z-intel.dmg`

   Para saber qual é o seu: menu Apple → **Sobre este Mac**. Se aparecer "Chip Apple M…", é Apple Silicon; se aparecer "Processador Intel", é Intel.
2. Abra o `.dmg` e arraste o **KanaVoice Studio** pra pasta **Aplicativos**.
3. Na primeira vez, o macOS bloqueia o app, porque ele ainda não tem assinatura da Apple. Para liberar:
   1. Tente abrir o app uma vez e feche o aviso.
   2. Abra **Ajustes do Sistema → Privacidade e Segurança**.
   3. Role até o fim e clique em **Abrir mesmo assim**. Confirme com a sua senha.

   Se mesmo assim não abrir, rode no Terminal:

   ```sh
   xattr -dr com.apple.quarantine "/Applications/KanaVoice Studio.app"
   ```

O ffmpeg, usado pra exportar, já vem dentro do app.

### Conferir o download (opcional)

Cada arquivo da release tem um `.sha256` ao lado. Compare com:

```powershell
# Windows (PowerShell)
Get-FileHash .\KanaVoiceStudio-x.y.z-setup.exe -Algorithm SHA256
```

```sh
# macOS
shasum -a 256 KanaVoiceStudio-x.y.z-apple-silicon.dmg
```

### Atualizar

O programa confere uma vez por dia se tem versão nova e só avisa; nunca instala sem perguntar. No Windows, **Baixar e instalar** atualiza sem perder o projeto. No Mac, o programa já abre o `.dmg` certo pro seu processador; é só substituir o app em Aplicativos. Pra procurar na hora: **Ajuda (F1) → Sobre → Procurar atualização**.

### Desinstalar

- **Windows:** Configurações → Aplicativos → KanaVoice Studio → Desinstalar.
- **macOS:** arraste o app de Aplicativos pro Lixo.

## Privacidade

No programa do computador:

- A key do Gemini fica só no cofre do sistema (Windows) ou no Keychain (Mac). Ela nunca vai pro log.
- O texto do roteiro vai só pro Gemini, pra gerar a voz.
- A busca de atualização consulta o GitHub e não envia nada seu. Dá pra desligar em **Configurações → Geral**.

No navegador:

- Projetos, áudios, perfis de voz e preferências ficam na sua conta, num banco [Supabase](https://supabase.com) em São Paulo. Regras no próprio banco (RLS) garantem que cada conta só lê e grava os próprios dados.
- A key do Gemini fica criptografada no Supabase Vault. Nenhuma tabela mostra a key: só duas funções, que usam a conta de quem chamou, gravam e leem a key.
- O navegador chama o Gemini direto com a sua key. O texto de cada bloco vai pro Google só na hora de gerar o áudio.
- O site não tem telemetria. Ao **Sair**, a cópia local (IndexedDB) e a sessão somem do navegador.
- **Conta → Apagar conta e dados** apaga da nuvem os projetos, os áudios, a key e o login.

## Política de privacidade e termos

- [Política de Privacidade](https://kanarogh.github.io/kanavoice-studio/privacidade.html)
- [Termos de Serviço](https://kanarogh.github.io/kanavoice-studio/termos.html)

## Licença

O KanaVoice Studio é software proprietário: todos os direitos reservados. Você pode baixar e usar o programa e o site, mas não pode copiar, modificar, redistribuir ou vender. Veja [LICENSE](LICENSE).

Este repositório guarda só o site publicado e os instaladores. O código-fonte não é público.

Encontrou um problema? Abra uma [issue](https://github.com/Kanarogh/kanavoice-studio/issues).
