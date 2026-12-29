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

const FEEDS = [
  { dominios: ["x.com", "twitter.com"], feed: /^\/(home|explore(\/.*)?|i\/topics\/.*)\/?$/ },
  { dominios: ["reddit.com"], feed: /^\/((best|hot|new|top|rising|explore|t)(\/.*)?|r\/(popular|all)(\/.*)?)?$/ },
];

const doHost = (lista, host) => lista.find((s) => s.dominios.some((d) => host === d || host.endsWith("." + d)));

const CAMINHO_SUSPEITO = /(^|\/)(shorts?|reels?|clips?|spotlight|short-?videos?)(\/|$)/i;
const DURACAO_MAXIMA = 180;

globalThis.feedExit = {
  siteDe: (host) => doHost(SITES, host),
  feedAberto(endereco) {
    const url = new URL(endereco);
    return Boolean(doHost(FEEDS, url.hostname)?.feed.test(url.pathname));
  },
  linkCurto(endereco) {
    const url = new URL(endereco);
    return Boolean(this.siteDe(url.hostname)?.curto.test(url.pathname + url.search));
  },
  caminhoSuspeito: (caminho) => CAMINHO_SUSPEITO.test(caminho),
  idDoYoutube(endereco) {
    const url = new URL(endereco);
    if (!["youtube.com", "www.youtube.com", "m.youtube.com"].includes(url.hostname)) return null;
    return url.pathname === "/watch" ? url.searchParams.get("v") : (url.pathname.match(/^\/embed\/([\w-]{11})$/)?.[1] ?? null);
  },
  videoCurto: ({ videoWidth, videoHeight, duration }) => videoHeight > videoWidth && duration <= DURACAO_MAXIMA,
};
