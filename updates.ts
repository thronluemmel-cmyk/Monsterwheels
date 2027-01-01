const selector = 'meta[name="game-version"]';
const version = document.querySelector<HTMLMetaElement>(selector)!.content;
const checkButton = document.querySelector<HTMLButtonElement>("#checkUpdate")!;
const notice = document.querySelector<HTMLElement>("#updateNotice")!;
const message = document.querySelector<HTMLElement>("#updateText")!;
const install = document.querySelector<HTMLButtonElement>("#installUpdate")!;
const later = document.querySelector<HTMLButtonElement>("#later")!;
checkButton.textContent = version + " · Nach Updates suchen";
let pending = "",
  dismissed = "",
  last = 0;
const page = new URL(location.href);
const requested = page.searchParams.get("mwUpdate");
if (requested) {
  page.searchParams.delete("mwUpdate");
  history.replaceState(history.state, "", page);
}
function show(text: string, ready = false) {
  message.textContent = text;
  if(text.includes("Monster Wheels")){
    const mark=new Image();
    mark.src="./monster-wheels.webp";
    mark.alt="Monster Wheels";
    mark.className="wordmark";
    const [before, after]=text.split("Monster Wheels");
    message.replaceChildren(before,mark,after);
  }
  notice.hidden = false;
  install.hidden = !ready;
  later.textContent = ready ? "Später" : "OK";
}
if (requested === version)
  show("Update installiert · Monster Wheels " + version + " · 🏍️ Iron Wolves · 15 neu gestaltete Bikes, Rocker, 🧽 Waschplatz und 🔧 Reparatur. Halte mit dem Bike auf dem Hof und tippe auf Service & Bikes.");
function newer(v: string) {
  if (!/^\d+\.\d+\.\d+$/.test(v)) return false;
  const a = v.split(".").map(Number),
    b = version.split(".").map(Number);
  return (a[0] - b[0] || a[1] - b[1] || a[2] - b[2]) > 0;
}
async function check(manual = false, apply = false) {
  if (
    checkButton.disabled ||
    (!manual && (document.hidden || Date.now() - last < 30000))
  )
    return;
  last = Date.now();
  checkButton.disabled = install.disabled = later.disabled = true;
  if (manual)
    show(apply ? "Update wird vorbereitet …" : "Suche nach Updates …");
  const abort = new AbortController();
  const timeout = setTimeout(() => abort.abort(), 9000);
  try {
    const url = new URL("./index.html", page);
    url.searchParams.set("check", String(last));
    const res = await fetch(url, { cache: "no-store", signal: abort.signal });
    if (!res.ok) throw Error();
    const doc = new DOMParser().parseFromString(await res.text(), "text/html");
    const next = doc.querySelector<HTMLMetaElement>(selector)?.content;
    if (!next || !/^\d+\.\d+\.\d+$/.test(next)) throw Error();
    if (!newer(next)) {
      if (manual) show("Monster Wheels " + version + " ist aktuell.");
      return;
    }
    if (apply && next === pending) {
      const assets = Array.from(
        doc.querySelectorAll("script[type=module][src],link[rel=stylesheet]"),
      );
      if (!assets.length) throw Error();
      await Promise.all(
        assets.map(async (el) => {
          const file = new URL(
            el.getAttribute("src") || el.getAttribute("href")!,
            url,
          );
          if (file.origin !== location.origin) throw Error();
          const asset = await fetch(file, { signal: abort.signal });
          if (
            !asset.ok ||
            asset.headers.get("content-type")?.includes("text/html")
          )
            throw Error();
          await asset.arrayBuffer();
        }),
      );
      page.searchParams.set("mwUpdate", next);
      location.replace(page.href);
      return;
    }
    pending = next;
    if (manual || next !== dismissed)
      show(
        "Update " +
          next +
          " verfügbar. Beim Installieren startet das Spiel neu.",
        true,
      );
  } catch {
    if (manual)
      show(
        "Update gerade nicht erreichbar. Du kannst weiterspielen und es später erneut versuchen.",
        !!pending,
      );
  } finally {
    clearTimeout(timeout);
    checkButton.disabled = install.disabled = later.disabled = false;
  }
}
later.onclick = () => {
  notice.hidden = true;
  dismissed = pending;
};
checkButton.onclick = () => check(true);
install.onclick = () => check(true, true);
window.addEventListener("online", () => {
  last = 0;
  check();
});
document.addEventListener("visibilitychange", () => check());
window.addEventListener("pageshow", () => check());
setInterval(() => check(), 60000);
check();
