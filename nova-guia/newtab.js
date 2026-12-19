const DEFAULTS = [
  { name: "Youtube", url: "https://www.youtube.com" },
  { name: "Linkedin", url: "https://www.linkedin.com" },
  { name: "GitHub", url: "https://github.com" }
];

const $ = (id) => document.getElementById(id);

function tick() {
  const d = new Date();
  $("clock").textContent = d.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });
}
tick(); setInterval(tick, 1000);

// Se digitar uma URL, abre direto; senão pesquisa no Google
$("search").addEventListener("submit", (e) => {
  const q = e.target.q.value.trim();
  if (/^(https?:\/\/)?[\w-]+(\.[\w-]+)+(\/\S*)?$/i.test(q) && !q.includes(" ")) {
    e.preventDefault();
    location.href = q.startsWith("http") ? q : "https://" + q;
  }
});

function favicon(url) {
  const u = new URL(chrome.runtime.getURL("/_favicon/"));
  u.searchParams.set("pageUrl", url);
  u.searchParams.set("size", "64");
  return u.toString();
}

async function load() {
  const { shortcuts } = await chrome.storage.sync.get("shortcuts");
  return shortcuts || DEFAULTS;
}
const save = (list) => chrome.storage.sync.set({ shortcuts: list });

async function render() {
  const list = await load();
  const box = $("shortcuts");
  box.innerHTML = "";
  list.forEach((s, i) => {
    const a = document.createElement("a");
    a.className = "tile"; a.href = s.url; a.title = s.url;
    a.innerHTML = `<div class="circle"><img alt=""></div><span></span><button class="del" title="Remover">✕</button>`;
    a.querySelector("img").src = favicon(s.url);
    a.querySelector("span").textContent = s.name;
    a.querySelector(".del").addEventListener("click", async (e) => {
      e.preventDefault(); e.stopPropagation();
      list.splice(i, 1); await save(list); render();
    });
    box.appendChild(a);
  });
  if (list.length < 10) {
    const add = document.createElement("div");
    add.className = "tile";
    add.innerHTML = `<div class="circle">+</div><span>Criar atalho</span>`;
    add.addEventListener("click", () => { $("addForm").reset(); $("dlg").showModal(); });
    box.appendChild(add);
  }
}

$("cancel").addEventListener("click", () => $("dlg").close());
$("addForm").addEventListener("submit", async () => {
  let url = $("fUrl").value.trim();
  if (!/^https?:\/\//i.test(url)) url = "https://" + url;
  const list = await load();
  list.push({ name: $("fName").value.trim(), url });
  await save(list); render();
});

render();

// Ícone da aba: usa o ícone que o próprio Chrome guarda para a página do Chrome
document.getElementById("favicon").href = favicon("https://www.google.com/chrome/");
