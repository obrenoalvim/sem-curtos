<div align="center">

<img src=".github/logo.svg" alt="Logo do Feed Exit" width="120" height="120">

# Feed Exit

**Tira os vídeos curtos do seu caminho e deixa o resto do site em paz.**<br>
Shorts, Reels, TikTok, Kwai e outros. Uma extensão para Chrome e Brave.

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![GitHub stars](https://img.shields.io/github/stars/obrenoalvim/feed-exit?style=flat&logo=github&color=3b82f6)](https://github.com/obrenoalvim/feed-exit/stargazers)
[![Manifest V3](https://img.shields.io/badge/Manifest-V3-4285F4?logo=googlechrome&logoColor=white)](extensao/manifest.json)
[![Chrome | Brave](https://img.shields.io/badge/Chrome_%7C_Brave-extens%C3%A3o-3b82f6)](#instalar)

[English](README.md) · **Português**

[O que faz](#o-que-faz) · [Instalar](#instalar) · [Como funciona](#como-funciona) · [Limites](#limites) · [Testes](#testes) · [Perguntas frequentes](#perguntas-frequentes)

<img src=".github/social-preview.png" alt="feed-exit: The site stays. Short videos leave." width="860">

</div>

---

Você instala uma vez e continua usando YouTube, Instagram e Facebook, só que sem o feed de vídeo curto. A extensão não tem popup nem nada para configurar.

## O que faz

| Você encontra | A extensão |
|---|---|
| Prateleira de Shorts, aba Reels ou post de vídeo curto | Esconde |
| Feed inicial ou Explorar do X, ou feed inicial, popular, all ou Explorar do Reddit | Esconde o feed. Busca, mensagens, perfis, comunidades e posts continuam |
| Link de Short, Reels ou parecido, em qualquer site, inclusive na busca do Google | Ignora o clique, e você continua onde estava |
| Endereço direto, como `/shorts/...` ou `/reel/...` | Leva você para a home do site |
| Site feito de vídeos curtos (TikTok, Kwai, Likee, Douyin e outros) | Volta para a página anterior, ou mostra um aviso de uma linha se não houver |
| Feed de vídeo curto em um site que ela não conhece | Leva você para a home do site |

## Instalar

1. Baixe ou clone este repositório
2. Vá em `chrome://extensions` (ou `brave://extensions`)
3. Ative o **Modo do desenvolvedor**
4. Clique em **Carregar sem compactação** e selecione a pasta `extensao`
5. Recarregue as abas que já estavam abertas (F5)

Quer o mesmo no celular? Veja o [**feed-exit-android**](https://github.com/obrenoalvim/feed-exit-android).

## Como funciona

- **Padrões de endereço.** O `extensao/regras.js` lista os caminhos de vídeo curto do YouTube, Instagram, Facebook, Snapchat, VK, OK.ru, Rumble e ShareChat.
- **Short aberto como vídeo normal.** O YouTube responde `/shorts/ID` com status 200 quando o vídeo é um Short e redireciona quando não é. A extensão faz essa pergunta em cada página `/watch`.
- **Posts no feed.** No Instagram e no Facebook, ela esconde o post quando o vídeo está em pé e dura até 3 minutos.
- **Feeds do X e do Reddit.** O `extensao/regras.js` lista os endereços de feed e o `extensao/css/feeds.css` esconde a lista de posts neles.
- **Sites desconhecidos.** O endereço sozinho prova pouco, porque loja de roupa também usa `/shorts`. A extensão age quando um vídeo em pé, de até 3 minutos, ocupa 60% da altura da tela e o endereço parece de vídeo curto, ou quando a página encaixa um vídeo por vez.
- **Sites inteiros.** O `extensao/sites.json` lista os domínios que ela bloqueia por completo.

## Limites

- Testei no Brave com YouTube, Snapchat, TikTok, Kwai, Shopee Vídeo e Instagram sem login. As regras do feed eu conferi no Instagram e no Facebook logados, rodando o código na página. Os outros sites das listas eu não testei.
- Ainda não vi as regras de feed do X e do Reddit rodando em uma conta logada.
- Stories, clipes da Twitch e vídeos soltos no X, Reddit e LinkedIn continuam tocando.
- O bloqueio do TikTok vale para o domínio todo, inclusive login e envio de vídeo.
- Vídeos do YouTube incorporados por `youtube-nocookie.com` não são conferidos.
- Os sites mudam as páginas, e aí uma regra pode precisar de ajuste.
- Não está na Chrome Web Store. Instale sem compactação, como mostrado acima.

## Testes

```bash
npm test
```

Os testes conferem quais endereços contam como vídeo curto e quais precisam passar. Pedem Node 22 ou mais novo e nenhuma dependência.

---

## Perguntas frequentes

**Ela coleta algum dado?**
Não. Ela não guarda nada do que você assiste. O único pedido que faz vai para o próprio YouTube, para saber se o vídeo aberto é um Short.

**Por que pede acesso a todos os sites?**
O Chrome exige esse acesso para redirecionar os domínios bloqueados e para reconhecer feeds de vídeo curto em sites fora da lista.

**Dá para desligar por um tempo?**
Dá. Use a chave em `chrome://extensions`.

**Uma página normal foi bloqueada. E agora?**
Abra uma issue com o endereço. Os padrões ficam em `extensao/regras.js`.

## Mais ferramentas do mesmo autor

- [**feed-exit-android**](https://github.com/obrenoalvim/feed-exit-android): a mesma ideia para os apps do Instagram e do YouTube no Android.
- [**youtube-media-keys-fix**](https://github.com/obrenoalvim/youtube-media-keys-fix): mantém as teclas de play e pause no vídeo do YouTube que você está assistindo.
- [**smartPomodoro**](https://github.com/obrenoalvim/smartPomodoro): um Pomodoro que percebe quando você está trabalhando.

## Como contribuir

Achou um bug ou teve uma ideia? Abra uma issue ou um PR. Veja o [CONTRIBUTING.pt-BR.md](CONTRIBUTING.pt-BR.md) e o [changelog](CHANGELOG.md).

## Licença

[MIT](LICENSE)

---

<div align="center">

Se ela devolveu uma noite sua, uma ⭐ ajuda outras pessoas a encontrar o projeto.

<sub>**Topics:** chrome-extension · brave-extension · manifest-v3 · youtube-shorts · instagram-reels · tiktok · block-shorts · block-reels · digital-wellbeing · focus · productivity · vanilla-js</sub>

</div>
