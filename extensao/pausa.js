const ESPERA_ENTRE_VOLTAS = 3000;
const ultimaVolta = Number(sessionStorage.getItem("ultimaVolta"));

if (history.length > 1 && Date.now() - ultimaVolta > ESPERA_ENTRE_VOLTAS) {
  sessionStorage.setItem("ultimaVolta", Date.now());
  history.back();
}
