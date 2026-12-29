import assert from "node:assert/strict";
import test from "node:test";
import "../extensao/regras.js";

const regras = globalThis.feedExit;

test("reconhece links de vídeo curto", () => {
  for (const url of [
    "https://www.youtube.com/shorts",
    "https://m.youtube.com/shorts/Q1hQkU4zV6g?feature=share",
    "https://www.youtube.com/@MrBeast/shorts",
    "https://www.youtube.com/hashtag/shorts",
    "https://www.instagram.com/reels/",
    "https://www.instagram.com/reel/DhTF1cXBg-z/",
    "https://www.instagram.com/instagram/reel/DhTF1cXBg-z",
    "https://www.instagram.com/instagram/reels/",
    "https://www.facebook.com/reel/2305184236691071",
    "https://www.facebook.com/share/r/abc/",
    "https://www.facebook.com/profile.php?id=1&sk=reels_tab",
    "https://www.snapchat.com/@lukebailey2/spotlight/abc",
    "https://vk.com/clip-123_456",
    "https://vkvideo.ru/clips",
    "https://ok.ru/video/shorts",
  ]) assert.equal(regras.linkCurto(url), true, url);
});

test("deixa o resto passar", () => {
  for (const url of [
    "https://www.youtube.com/",
    "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    "https://www.youtube.com/results?search_query=shorts",
    "https://www.youtube.com/@shorts",
    "https://www.instagram.com/reelsbrasil/",
    "https://www.instagram.com/p/DhTF1cXBg-z/",
    "https://www.facebook.com/watch/",
    "https://www.snapchat.com/web",
    "https://loja.com/shorts/",
    "https://notyoutube.com/shorts/x",
  ]) assert.equal(regras.linkCurto(url), false, url);
});

test("separa vídeo curto em pé dos demais", () => {
  assert.equal(regras.videoCurto({ videoWidth: 360, videoHeight: 640, duration: 28 }), true);
  assert.equal(regras.videoCurto({ videoWidth: 1280, videoHeight: 720, duration: 28 }), false);
  assert.equal(regras.videoCurto({ videoWidth: 360, videoHeight: 640, duration: 1200 }), false);
  assert.equal(regras.videoCurto({ videoWidth: 360, videoHeight: 640, duration: Infinity }), false);
});

test("dá o id do vídeo só no youtube.com, www e m", () => {
  assert.equal(regras.idDoYoutube("https://www.youtube.com/watch?v=dQw4w9WgXcQ"), "dQw4w9WgXcQ");
  assert.equal(regras.idDoYoutube("https://m.youtube.com/watch?v=dQw4w9WgXcQ"), "dQw4w9WgXcQ");
  assert.equal(regras.idDoYoutube("https://www.youtube.com/embed/dQw4w9WgXcQ"), "dQw4w9WgXcQ");
  assert.equal(regras.idDoYoutube("https://music.youtube.com/watch?v=dQw4w9WgXcQ"), null);
  assert.equal(regras.idDoYoutube("https://studio.youtube.com/watch?v=dQw4w9WgXcQ"), null);
  assert.equal(regras.idDoYoutube("https://notyoutube.com/watch?v=dQw4w9WgXcQ"), null);
});

test("esconde só os feeds do X e do Reddit", () => {
  for (const url of [
    "https://x.com/home",
    "https://twitter.com/home",
    "https://x.com/explore/tabs/for-you",
    "https://www.reddit.com/",
    "https://www.reddit.com/?feed=home",
    "https://old.reddit.com/new/",
    "https://www.reddit.com/r/popular/",
    "https://www.reddit.com/r/all/top/",
  ]) assert.equal(regras.feedAberto(url), true, url);
  for (const url of [
    "https://x.com/messages",
    "https://x.com/search?q=home",
    "https://x.com/homeassistant",
    "https://x.com/jack/status/20",
    "https://www.reddit.com/r/brasil/",
    "https://www.reddit.com/r/allthingsdnd/",
    "https://www.reddit.com/r/brasil/comments/abc/titulo/",
    "https://www.reddit.com/search/?q=new",
    "https://netflix.com/",
  ]) assert.equal(regras.feedAberto(url), false, url);
});
