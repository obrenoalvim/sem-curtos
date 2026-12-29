const regras = globalThis.feedExit;
const site = regras.siteDe(location.hostname);
const noTopo = window === window.top;
const FRACAO_MINIMA_DA_TELA = 0.6;

const irParaHome = () => location.replace(noTopo ? "/" : "about:blank");
const irParaPausa = () => location.replace(chrome.runtime.getURL("pausa.html"));

async function conferirPagina() {
  document.documentElement.toggleAttribute("data-feed-exit", regras.feedAberto(location.href));
  if (regras.linkCurto(location.href)) return irParaHome();
  const id = regras.idDoYoutube(location.href);
  if (!id) return;
  const resposta = await fetch(`/shorts/${id}`, { method: "HEAD", redirect: "manual" });
  if (resposta.status === 200 && regras.idDoYoutube(location.href) === id) irParaHome();
}

function segurarClique(evento) {
  const link = evento.composedPath().find((no) => no instanceof HTMLAnchorElement && no.href);
  if (!link || !URL.canParse(link.href) || !regras.linkCurto(link.href)) return;
  evento.preventDefault();
  evento.stopImmediatePropagation();
}

function feedQueEncaixa(video) {
  for (let no = video.parentElement; no; no = no.parentElement) {
    if (/^(y|block|both) mandatory/.test(getComputedStyle(no).scrollSnapType)) return no.querySelectorAll("video").length > 1;
  }
  return false;
}

function conferirVideo({ target: video }) {
  if (!(video instanceof HTMLVideoElement) || !regras.videoCurto(video)) return;
  if (site) {
    if (site.postagem?.test(location.pathname)) return irParaHome();
    const cartao = site.cartao && video.closest(site.cartao);
    if (!cartao) return;
    video.pause();
    cartao.style.setProperty("display", "none", "important");
    return;
  }
  if (!noTopo || video.getBoundingClientRect().height < innerHeight * FRACAO_MINIMA_DA_TELA) return;
  if (regras.caminhoSuspeito(location.pathname)) return irParaHome();
  if (feedQueEncaixa(video)) location.pathname === "/" ? irParaPausa() : irParaHome();
}

conferirPagina();
navigation.addEventListener("currententrychange", conferirPagina);
for (const tipo of ["click", "auxclick"]) addEventListener(tipo, segurarClique, true);
for (const tipo of ["loadedmetadata", "playing"]) addEventListener(tipo, conferirVideo, true);
