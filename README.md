<div align="center">

<img src=".github/logo.svg" alt="Feed Exit logo" width="120" height="120">

# Feed Exit

**Takes short videos out of your way and leaves the rest of the site alone.**<br>
Shorts, Reels, TikTok, Kwai and others. A Chrome and Brave extension.

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![GitHub stars](https://img.shields.io/github/stars/obrenoalvim/feed-exit?style=flat&logo=github&color=3b82f6)](https://github.com/obrenoalvim/feed-exit/stargazers)
[![Manifest V3](https://img.shields.io/badge/Manifest-V3-4285F4?logo=googlechrome&logoColor=white)](extensao/manifest.json)
[![Chrome | Brave](https://img.shields.io/badge/Chrome_%7C_Brave-extension-3b82f6)](#install)

**English** · [Português](README.pt-BR.md)

[What it does](#what-it-does) · [Install](#install) · [How it works](#how-it-works) · [Limits](#limits) · [Tests](#tests) · [FAQ](#faq)

<img src=".github/social-preview.png" alt="feed-exit: The site stays. Short videos leave." width="860">

</div>

---

You install the extension once and keep using YouTube, Instagram and Facebook without the short-video feed. It has no popup and nothing to configure.

## What it does

| You run into | The extension |
|---|---|
| A Shorts shelf, a Reels tab or a short-video post | Hides it |
| The home or explore feed on X, or the home, popular, all or explore feed on Reddit | Hides the feed. Search, messages, profiles, communities and posts keep working |
| A link to a Short, a Reel or similar, on any site, search results included | Ignores the click, so you stay where you were |
| A direct address such as `/shorts/...` or `/reel/...` | Sends you to the home page of the site |
| A site made of short videos (TikTok, Kwai, Likee, Douyin and others) | Takes you back to the previous page, or shows a one-line notice if there is none |
| A short-video feed on a site it does not know | Sends you to the home page of the site |

## Install

1. Download or clone this repository
2. Go to `chrome://extensions` (or `brave://extensions`)
3. Enable **Developer mode**
4. Click **Load unpacked** and select the `extensao` folder
5. Reload the tabs you already had open (F5)

Want the same on your phone? See [**feed-exit-android**](https://github.com/obrenoalvim/feed-exit-android).

## How it works

- **Address patterns.** `extensao/regras.js` lists the short-video paths of YouTube, Instagram, Facebook, Snapchat, VK, OK.ru, Rumble and ShareChat.
- **Shorts opened as regular videos.** YouTube answers `/shorts/ID` with status 200 when the video is a Short and redirects when it is not. The extension asks that question for each `/watch` page.
- **Posts in the feed.** On Instagram and Facebook it hides a post when its video is vertical and lasts up to 3 minutes.
- **Feeds on X and Reddit.** `extensao/regras.js` lists the feed addresses and `extensao/css/feeds.css` hides the list of posts on them.
- **Unknown sites.** A short address alone proves little, since clothing stores use `/shorts` too. The extension acts when a vertical video of up to 3 minutes fills 60% of the screen height and the address looks like a short-video one, or the page snaps from one video to the next.
- **Whole sites.** `extensao/sites.json` lists the domains it blocks in full.

## Limits

- Tested on Brave with YouTube, Snapchat, TikTok, Kwai, Shopee Video and logged-out Instagram. I checked the feed rules on logged-in Instagram and Facebook by running them in the page. I have not tried the other sites on the lists.
- I have not seen the X and Reddit feed rules running on a logged-in account yet.
- Stories, Twitch clips and loose videos on X, Reddit and LinkedIn still play.
- Blocking TikTok covers the whole domain, including login and uploads.
- YouTube videos embedded through `youtube-nocookie.com` are not checked.
- Sites change their pages, and a rule may need an update when they do.
- It is not on the Chrome Web Store. Install it unpacked, as shown above.

## Tests

```bash
npm test
```

The tests check which addresses count as short videos and which ones must pass. They need Node 22 or newer and no dependencies.

---

## FAQ

**Does it collect any data?**
No. It stores nothing about what you watch. The one request it makes goes to YouTube itself, to ask if the open video is a Short.

**Why does it ask for access to all sites?**
Chrome requires that access to redirect the blocked domains and to recognize short-video feeds on sites outside the list.

**Can I turn it off for a while?**
Yes. Use the switch in `chrome://extensions`.

**A regular page got blocked. What now?**
Open an issue with the address. The patterns are in `extensao/regras.js`.

## More tools by the same author

- [**feed-exit-android**](https://github.com/obrenoalvim/feed-exit-android): the same idea for the Instagram and YouTube apps on Android.
- [**youtube-media-keys-fix**](https://github.com/obrenoalvim/youtube-media-keys-fix): keeps the play and pause keys on the YouTube video you are watching.
- [**smartPomodoro**](https://github.com/obrenoalvim/smartPomodoro): a Pomodoro timer that notices when you are working.

## Contributing

Bug or idea? Open an issue or a PR. See [CONTRIBUTING.md](CONTRIBUTING.md) and the [changelog](CHANGELOG.md).

## License

[MIT](LICENSE)

---

<div align="center">

If it gave you an evening back, a ⭐ helps other people find it.

<sub>**Topics:** chrome-extension · brave-extension · manifest-v3 · youtube-shorts · instagram-reels · tiktok · block-shorts · block-reels · digital-wellbeing · focus · productivity · vanilla-js</sub>

</div>
