import assert from "node:assert/strict";
import test from "node:test";
import "../extensao/regras.js";

const regras = globalThis.semCurtos;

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
