(function () {
  const REPO = "oreka-metz/oreka-metz.github.io";
  try { localStorage.removeItem("oreka-token"); } catch (error) { /* ancien jeton */ }
  const gate = document.getElementById("gate");
  const editor = document.getElementById("editor");
  const status = document.getElementById("status");
  let site = null;
  const COLOR_DEFAULTS = window.OREKA_COLOR_DEFAULTS || {};

  // THEME TAB AJOUTÉ
  const TABS = ['partenaires', 'membres', 'evenement', 'textes', 'couleurs', 'theme'];

  function buildTextFields() {
    const root = document.getElementById("text-groups");
    const groups = window.OREKA_TEXT_GROUPS || [];
    if (!root || root.childElementCount) return;
    groups.forEach(function (group) {
      const section = document.createElement("section");
      section.className = "settings-card";
      const title = document.createElement("h2");
      title.textContent = group.title;
      section.appendChild(title);
      if (group.help) {
        const help = document.createElement("p");
        help.className = "help";
        help.textContent = group.help;
        section.appendChild(help);
      }
      const stack = document.createElement("div");
      stack.className = "stack";
      group.fields.forEach(function (field) {
        const label = document.createElement("label");
        label.appendChild(document.createTextNode(field[1]));
        const input = document.createElement(field[3] ? "textarea" : "input");
        input.setAttribute("data-text", field[0]);
        input.dataset.default = field[2];
        label.appendChild(input);
        stack.appendChild(label);
      });
      section.appendChild(stack);
      root.appendChild(section);
    });
  }

  function showStatus(message) {
    status.hidden = false;
    status.textContent = message;
  }

  async function digest(text) {
    const bytes = new TextEncoder().encode(text);
    const buf = await crypto.subtle.digest("SHA-256", bytes);
    return Array.from(new Uint8Array(buf)).map(function (n) {
      return n.toString(16).padStart(2, "0");
    }).join("");
  }

  function parisISO(localValue) {
    const bits = localValue.split("T");
    const date = bits[0].split("-").map(Number);
    const time = bits[1].split(":").map(Number);
    const desired = Date.UTC(date[0], date[1] - 1, date[2], time[0], time[1], 0);
    const formatter = new Intl.DateTimeFormat("en-US", {
      timeZone: "Europe/Paris",
      hourCycle: "h23",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit"
    });
    function wall(instant) {
      const map = {};
      formatter.formatToParts(new Date(instant)).forEach(function (part) {
        map[part.type] = part.value;
      });
      return Date.UTC(+map.year, +map.month - 1, +map.day, +map.hour, +map.minute, +map.second);
    }
    let instant = desired;
    for (let i = 0; i < 3; i += 1) instant += desired - wall(instant);
    const offsetMin = Math.round((desired - instant) / 60000);
    const sign = offsetMin >= 0 ? "+" : "-";
    const abs = Math.abs(offsetMin);
    const hh = String(Math.floor(abs / 60)).padStart(2, "0");
    const mm = String(abs % 60).padStart(2, "0");
    const iso = new Date(instant).toISOString().replace("Z", "");
    return iso + sign + hh + ":" + mm;
  }

  function buildColorEditor() {
    const root = document.getElementById("color-editor");
    if (!root || root.childElementCount) return;
    const keys = Object.keys(COLOR_DEFAULTS);
    keys.forEach(function (key) {
      const label = document.createElement("label");
      label.appendChild(document.createTextNode(key));
      const input = document.createElement("input");
      input.type = "color";
      input.dataset.color = key;
      input.value = COLOR_DEFAULTS[key];
      label.appendChild(input);
      root.appendChild(label);
    });
  }

  async function loadSite() {
    try {
      const res = await fetch("data/site.json", { cache: "no-store" });
      if (!res.ok) throw new Error("HTTP " + res.status);
      site = await res.json();
      window.OREKA_SITE = site;
      if (site.texts) {
        const texts = site.texts;
        document.querySelectorAll("[data-bind]").forEach(function (node) {
          const key = node.getAttribute("data-bind");
          if (texts[key] != null) node.textContent = texts[key];
        });
      }
      if (site.colors) {
        const root = document.documentElement;
        Object.entries(site.colors).forEach(function (_ref) {
          var k = _ref[0], v = _ref[1];
          root.style.setProperty("--" + k, v);
        });
      }
      buildTextFields();
      buildColorEditor();
      renderPartners();
      renderMembers();
      if (site.event) {
        const dt = document.getElementById("event-datetime");
        if (dt && site.event.datetime) dt.value = site.event.datetime.slice(0, 16);
      }
    } catch (e) {
      console.error("loadSite", e);
      showStatus("Erreur chargement : " + e.message);
    }
  }

  function renderPartners() {
    const root = document.getElementById("partners-editor");
    if (!root || !site?.partners) return;
    root.innerHTML = "";
    const categories = ["hotel", "restaurant", "traiteur", "animateur", "dj"];
    categories.forEach(function (cat) {
      const list = site.partners[cat] || [];
      const section = document.createElement("section");
      section.className = "settings-card";
      const title = document.createElement("h2");
      title.textContent = cat.charAt(0).toUpperCase() + cat.slice(1) + "s";
      section.appendChild(title);
      const addBtn = document.createElement("button");
      addBtn.type = "button";
      addBtn.className = "mini";
      addBtn.textContent = "+ Ajouter";
      addBtn.onclick = function () { addPartner(cat); };
      section.appendChild(addBtn);
      list.forEach(function (p, i) { renderPartnerRow(section, cat, p, i); });
      root.appendChild(section);
    });
  }

  function renderPartnerRow(container, cat, p, i) {
    const row = document.createElement("div");
    row.className = "partner-edit";
    row.innerHTML = `
      <div class="row">
        <input type="text" placeholder="Nom" value="${p.name || ''}" data-field="name" data-idx="${i}" data-cat="${cat}">
        <input type="url" placeholder="https://..." value="${p.url || ''}" data-field="url" data-idx="${i}" data-cat="${cat}">
      </div>
      <div class="partner-tools">
        <input type="file" accept="image/*" data-field="logo" data-idx="${i}" data-cat="${cat}" style="display:none;" onchange="uploadLogo(this, '${cat}', ${i})">
        <button type="button" class="mini" onclick="this.previousElementSibling.click()" data-bind="partnerLogoBtn">🖼️ Logo</button>
        ${p.logo ? '<img src="' + p.logo + '?v=' + Date.now() + '" alt="">' : ''}
        <button type="button" class="mini" onclick="deletePartner('${cat}', ${i})" data-bind="partnerDeleteBtn">🗑️ Supprimer</button>
      </div>
    `;
    row.querySelectorAll("input[data-field]").forEach(function (inp) {
      inp.addEventListener("change", function () { savePartner(cat, i, this.dataset.field, this.value); });
    });
    container.appendChild(row);
  }

  function addPartner(cat) {
    const list = site.partners[cat] || [];
    list.push({ name: "", url: "", logo: "" });
    site.partners[cat] = list;
    saveSite();
    renderPartners();
  }

  function savePartner(cat, i, field, value) {
    if (site.partners[cat] && site.partners[cat][i]) {
      site.partners[cat][i][field] = value;
      saveSite();
    }
  }

  function deletePartner(cat, i) {
    if (site.partners[cat]) {
      site.partners[cat].splice(i, 1);
      saveSite();
      renderPartners();
    }
  }

  function renderMembers() {
    const root = document.getElementById("members-editor");
    if (!root || !site?.members) return;
    root.innerHTML = "";
    site.members.forEach(function (m, i) {
      const row = document.createElement("div");
      row.className = "member-row";
      row.innerHTML = `
        <input type="text" placeholder="Prénom" value="${m.firstname || ''}" data-field="firstname" data-idx="${i}">
        <input type="text" placeholder="Nom" value="${m.lastname || ''}" data-field="lastname" data-idx="${i}">
        <input type="text" placeholder="Rôle" value="${m.role || ''}" data-field="role" data-idx="${i}">
      `;
      row.querySelectorAll("input").forEach(function (inp) {
        inp.addEventListener("change", function () { saveMember(i, this.dataset.field, this.value); });
      });
      root.appendChild(row);
    });
  }

  function saveMember(i, field, value) {
    if (site.members[i]) {
      site.members[i][field] = value;
      saveSite();
    }
  }

  async function uploadLogo(input, cat, idx) {
    const file = input.files[0];
    if (!file) return;
    showStatus("Upload logo...");
    try {
      const form = new FormData();
      form.append("file", file);
      const res = await fetch("https://api.github.com/repos/" + REPO + "/contents/assets/uploads/" + file.name, {
        method: "PUT",
        headers: { Authorization: "Bearer " + (await getToken()) },
        body: JSON.stringify({ message: "Upload logo " + file.name, content: btoa(await fileToBase64(file)) })
      });
      if (!res.ok) throw new Error("Upload failed");
      const data = await res.json();
      const url = data.content.download_url;
      if (site.partners[cat] && site.partners[cat][idx]) {
        site.partners[cat][idx].logo = url;
        saveSite();
        renderPartners();
      }
      showStatus("Logo uploadé !");
    } catch (e) {
      console.error(e);
      showStatus("Erreur upload : " + e.message);
    }
  }

  function fileToBase64(file) {
    return new Promise(function (resolve) {
      const reader = new FileReader();
      reader.onload = function () { resolve(reader.result.split(",")[1]); };
      reader.readAsDataURL(file);
    });
  }

  let tokenCache = null;
  async function getToken() {
    if (tokenCache) return tokenCache;
    const pwd = document.getElementById("gate-pass")?.value;
    if (!pwd) throw new Error("Mot de passe requis");
    tokenCache = await digest(pwd);
    return tokenCache;
  }

  async function saveSite() {
    try {
      showStatus("Sauvegarde...");
      const token = await getToken();
      const content = btoa(JSON.stringify(site, null, 2));
      const res = await fetch("https://api.github.com/repos/" + REPO + "/contents/data/site.json", {
        method: "PUT",
        headers: { Authorization: "Bearer " + token },
        body: JSON.stringify({ message: "Update site config via admin", content: content, sha: site._sha })
      });
      if (!res.ok) throw new Error("Save failed: " + res.status);
      const data = await res.json();
      site._sha = data.content.sha;
      showStatus("Sauvegardé !");
      setTimeout(() => status.hidden = true, 1500);
    } catch (e) {
      console.error(e);
      showStatus("Erreur sauvegarde : " + e.message);
    }
  }

  async function saveColors() {
    const inputs = document.querySelectorAll("#color-editor input[type=color]");
    const colors = {};
    inputs.forEach(function (inp) { colors[inp.dataset.color] = inp.value; });
    if (site) {
      site.colors = colors;
      window.OREKA_SITE = site;
      const root = document.documentElement;
      Object.entries(colors).forEach(function (_ref) {
        var k = _ref[0], v = _ref[1];
        root.style.setProperty("--" + k, v);
      });
      await saveSite();
    }
  }

  async function saveEvent() {
    const dt = document.getElementById("event-datetime");
    if (dt && site) {
      site.event = { datetime: parisISO(dt.value) };
      await saveSite();
    }
  }

  function bindTabs() {
    const tabBtns = document.querySelectorAll(".tabs button[role=tab]");
    const panels = document.querySelectorAll(".panel[role=tabpanel]");
    tabBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        const target = btn.getAttribute("aria-controls");
        tabBtns.forEach(function (b) {
          b.setAttribute("aria-selected", b === btn);
        });
        panels.forEach(function (p) {
          p.hidden = p.id !== target;
        });
      });
    });
  }

  function bindColorInputs() {
    document.getElementById("color-editor")?.addEventListener("change", function (e) {
      if (e.target.type === "color") {
        const key = e.target.dataset.color;
        document.documentElement.style.setProperty("--" + key, e.target.value);
      }
    });
    document.getElementById("color-editor")?.addEventListener("input", function (e) {
      if (e.target.type === "color") {
        const key = e.target.dataset.color;
        document.documentElement.style.setProperty("--" + key, e.target.value);
      }
    });
  }

  function bindEventInput() {
    const dt = document.getElementById("event-datetime");
    if (dt) dt.addEventListener("change", saveEvent);
  }

  function boot(name, fn) {
    try { fn(); } catch (error) { console.error(name, error); }
  }

  boot("gate", function () {
    const form = gate?.querySelector("form");
    if (!form) return;
    form.addEventListener("submit", async function (e) {
      e.preventDefault();
      const pwd = form.querySelector("input[type=password]").value;
      try {
        tokenCache = await digest(pwd);
        const res = await fetch("https://api.github.com/repos/" + REPO + "/contents/data/site.json", {
          headers: { Authorization: "Bearer " + tokenCache }
        });
        if (!res.ok) throw new Error("Accès refusé");
        site = await res.json();
        site = JSON.parse(atob(site.content));
        site._sha = site.sha;
        gate.hidden = true;
        editor.hidden = false;
        loadSite();
      } catch (err) {
        showStatus("Mot de passe incorrect");
      }
    });
  });

  boot("init", function () {
    bindTabs();
    bindColorInputs();
    bindEventInput();
    document.getElementById("color-editor")?.addEventListener("change", function (e) {
      if (e.target.type === "color") saveColors();
    });
  });
})();