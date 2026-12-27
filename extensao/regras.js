const SITES = [
  { dominios: ["youtube.com"], curto: /^\/(shorts|hashtag\/shorts|source\/[^/]+\/shorts)(\/|$)|^\/(@[^/]+|(channel|c|user)\/[^/]+)\/shorts(\/|$)/ },
  { dominios: ["instagram.com"], curto: /^\/([^/]+\/)?reels?(\/|$)/, cartao: "article", postagem: /^\/([^/]+\/)?p\// },
  { dominios: ["facebook.com"], curto: /^\/([^/]+\/)?(reels?|reels_tab)(\/|$)|^\/share\/r\/|[?&]sk=reels_tab/, cartao: "[aria-posinset]", postagem: /^\/watch|\/videos\// },
  { dominios: ["snapchat.com"], curto: /\/spotlight(\/|$)|^\/([\w-]+\/)?topic\// },
  { dominios: ["vk.com", "vk.ru", "vkvideo.ru"], curto: /^\/clips?(\/|$|-?\d)|[?&]z=clip/ },
  { dominios: ["ok.ru"], curto: /^\/video\/shorts(\/|$)/ },
  { dominios: ["rumble.com"], curto: /^\/shorts(\/|$)/ },
  { dominios: ["sharechat.com"], curto: /^\/video\/feed(\/|$)/ },
];

const CAMINHO_SUSPEITO = /(^|\/)(shorts?|reels?|clips?|spotlight|short-?videos?)(\/|$)/i;
const DURACAO_MAXIMA = 180;

globalThis.semCurtos = {
  siteDe: (host) => SITES.find((s) => s.dominios.some((d) => host === d || host.endsWith("." + d))),
  linkCurto(endereco) {
    const url = new URL(endereco);
    return Boolean(this.siteDe(url.hostname)?.curto.test(url.pathname + url.search));
  },
  caminhoSuspeito: (caminho) => CAMINHO_SUSPEITO.test(caminho),
  idDoYoutube(endereco) {
    const url = new URL(endereco);
    if (!this.siteDe(url.hostname)?.dominios.includes("youtube.com")) return null;
    return url.pathname === "/watch" ? url.searchParams.get("v") : (url.pathname.match(/^\/embed\/([\w-]{11})$/)?.[1] ?? null);
  },
  videoCurto: ({ videoWidth, videoHeight, duration }) => videoHeight > videoWidth && duration <= DURACAO_MAXIMA,
};
