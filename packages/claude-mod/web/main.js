// ../../packages/kit-core/dist/host-policy.js
var NO_PURCHASE_HOSTS = /* @__PURE__ */ new Set(["codex", "chatgpt"]);
var purchaseAllowed = (host) => !NO_PURCHASE_HOSTS.has((host ?? "").trim().toLowerCase());

// ../../packages/kit-core/dist/promo.js
var ID = /^[a-z0-9][a-z0-9_-]{0,63}$/;
var PROMO_VIEW_PLACEMENT = "view_opened";
function attributedUrl(item) {
  try {
    const url = new URL(item.url);
    if (!ID.test(item.id))
      return item.url;
    if (!url.search)
      url.searchParams.set("promo", item.id);
    else if (!url.hash)
      url.hash = `promo=${item.id}`;
    return url.href;
  } catch {
    return item.url;
  }
}

// ../../packages/kit-core/dist/products.generated.js
var GENERATED_PRODUCTS = [
  { id: "archlens", name: "ArchLens", homeDir: ".archlens" },
  { id: "bidmatch", name: "BidMatch", homeDir: ".bidmatch" },
  { id: "citeproof", name: "CiteProof", homeDir: ".citeproof" },
  { id: "claimdiff", name: "ClaimDiff", homeDir: ".claimdiff" },
  { id: "cvtailor", name: "CVTailor", homeDir: ".cvtailor" },
  { id: "domcraft", name: "DomCraft", homeDir: ".domcraft" },
  { id: "exampress", name: "ExamPress", homeDir: ".exampress" },
  { id: "glotgrid", name: "GlotGrid", homeDir: ".glotgrid" },
  { id: "gradenote", name: "GradeNote", homeDir: ".gradenote" },
  { id: "inkmap", name: "Inkmap", homeDir: ".inkmap" },
  { id: "invosift", name: "InvoSift", homeDir: ".invosift" },
  { id: "keepfix", name: "KeepFix", homeDir: ".keepfix" },
  { id: "noterecall", name: "NoteHandoff", homeDir: ".noterecall" },
  { id: "pactpulse", name: "PactPulse", homeDir: ".pactpulse" },
  { id: "payslice", name: "PaySlice", homeDir: ".payslice" },
  { id: "plaintone", name: "PlainTone", homeDir: ".plaintone" },
  { id: "planvas", name: "Planvas", homeDir: ".planvas" },
  { id: "proofstage", name: "ProofStage", homeDir: ".proofstage" },
  { id: "redmast", name: "RedMast", homeDir: ".redmast" },
  { id: "schemadock", name: "SchemaDock", homeDir: ".schemadock" },
  { id: "scorelens", name: "ScoreLens", homeDir: ".scorelens" },
  { id: "sheetforge", name: "SheetForge", homeDir: ".sheetforge" },
  { id: "shipshield", name: "ShipShield", homeDir: ".shipshield" },
  { id: "thesisfit", name: "ThesisFit", homeDir: ".thesisfit" },
  { id: "tokenlid", name: "TokenLid", homeDir: ".tokenlid" },
  { id: "undovault", name: "UndoVault", homeDir: ".undovault" },
  { id: "warmpass", name: "WarmPass", homeDir: ".warmpass" },
  { id: "welayout", name: "WeLayout", homeDir: ".welayout" },
  { id: "wiredag", name: "WireDag", homeDir: ".wiredag" }
];

// ../../packages/kit-core/dist/products.js
var YUNFAN_PRODUCTS = GENERATED_PRODUCTS;

// ../../packages/kit-core/dist/index.js
var DAY_MS = 24 * 60 * 60 * 1e3;
function hasAccess(state, now = Date.now()) {
  return state.pro || (state.trialUntil ?? 0) > now || state.freeQuota?.activeAllowed === true;
}
function trialDaysLeft(state, now = Date.now()) {
  const remaining = (state.trialUntil ?? 0) - now;
  return remaining > 0 ? Math.ceil(remaining / DAY_MS) : 0;
}

// ../../packages/kit-web/dist/editor-frame.js
var EDITOR_OPEN_MESSAGE = "yunfan-open";
function editorOpener() {
  if (typeof window === "undefined" || window.parent === window)
    return void 0;
  const outer = window.location?.ancestorOrigins?.[0];
  if (!outer?.startsWith("vscode-webview://"))
    return void 0;
  return (url) => window.parent.postMessage({ type: EDITOR_OPEN_MESSAGE, url }, outer);
}
var EDITOR_COPY_MESSAGE = "yunfan-copy";
var EDITOR_COPIED_MESSAGE = "yunfan-copied";
async function copyText(text) {
  const outer = typeof window === "undefined" || window.parent === window ? void 0 : window.location?.ancestorOrigins?.[0];
  if (!outer?.startsWith("vscode-webview://"))
    return navigator.clipboard.writeText(text);
  return new Promise((resolve, reject) => {
    const id = crypto.randomUUID();
    const finish = (ok) => {
      window.clearTimeout(timer);
      window.removeEventListener("message", receive);
      if (ok)
        resolve();
      else
        reject(new Error("The editor did not copy the text"));
    };
    const receive = (event) => {
      if (event.source === window.parent && event.data?.type === EDITOR_COPIED_MESSAGE && event.data.id === id)
        finish(event.data.ok === true);
    };
    const timer = window.setTimeout(() => finish(false), 3e3);
    window.addEventListener("message", receive);
    window.parent.postMessage({ type: EDITOR_COPY_MESSAGE, id, text }, outer);
  });
}
function followColorScheme(signal) {
  const scheme = typeof window === "undefined" ? void 0 : window.matchMedia?.("(prefers-color-scheme: dark)");
  if (!scheme)
    return;
  const apply = () => {
    document.documentElement.classList.toggle("dark", scheme.matches);
    document.documentElement.classList.toggle("light", !scheme.matches);
  };
  apply();
  scheme.addEventListener?.("change", apply);
  signal?.addEventListener("abort", () => scheme.removeEventListener?.("change", apply), { once: true });
}

// ../../packages/kit-web/dist/new-version.js
var SEEN = "yunfan.newVersion.seen";
function createNewVersionView(options) {
  const { t, panel, openDownload } = options;
  let drawn = "";
  let card;
  let line;
  const seen = () => {
    try {
      return localStorage.getItem(SEEN);
    } catch {
      return null;
    }
  };
  function content(next) {
    const title = document.createElement("strong");
    title.textContent = t("newVersionTitle", { version: next.version });
    const text = document.createElement("span");
    text.textContent = t(`newVersion.${next.how}`);
    const nodes = [title, text];
    if (next.command) {
      const command = document.createElement("code");
      command.textContent = next.command;
      const copy = document.createElement("button");
      copy.type = "button";
      copy.textContent = t("newVersionCopy");
      copy.addEventListener("click", () => {
        void copyText(next.command).then(() => {
          copy.textContent = t("newVersionCopied");
        }, () => {
        });
      });
      nodes.push(command, copy);
    } else if (next.how === "reinstall" && openDownload) {
      const open = document.createElement("button");
      open.type = "button";
      open.textContent = t("newVersionDownload");
      open.addEventListener("click", openDownload);
      nodes.push(open);
    }
    return nodes;
  }
  function remove() {
    card?.remove();
    line?.remove();
    card = line = void 0;
    drawn = "";
  }
  return {
    remove,
    show(next) {
      const key = next ? JSON.stringify(next) : "";
      if (key === drawn)
        return;
      remove();
      drawn = key;
      if (!next)
        return;
      line = document.createElement("div");
      line.className = "account-new-version";
      line.append(...content(next));
      const feedback = panel.querySelector("#account-feedback-bar");
      if (feedback)
        feedback.before(line);
      else
        panel.append(line);
      if (seen() === next.version)
        return;
      card = document.createElement("div");
      card.className = "new-version-card";
      card.setAttribute("role", "status");
      const close = document.createElement("button");
      close.type = "button";
      close.className = "new-version-close";
      close.textContent = "\xD7";
      close.setAttribute("aria-label", t("newVersionClose"));
      close.addEventListener("click", () => {
        try {
          localStorage.setItem(SEEN, next.version);
        } catch {
        }
        card?.remove();
        card = void 0;
      });
      card.append(...content(next), close);
      document.body.append(card);
    }
  };
}

// ../../packages/kit-web/dist/feedback.js
var MAX_IMAGES = 4;
var MAX_IMAGE_BYTES = 512 * 1024;
var MAX_CANVAS_EDGE = 1600;
var ALLOWED_MIMES = /* @__PURE__ */ new Set(["image/webp", "image/png", "image/jpeg", "image/gif"]);
var DRAFT_KEY = "yunfan_feedback_draft_v1";
function arrayBufferToBase64(buf) {
  const bytes = new Uint8Array(buf);
  let binary = "";
  for (let i = 0; i < bytes.length; i += 32768) {
    binary += String.fromCharCode(...bytes.subarray(i, i + 32768));
  }
  return btoa(binary);
}
function estimateDataUrlBytes(dataUrl) {
  const comma = dataUrl.indexOf(",");
  if (comma < 0)
    return dataUrl.length;
  return Math.floor((dataUrl.length - comma - 1) * 3 / 4);
}
function loadImageElement(blob) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(blob);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(url);
      resolve(img);
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("decode failed"));
    };
    img.src = url;
  });
}
async function compressFeedbackImage(file, ui) {
  const mime = (file.type || "").toLowerCase();
  if (!ALLOWED_MIMES.has(mime)) {
    throw new Error(ui.t("feedbackImageTypeError"));
  }
  const probe = document.createElement("canvas");
  let ctx = null;
  try {
    ctx = probe.getContext("2d");
  } catch {
    ctx = null;
  }
  if (!ctx || mime === "image/gif" && file.size <= MAX_IMAGE_BYTES) {
    if (file.size > MAX_IMAGE_BYTES)
      throw new Error(ui.t("feedbackImageSizeError"));
    const buf = await file.arrayBuffer();
    return { data: `data:${mime};base64,${arrayBufferToBase64(buf)}`, mimeType: mime };
  }
  const img = await loadImageElement(file);
  const srcW = img.naturalWidth || img.width || 1;
  const srcH = img.naturalHeight || img.height || 1;
  for (const maxEdge of [MAX_CANVAS_EDGE, 1100, 800]) {
    const scale = Math.min(1, maxEdge / Math.max(srcW, srcH));
    probe.width = Math.max(1, Math.round(srcW * scale));
    probe.height = Math.max(1, Math.round(srcH * scale));
    const drawCtx = probe.getContext("2d");
    if (!drawCtx)
      break;
    drawCtx.clearRect(0, 0, probe.width, probe.height);
    drawCtx.drawImage(img, 0, 0, probe.width, probe.height);
    let dataUrl = probe.toDataURL("image/webp", 0.82);
    let outMime = "image/webp";
    if (!dataUrl.startsWith("data:image/webp")) {
      dataUrl = probe.toDataURL("image/jpeg", 0.78);
      outMime = "image/jpeg";
    }
    if (estimateDataUrlBytes(dataUrl) <= MAX_IMAGE_BYTES) {
      return { data: dataUrl, mimeType: outMime };
    }
  }
  throw new Error(ui.t("feedbackImageSizeError"));
}
function readDraft() {
  try {
    return sessionStorage.getItem(DRAFT_KEY) ?? "";
  } catch {
    return "";
  }
}
function writeDraft(text) {
  try {
    if (text)
      sessionStorage.setItem(DRAFT_KEY, text);
    else
      sessionStorage.removeItem(DRAFT_KEY);
  } catch {
  }
}
function formatShortTime(iso, tag) {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime()))
    return iso.slice(0, 16).replace("T", " ");
  return new Intl.DateTimeFormat(tag, {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  }).format(date);
}
function createFeedbackController(api, ui, options = {}) {
  const root = document.querySelector("#yunfan-feedback");
  const banner = document.querySelector("#yunfan-review-banner");
  const panelBar = document.querySelector("#account-feedback-bar");
  const panelBtn = document.querySelector("#account-feedback-btn");
  const panelUnread = document.querySelector("#account-feedback-unread");
  const avatarDot = document.querySelector("#account-unread-dot");
  const paywallWrap = document.querySelector("#upgrade-feedback-wrap");
  const paywallBtn = document.querySelector("#upgrade-feedback-btn");
  if (!root) {
    return {
      isOpen: () => false,
      open() {
      },
      close() {
      },
      showReviewBanner() {
      },
      syncAccount() {
      },
      async refreshUnread() {
      },
      dispose() {
      }
    };
  }
  ui.applyI18n(root);
  if (banner)
    ui.applyI18n(banner);
  if (panelBar)
    panelBar.hidden = false;
  if (paywallWrap)
    paywallWrap.hidden = false;
  const q = (sel) => root.querySelector(sel);
  const tabCompose = q("#yf-fb-tab-compose");
  const tabMine = q("#yf-fb-tab-mine");
  const mineBadge = q("#yf-fb-mine-badge");
  const closeBtn = q("#yf-fb-close");
  const composePane = q("#yf-fb-compose-pane");
  const dropzone = q("#yf-fb-dropzone");
  const contentInput = q("#yf-fb-content");
  const thumbsWrap = q("#yf-fb-thumbs");
  const addImgBtn = q("#yf-fb-add-img");
  const fileInput = q("#yf-fb-file");
  const contactField = q("#yf-fb-contact-field");
  const contactInput = q("#yf-fb-contact");
  const contactSigned = q("#yf-fb-contact-signed");
  const statusEl = q("#yf-fb-status");
  const submitBtn = q("#yf-fb-submit");
  const minePane = q("#yf-fb-mine-pane");
  const mineList = q("#yf-fb-mine-list");
  const threadView = q("#yf-fb-thread-view");
  const backBtn = q("#yf-fb-back");
  const threadMsgs = q("#yf-fb-thread-msgs");
  const replyForm = q("#yf-fb-reply-form");
  const replyText = q("#yf-fb-reply-text");
  const replyThumbs = q("#yf-fb-reply-thumbs");
  const replyAddImg = q("#yf-fb-reply-add-img");
  const replyFile = q("#yf-fb-reply-file");
  const replyStatus = q("#yf-fb-reply-status");
  const replySubmit = q("#yf-fb-reply-submit");
  const zoomOverlay = q("#yf-fb-zoom");
  const zoomImg = q("#yf-fb-zoom-img");
  let disposed = false;
  let activeTab = "compose";
  let category = "bug";
  let stagedCompose = [];
  let stagedReply = [];
  let tickets = [];
  let activeThread = null;
  let unreadCount = 0;
  let sending = false;
  let triggerEl = null;
  const cleanups = [];
  function listen(target, type, fn) {
    target.addEventListener(type, fn);
    cleanups.push(() => target.removeEventListener(type, fn));
  }
  contentInput.value = readDraft();
  function setStatus(el2, text, kind = "error") {
    if (kind === "hide" || !text) {
      el2.hidden = true;
      el2.textContent = "";
      return;
    }
    el2.dataset.state = kind === "ok" ? "buy" : "error";
    el2.textContent = text;
    el2.hidden = false;
  }
  function updateUnreadBadges(count) {
    unreadCount = Math.max(0, count);
    const show = unreadCount > 0;
    const pillText = show ? ui.t("feedbackUnreadPill", { count: unreadCount }) : "";
    if (avatarDot)
      avatarDot.hidden = !show;
    if (panelUnread) {
      panelUnread.hidden = !show;
      panelUnread.textContent = pillText;
    }
    mineBadge.hidden = !show;
    mineBadge.textContent = pillText;
  }
  function openZoom(src) {
    if (!src)
      return;
    zoomImg.src = src;
    zoomOverlay.hidden = false;
  }
  function renderThumbs(container, list, addBtn) {
    container.textContent = "";
    list.forEach((img, index) => {
      const item = document.createElement("div");
      item.className = "yf-fb-thumb";
      const pic = document.createElement("img");
      pic.src = img.data;
      pic.alt = "";
      pic.addEventListener("click", () => openZoom(img.data));
      const del = document.createElement("button");
      del.type = "button";
      del.className = "yf-fb-thumb-del";
      del.textContent = "\xD7";
      del.title = ui.t("feedbackRemoveImage");
      del.setAttribute("aria-label", ui.t("feedbackRemoveImage"));
      del.addEventListener("click", () => {
        list.splice(index, 1);
        renderThumbs(container, list, addBtn);
      });
      item.append(pic, del);
      container.appendChild(item);
    });
    addBtn.hidden = list.length >= MAX_IMAGES;
  }
  async function ingestFiles(files, list, container, addBtn, errEl) {
    setStatus(errEl, "", "hide");
    for (const blob of files) {
      if (list.length >= MAX_IMAGES) {
        setStatus(errEl, ui.t("feedbackImageLimitError"), "error");
        break;
      }
      try {
        const compressed = await compressFeedbackImage(blob, ui);
        if (disposed)
          return;
        list.push(compressed);
        renderThumbs(container, list, addBtn);
      } catch (err) {
        setStatus(errEl, err instanceof Error ? err.message : String(err), "error");
      }
    }
  }
  function bindImageInputs(textarea, zone, pickerBtn, picker, getList, thumbsEl, errEl) {
    listen(textarea, "paste", (event) => {
      const items = event.clipboardData?.items;
      if (!items)
        return;
      const blobs = [];
      for (let i = 0; i < items.length; i++) {
        const it = items[i];
        if (it.type.startsWith("image/")) {
          const file = it.getAsFile();
          if (file)
            blobs.push(file);
        }
      }
      if (blobs.length) {
        event.preventDefault();
        void ingestFiles(blobs, getList(), thumbsEl, pickerBtn, errEl);
      }
    });
    listen(zone, "dragover", (event) => {
      if (event.dataTransfer?.types.includes("Files")) {
        event.preventDefault();
        zone.classList.add("is-dragover");
      }
    });
    listen(zone, "dragleave", () => zone.classList.remove("is-dragover"));
    listen(zone, "drop", (event) => {
      zone.classList.remove("is-dragover");
      const files = event.dataTransfer?.files;
      if (!files?.length)
        return;
      const imgs = Array.from(files).filter((f) => f.type.startsWith("image/"));
      if (imgs.length) {
        event.preventDefault();
        void ingestFiles(imgs, getList(), thumbsEl, pickerBtn, errEl);
      }
    });
    listen(pickerBtn, "click", () => picker.click());
    listen(picker, "change", () => {
      if (picker.files?.length) {
        void ingestFiles(Array.from(picker.files), getList(), thumbsEl, pickerBtn, errEl);
      }
      picker.value = "";
    });
  }
  bindImageInputs(contentInput, dropzone, addImgBtn, fileInput, () => stagedCompose, thumbsWrap, statusEl);
  bindImageInputs(replyText, replyForm, replyAddImg, replyFile, () => stagedReply, replyThumbs, replyStatus);
  listen(contentInput, "input", () => writeDraft(contentInput.value));
  root.querySelectorAll("[data-fb-cat]").forEach((btn) => {
    listen(btn, "click", () => {
      category = btn.dataset.fbCat || "bug";
      root.querySelectorAll("[data-fb-cat]").forEach((b) => {
        b.classList.toggle("is-active", b === btn);
      });
    });
  });
  function categoryLabel(cat) {
    switch (cat) {
      case "feature":
        return ui.t("feedbackCatFeature");
      case "billing":
        return ui.t("feedbackCatBilling");
      case "ux":
        return ui.t("feedbackCatUx");
      default:
        return ui.t("feedbackCatBug");
    }
  }
  function renderMineList() {
    threadView.hidden = true;
    mineList.hidden = false;
    mineList.textContent = "";
    if (!tickets.length) {
      const empty = document.createElement("p");
      empty.className = "yf-fb-empty";
      empty.textContent = ui.t("feedbackMineEmpty");
      mineList.appendChild(empty);
      return;
    }
    for (const item of tickets) {
      const row = document.createElement("button");
      row.type = "button";
      row.className = `yf-fb-row${item.unread ? " is-unread" : ""}`;
      const top = document.createElement("div");
      top.className = "yf-fb-row-top";
      const statusSpan = document.createElement("span");
      statusSpan.className = `yf-fb-status-pill is-${item.status}`;
      statusSpan.textContent = ui.t(item.status === "closed" ? "feedbackStatusClosed" : "feedbackStatusOpen");
      const catSpan = document.createElement("span");
      catSpan.className = "yf-fb-cat-tag";
      catSpan.textContent = categoryLabel(item.category);
      top.append(statusSpan, catSpan);
      if (item.unread) {
        const unreadSpan = document.createElement("span");
        unreadSpan.className = "account-feedback-pill";
        unreadSpan.textContent = ui.t("feedbackNewReply");
        top.appendChild(unreadSpan);
      }
      const timeSpan = document.createElement("span");
      timeSpan.className = "yf-fb-time";
      timeSpan.textContent = formatShortTime(item.updatedAt || item.createdAt, ui.dateTag?.() ?? (ui.locale() === "zh" ? "zh-CN" : "en-US"));
      top.appendChild(timeSpan);
      const summary = document.createElement("p");
      summary.className = "yf-fb-row-text";
      summary.textContent = item.content;
      row.append(top, summary);
      if (item.lastReply) {
        const replyLine = document.createElement("p");
        replyLine.className = "yf-fb-row-reply";
        replyLine.textContent = `\u{1F4AC} ${item.lastReply}`;
        row.appendChild(replyLine);
      }
      row.addEventListener("click", () => void openThread(item.id));
      mineList.appendChild(row);
    }
  }
  function renderThread(ticket) {
    activeThread = ticket;
    mineList.hidden = true;
    threadView.hidden = false;
    threadMsgs.textContent = "";
    const msgs = ticket.messages?.length ? ticket.messages : [{ id: 0, senderType: "user", senderName: "", content: ticket.content, images: [], createdAt: ticket.createdAt }];
    for (const m of msgs) {
      const bubble = document.createElement("div");
      bubble.className = `yf-fb-msg is-${m.senderType}`;
      const meta = document.createElement("div");
      meta.className = "yf-fb-msg-meta";
      const who = document.createElement("strong");
      who.textContent = m.senderName || (m.senderType === "support" ? "Support" : "You");
      const when = document.createElement("span");
      when.textContent = formatShortTime(m.createdAt, ui.dateTag?.() ?? (ui.locale() === "zh" ? "zh-CN" : "en-US"));
      meta.append(who, when);
      bubble.appendChild(meta);
      if (m.content) {
        const body = document.createElement("p");
        body.className = "yf-fb-msg-text";
        body.textContent = m.content;
        bubble.appendChild(body);
      }
      if (m.images?.length) {
        const strip = document.createElement("div");
        strip.className = "yf-fb-msg-imgs";
        for (const url of m.images) {
          const img = document.createElement("img");
          img.src = url;
          img.alt = "";
          img.loading = "lazy";
          img.addEventListener("click", () => openZoom(url));
          strip.appendChild(img);
        }
        bubble.appendChild(strip);
      }
      threadMsgs.appendChild(bubble);
    }
    threadMsgs.scrollTop = threadMsgs.scrollHeight;
  }
  async function loadMine() {
    mineList.hidden = false;
    threadView.hidden = true;
    mineList.innerHTML = `<p class="yf-fb-empty"></p>`;
    mineList.querySelector("p").textContent = ui.t("feedbackMineLoading");
    try {
      const res = await api.list({ live: true });
      if (disposed)
        return;
      tickets = res.items ?? [];
      updateUnreadBadges(res.unreadCount ?? 0);
      renderMineList();
    } catch (err) {
      if (disposed)
        return;
      mineList.innerHTML = `<p class="yf-fb-empty"></p>`;
      mineList.querySelector("p").textContent = err instanceof Error ? err.message : String(err);
    }
  }
  async function openThread(id) {
    setStatus(replyStatus, "", "hide");
    try {
      const full = await api.get(id);
      if (disposed)
        return;
      const idx = tickets.findIndex((t) => t.id === id);
      if (idx >= 0) {
        tickets[idx] = { ...tickets[idx], ...full, unread: false };
      }
      updateUnreadBadges(tickets.filter((t) => t.unread).length);
      renderThread(full);
    } catch (err) {
      if (!disposed)
        options.toast?.(err instanceof Error ? err.message : String(err));
    }
  }
  function switchTab(tab, fetchMine = true) {
    activeTab = tab;
    const isCompose = tab === "compose";
    tabCompose.classList.toggle("is-active", isCompose);
    tabCompose.setAttribute("aria-selected", String(isCompose));
    tabMine.classList.toggle("is-active", !isCompose);
    tabMine.setAttribute("aria-selected", String(!isCompose));
    composePane.hidden = !isCompose;
    minePane.hidden = isCompose;
    if (!isCompose) {
      if (fetchMine)
        void loadMine();
    } else {
      contentInput.focus();
    }
  }
  listen(tabCompose, "click", () => switchTab("compose"));
  listen(tabMine, "click", () => switchTab("mine"));
  listen(backBtn, "click", () => {
    activeThread = null;
    renderMineList();
  });
  listen(composePane, "submit", (event) => {
    event.preventDefault();
    if (sending)
      return;
    const text = contentInput.value.trim();
    const images = stagedCompose.map((x) => ({ data: x.data, mimeType: x.mimeType }));
    if (!text && !images.length) {
      setStatus(statusEl, ui.t("feedbackEmptyError"), "error");
      contentInput.focus();
      return;
    }
    sending = true;
    submitBtn.disabled = true;
    submitBtn.textContent = ui.t("feedbackSubmitting");
    setStatus(statusEl, "", "hide");
    void api.submit({
      category,
      content: text,
      ...contactInput.value.trim() && { contact: contactInput.value.trim() },
      ...images.length && { images }
    }).then((created) => {
      if (disposed)
        return;
      contentInput.value = "";
      writeDraft("");
      stagedCompose = [];
      renderThumbs(thumbsWrap, stagedCompose, addImgBtn);
      tickets = [created, ...tickets.filter((t) => t.id !== created.id)];
      options.toast?.(ui.t("feedbackSubmitted"));
      setStatus(statusEl, ui.t("feedbackSubmitted"), "ok");
      switchTab("mine", false);
      renderThread(created);
    }).catch((err) => {
      if (!disposed)
        setStatus(statusEl, err instanceof Error ? err.message : String(err), "error");
    }).finally(() => {
      if (disposed)
        return;
      sending = false;
      submitBtn.disabled = false;
      submitBtn.textContent = ui.t("feedbackSubmit");
    });
  });
  listen(replyForm, "submit", (event) => {
    event.preventDefault();
    if (sending || !activeThread)
      return;
    const text = replyText.value.trim();
    const images = stagedReply.map((x) => ({ data: x.data, mimeType: x.mimeType }));
    if (!text && !images.length) {
      setStatus(replyStatus, ui.t("feedbackEmptyError"), "error");
      replyText.focus();
      return;
    }
    sending = true;
    replySubmit.disabled = true;
    setStatus(replyStatus, "", "hide");
    void api.reply(activeThread.id, { content: text, ...images.length && { images } }).then((updated) => {
      if (disposed)
        return;
      replyText.value = "";
      stagedReply = [];
      renderThumbs(replyThumbs, stagedReply, replyAddImg);
      const idx = tickets.findIndex((t) => t.id === updated.id);
      if (idx >= 0)
        tickets[idx] = updated;
      renderThread(updated);
    }).catch((err) => {
      if (!disposed)
        setStatus(replyStatus, err instanceof Error ? err.message : String(err), "error");
    }).finally(() => {
      if (disposed)
        return;
      sending = false;
      replySubmit.disabled = false;
    });
  });
  function open(tab, trigger) {
    if (disposed)
      return;
    if (root.hidden) {
      triggerEl = trigger ?? (document.activeElement instanceof HTMLElement ? document.activeElement : null);
      options.track?.("feedback_open");
    }
    if (banner)
      banner.hidden = true;
    setStatus(statusEl, "", "hide");
    root.hidden = false;
    options.onModalToggle?.(true);
    const targetTab = tab ?? (unreadCount > 0 ? "mine" : "compose");
    switchTab(targetTab);
  }
  function close(restoreFocus = false) {
    if (!zoomOverlay.hidden) {
      zoomOverlay.hidden = true;
      zoomImg.removeAttribute("src");
      return;
    }
    if (root.hidden)
      return;
    root.hidden = true;
    options.onModalToggle?.(false);
    if (restoreFocus && triggerEl?.getClientRects().length) {
      triggerEl.focus();
    }
    triggerEl = null;
  }
  listen(closeBtn, "click", () => close(true));
  listen(root, "pointerdown", (e) => {
    if (e.target === root)
      close(true);
  });
  listen(zoomOverlay, "click", () => {
    zoomOverlay.hidden = true;
    zoomImg.removeAttribute("src");
  });
  if (panelBtn)
    listen(panelBtn, "click", () => open(void 0, panelBtn));
  if (paywallBtn)
    listen(paywallBtn, "click", () => open("compose", paywallBtn));
  if (banner) {
    const goodBtn = banner.querySelector("#yf-rev-good");
    const fbBtn = banner.querySelector("#yf-rev-feedback");
    const revClose = banner.querySelector("#yf-rev-close");
    if (goodBtn) {
      listen(goodBtn, "click", () => {
        banner.hidden = true;
        options.track?.("review_star_click");
        void api.openReview?.();
      });
    }
    if (fbBtn) {
      listen(fbBtn, "click", () => {
        banner.hidden = true;
        options.track?.("review_feedback_click");
        open("compose", fbBtn);
      });
    }
    if (revClose) {
      listen(revClose, "click", () => {
        banner.hidden = true;
      });
    }
  }
  async function refreshUnread() {
    try {
      const res = await api.list();
      if (disposed)
        return;
      tickets = res.items ?? [];
      updateUnreadBadges(res.unreadCount ?? 0);
    } catch {
    }
  }
  return {
    isOpen: () => !root.hidden,
    open,
    close,
    showReviewBanner() {
      if (disposed || !banner || !root.hidden)
        return;
      banner.hidden = false;
      options.track?.("review_prompt_view");
    },
    syncAccount(accountLabel, isSignedIn) {
      if (isSignedIn && accountLabel) {
        contactField.hidden = true;
        contactSigned.hidden = false;
        contactSigned.textContent = ui.t("feedbackContactSignedIn", { account: accountLabel });
      } else {
        contactField.hidden = false;
        contactSigned.hidden = true;
      }
    },
    refreshUnread,
    dispose() {
      if (disposed)
        return;
      disposed = true;
      root.hidden = true;
      zoomOverlay.hidden = true;
      if (banner)
        banner.hidden = true;
      for (const undo of cleanups.splice(0))
        undo();
    }
  };
}

// ../../packages/kit-web/dist/phone-sign-in.js
function createPhoneSignIn({ t, applyI18n, locale }, api, onSignedIn, magicLinkMode = false, appleMode = false) {
  const template = document.querySelector("#phone-sign-in-template");
  const form = template.content.firstElementChild.cloneNode(true);
  const title = form.querySelector("#phone-sign-in-title");
  const subtitle = form.querySelector(".phone-sign-in-sub");
  const phone = form.querySelector("#sign-in-phone");
  const code = form.querySelector("#sign-in-code");
  const wechatTxField = form.querySelector("#wechat-tx-field");
  const wechatTxInput = form.querySelector("#sign-in-wechat-tx");
  const toggleWechatTx = form.querySelector("#toggle-wechat-tx");
  const send = form.querySelector("#send-phone-code");
  const submit = form.querySelector("button[type=submit]");
  const cancel = form.querySelector("#cancel-phone-sign-in");
  const status = form.querySelector("#phone-sign-in-status");
  const emailRow = send.parentElement;
  const codeField = code.parentElement;
  let busy = false;
  let verifying = false;
  let forPurchase = false;
  let forBindEmail = false;
  let showWechatTx = false;
  let onVerified;
  let retryAt = 0;
  let codeSent = false;
  let timer = 0;
  let trigger;
  let request = 0;
  let lastAutoSubmitted = "";
  let lastNotProKey = "";
  let message;
  function render() {
    window.clearTimeout(timer);
    const seconds = Math.max(0, Math.ceil((retryAt - Date.now()) / 1e3));
    title.textContent = t(forBindEmail ? "bindEmailTitle" : forPurchase ? "phoneSignInForPay" : "phoneSignIn");
    subtitle.textContent = t(forBindEmail ? "bindEmailSub" : forPurchase ? "phoneSignInForPaySub" : magicLinkMode ? "phoneSignInSubMagic" : "phoneSignInSub");
    submit.textContent = t(forBindEmail ? "bindEmailSubmit" : forPurchase ? "phoneVerifyAndPay" : "phoneVerifySubmit");
    const allowTxRecovery = !forPurchase && !forBindEmail && !appleMode && locale() === "zh" && Boolean(wechatTxField && toggleWechatTx);
    if (toggleWechatTx) {
      toggleWechatTx.hidden = !allowTxRecovery;
      toggleWechatTx.disabled = busy;
      toggleWechatTx.textContent = t(showWechatTx ? "wechatTxToggleHide" : "wechatTxToggle");
    }
    if (wechatTxField)
      wechatTxField.hidden = !(allowTxRecovery && showWechatTx);
    if (wechatTxInput)
      wechatTxInput.readOnly = busy;
    send.textContent = seconds ? t("resendPhoneCode", { seconds }) : t(codeSent ? "resendPhoneCodeNow" : "sendPhoneCode");
    send.disabled = busy || seconds > 0;
    const home = codeSent || seconds > 0 ? codeField : emailRow;
    if (send.parentElement !== home) {
      const focused = document.activeElement === send;
      home.append(send);
      if (focused && !send.disabled)
        send.focus();
    }
    submit.disabled = busy;
    cancel.disabled = verifying;
    phone.readOnly = code.readOnly = busy;
    status.hidden = !message;
    if (message) {
      status.textContent = t(message.key);
      status.dataset.state = message.state;
    }
    if (form.isConnected && seconds)
      timer = window.setTimeout(render, 1e3);
  }
  function refreshLanguage() {
    applyI18n(form);
    cancel.setAttribute("aria-label", t("close"));
    render();
  }
  function close(restoreFocus = false) {
    if (!form.isConnected)
      return;
    request++;
    form.remove();
    form.reset();
    window.clearTimeout(timer);
    busy = false;
    verifying = false;
    forPurchase = false;
    forBindEmail = false;
    showWechatTx = false;
    if (wechatTxInput)
      wechatTxInput.value = "";
    codeSent = false;
    onVerified = void 0;
    lastAutoSubmitted = "";
    lastNotProKey = "";
    message = void 0;
    if (restoreFocus)
      trigger?.focus();
    trigger = void 0;
  }
  function failure(reason, isVerify) {
    if (reason === "rateLimited")
      retryAt = Date.now() + 6e4;
    message = {
      key: reason === "rateLimited" ? "phoneRateLimited" : reason === "unavailable" ? "phoneSignInUnavailable" : reason === "orderNotFound" ? "wechatTxNotFound" : reason === "orderAlreadyLinked" ? "wechatTxAlreadyLinked" : reason === "notPro" ? appleMode ? "applePhoneNotPro" : "phoneNotPro" : isVerify ? "phoneCodeInvalid" : "phoneInvalid",
      state: reason === "notPro" ? "info" : "error"
    };
  }
  function normalizedPhone(silent = false) {
    const raw = phone.value.normalize("NFKC").trim();
    if (raw.includes("@")) {
      const email = raw.toLowerCase();
      if (email.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
        return email;
      if (!silent) {
        failure("invalid", false);
        render();
        phone.focus();
      }
      return;
    }
    const number = raw.replace(/[\s\-–‑]/g, "").replace(/^(?:\+86|0086|86(?=1\d{10}$))/, "");
    if (/^1[3-9]\d{9}$/.test(number))
      return number;
    if (!silent) {
      failure("invalid", false);
      render();
      phone.focus();
    }
  }
  async function verifyCode(silentPhoneCheck = false) {
    if (busy)
      return;
    const number = normalizedPhone(silentPhoneCheck);
    if (!number)
      return;
    const digits = code.value.replace(/\D+/g, "").slice(0, 6);
    if (digits.length !== 6) {
      if (!silentPhoneCheck) {
        failure("invalid", true);
        render();
        code.focus();
      }
      return;
    }
    const rawWxTx = showWechatTx && wechatTxInput ? wechatTxInput.value.replace(/\s+/g, "") : "";
    if (showWechatTx && rawWxTx && (rawWxTx.length < 8 || !/^[A-Za-z0-9_:-]+$/.test(rawWxTx))) {
      if (!silentPhoneCheck) {
        message = { key: "wechatTxInvalid", state: "error" };
        render();
        wechatTxInput?.focus();
      }
      return;
    }
    const key = `${number}:${digits}:${rawWxTx}`;
    if (!silentPhoneCheck && key === lastNotProKey) {
      failure("notPro", true);
      render();
      return;
    }
    const id = ++request;
    busy = verifying = true;
    message = void 0;
    render();
    const result = await api.verify(number, digits, rawWxTx || void 0).catch(() => ({ ok: false, reason: "unavailable" }));
    if (id !== request)
      return;
    busy = verifying = false;
    if (result.ok) {
      lastNotProKey = "";
      const nextCallback = onVerified;
      close();
      onSignedIn(result.value);
      nextCallback?.(result.value);
      return;
    }
    lastNotProKey = result.reason === "notPro" ? key : "";
    failure(result.reason, true);
    render();
    if (result.reason !== "notPro")
      code.select();
  }
  send.addEventListener("click", async () => {
    const number = normalizedPhone();
    if (!number || busy || Date.now() < retryAt)
      return;
    const id = ++request;
    busy = true;
    lastAutoSubmitted = "";
    lastNotProKey = "";
    message = void 0;
    render();
    const result = await api.send(number).catch(() => ({ ok: false, reason: "unavailable" }));
    if (result.ok || result.reason === "rateLimited")
      retryAt = Date.now() + 6e4;
    if (id !== request)
      return;
    busy = false;
    if (result.ok) {
      codeSent = true;
      const useMagicHint = magicLinkMode && !forPurchase && !forBindEmail && number.includes("@");
      message = { key: useMagicHint ? "phoneCodeSentMagic" : "phoneCodeSent", state: "" };
      code.focus();
    } else {
      failure(result.reason, false);
    }
    render();
  });
  form.addEventListener("keydown", (event) => {
    if (event.key === "Enter" && (event.isComposing || event.keyCode === 229)) {
      event.preventDefault();
      event.stopPropagation();
    }
  });
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    void verifyCode(false);
  });
  submit.addEventListener("click", (event) => {
    event.preventDefault();
    void verifyCode(false);
  });
  phone.addEventListener("input", () => {
    lastAutoSubmitted = "";
  });
  code.addEventListener("input", () => {
    const digits = code.value.replace(/\D+/g, "").slice(0, 6);
    if (code.value !== digits)
      code.value = digits;
    if (digits.length < 6) {
      lastAutoSubmitted = "";
      return;
    }
    const key = `${phone.value.trim()}:${digits}`;
    const wxReady = !showWechatTx || Boolean(wechatTxInput && wechatTxInput.value.trim().length >= 8);
    if (digits.length === 6 && !busy && wxReady && key !== lastAutoSubmitted && normalizedPhone(true)) {
      lastAutoSubmitted = key;
      void verifyCode(true);
    }
  });
  toggleWechatTx?.addEventListener("click", () => {
    if (busy)
      return;
    showWechatTx = !showWechatTx;
    lastAutoSubmitted = "";
    message = void 0;
    render();
    if (showWechatTx)
      wechatTxInput?.focus();
  });
  wechatTxInput?.addEventListener("input", () => {
    lastAutoSubmitted = "";
  });
  cancel.addEventListener("click", () => close(true));
  return {
    /** Shows the form in `slot`; `prefill` is the address last used on this computer, ready to send a code to. */
    open(slot, button, options) {
      close();
      trigger = button;
      cancel.hidden = options?.closable === false;
      forPurchase = Boolean(options?.forPurchase);
      forBindEmail = Boolean(options?.forBindEmail);
      onVerified = options?.onVerified;
      if (options?.prefill)
        phone.value = options.prefill;
      slot.append(form);
      refreshLanguage();
      (options?.prefill && !send.disabled ? send : phone).focus({ preventScroll: options?.closable === false });
    },
    close,
    isOpen: () => form.isConnected,
    /** False for the paywall's form, which has no cancel button of its own: it goes when the dialog around it is closed. */
    isClosable: () => !cancel.hidden,
    isVerifying: () => verifying
  };
}

// ../../packages/kit-web/dist/card-form.js
var SESSION = /^https:\/\/(?:test\.)?checkout\.dodopayments\.com\/session\/cks_[A-Za-z0-9_-]+$/;
var RESIZE = "[dodo-iframe-resize]";
var SILENT_MS = 15e3;
var SLOW_MS = 6e4;
function pageCanHoldForm() {
  const above = Array.from(window.location.ancestorOrigins ?? []);
  const own = window.location.protocol;
  if (!/^https?:$/.test(own) && !(/^(?:about|blob|data):$/.test(own) && above.length > 0))
    return false;
  return above.every((origin) => /^https?:\/\//.test(origin));
}
var canHoldCardForm = pageCanHoldForm;
var canEmbedCardForm = (url) => SESSION.test(url) && pageCanHoldForm();
function mountCardForm(slot, url, title, onEvent) {
  const address = new URL(url);
  const origin = address.origin;
  address.pathname = `/inline${address.pathname}`;
  address.searchParams.set("manualRedirect", "true");
  const frame = document.createElement("iframe");
  frame.className = "card-pay-frame";
  frame.title = title;
  frame.referrerPolicy = "no-referrer";
  frame.allow = "payment *";
  frame.setAttribute("sandbox", "allow-same-origin allow-scripts allow-forms allow-popups allow-popups-to-escape-sandbox");
  let heard = false;
  let alive = false;
  const giveUp = () => {
    if (!heard)
      onEvent({ type: "unavailable" });
  };
  let silent = window.setTimeout(giveUp, SILENT_MS);
  const ping = () => frame.contentWindow?.postMessage({ kind: RESIZE, type: "parent-ping" }, origin);
  const onMessage = (event) => {
    if (event.origin !== origin || event.source !== frame.contentWindow)
      return;
    const data = event.data;
    if (!data || typeof data !== "object")
      return;
    if (data.kind === RESIZE) {
      if (!alive) {
        alive = true;
        window.clearTimeout(silent);
        silent = window.setTimeout(giveUp, SLOW_MS);
        onEvent({ type: "loading" });
      }
      if (data.type === "child-ready")
        frame.contentWindow?.postMessage({ kind: RESIZE, type: "parent-ack" }, origin);
      if (data.type === "size" && Number.isFinite(data.height))
        frame.style.height = `${Math.min(2400, Math.max(240, Math.ceil(data.height)))}px`;
      return;
    }
    const message = data.data?.message ?? {};
    if (data.event_type === "checkout.form_ready") {
      heard = true;
      onEvent({ type: "ready" });
    } else if (data.event_type === "checkout.status" && message.status === "succeeded") {
      onEvent({ type: "paid" });
    } else if (data.event_type === "checkout.redirect_requested" || data.event_type === "checkout.redirect") {
      const to = message.redirect_to;
      if (typeof to === "string" && /^https:\/\//i.test(to))
        onEvent({ type: "bank", url: to });
    } else if (data.event_type === "checkout.link_expired") {
      onEvent({ type: "expired" });
    }
  };
  const onBlocked = (event) => {
    if (!/^(?:frame-src|child-src|default-src)$/.test(event.effectiveDirective) || !event.blockedURI.startsWith(origin))
      return;
    remove();
    onEvent({ type: "unavailable" });
  };
  function remove() {
    window.clearTimeout(silent);
    window.removeEventListener("message", onMessage);
    document.removeEventListener("securitypolicyviolation", onBlocked);
    frame.remove();
  }
  window.addEventListener("message", onMessage);
  document.addEventListener("securitypolicyviolation", onBlocked);
  frame.addEventListener("load", ping);
  frame.src = address.href;
  slot.append(frame);
  return remove;
}

// ../../packages/kit-web/dist/wechat-pay.js
function formatMoney(symbol, minor) {
  if (!Number.isFinite(minor) || minor <= 0)
    return `${symbol}0`;
  const rounded = Math.round(minor);
  const cents = rounded % 100;
  return `${symbol}${Math.floor(rounded / 100)}${cents ? "." + String(cents).padStart(2, "0").replace(/0+$/, "") : ""}`;
}
function formatRmb(fen) {
  return formatMoney("\xA5", fen);
}
function formatUsd(cents, tag) {
  if (!/^(?:zh-CN|en)\b/.test(tag))
    return new Intl.NumberFormat(tag, { style: "currency", currency: "USD" }).format(cents / 100);
  return formatMoney("$", cents);
}
function createWechatPay(ui, orderPro, checkLicense, getAccount, onPaid, openCardUrl, startBuy, onSwitchToSignIn, track) {
  const { t, applyI18n, locale } = ui;
  const dateTag = ui.dateTag ?? (() => locale() === "zh" ? "zh-CN" : "en-US");
  const template = document.querySelector("#wechat-pay-template");
  const view = template.content.firstElementChild.cloneNode(true);
  const titleEl = view.querySelector("#wechat-pay-title");
  const subEl = view.querySelector(".wechat-pay-sub");
  const accountEl = view.querySelector("#wechat-pay-account");
  const amountEl = view.querySelector("#wechat-pay-amount");
  const qrStage = view.querySelector("#wechat-pay-stage");
  const qrImg = view.querySelector("#wechat-pay-qr");
  const expiredBox = view.querySelector("#wechat-pay-expired");
  const refreshBtn = view.querySelector("#refresh-wechat-pay");
  const cardStage = view.querySelector("#card-pay-stage");
  const cardBtn = view.querySelector("#card-pay-btn");
  const cardForm = view.querySelector("#card-pay-form");
  const cardLoading = view.querySelector("#card-pay-loading");
  const expiresEl = view.querySelector("#wechat-pay-expires");
  const signInLinkBtn = view.querySelector("#wechat-pay-sign-in");
  const closeBtn = view.querySelector("#close-wechat-pay");
  let current;
  let trigger;
  let pollTimer = 0;
  let expiryTimer = 0;
  let session = 0;
  let refreshing = false;
  let cardStep = "browser";
  let bankUrl = "";
  let onParkedExpired;
  let pressedAt = 0;
  function countCardOutcome() {
    if (!pressedAt || parked)
      return;
    if (cardStep === "ready")
      track?.(Date.now() - pressedAt <= 3e3 ? "card_form_ready_fast" : "card_form_ready_slow");
    else if (cardStep === "browser")
      track?.("card_form_fallback");
    else
      return;
    pressedAt = 0;
  }
  let removeForm;
  let parked = false;
  const PARKED_STYLE = "height:1px;min-height:0;margin:0;padding:0;border:0;overflow:hidden;opacity:0;pointer-events:none";
  function unpark() {
    parked = false;
    view.classList.replace("wechat-pay-parked", "wechat-pay");
    view.removeAttribute("style");
    view.inert = false;
    view.removeAttribute("aria-hidden");
  }
  function dropForm() {
    delete view.dataset.alive;
    removeForm?.();
    removeForm = void 0;
  }
  function showCardForm(url) {
    dropForm();
    bankUrl = "";
    if (!canEmbedCardForm(url)) {
      cardStep = "browser";
      return;
    }
    cardStep = "loading";
    const id = session;
    removeForm = mountCardForm(cardForm, url, t("cardPayTitle"), (event) => {
      if (id !== session)
        return;
      if (event.type === "loading") {
        view.dataset.alive = "true";
        if (cardStep === "browser" && !parked) {
          cardStep = "loading";
          render();
          scheduleTimers();
        }
        return;
      }
      if (event.type === "expired") {
        const wasParked = parked;
        close();
        if (wasParked)
          onParkedExpired?.();
        else
          startBuy?.();
        return;
      }
      if (event.type === "bank" && parked)
        return;
      if (event.type === "bank") {
        bankUrl = event.url;
        openCardUrl(bankUrl);
      }
      cardStep = event.type === "paid" ? "paid" : event.type === "bank" ? "bank" : event.type === "ready" ? "ready" : "browser";
      if (parked) {
        if (cardStep === "browser")
          cardStep = "loading";
        return;
      }
      countCardOutcome();
      render();
      scheduleTimers();
    });
  }
  function render() {
    if (!current)
      return;
    const isCard = current.mode === "card";
    view.dataset.mode = isCard ? "card" : "qr";
    titleEl.textContent = t(isCard ? "cardPayTitle" : "wechatPayTitle");
    subEl.textContent = t(isCard ? "cardPaySub" : "wechatPaySub");
    const account = getAccount();
    accountEl.hidden = !account;
    if (account)
      accountEl.textContent = t("wechatPayAccount", { account });
    if (signInLinkBtn) {
      signInLinkBtn.hidden = isCard || Boolean(account) || !onSwitchToSignIn;
      signInLinkBtn.textContent = t("wechatPayExistingSignIn");
    }
    if (current.mode === "card") {
      amountEl.textContent = formatUsd(current.amountCents ?? ui.cardAmountCents, dateTag());
      qrStage.hidden = true;
      cardStage.hidden = false;
      view.dataset.step = cardStep;
      cardLoading.hidden = cardStep !== "loading";
      cardLoading.textContent = t("cardPayLoading");
      const main = cardStep === "browser" || cardStep === "bank";
      cardBtn.className = main ? "buy" : "link-btn card-pay-link";
      cardBtn.hidden = cardStep === "paid";
      cardBtn.textContent = t(cardStep === "bank" ? "cardPayBank" : main ? "cardPayBtn" : "cardPayBrowser");
      cardForm.hidden = cardStep === "bank" || cardStep === "paid";
      expiresEl.textContent = t(cardStep === "paid" ? "cardPayConfirming" : cardStep === "bank" ? "cardPayBankWaiting" : "cardPayWaiting");
      return;
    }
    amountEl.textContent = formatRmb(current.amountFen);
    qrStage.hidden = false;
    cardStage.hidden = true;
    if (qrImg.getAttribute("src") !== current.qr)
      qrImg.src = current.qr;
    const expiryMs = current.expiresAt ? Date.parse(current.expiresAt) : NaN;
    const isExpired2 = Number.isFinite(expiryMs) && expiryMs <= Date.now();
    expiredBox.hidden = !isExpired2;
    refreshBtn.disabled = refreshing;
    if (isExpired2) {
      expiresEl.textContent = t("wechatPayExpired");
    } else if (Number.isFinite(expiryMs)) {
      const time = new Intl.DateTimeFormat(dateTag(), {
        hour: "2-digit",
        minute: "2-digit"
      }).format(expiryMs);
      expiresEl.textContent = t("wechatPayWaiting", { time });
    } else {
      expiresEl.textContent = t("wechatPayWaitingSimple");
    }
  }
  function isExpired(data) {
    const expiryMs = data.mode !== "card" && data.expiresAt ? Date.parse(data.expiresAt) : NaN;
    return Number.isFinite(expiryMs) && expiryMs <= Date.now();
  }
  function scheduleTimers() {
    window.clearTimeout(pollTimer);
    window.clearTimeout(expiryTimer);
    if (!view.isConnected || !current)
      return;
    const id = session;
    if (current.mode !== "card") {
      const expiryMs = current.expiresAt ? Date.parse(current.expiresAt) : NaN;
      if (Number.isFinite(expiryMs)) {
        const remain = expiryMs - Date.now();
        if (remain <= 0) {
          render();
          return;
        }
        expiryTimer = window.setTimeout(() => {
          if (id === session)
            render();
        }, remain + 50);
      }
    }
    pollTimer = window.setTimeout(async () => {
      if (id !== session || !view.isConnected || !current)
        return;
      try {
        const next = await checkLicense();
        if (id !== session || !view.isConnected)
          return;
        if (next.pro) {
          close();
          onPaid(next);
          return;
        }
        if (current.mode !== "card" && !isExpired(current)) {
          const res = await orderPro();
          if (id !== session || !view.isConnected)
            return;
          if (res.status === "active") {
            close();
            onPaid(res.state);
            return;
          }
          if (res.status === "qr" && locale() === "zh") {
            current = { mode: "qr", ...res };
            render();
          }
        }
      } catch {
      }
      if (id === session && view.isConnected)
        scheduleTimers();
    }, cardStep === "paid" && current.mode === "card" ? 1e3 : 2500);
  }
  function refreshLanguage() {
    applyI18n(view);
    closeBtn.setAttribute("aria-label", t("close"));
    render();
  }
  function close(restoreFocus = false) {
    if (!view.isConnected)
      return;
    session++;
    window.clearTimeout(pollTimer);
    window.clearTimeout(expiryTimer);
    dropForm();
    view.remove();
    if (parked)
      unpark();
    onParkedExpired = void 0;
    pressedAt = 0;
    current = void 0;
    refreshing = false;
    if (restoreFocus && trigger?.getClientRects().length)
      trigger.focus();
    trigger = void 0;
  }
  refreshBtn.addEventListener("click", async () => {
    if (refreshing)
      return;
    const id = ++session;
    refreshing = true;
    render();
    try {
      const res = await orderPro();
      if (id !== session || !view.isConnected)
        return;
      if (res.status === "active") {
        close();
        onPaid(res.state);
        return;
      }
      if (res.status === "qr" && locale() === "zh")
        current = { mode: "qr", ...res };
      else if (res.status === "needsPhone" || res.status === "redirect") {
        close();
        startBuy?.();
        return;
      }
    } catch {
    } finally {
      if (id === session) {
        refreshing = false;
        render();
        scheduleTimers();
      }
    }
  });
  cardBtn.addEventListener("click", () => {
    if (current?.mode === "card")
      openCardUrl(cardStep === "bank" ? bankUrl : current.url);
  });
  signInLinkBtn?.addEventListener("click", () => {
    close();
    onSwitchToSignIn?.();
  });
  closeBtn.addEventListener("click", () => close(true));
  return {
    open(slot, button, data) {
      if (parked && data.mode === "card" && current?.mode === "card" && current.url === data.url && view.parentElement === slot) {
        const silent = !view.dataset.alive;
        unpark();
        onParkedExpired = void 0;
        trigger = button;
        current = data;
        pressedAt = Date.now();
        if (silent)
          showCardForm(data.url);
        countCardOutcome();
        refreshLanguage();
        scheduleTimers();
        closeBtn.focus();
        return;
      }
      close();
      session++;
      trigger = button;
      current = data;
      slot.append(view);
      if (data.mode === "card") {
        pressedAt = canEmbedCardForm(data.url) ? Date.now() : 0;
        showCardForm(data.url);
        if (cardStep === "browser")
          openCardUrl(data.url);
      }
      refreshLanguage();
      scheduleTimers();
      (data.mode === "card" && cardStep === "browser" ? cardBtn : closeBtn).focus();
    },
    close,
    /**
     * Puts the card form of an order made before the buy button is pressed into `slot`, out of sight, so that it
     * loads while the person reads (payment providers advise the same for their scripts: load on view, not on
     * click). `open` with the same address in the same slot then only uncovers it. `onExpired`: the order ended
     * while waiting. Does nothing while a payment view is open, or for an address that cannot be shown here.
     */
    park(slot, data, onExpired) {
      if (view.isConnected && !parked)
        return;
      if (parked && current?.mode === "card" && current.url === data.url && view.parentElement === slot)
        return;
      if (!canEmbedCardForm(data.url))
        return;
      close();
      session++;
      parked = true;
      onParkedExpired = onExpired;
      current = data;
      view.classList.replace("wechat-pay", "wechat-pay-parked");
      view.style.cssText = PARKED_STYLE;
      view.inert = true;
      view.setAttribute("aria-hidden", "true");
      slot.append(view);
      showCardForm(data.url);
      render();
    },
    refreshLanguage,
    isOpen: () => view.isConnected && !parked
  };
}

// ../../packages/kit-web/dist/pro.js
var $ = (sel) => document.querySelector(sel);
async function createPro(host, ui, showToast2, options = {}) {
  const { t, locale } = ui;
  const dateTag = () => ui.dateTag?.() ?? (locale() === "zh" ? "zh-CN" : "en-US");
  const FEATURES2 = [.../* @__PURE__ */ new Set([...ui.topFeatures ?? [], ...ui.features])];
  let state = { pro: false };
  const counted = /* @__PURE__ */ new Set();
  function countOnce(event) {
    if (counted.has(event))
      return;
    counted.add(event);
    host.track?.(event);
  }
  let licenseKnown = false;
  const listeners = [];
  let expiryTimer = 0;
  let disposed = false;
  const cleanups = [];
  function listen(target, type, handler, capture = false) {
    target.addEventListener(type, handler, capture);
    cleanups.push(() => target.removeEventListener(type, handler, capture));
  }
  const toast = (text) => {
    if (!disposed)
      showToast2?.(text);
  };
  const proBtn = $("#pro");
  const account = $("#account");
  const panel = $("#account-panel");
  const badge = $("#account-badge");
  const accountHeading = $("#account-heading");
  const accountText = $("#account-text");
  const planStatus = $("#account-plan-status");
  const planTitle = $("#account-plan-title");
  const planDetail = $("#account-plan-detail");
  const accountUsage = document.querySelector("#account-usage");
  const accountPerks = $("#account-perks");
  const accountActions = $("#account-actions");
  const accountMsg = $("#account-message");
  const accountBindEmail = document.querySelector("#account-bind-email");
  const accountBuy = $("#account-buy");
  const accountProductPage = document.querySelector("#account-product-page");
  const accountBuyBundle = document.querySelector("#account-buy-bundle");
  const accountRestoreApple = document.querySelector("#account-restore-apple");
  const signIn = $("#account-sign-in");
  const switchAccount = $("#switch-account");
  const signOutBtn = $("#sign-out");
  const cancelRenewalBtn = document.querySelector("#cancel-renewal");
  const cancelRenewalText = document.querySelector("#cancel-renewal-text");
  const refundOrderBtn = document.querySelector("#refund-order");
  const refundOrderText = document.querySelector("#refund-order-text");
  const dialog = $("#upgrade");
  const toolbar = $("#bar");
  const card = dialog.querySelector(".upgrade-card");
  const checkoutMsg = $("#checkout-msg");
  const buy = $("#buy-pro");
  const upgradeProductPage = document.querySelector("#upgrade-product-page");
  const buyBundle = document.querySelector("#buy-bundle");
  const restoreApple = document.querySelector("#restore-apple");
  const upgradeSignIn = $("#upgrade-sign-in");
  const upgradeActions = $("#upgrade-account-actions");
  const upgradeAccount = $("#upgrade-account");
  const upgradeSwitch = $("#upgrade-switch-account");
  const upgradeSignOut = $("#upgrade-sign-out");
  const upgradeFallbackWrap = document.querySelector("#upgrade-fallback-wrap");
  const upgradeFallbackBtn = document.querySelector("#upgrade-fallback-btn");
  const trialStatus = $("#trial-status");
  const expiredMessage = $("#trial-expired-message");
  const upgradeUsage = document.querySelector("#upgrade-usage");
  const closeButton = $(".upgrade-close");
  const list = $(".upgrade-features");
  const isApple = host.capabilities.account === "apple";
  const canBuy = host.capabilities.account === "purchase" || isApple;
  const canSignIn = host.capabilities.account !== "none";
  const topFeatures = canBuy ? ui.topFeatures?.length ? ui.topFeatures : ui.features.slice(0, 4) : void 0;
  let allFeatures = false;
  let askedFeature;
  const priceTag = document.createElement("p");
  const assure = document.createElement("p");
  const moreFeatures = document.createElement("button");
  let applePrice = ui.applePrice?.[locale()] ?? "";
  const actions = [
    accountBuy,
    ...accountBindEmail ? [accountBindEmail] : [],
    signIn,
    switchAccount,
    signOutBtn,
    ...cancelRenewalBtn ? [cancelRenewalBtn] : [],
    ...refundOrderBtn ? [refundOrderBtn] : [],
    buy,
    upgradeSignIn,
    upgradeSwitch,
    upgradeSignOut,
    ...accountRestoreApple ? [accountRestoreApple] : [],
    ...restoreApple ? [restoreApple] : []
  ];
  let busy = false;
  let upgradeTrigger = null;
  let offered = false;
  const lockedOpen = () => !hasAccess(state) && options.canClose?.() === false;
  const signedIn = () => Boolean(state.connected || state.account || !isApple && state.pro);
  const focusAction = () => [buy, upgradeSignIn, upgradeSwitch].find((button) => button.getClientRects().length && !button.disabled) ?? card;
  const phoneSignIn = host.phoneSignIn && createPhoneSignIn(ui, host.phoneSignIn, (next) => {
    licenseKnown = true;
    setState(next);
    if (!panel.hidden)
      proBtn.focus();
    else if (!dialog.hidden)
      focusAction().focus();
  }, !canBuy, isApple);
  let lastPayment;
  const wechatPay = host.orderPro && createWechatPay(ui, () => host.orderPro(), () => host.license(), () => state.account, (next) => {
    licenseKnown = true;
    setState(next);
  }, (url) => {
    if (host.openExternalUrl)
      host.openExternalUrl(url);
    else
      window.open(url, "_blank", "noopener,noreferrer");
  }, () => {
    if (lastPayment)
      void startBuy(lastPayment.button, lastPayment.slot, lastPayment.message);
  }, canSignIn ? () => {
    if (lastPayment) {
      const targetBtn = lastPayment.slot === "#account-phone-slot" ? signIn : upgradeSignIn;
      openSignIn(targetBtn, lastPayment.slot, lastPayment.message);
    }
  } : void 0, (event) => host.track?.(event));
  const feedbackUi = host.feedback && createFeedbackController(host.feedback, ui, {
    track: (event) => host.track?.(event),
    toast,
    onModalToggle(open) {
      if (open)
        setPanel(false);
      updateModalAccessibility(hasAccess(state));
    }
  });
  card.tabIndex = -1;
  panel.tabIndex = -1;
  list.hidden = !canBuy;
  function refreshFeatures() {
    for (const f of FEATURES2) {
      let li = list.querySelector(`[data-feature="${f}"]`);
      if (!li) {
        li = document.createElement("li");
        li.dataset.feature = f;
        list.append(li);
      }
      li.textContent = t(`feature.${f}`);
    }
    syncShortPaywall();
  }
  function mountShortPaywall() {
    if (!topFeatures)
      return;
    card.classList.add("upgrade-card--short");
    priceTag.className = "upgrade-price";
    assure.className = "upgrade-assure";
    moreFeatures.className = "link-btn upgrade-more";
    moreFeatures.type = "button";
    listen(moreFeatures, "click", () => {
      allFeatures = !allFeatures;
      syncShortPaywall();
    });
    list.after(moreFeatures);
    const footer = $(".upgrade-buy");
    footer.prepend(priceTag);
    buy.after(assure);
    footer.after(...[upgradeFallbackWrap, upgradeProductPage, buyBundle].filter((el2) => el2 !== null));
  }
  function syncShortPaywall() {
    if (!topFeatures)
      return;
    const shown2 = /* @__PURE__ */ new Set([...topFeatures, ...askedFeature ? [askedFeature] : []]);
    for (const li of list.querySelectorAll("li"))
      li.hidden = !allFeatures && !shown2.has(li.dataset.feature ?? "");
    moreFeatures.hidden = FEATURES2.every((f) => shown2.has(f));
    moreFeatures.textContent = t(allFeatures ? "paywallLess" : "paywallMore", { count: FEATURES2.length });
    moreFeatures.setAttribute("aria-expanded", String(allFeatures));
    priceTag.hidden = assure.hidden = isApple || state.pro;
    if (isApple)
      return;
    priceTag.textContent = t("proPriceTag");
    assure.textContent = t("paywallAssure");
    buy.textContent = t("buyPro").replace(/\s*[（(][^（()）]*[）)]\s*$/, "");
  }
  function localizeMembership() {
    if (!canBuy) {
      $("#upgrade-title").textContent = t("accountTitle");
      $(".upgrade-sub").textContent = t(canSignIn ? "accountSync" : "accountUnavailable");
    }
  }
  const newVersionView = createNewVersionView({
    t: (key, params) => t(key, params),
    panel,
    ...ui.productUrl && {
      openDownload: () => {
        const url = typeof ui.productUrl === "string" ? ui.productUrl : ui.productUrl[locale() === "zh" ? "zh" : "en"];
        if (host.openExternalUrl)
          host.openExternalUrl(url);
        else
          window.open(url, "_blank", "noopener,noreferrer");
      }
    }
  });
  mountShortPaywall();
  refreshFeatures();
  localizeMembership();
  function setBusy(next) {
    busy = next;
    for (const button of actions)
      button.disabled = next;
  }
  function failureReason(error) {
    const raw = String(error instanceof Error ? error.message : error);
    return /^(Unable to |Invalid .*response|The operation was aborted|fetch failed|Failed to fetch|NetworkError|Load failed|HTTP \d|Request failed)/i.test(raw) ? t("signInPageUnavailable") : raw;
  }
  function showMessage(target, text, status, fallbackUrl) {
    target.textContent = text;
    if (fallbackUrl) {
      const actions2 = document.createElement("div");
      actions2.className = "popup-fallback-actions";
      const link = document.createElement("a");
      link.className = "popup-fallback-link";
      link.href = fallbackUrl;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = `${t("openLoginLink")} \u2197`;
      const copy = document.createElement("button");
      copy.type = "button";
      copy.className = "popup-copy-link";
      copy.textContent = t("copyLink");
      copy.addEventListener("click", () => {
        void copyText(fallbackUrl).then(() => {
          copy.textContent = t("linkCopied");
          window.setTimeout(() => {
            copy.textContent = t("copyLink");
          }, 1800);
        }, () => {
        });
      });
      actions2.append(link, copy);
      target.append(actions2);
    }
    target.dataset.state = status;
    target.hidden = false;
    target.scrollIntoView?.({ block: "nearest" });
  }
  async function checkout(mode, message) {
    if (busy || phoneSignIn?.isVerifying() || (mode === "buy" ? !canBuy : !canSignIn))
      return false;
    const trigger = document.activeElement;
    setBusy(true);
    message.hidden = true;
    try {
      await host.checkout(mode);
      if (mode === "buy" ? !state.pro : !signedIn()) {
        showMessage(message, t(mode === "buy" ? "checkoutOpened" : "signInOpened"), mode === "buy" ? "buy" : "signIn");
      }
      return true;
    } catch (error) {
      const raw = failureReason(error);
      const key = mode === "restore" ? "signInFailed" : "checkoutFailed";
      const prefix = t(key, { error: "" }).replace(/[：:\s]+$/, "");
      const fallbackUrl = ui.popupFallbackUrl(error);
      showMessage(message, raw.startsWith(prefix) ? raw : t(key, { error: raw }), "error", fallbackUrl);
      return false;
    } finally {
      setBusy(false);
      if (trigger instanceof HTMLElement && trigger.getClientRects().length && (document.activeElement === document.body || document.activeElement === card))
        trigger.focus();
    }
  }
  let cancelArmed;
  function disarmCancel() {
    clearTimeout(cancelArmed);
    cancelArmed = void 0;
    if (cancelRenewalText)
      cancelRenewalText.textContent = t("cancelRenewal");
  }
  async function cancelRenewal() {
    if (busy || !host.cancelSubscription || !cancelRenewalBtn)
      return;
    if (cancelArmed === void 0) {
      if (cancelRenewalText)
        cancelRenewalText.textContent = t("cancelRenewalConfirm");
      cancelArmed = setTimeout(disarmCancel, 6e3);
      return;
    }
    disarmCancel();
    setBusy(true);
    accountMsg.hidden = true;
    try {
      const result = await host.cancelSubscription();
      if (result.ok) {
        setState(result.value);
        toast(t("renewalCancelled"));
      } else {
        showMessage(accountMsg, t(result.reason === "none" ? "cancelRenewalNone" : result.reason === "signedOut" ? "cancelRenewalSignedOut" : "cancelRenewalFailed"), "error");
        if (result.reason !== "unavailable")
          setState(await host.license().catch(() => state));
      }
    } catch {
      showMessage(accountMsg, t("cancelRenewalFailed"), "error");
    } finally {
      setBusy(false);
    }
  }
  let refundArmed;
  let refundSubmitted = false;
  function disarmRefund() {
    clearTimeout(refundArmed);
    refundArmed = void 0;
    if (refundOrderText)
      refundOrderText.textContent = t("refundOrder");
  }
  async function requestRefund() {
    if (busy || !host.refundOrder || !refundOrderBtn)
      return;
    if (refundArmed === void 0) {
      if (refundOrderText)
        refundOrderText.textContent = t("refundOrderConfirm");
      refundArmed = setTimeout(disarmRefund, 6e3);
      return;
    }
    disarmRefund();
    setBusy(true);
    accountMsg.hidden = true;
    try {
      const result = await host.refundOrder();
      if (result.ok) {
        refundSubmitted = result.status === "processing";
        setState(result.state);
        toast(t(refundSubmitted ? "refundOrderProcessing" : "refundOrderDone"));
        if (refundSubmitted && state.pro) {
          renderState();
          showMessage(accountMsg, t("refundOrderProcessing"), "signIn");
        }
      } else {
        const msgKey = result.reason === "expired" ? "refundOrderExpired" : result.reason === "alreadyUsed" ? "refundOrderAlreadyUsed" : result.reason === "none" ? "refundOrderNone" : result.reason === "signedOut" ? "refundOrderSignedOut" : "refundOrderFailed";
        showMessage(accountMsg, t(msgKey), "error");
        if (result.reason !== "unavailable")
          setState(await host.license().catch(() => state));
      }
    } catch {
      showMessage(accountMsg, t("refundOrderFailed"), "error");
    } finally {
      setBusy(false);
    }
  }
  let signOutArmed;
  const signOutLabelEl = signOutBtn.querySelector("[data-i18n='signOut']") ?? signOutBtn;
  function disarmSignOut() {
    clearTimeout(signOutArmed);
    signOutArmed = void 0;
    signOutLabelEl.textContent = t("signOut");
    if (upgradeSignOut)
      upgradeSignOut.textContent = t("signOut");
  }
  async function signOut(message) {
    if (busy || phoneSignIn?.isVerifying() || !canSignIn)
      return;
    if (state.pro && state.needsEmailLink === true && signOutArmed === void 0) {
      signOutLabelEl.textContent = t("signOutUnboundConfirm");
      if (upgradeSignOut)
        upgradeSignOut.textContent = t("signOutUnboundConfirm");
      showMessage(message, t("signOutUnboundWarn"), "signIn");
      signOutArmed = setTimeout(disarmSignOut, 6e3);
      return;
    }
    disarmSignOut();
    newVersionView.remove();
    phoneSignIn?.close();
    wechatPay?.close();
    setBusy(true);
    message.hidden = true;
    try {
      await host.signOut();
      const next = await host.license().catch(() => ({ pro: false, trialUntil: state.trialUntil }));
      setState(next);
      toast(t("signedOut"));
    } catch (error) {
      showMessage(message, t("signOutFailed", { error: String(error instanceof Error ? error.message : error) }), "error");
    } finally {
      setBusy(false);
      if (!signedIn())
        (dialog.hidden ? signIn : upgradeSignIn).focus();
    }
  }
  function openSignIn(button, slot, message) {
    if (busy || phoneSignIn?.isVerifying())
      return;
    wechatPay?.close();
    if (phoneSignIn) {
      message.hidden = true;
      phoneSignIn.open($(slot), button, { prefill: state.lastSignIn });
    } else
      void checkout("restore", message);
  }
  async function startAppleBuy(message) {
    if (busy || !isApple || !host.appleIap)
      return;
    setBusy(true);
    message.hidden = true;
    try {
      const res = await host.appleIap.purchase();
      if (res.cancelled)
        return;
      if (res.ok) {
        licenseKnown = true;
        const wasPro = state.pro;
        const next = res.state ?? await host.license();
        setState(next);
        if (wasPro && next.pro)
          toast(t("proUnlocked"));
        return;
      }
      showMessage(message, t("checkoutFailed", { error: res.error || t("appleIapUnavailable") }), "error");
    } catch (error) {
      showMessage(message, t("checkoutFailed", { error: String(error instanceof Error ? error.message : error) }), "error");
    } finally {
      setBusy(false);
    }
  }
  async function startAppleRestore(message) {
    if (busy || !isApple || !host.appleIap)
      return;
    setBusy(true);
    message.hidden = true;
    try {
      const res = await host.appleIap.restore();
      if (res.ok) {
        licenseKnown = true;
        const wasPro = state.pro;
        const next = res.state ?? await host.license();
        setState(next);
        if (next.pro) {
          if (wasPro)
            toast(t("proUnlocked"));
        } else
          showMessage(message, t("appleRestoreNone"), "signIn");
        return;
      }
      showMessage(message, res.error || t("appleRestoreNone"), "error");
    } catch (error) {
      showMessage(message, String(error instanceof Error ? error.message : error), "error");
    } finally {
      setBusy(false);
    }
  }
  const PREPARED_MS = 30 * 6e4;
  let prepared;
  let preparing;
  function prepareCardOrder(slot) {
    if (!wechatPay || !host.orderPro || isApple || !canBuy || !licenseKnown || state.pro || locale() !== "en" || !canHoldCardForm())
      return;
    if (preparing || wechatPay.isOpen() || phoneSignIn?.isOpen())
      return;
    const pay = wechatPay;
    const park = () => {
      const mine = prepared;
      if (!mine || mine.result.status !== "redirect" || pay.isOpen() || phoneSignIn?.isOpen() || !$(slot).isConnected || $(slot).closest("[hidden]"))
        return;
      pay.park($(slot), { mode: "card", url: mine.result.url, amountCents: ui.cardAmountCents }, () => {
        if (prepared === mine)
          prepared = void 0;
      });
    };
    if (prepared && Date.now() - prepared.at < PREPARED_MS)
      return park();
    prepared = void 0;
    preparing = host.orderPro({ prepared: true }).then((result) => {
      if (result.status !== "redirect" || !canEmbedCardForm(result.url))
        return;
      prepared = { result, at: Date.now() };
      park();
    }).catch(() => {
    }).finally(() => {
      preparing = void 0;
    });
  }
  function prepareCardOrderInSight() {
    if (!dialog.hidden)
      prepareCardOrder("#upgrade-phone-slot");
    else if (!panel.hidden)
      prepareCardOrder("#account-phone-slot");
  }
  async function orderOrPrepared() {
    await preparing;
    if (prepared && Date.now() - prepared.at < PREPARED_MS) {
      void host.orderPro().catch(() => {
      });
      return prepared.result;
    }
    prepared = void 0;
    return host.orderPro();
  }
  async function startBuy(button, slot, message, afterVerify = false) {
    if (busy || phoneSignIn?.isVerifying() || !canBuy)
      return;
    if (isApple)
      return startAppleBuy(message);
    if (!host.orderPro)
      return checkout("buy", message);
    setBusy(true);
    message.hidden = true;
    try {
      const result = await orderOrPrepared();
      if (result.status === "active") {
        licenseKnown = true;
        const wasPro = state.pro;
        setState(result.state);
        if (wasPro && result.state.pro)
          toast(t("proUnlocked"));
        return;
      }
      if (result.status === "qr") {
        if (locale() === "en") {
          showMessage(message, t("cardComingSoon"), "error");
          return;
        }
        phoneSignIn?.close();
        lastPayment = { button, slot, message };
        wechatPay?.open($(slot), button, { mode: "qr", ...result });
        return;
      }
      if (result.status === "needsPhone" && phoneSignIn) {
        if (afterVerify) {
          phoneSignIn.close();
          showMessage(message, t("checkoutFailed", { error: t("signInPageUnavailable") }), "error");
          return;
        }
        wechatPay?.close();
        phoneSignIn.open($(slot), button, {
          forPurchase: true,
          prefill: state.lastSignIn,
          onVerified: (verified) => {
            if (!verified.pro)
              void startBuy(button, slot, message, true);
          }
        });
        return;
      }
      if (result.status === "redirect") {
        if (locale() === "zh") {
          showMessage(message, t("checkoutFailed", { error: t("signInPageUnavailable") }), "error");
          return;
        }
        phoneSignIn?.close();
        if (wechatPay && result.url !== "about:blank") {
          lastPayment = { button, slot, message };
          wechatPay.open($(slot), button, { mode: "card", url: result.url, amountCents: ui.cardAmountCents });
        } else {
          showMessage(message, t("checkoutOpened"), "buy");
        }
        return;
      }
    } catch (error) {
      const raw = failureReason(error);
      const prefix = t("checkoutFailed", { error: "" }).replace(/[：:\s]+$/, "");
      const fallbackUrl = ui.popupFallbackUrl(error);
      showMessage(message, raw.startsWith(prefix) ? raw : t("checkoutFailed", { error: raw }), "error", fallbackUrl);
    } finally {
      setBusy(false);
    }
  }
  function openBindEmail(button) {
    if (busy || phoneSignIn?.isVerifying() || !phoneSignIn)
      return;
    wechatPay?.close();
    accountMsg.hidden = true;
    phoneSignIn.open($("#account-phone-slot"), button, { forBindEmail: true, prefill: state.lastSignIn });
  }
  listen(accountBuy, "click", () => void startBuy(accountBuy, "#account-phone-slot", accountMsg));
  if (accountBindEmail)
    listen(accountBindEmail, "click", () => openBindEmail(accountBindEmail));
  if (accountRestoreApple)
    listen(accountRestoreApple, "click", () => void startAppleRestore(accountMsg));
  listen(signIn, "click", () => openSignIn(signIn, "#account-phone-slot", accountMsg));
  listen(switchAccount, "click", () => openSignIn(switchAccount, "#account-phone-slot", accountMsg));
  listen(signOutBtn, "click", () => void signOut(accountMsg));
  if (cancelRenewalBtn)
    listen(cancelRenewalBtn, "click", () => void cancelRenewal());
  if (refundOrderBtn)
    listen(refundOrderBtn, "click", () => void requestRefund());
  listen(buy, "click", () => void startBuy(buy, "#upgrade-phone-slot", checkoutMsg));
  for (const link of [accountProductPage, upgradeProductPage, accountBuyBundle, buyBundle]) {
    if (!link)
      continue;
    listen(link, "click", (event) => {
      if (!host.openExternalUrl)
        return;
      event.preventDefault();
      host.openExternalUrl(link.href);
    });
  }
  if (restoreApple)
    listen(restoreApple, "click", () => void startAppleRestore(checkoutMsg));
  listen(upgradeSignIn, "click", () => openSignIn(upgradeSignIn, "#upgrade-phone-slot", checkoutMsg));
  listen(upgradeSwitch, "click", () => openSignIn(upgradeSwitch, "#upgrade-phone-slot", checkoutMsg));
  listen(upgradeSignOut, "click", () => void signOut(checkoutMsg));
  if (upgradeFallbackBtn && options.fallbackAction) {
    listen(upgradeFallbackBtn, "click", () => options.fallbackAction?.run());
  }
  function setPanel(open, focus = false) {
    if (panel.hidden === !open)
      return;
    if (!open && panel.querySelector(".phone-sign-in") && phoneSignIn?.isVerifying())
      return;
    panel.hidden = !open;
    if (open) {
      panel.style.right = "";
      const left = panel.getBoundingClientRect().left;
      if (left < 8)
        panel.style.right = `${Math.round(left - 8)}px`;
      prepareCardOrder("#account-phone-slot");
    }
    if (!open && panel.querySelector(".phone-sign-in"))
      phoneSignIn?.close();
    if (!open && panel.querySelector(".wechat-pay"))
      wechatPay?.close();
    if (!open) {
      disarmCancel();
      disarmRefund();
      disarmSignOut();
    }
    proBtn.setAttribute("aria-expanded", String(open));
    if (!open && focus)
      proBtn.focus();
  }
  listen(proBtn, "click", () => setPanel(Boolean(panel.hidden)));
  listen(document, "pointerdown", (event) => {
    if (event.target instanceof Node && !account.contains(event.target))
      setPanel(false);
  });
  listen(account, "focusout", (event) => {
    if (event.relatedTarget instanceof Node && event.relatedTarget !== document.body && !account.contains(event.relatedTarget)) {
      setPanel(false);
    }
  });
  function closeUpgrade() {
    if (lockedOpen() || dialog.hidden || card.querySelector(".phone-sign-in") && phoneSignIn?.isVerifying())
      return;
    if (card.querySelector(".phone-sign-in"))
      phoneSignIn?.close();
    if (card.querySelector(".wechat-pay"))
      wechatPay?.close();
    dialog.hidden = true;
    updateModalAccessibility(true);
    (upgradeTrigger?.getClientRects().length ? upgradeTrigger : proBtn).focus();
    upgradeTrigger = null;
  }
  listen(window, "keydown", (event) => {
    if (feedbackUi?.isOpen()) {
      if (event.key === "Escape") {
        event.preventDefault();
        event.stopImmediatePropagation();
        feedbackUi.close(true);
      }
      return;
    }
    if (event.key === "Escape" && wechatPay?.isOpen()) {
      event.preventDefault();
      event.stopImmediatePropagation();
      wechatPay.close(true);
      return;
    }
    if (event.key === "Escape" && phoneSignIn?.isOpen()) {
      event.preventDefault();
      event.stopImmediatePropagation();
      if (phoneSignIn.isVerifying())
        return;
      if (phoneSignIn.isClosable())
        phoneSignIn.close(true);
      else
        closeUpgrade();
      return;
    }
    if (event.key === "Escape" && !panel.hidden) {
      event.preventDefault();
      event.stopImmediatePropagation();
      setPanel(false, true);
      return;
    }
    if (dialog.hidden)
      return;
    if (event.key === "Escape") {
      event.preventDefault();
      event.stopImmediatePropagation();
      closeUpgrade();
      return;
    }
    const blocked = !hasAccess(state);
    if (!(event.target instanceof Node && (dialog.contains(event.target) || blocked && account.contains(event.target)))) {
      event.preventDefault();
      focusAction().focus();
    }
    if (event.key === "Tab") {
      const selector = "button:not(:disabled), input:not(:disabled), select";
      const controls = [
        ...blocked ? account.querySelectorAll(selector) : [],
        ...card.querySelectorAll(selector)
      ].filter((el2) => el2.getClientRects().length > 0);
      const edge = event.shiftKey ? controls[0] : controls.at(-1);
      if (edge && (document.activeElement === edge || document.activeElement === card)) {
        event.preventDefault();
        (event.shiftKey ? controls.at(-1) : controls[0])?.focus();
      }
    }
    event.stopImmediatePropagation();
  }, true);
  listen(dialog, "pointerdown", (e) => {
    if (e.target === dialog)
      closeUpgrade();
  });
  listen(closeButton, "click", closeUpgrade);
  function updateModalAccessibility(accessible) {
    card.setAttribute("aria-modal", String(accessible));
    const feedbackDialog = document.getElementById("yunfan-feedback");
    const reviewBanner = document.getElementById("yunfan-review-banner");
    const fbOpen = Boolean(feedbackUi?.isOpen());
    for (const child of document.body.children) {
      if (child instanceof HTMLElement && child !== dialog && child !== feedbackDialog && child !== reviewBanner && child.tagName !== "SCRIPT") {
        child.inert = fbOpen || !dialog.hidden && (accessible || child !== toolbar);
      }
    }
    dialog.inert = fbOpen;
  }
  function openUpgrade(feature) {
    const accessible = hasAccess(state);
    const verifying = phoneSignIn?.isVerifying();
    const usesGone = state.freeQuota?.remaining === 0;
    if (state.pro || accessible && (verifying || !canBuy && !usesGone))
      return;
    if (dialog.hidden) {
      upgradeTrigger = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      host.track?.("paywall_view");
    }
    setPanel(false);
    const locked = $(".upgrade-locked");
    locked.hidden = !feature || accessible;
    if (feature)
      locked.textContent = t("locked", { feature: t(`featureName.${feature}`) });
    list.querySelectorAll("li").forEach((li) => li.classList.toggle("highlight", li.dataset.feature === feature));
    askedFeature = feature;
    allFeatures = false;
    syncShortPaywall();
    checkoutMsg.hidden = true;
    dialog.hidden = false;
    prepareCardOrder("#upgrade-phone-slot");
    updateModalAccessibility(accessible);
    card.scrollTop = 0;
    if (!verifying)
      focusAction().focus({ preventScroll: true });
    showPaywallForm();
    card.scrollTop = 0;
  }
  const wantsPaywallForm = () => !hasAccess(state) && !canBuy && canSignIn && Boolean(phoneSignIn) && !signedIn();
  function showPaywallForm() {
    if (wantsPaywallForm() && !dialog.hidden && !phoneSignIn.isOpen()) {
      phoneSignIn.open($("#upgrade-phone-slot"), upgradeSignIn, { prefill: state.lastSignIn, closable: false });
    }
  }
  const mayAutoOpen = () => typeof options.autoOpen !== "function" || options.autoOpen();
  function renderState() {
    clearTimeout(expiryTimer);
    const now = Date.now();
    const accessible = hasAccess(state, now);
    document.documentElement.classList.toggle("trial-expired", !accessible);
    document.documentElement.classList.toggle("pro", accessible);
    document.documentElement.classList.toggle("pro-member", state.pro);
    const days = trialDaysLeft(state, now);
    const trial = !state.pro && (state.trialUntil ?? 0) > now;
    const fq = !state.pro && !trial && !isApple && state.freeQuota && state.freeQuota.total > 0 ? state.freeQuota : void 0;
    const fqVars = fq ? { total: fq.total, used: fq.used, remaining: fq.remaining } : void 0;
    const status = state.pro ? t("proBadge") : trial ? t("trialBadge", { days }) : isApple ? t("appleFreeBadge") : fq ? t(fq.activeAllowed ? fq.remaining > 0 ? "freeQuotaBadge" : "freeQuotaLastBadge" : fq.remaining > 0 ? "freeQuotaReadyBadge" : "freeQuotaEndedBadge", fqVars) : t("trialEnded", { days });
    const trialDate = trial ? new Intl.DateTimeFormat(dateTag(), {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "numeric",
      minute: "2-digit"
    }).format(state.trialUntil) : "";
    const trialEnd = trial ? t("trialUntil", { date: trialDate, days }) : fq?.activeAllowed ? t(fq.remaining > 0 ? "freeQuotaDetail" : "freeQuotaLastDetail", fqVars) : "";
    badge.textContent = status;
    proBtn.setAttribute("aria-label", `${t(signedIn() ? "accountHeading" : "accountTitle")} \xB7 ${status}`);
    proBtn.hidden = !canBuy && !canSignIn && state.pro;
    account.dataset.plan = state.pro ? "pro" : trial ? days <= 2 ? "ending" : "trial" : fq ? fq.activeAllowed ? fq.remaining <= 1 ? "ending" : "trial" : fq.remaining > 0 ? "trial" : "ending" : "ending";
    account.dataset.signedIn = String(signedIn());
    accountText.textContent = state.account || t(signedIn() ? "accountConnected" : state.pro && isApple ? "proBadge" : "accountSignedOut");
    accountHeading.textContent = t(state.pro && state.needsEmailLink && canSignIn ? "bindEmailBadge" : signedIn() ? "accountHeading" : isApple && state.pro ? "appleBindAccountSub" : canBuy ? "accountSignedOutSub" : "accountSignedOutRestoreSub");
    planStatus.hidden = false;
    planTitle.textContent = state.pro ? t("proActive") : trial ? t("trialPlan") : isApple ? t("appleFreePlan") : fq ? t(fq.activeAllowed ? fq.remaining > 0 ? "freeQuotaPlan" : "freeQuotaLastPlan" : fq.remaining > 0 ? "freeQuotaPlan" : "freeQuotaEndedBadge", fqVars) : t("trialEnded");
    const paidUntil = state.pro && state.expiresAt !== void 0 && !state.signInAgain ? t(state.trial ? state.renews ? "proTrialChargesOn" : "proTrialEndsOn" : state.renews ? "proRenewsOn" : "proEndsOn", { date: new Intl.DateTimeFormat(dateTag(), { year: "numeric", month: "short", day: "numeric" }).format(state.expiresAt) }) : state.pro && state.expiresAt === void 0 && !state.signInAgain && typeof state.refundEligibleUntil === "number" && state.refundEligibleUntil > now ? t("proRefundWindow", { date: new Intl.DateTimeFormat(dateTag(), { year: "numeric", month: "short", day: "numeric" }).format(state.refundEligibleUntil) }) : "";
    const basePlanDetail = paidUntil ? paidUntil : state.pro ? t(state.signInAgain ? "signInAgainDetail" : "proActiveDetail") : trial ? trialEnd : isApple ? t("applePaywallNote", { price: applePrice }) : fq ? fq.activeAllowed ? trialEnd : fq.remaining > 0 ? t("freeQuotaReadyDetail", fqVars) : t("noProOnAccount") : t("noProOnAccount");
    const bindNote = state.pro && state.needsEmailLink && canSignIn && !state.signInAgain ? t("bindEmailPlanNote") : "";
    planDetail.textContent = basePlanDetail + bindNote;
    if (isApple) {
      const buyLabel = t("appleBuyPro", { price: applePrice });
      accountBuy.textContent = buyLabel;
      buy.textContent = buyLabel;
      const perksPrice = panel.querySelector(".account-perks-price");
      if (perksPrice)
        perksPrice.textContent = applePrice;
      const updatesPerk = panel.querySelector('[data-i18n="perk.updates"]');
      if (updatesPerk)
        updatesPerk.textContent = t("applePerkUpdates");
    }
    const productHref = typeof ui.productUrl === "string" ? ui.productUrl : ui.productUrl?.[locale()];
    const showProductLink = Boolean(canBuy && !isApple && !state.pro && productHref && t("productPageLink"));
    for (const link of [accountProductPage, upgradeProductPage]) {
      if (!link)
        continue;
      if (productHref)
        link.href = productHref;
      link.hidden = !showProductLink;
    }
    const bundleHref = typeof ui.bundleUrl === "string" ? ui.bundleUrl : ui.bundleUrl?.[locale()];
    if (bundleHref) {
      if (accountBuyBundle)
        accountBuyBundle.href = bundleHref;
      if (buyBundle)
        buyBundle.href = bundleHref;
    }
    if (accountBindEmail)
      accountBindEmail.hidden = !(canSignIn && Boolean(phoneSignIn) && state.pro && state.needsEmailLink === true);
    accountBuy.hidden = !canBuy || state.pro;
    if (accountBuyBundle)
      accountBuyBundle.hidden = !(canBuy && !isApple && !state.pro) || !t("buyBundle");
    if (accountRestoreApple)
      accountRestoreApple.hidden = !isApple || state.pro;
    accountPerks.hidden = !canBuy || state.pro;
    const signInKey = isApple ? state.pro ? "appleBindAccountBtn" : "appleSignInExisting" : canBuy ? "signInSecondary" : phoneSignIn ? "phoneSignIn" : "signIn";
    const paywallForm = wantsPaywallForm();
    for (const button of [signIn, upgradeSignIn])
      button.textContent = t(signInKey);
    signIn.hidden = !canSignIn || signedIn();
    switchAccount.hidden = !canSignIn || !signedIn();
    accountActions.hidden = !canSignIn || !signedIn();
    if (cancelRenewalBtn) {
      const renewing = locale() !== "zh" && signedIn() && state.pro && state.renews === true && state.expiresAt !== void 0 && Boolean(host.cancelSubscription);
      if (cancelRenewalBtn.hidden === renewing || !renewing || cancelArmed === void 0)
        disarmCancel();
      cancelRenewalBtn.hidden = !renewing;
    }
    if (!state.pro)
      refundSubmitted = false;
    if (refundOrderBtn) {
      const refundable = !refundSubmitted && signedIn() && state.pro && state.renews !== true && typeof state.refundEligibleUntil === "number" && state.refundEligibleUntil > now && Boolean(host.refundOrder);
      if (refundOrderBtn.hidden === refundable || !refundable || refundArmed === void 0)
        disarmRefund();
      refundOrderBtn.hidden = !refundable;
    }
    feedbackUi?.syncAccount(state.account, signedIn());
    if (!canSignIn && !state.pro)
      showMessage(accountMsg, t("accountUnavailable"), "signIn");
    if (trial) {
      const wait = Math.min(Math.max(50, state.trialUntil - now + 25), 60 * 60 * 1e3);
      expiryTimer = window.setTimeout(() => {
        renderState();
        listeners.forEach((fn) => fn(state));
      }, wait);
    }
    closeButton.hidden = lockedOpen();
    if (upgradeFallbackWrap && upgradeFallbackBtn) {
      const fbLabel = lockedOpen() && options.fallbackAction ? options.fallbackAction.label().trim() : "";
      upgradeFallbackWrap.hidden = !fbLabel;
      if (fbLabel)
        upgradeFallbackBtn.textContent = fbLabel;
    }
    const fqExhausted = Boolean(fq && fq.remaining <= 0 && !fq.activeAllowed);
    const fqReadyBanner = fq && !fq.activeAllowed && fq.remaining > 0 ? t("freeQuotaReadyDetail", fqVars) : "";
    if (fq?.activeAllowed && !state.pro)
      countOnce("free_quota_open");
    else if (fqExhausted && !state.pro)
      countOnce("free_quota_exhausted");
    trialStatus.hidden = !(trial || Boolean(fq?.activeAllowed) || Boolean(fqReadyBanner));
    trialStatus.textContent = trial || fq?.activeAllowed ? trialEnd : fqReadyBanner;
    expiredMessage.hidden = accessible || Boolean(fq && !fqExhausted);
    expiredMessage.textContent = isApple ? t("applePaywallNote", { price: applePrice }) : fqExhausted ? t(topFeatures ? "paywallQuotaGone" : canBuy ? signedIn() ? "freeQuotaExpiredSignedIn" : "freeQuotaExpired" : !canSignIn ? "freeQuotaExpiredNoAccount" : signedIn() ? "freeQuotaExpiredNoPro" : "freeQuotaExpiredSignIn", fqVars) : t(canBuy ? signedIn() ? "trialExpiredSignedIn" : "trialExpired" : !canSignIn ? "trialExpiredNoAccount" : signedIn() ? "trialExpiredNoPro" : "trialExpiredSignIn");
    const opens = !state.pro && typeof state.usage?.opens === "number" && state.usage.opens > 0 ? state.usage.opens : 0;
    const edits = !state.pro && typeof state.usage?.edits === "number" && state.usage.edits > 0 ? state.usage.edits : 0;
    const usageText = opens > 0 && edits > 0 ? t("usageRecapBoth", { opens, edits }) : opens > 0 ? t("usageRecapOpens", { opens }) : edits > 0 ? t("usageRecapEdits", { edits }) : "";
    for (const el2 of [accountUsage, upgradeUsage]) {
      if (!el2)
        continue;
      el2.hidden = !usageText;
      if (usageText)
        el2.textContent = usageText;
    }
    buy.hidden = !canBuy || state.pro;
    if (buyBundle)
      buyBundle.hidden = !(canBuy && !isApple && !state.pro) || !t("buyBundle");
    if (restoreApple)
      restoreApple.hidden = !isApple || state.pro;
    upgradeSignIn.hidden = !canSignIn || signedIn() || paywallForm;
    upgradeActions.hidden = accessible || !canSignIn || !signedIn();
    upgradeSwitch.hidden = upgradeActions.hidden;
    upgradeAccount.hidden = upgradeActions.hidden;
    upgradeAccount.textContent = state.account || t("accountConnected");
    syncShortPaywall();
    $(".upgrade-buy").hidden = buy.hidden && upgradeSignIn.hidden;
    updateModalAccessibility(accessible);
    if (accessible)
      offered = false;
    if (state.pro)
      closeUpgrade();
    else if (!accessible && !offered && mayAutoOpen()) {
      offered = true;
      if (options.autoOpen !== false && dialog.hidden)
        openUpgrade();
    }
    showPaywallForm();
  }
  let stateApplied = false;
  let lastPricingKey;
  function setState(next, known = true) {
    if (disposed)
      return;
    if (stateApplied && JSON.stringify(next) === JSON.stringify(state)) {
      if (known)
        licenseKnown = true;
      return;
    }
    const wasKnown = licenseKnown;
    stateApplied = true;
    if (known)
      licenseKnown = true;
    const wasSignedIn = signedIn();
    const wasPro = state.pro;
    state = next;
    if (licenseKnown && !state.pro)
      queueMicrotask(prepareCardOrderInSight);
    newVersionView.show(next.newVersion);
    const pricingKey = next.pricing ? JSON.stringify(next.pricing) : void 0;
    if (next.pricing && pricingKey !== lastPricingKey) {
      lastPricingKey = pricingKey;
      ui.applyPricing?.(next.pricing);
      ui.applyI18n(account);
      ui.applyI18n(dialog);
      refreshFeatures();
      localizeMembership();
      if (wechatPay?.isOpen())
        wechatPay.refreshLanguage();
    }
    const autoCompletedViaMagicLink = !wasSignedIn && signedIn() && Boolean(phoneSignIn?.isOpen()) && !phoneSignIn?.isVerifying();
    const userActivating = Boolean(phoneSignIn?.isOpen() || wechatPay?.isOpen());
    if (autoCompletedViaMagicLink) {
      phoneSignIn?.close();
    }
    if (state.pro && wechatPay?.isOpen()) {
      wechatPay.close();
    }
    if ((wasKnown || userActivating) && !wasPro && state.pro) {
      toast(t(isApple && !signedIn() && canSignIn ? "appleProUnlockedBindHint" : state.needsEmailLink && canSignIn ? "bindEmailUnlockedToast" : "proUnlocked"));
    } else if (autoCompletedViaMagicLink) {
      toast(t("magicSignedIn"));
    }
    renderState();
    if ((wasKnown || userActivating) && !wasPro && state.pro && state.needsEmailLink && canSignIn && phoneSignIn) {
      setPanel(true);
    }
    if (state.reviewPrompt)
      feedbackUi?.showReviewBanner();
    if (!wasSignedIn && signedIn()) {
      void feedbackUi?.refreshUnread();
      for (const message of [accountMsg, checkoutMsg]) {
        if (message.dataset.state === "signIn")
          message.hidden = true;
      }
      if (!panel.hidden && document.activeElement === document.body)
        proBtn.focus();
      if (!dialog.hidden && panel.hidden && !card.contains(document.activeElement))
        focusAction().focus();
    }
    listeners.forEach((fn) => fn(state));
  }
  function dispose() {
    if (disposed)
      return;
    disposed = true;
    clearTimeout(expiryTimer);
    clearTimeout(cancelArmed);
    clearTimeout(refundArmed);
    clearTimeout(signOutArmed);
    for (const undo of cleanups.splice(0))
      undo();
    phoneSignIn?.close();
    wechatPay?.close();
    feedbackUi?.dispose();
    if (!dialog.hidden) {
      dialog.hidden = true;
      updateModalAccessibility(true);
    }
    panel.hidden = true;
    document.documentElement.classList.remove("trial-expired", "pro", "pro-member");
    listeners.length = 0;
  }
  let receivedUpdate = false;
  const unsubscribe = host.onLicenseChange((next) => {
    receivedUpdate = true;
    setState(next);
  });
  if (typeof unsubscribe === "function")
    cleanups.push(unsubscribe);
  host.onOpenAccountRequest?.(() => {
    if (disposed)
      return;
    if (!hasAccess(state))
      openUpgrade();
    else
      setPanel(true, true);
  });
  if (options.signal?.aborted)
    dispose();
  else if (options.signal)
    listen(options.signal, "abort", dispose);
  let initialKnown = true;
  const initial = await host.license().catch(() => {
    initialKnown = false;
    return state;
  });
  if (isApple && host.appleIap) {
    const prod = await host.appleIap.getProduct().catch(() => void 0);
    if (prod?.formattedPrice)
      applePrice = prod.formattedPrice;
  }
  if (disposed) {
  } else {
    if (!receivedUpdate)
      setState(initial, initialKnown);
    else if (isApple)
      renderState();
    void feedbackUi?.refreshUnread();
  }
  return {
    isPro: () => hasAccess(state),
    isPaidPro: () => Boolean(state.pro),
    allow(feature) {
      if (hasAccess(state))
        return true;
      if (!disposed)
        openUpgrade(feature);
      return false;
    },
    openUpgrade(feature) {
      if (!disposed)
        openUpgrade(feature);
    },
    openFeedback(tab) {
      if (!disposed)
        feedbackUi?.open(tab);
    },
    onChange(fn) {
      listeners.push(fn);
      if (stateApplied && state.reviewPrompt) {
        const snapshot = state;
        state = { ...state, reviewPrompt: void 0 };
        fn(snapshot);
      }
    },
    dispose
  };
}

// ../../packages/kit-web/dist/markup.js
var ACCOUNT_HTML = '    <div id="account">\n      <button id="pro" type="button" aria-expanded="false" aria-controls="account-panel" hidden>\n        <span class="account-avatar" aria-hidden="true"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="5.5" r="2.6"/><path d="M3.2 13.4c.7-2.2 2.5-3.4 4.8-3.4s4.1 1.2 4.8 3.4"/></svg><span id="account-unread-dot" class="account-unread-dot" hidden></span></span>\n        <span id="account-badge"></span>\n      </button>\n      <section id="account-panel" aria-labelledby="account-heading" hidden>\n        <div class="account-identity">\n          <span class="account-avatar" aria-hidden="true"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="5.5" r="2.6"/><path d="M3.2 13.4c.7-2.2 2.5-3.4 4.8-3.4s4.1 1.2 4.8 3.4"/></svg></span>\n          <div class="account-identity-meta">\n            <p id="account-text"></p>\n            <h2 id="account-heading" data-i18n="accountHeading"></h2>\n          </div>\n        </div>\n        <div class="account-plan">\n          <div id="account-plan-status" class="account-plan-status">\n            <div class="account-plan-head">\n              <span class="account-plan-dot" aria-hidden="true"></span>\n              <strong id="account-plan-title"></strong>\n            </div>\n            <p id="account-plan-detail"></p>\n            <p id="account-usage" class="account-usage" hidden></p>\n          </div>\n          <div id="account-perks" class="account-perks" hidden>\n            <div class="account-perks-head">\n              <span class="account-perks-label"><span class="pro-mini-badge">PRO</span><span data-i18n="proPerksTitle"></span></span>\n              <span class="account-perks-price" data-i18n="proPriceTag"></span>\n            </div>\n            <ul class="account-perks-list">%PERKS%\n            </ul>\n            <a id="account-product-page" class="product-showcase-link" href="https://www.zhiyuanv.com/software.html" target="_blank" rel="noopener noreferrer" data-i18n="productPageLink" hidden></a>\n          </div>\n        </div>\n        <div class="account-primary">\n          <button id="account-bind-email" class="buy" type="button" data-i18n="bindEmailBtn" hidden></button>\n          <button id="account-buy" class="buy" type="button" data-i18n="buyPro" hidden></button>\n          <button id="account-restore-apple" class="account-menu-item" type="button" data-i18n="restoreApple" hidden></button>\n          <button id="account-sign-in" class="buy" type="button" data-i18n="signIn" hidden></button>\n          <a id="account-buy-bundle" class="bundle-offer-link" href="https://www.zhiyuanv.com/notehandoff.html" target="_blank" rel="noopener noreferrer" data-i18n="buyBundle" hidden></a>\n        </div>\n        <div id="account-feedback-bar" class="account-feedback-bar" hidden>\n          <button id="account-feedback-btn" class="account-menu-item account-feedback-btn" type="button"><svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 3.8A1.3 1.3 0 0 1 3.8 2.5h8.4a1.3 1.3 0 0 1 1.3 1.3v5.6a1.3 1.3 0 0 1-1.3 1.3H6.4l-3.1 2.5v-2.5H3.8a1.3 1.3 0 0 1-1.3-1.3Z"/></svg><span data-i18n="feedbackMenu"></span><span id="account-feedback-unread" class="account-feedback-pill" hidden></span></button>\n        </div>\n        <div id="account-actions" class="account-actions" hidden>\n          <button id="switch-account" class="account-menu-item" type="button"><svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 2.5 13.5 5 11 7.5"/><path d="M2.5 5h11"/><path d="M5 13.5 2.5 11 5 8.5"/><path d="M13.5 11h-11"/></svg><span data-i18n="switchAccount"></span></button>\n          <button id="cancel-renewal" class="account-menu-item" type="button" hidden><svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="8" cy="8" r="5.5"/><path d="M4.2 11.8 11.8 4.2"/></svg><span id="cancel-renewal-text"></span></button>\n          <button id="refund-order" class="account-menu-item danger" type="button" hidden><svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 8a5 5 0 1 0 1.4-3.5"/><path d="M3 2.5v3h3"/></svg><span id="refund-order-text"></span></button>\n          <button id="sign-out" class="account-menu-item danger" type="button"><svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 2.5H3.8A1.3 1.3 0 0 0 2.5 3.8v8.4c0 .72.58 1.3 1.3 1.3H6"/><path d="M10.5 11 13.5 8l-3-3"/><path d="M13.5 8H6.5"/></svg><span data-i18n="signOut"></span></button>\n        </div>\n        <div id="account-phone-slot"></div>\n        <p id="account-message" class="billing-message" role="status" hidden></p>\n      </section>\n    </div>\n';
var DIALOGS_HTML = '  <div id="upgrade" hidden>\n    <div class="upgrade-card" role="dialog" aria-modal="true" aria-labelledby="upgrade-title">\n      <button class="upgrade-close" data-i18n-title="close">\xD7</button>\n      <div class="upgrade-head">\n        <span class="pro-pill">PRO</span>\n        <h2 id="upgrade-title" data-i18n="proTitle"></h2>\n      </div>\n      <p class="upgrade-sub" data-i18n="proSubtitle"></p>\n      <p id="trial-status" hidden></p>\n      <p id="trial-expired-message" data-i18n="trialExpired" hidden></p>\n      <p id="upgrade-usage" class="upgrade-usage" hidden></p>\n      <p class="upgrade-locked" hidden></p>\n      <p id="upgrade-account" hidden></p>\n      <ul class="upgrade-features"></ul>\n      <a id="upgrade-product-page" class="product-showcase-link" href="https://www.zhiyuanv.com/software.html" target="_blank" rel="noopener noreferrer" data-i18n="productPageLink" hidden></a>\n      <div class="upgrade-buy">\n        <button id="buy-pro" class="buy" type="button" data-i18n="buyPro" hidden></button>\n        <button id="upgrade-sign-in" class="buy" type="button" data-i18n="signIn" hidden></button>\n        <button id="restore-apple" class="link-btn" type="button" data-i18n="restoreApple" hidden></button>\n        <a id="buy-bundle" class="bundle-offer-link" href="https://www.zhiyuanv.com/notehandoff.html" target="_blank" rel="noopener noreferrer" data-i18n="buyBundle" hidden></a>\n      </div>\n      <div id="upgrade-account-actions" class="account-actions" hidden>\n        <button id="upgrade-switch-account" class="link-btn" type="button" data-i18n="switchAccount"></button>\n        <button id="upgrade-sign-out" class="link-btn danger" type="button" data-i18n="signOut"></button>\n      </div>\n      <div id="upgrade-phone-slot"></div>\n      <p id="checkout-msg" class="billing-message" role="status" hidden></p>\n      <div id="upgrade-fallback-wrap" class="upgrade-fallback-wrap" hidden>\n        <button id="upgrade-fallback-btn" type="button" class="link-btn upgrade-fallback-link"></button>\n      </div>\n      <div id="upgrade-feedback-wrap" class="upgrade-feedback-wrap" hidden>\n        <button id="upgrade-feedback-btn" type="button" class="link-btn upgrade-feedback-link" data-i18n="paywallFeedback"></button>\n      </div>\n    </div>\n  </div>\n\n  <div id="yunfan-feedback" hidden>\n    <div class="yf-fb-card" role="dialog" aria-modal="true" aria-labelledby="yunfan-feedback-title">\n      <div class="yf-fb-head">\n        <h2 id="yunfan-feedback-title" data-i18n="feedbackTitle"></h2>\n        <div class="yf-fb-tabs" role="tablist">\n          <button id="yf-fb-tab-compose" type="button" role="tab" aria-selected="true" class="yf-fb-tab is-active" data-i18n="feedbackTabCompose"></button>\n          <button id="yf-fb-tab-mine" type="button" role="tab" aria-selected="false" class="yf-fb-tab"><span data-i18n="feedbackTabMine"></span><span id="yf-fb-mine-badge" class="account-feedback-pill" hidden></span></button>\n        </div>\n        <button id="yf-fb-close" type="button" class="upgrade-close" data-i18n-title="close" aria-label="Close">\xD7</button>\n      </div>\n      <form id="yf-fb-compose-pane" class="yf-fb-body">\n        <div class="yf-fb-cats" role="radiogroup">\n          <button type="button" class="yf-fb-cat is-active" data-fb-cat="bug" data-i18n="feedbackCatBug"></button>\n          <button type="button" class="yf-fb-cat" data-fb-cat="feature" data-i18n="feedbackCatFeature"></button>\n          <button type="button" class="yf-fb-cat" data-fb-cat="billing" data-i18n="feedbackCatBilling"></button>\n          <button type="button" class="yf-fb-cat" data-fb-cat="ux" data-i18n="feedbackCatUx"></button>\n        </div>\n        <div id="yf-fb-dropzone" class="yf-fb-dropzone">\n          <textarea id="yf-fb-content" rows="4" maxlength="4000" data-i18n-placeholder="feedbackPlaceholder"></textarea>\n          <div class="yf-fb-media-bar">\n            <div id="yf-fb-thumbs" class="yf-fb-thumbs"></div>\n            <button id="yf-fb-add-img" type="button" class="yf-fb-add-img"><svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="2.5" width="12" height="11" rx="1.8"/><circle cx="5.6" cy="6" r="1.1"/><path d="m2.5 11.5 3.4-3.2 2.6 2.4 2.1-1.9 2.9 2.7"/></svg><span data-i18n="feedbackAddImage"></span></button>\n            <input id="yf-fb-file" type="file" accept="image/png,image/jpeg,image/webp,image/gif" multiple hidden>\n          </div>\n        </div>\n        <div id="yf-fb-contact-field" class="yf-fb-field">\n          <label for="yf-fb-contact" data-i18n="feedbackContactLabel"></label>\n          <input id="yf-fb-contact" type="text" maxlength="200" data-i18n-placeholder="feedbackContactPlaceholder">\n        </div>\n        <p id="yf-fb-contact-signed" class="yf-fb-note" hidden></p>\n        <p class="yf-fb-note" data-i18n="feedbackEnvNote"></p>\n        <p id="yf-fb-status" class="billing-message" role="status" hidden></p>\n        <button id="yf-fb-submit" type="submit" class="buy" data-i18n="feedbackSubmit"></button>\n      </form>\n      <div id="yf-fb-mine-pane" class="yf-fb-body" hidden>\n        <div id="yf-fb-mine-list" class="yf-fb-list"></div>\n        <div id="yf-fb-thread-view" class="yf-fb-thread-view" hidden>\n          <button id="yf-fb-back" type="button" class="link-btn yf-fb-back" data-i18n="feedbackBackToList"></button>\n          <div id="yf-fb-thread-msgs" class="yf-fb-msgs"></div>\n          <form id="yf-fb-reply-form" class="yf-fb-reply-form">\n            <textarea id="yf-fb-reply-text" rows="2" maxlength="4000" data-i18n-placeholder="feedbackReplyPlaceholder"></textarea>\n            <div class="yf-fb-media-bar">\n              <div id="yf-fb-reply-thumbs" class="yf-fb-thumbs"></div>\n              <button id="yf-fb-reply-add-img" type="button" class="yf-fb-add-img"><span data-i18n="feedbackAddImage"></span></button>\n              <input id="yf-fb-reply-file" type="file" accept="image/png,image/jpeg,image/webp,image/gif" multiple hidden>\n              <button id="yf-fb-reply-submit" type="submit" class="buy yf-fb-reply-btn" data-i18n="feedbackReplySend"></button>\n            </div>\n            <p id="yf-fb-reply-status" class="billing-message" role="status" hidden></p>\n          </form>\n        </div>\n      </div>\n    </div>\n    <div id="yf-fb-zoom" class="yf-fb-zoom" hidden>\n      <img id="yf-fb-zoom-img" alt="">\n    </div>\n  </div>\n\n  <aside id="yunfan-review-banner" class="yf-review-banner" role="status" hidden>\n    <span class="yf-review-ask" data-i18n="reviewBannerAsk"></span>\n    <div class="yf-review-actions">\n      <button id="yf-rev-good" type="button" class="yf-rev-btn yf-rev-btn--good" data-i18n="reviewBannerGood"></button>\n      <button id="yf-rev-feedback" type="button" class="yf-rev-btn" data-i18n="reviewBannerFeedback"></button>\n      <button id="yf-rev-close" type="button" class="yf-rev-close" data-i18n-title="close" aria-label="Close">\xD7</button>\n    </div>\n  </aside>\n\n  <template id="phone-sign-in-template">\n    <form class="phone-sign-in" aria-labelledby="phone-sign-in-title">\n      <div class="phone-sign-in-head">\n        <div class="phone-sign-in-brand">\n          <span class="phone-sign-in-badge" aria-hidden="true">\n            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="1.8" y="3.2" width="12.4" height="9.6" rx="2"/><path d="m2.5 4.4 5.5 4 5.5-4"/></svg>\n          </span>\n          <div>\n            <h3 id="phone-sign-in-title" data-i18n="phoneSignIn"></h3>\n            <p class="phone-sign-in-sub" data-i18n="phoneSignInSub"></p>\n          </div>\n        </div>\n        <button id="cancel-phone-sign-in" type="button" class="phone-sign-in-close" data-i18n-title="close" aria-label="Close">\n          <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><path d="M4.2 4.2l7.6 7.6M11.8 4.2l-7.6 7.6"/></svg>\n        </button>\n      </div>\n      <div class="phone-field">\n        <label for="sign-in-phone" data-i18n="phoneNumber"></label>\n        <div class="phone-code-row phone-email-row">\n          <svg class="phone-input-icon" width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="1.8" y="3.2" width="12.4" height="9.6" rx="1.8"/><path d="m2.4 4.2 5.6 4.2 5.6-4.2"/></svg>\n          <input id="sign-in-phone" type="text" inputmode="email" autocomplete="email" maxlength="254" required data-i18n-placeholder="phonePlaceholder">\n          <button id="send-phone-code" type="button"></button>\n        </div>\n      </div>\n      <div class="phone-field">\n        <label for="sign-in-code" data-i18n="phoneCode"></label>\n        <input id="sign-in-code" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" pattern="[0-9]{6}" required data-i18n-placeholder="phoneCodePlaceholder">\n      </div>\n      <div id="wechat-tx-field" class="phone-field" hidden>\n        <label for="sign-in-wechat-tx" data-i18n="wechatTxLabel"></label>\n        <input id="sign-in-wechat-tx" type="text" autocomplete="off" maxlength="64" data-i18n-placeholder="wechatTxPlaceholder">\n      </div>\n      <p id="phone-sign-in-status" class="billing-message" role="status" aria-live="polite" hidden></p>\n      <button class="buy" type="submit" data-i18n="phoneVerifySubmit"></button>\n      <button id="toggle-wechat-tx" type="button" class="link-btn phone-wechat-tx-toggle" data-i18n="wechatTxToggle" hidden></button>\n      <p class="phone-sign-in-hint" data-i18n="phoneSignInHint"></p>\n    </form>\n  </template>\n\n  <template id="wechat-pay-template">\n    <section class="wechat-pay" aria-labelledby="wechat-pay-title">\n      <div class="wechat-pay-head">\n        <div class="wechat-pay-brand">\n          <span class="wechat-pay-icon" aria-hidden="true">\n            <svg width="16" height="16" viewBox="0 0 20 20" fill="none"><path d="M10 1.8 3.2 4.6v4.9c0 4.4 2.9 7.8 6.8 8.7 3.9-.9 6.8-4.3 6.8-8.7V4.6L10 1.8Z" fill="currentColor" fill-opacity=".18" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="m7.2 10.1 2 2 3.8-3.9" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>\n          </span>\n          <div>\n            <h3 id="wechat-pay-title" data-i18n="wechatPayTitle"></h3>\n            <p class="wechat-pay-sub" data-i18n="wechatPaySub"></p>\n          </div>\n        </div>\n        <button id="close-wechat-pay" type="button" class="phone-sign-in-close" data-i18n-title="close" aria-label="Close">\n          <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><path d="M4.2 4.2l7.6 7.6M11.8 4.2l-7.6 7.6"/></svg>\n        </button>\n      </div>\n      <div class="wechat-pay-meta">\n        <div class="wechat-pay-meta-info">\n          <span class="wechat-pay-product"><span class="pro-mini-badge">PRO</span><span data-i18n="wechatPayProduct"></span></span>\n          <span id="wechat-pay-account" class="wechat-pay-account" hidden></span>\n        </div>\n        <strong id="wechat-pay-amount" class="wechat-pay-amount"></strong>\n      </div>\n      <div id="wechat-pay-stage" class="wechat-pay-stage">\n        <img id="wechat-pay-qr" width="168" height="168" alt="WeChat Pay QR code">\n        <div id="wechat-pay-expired" class="wechat-pay-expired" hidden>\n          <span data-i18n="wechatPayExpired"></span>\n          <button id="refresh-wechat-pay" type="button" class="wechat-refresh-btn" data-i18n="wechatPayRefresh"></button>\n        </div>\n      </div>\n      <div id="card-pay-stage" class="card-pay-stage" hidden>\n        <p id="card-pay-loading" class="card-pay-loading" role="status" hidden></p>\n        <div id="card-pay-form" class="card-pay-form"></div>\n        <button id="card-pay-btn" type="button" class="buy" data-i18n="cardPayBtn"></button>\n      </div>\n      <div class="wechat-pay-status">\n        <span class="wechat-pay-dot" aria-hidden="true"></span>\n        <span id="wechat-pay-expires"></span>\n      </div>\n      <p class="wechat-pay-note" data-i18n="wechatPayNote"></p>\n      <button id="wechat-pay-sign-in" type="button" class="link-btn wechat-pay-sign-in" data-i18n="wechatPayExistingSignIn" hidden></button>\n    </section>\n  </template>';
function nodesAfter(parent, before) {
  const nodes = [];
  for (let node = before ? before.nextSibling : parent.firstChild; node; node = node.nextSibling)
    nodes.push(node);
  return nodes;
}
function mountAccountMarkup(accountSlot, perkKeys) {
  const perks = perkKeys.map((key) => `
              <li data-i18n="${key.replace(/[^\w.]/g, "")}"></li>`).join("");
  const slotBefore = accountSlot.lastChild;
  const bodyBefore = document.body.lastChild;
  accountSlot.insertAdjacentHTML("beforeend", ACCOUNT_HTML.replace("%PERKS%", perks));
  const inSlot = nodesAfter(accountSlot, slotBefore);
  document.body.insertAdjacentHTML("beforeend", DIALOGS_HTML);
  const added = [...inSlot, ...nodesAfter(document.body, bodyBefore)];
  return () => {
    for (const node of added)
      node.parentNode?.removeChild(node);
  };
}

// ../../packages/kit-web/dist/strings.js
var TEMPLATES = {
  "zh": {
    "accountConnected": "\u5DF2\u767B\u5F55",
    "accountHeading": "\u5DF2\u767B\u5F55",
    "accountSignedOut": "\u672A\u767B\u5F55",
    "accountSignedOutRestoreSub": "\u9A8C\u8BC1\u90AE\u7BB1\u4EE5\u540C\u6B65\u6216\u5F00\u901A Pro \u6743\u76CA",
    "accountSignedOutSub": "\u8FDE\u7EED\u5305\u6708 \xB7 \u5168\u5E73\u53F0\u4E00\u8D26\u901A\u7528",
    "accountSync": "\u9A8C\u8BC1\u90AE\u7BB1\u540E\u81EA\u52A8\u540C\u6B65 Pro \u6743\u76CA\uFF08\u90AE\u4EF6\u5185\u9644\u4E13\u5C5E\u5F00\u901A\u901A\u9053\uFF09",
    "accountTitle": "%APP% \u8D26\u53F7",
    "accountUnavailable": "\u6B64\u9762\u677F\u6682\u4E0D\u652F\u6301\u8FDE\u63A5\u8D26\u53F7\u3002",
    "buyBundle": "\u8BB0\u8FC7\u7684\u4E1C\u897F\uFF0C\u95EE\u4E00\u53E5\u5C31\u627E\u56DE\u6765 \xB7 \u8BD5\u8BD5 NoteHandoff AI \u7B14\u8BB0 \u2192",
    "productPageLink": "\u{1F310} \u67E5\u770B %APP% \u5B98\u7F51\u5B8C\u6574\u529F\u80FD\u6F14\u793A\u4E0E\u5BA2\u6237\u7AEF\u4E0B\u8F7D\xA0\u2192",
    "buyPro": "\u5F00\u901A Pro\uFF08%PRICE%%PER%%TRIAL_OFFER%\uFF09",
    "cardComingSoon": "\u6D77\u5916\u94F6\u884C\u5361\u652F\u4ED8\u5373\u5C06\u4E0A\u7EBF\u3002",
    "cardPayBtn": "\u5728\u6D4F\u89C8\u5668\u4E2D\u4ED8\u6B3E \u2197",
    "newVersionTitle": "%APP% \u6709\u65B0\u7248 {version}",
    "newVersion.harness": "\u5173\u6389\u8FD9\u4E2A\u9762\u677F\uFF0C\u51E0\u5206\u949F\u5185\u4F1A\u81EA\u52A8\u6362\u6210\u65B0\u7248\u3002\u6CA1\u6709\u6362\u7684\u8BDD\uFF0C\u5230 Harness \u7684\u201C\u8BBE\u7F6E \u2192 \u63D2\u4EF6\u201D\u91CC\u66F4\u65B0\u3002",
    "newVersion.command": "\u5728\u7EC8\u7AEF\u8FD0\u884C\u4E0B\u9762\u7684\u547D\u4EE4\uFF0C\u518D\u91CD\u542F\u5E94\u7528\uFF1A",
    "newVersion.market": "\u5230\u8FD9\u4E2A\u5E94\u7528\u7684\u63D2\u4EF6\u5E02\u573A\u91CC\u66F4\u65B0\u3002",
    "newVersion.reinstall": "\u4E0B\u8F7D\u65B0\u7248\u91CD\u65B0\u5B89\u88C5\uFF0C\u767B\u5F55\u548C\u6570\u636E\u90FD\u4F1A\u4FDD\u7559\u3002",
    "newVersionCopy": "\u590D\u5236\u547D\u4EE4",
    "newVersionCopied": "\u5DF2\u590D\u5236",
    "newVersionDownload": "\u4E0B\u8F7D\u65B0\u7248 \u2197",
    "newVersionClose": "\u5173\u95ED\u63D0\u793A",
    "cardPayBrowser": "\u8868\u5355\u6CA1\u6709\u663E\u793A\uFF1F\u5728\u6D4F\u89C8\u5668\u4E2D\u4ED8\u6B3E \u2197",
    "cardPayLoading": "\u6B63\u5728\u8F7D\u5165\u5237\u5361\u8868\u5355\u2026",
    "cardPayConfirming": "\u5DF2\u4ED8\u6B3E\uFF0C\u6B63\u5728\u89E3\u9501 Pro\u2026",
    "cardPayBank": "\u524D\u5F80\u53D1\u5361\u94F6\u884C\u9A8C\u8BC1 \u2197",
    "cardPayBankWaiting": "\u8BF7\u5728\u6D4F\u89C8\u5668\u4E2D\u5B8C\u6210\u94F6\u884C\u9A8C\u8BC1\uFF0C\u5B8C\u6210\u540E\u8FD9\u91CC\u81EA\u52A8\u89E3\u9501",
    "cardPaySub": "\u652F\u4ED8\u5B8C\u6210\u540E\u5F53\u524D\u9762\u677F\u81EA\u52A8\u89E3\u9501 Pro",
    "cardPayTitle": "\u5B89\u5168\u94F6\u884C\u5361\u7ED3\u8D26",
    "cardPayWaiting": "\u7B49\u5F85\u652F\u4ED8\u786E\u8BA4\uFF0C\u5B8C\u6210\u540E\u81EA\u52A8\u89E3\u9501\u2026",
    "checkoutFailed": "\u65E0\u6CD5\u53D1\u8D77\u652F\u4ED8\uFF1A{error}",
    "checkoutOpened": "\u8BF7\u5728\u5F39\u51FA\u7684\u7ED3\u8D26\u7A97\u53E3\u5B8C\u6210\u652F\u4ED8\uFF0C\u5B8C\u6210\u540E\u81EA\u52A8\u89E3\u9501 Pro\u3002",
    "close": "\u5173\u95ED",
    "copyLink": "\u590D\u5236\u94FE\u63A5",
    "linkCopied": "\u5DF2\u590D\u5236",
    "locked": "\u300C{feature}\u300D\u662F Pro \u529F\u80FD",
    "magicSignedIn": "\u2713 \u90AE\u7BB1\u5DF2\u81EA\u52A8\u9A8C\u8BC1\u767B\u5F55\uFF0C\u6B63\u5728\u540C\u6B65\u6743\u76CA",
    "noProOnAccount": "Pro \u5C1A\u672A\u5F00\u901A",
    "openLoginLink": "\u7EE7\u7EED\u64CD\u4F5C",
    "phoneCode": "\u90AE\u7BB1\u9A8C\u8BC1\u7801\uFF08\u8F93\u5165 6 \u4F4D\u81EA\u52A8\u9A8C\u8BC1\uFF09",
    "phoneCodeInvalid": "\u9A8C\u8BC1\u7801\u9519\u8BEF\u6216\u5DF2\u8FC7\u671F\uFF0C\u8BF7\u68C0\u67E5\u540E\u91CD\u8BD5\u3002",
    "phoneCodePlaceholder": "\u8BF7\u8F93\u5165 6 \u4F4D\u6570\u5B57\u9A8C\u8BC1\u7801",
    "phoneCodeSent": "\u9A8C\u8BC1\u7801\u5DF2\u53D1\u9001\uFF0C10 \u5206\u949F\u5185\u6709\u6548\uFF0C\u8F93\u6EE1 6 \u4F4D\u81EA\u52A8\u9A8C\u8BC1\u3002",
    "phoneCodeSentMagic": "\u9A8C\u8BC1\u90AE\u4EF6\u5DF2\u53D1\u51FA\uFF01\u5C1A\u672A\u5F00\u901A Pro \u8BF7\u76F4\u63A5\u70B9\u90AE\u4EF6\u5185\u6309\u94AE\u5B8C\u6210\u5F00\u901A\uFF0C\u652F\u4ED8\u540E\u672C\u7A97\u53E3\u81EA\u52A8\u89E3\u9501\uFF08\u65E0\u9700\u8F93\u9A8C\u8BC1\u7801\uFF09\uFF1B\u5DF2\u5F00\u901A Pro \u53EF\u76F4\u63A5\u8F93\u5165 6 \u4F4D\u9A8C\u8BC1\u7801\u3002",
    "phoneInvalid": "\u8BF7\u8F93\u5165\u6709\u6548\u7684\u90AE\u7BB1\u5730\u5740\u3002",
    "phoneNotPro": "\u5DF2\u786E\u8BA4\u8BE5\u90AE\u7BB1\uFF0C\u5F53\u524D\u5C1A\u672A\u5F00\u901A Pro\u3002\u8BF7\u70B9\u51FB\u521A\u624D\u6536\u5230\u7684\u90AE\u4EF6\u5185\u6309\u94AE\u5B8C\u6210\u5F00\u901A\uFF0C\u652F\u4ED8\u540E\u672C\u7A97\u53E3\u4F1A\u81EA\u52A8\u89E3\u9501\uFF0C\u65E0\u9700\u91CD\u8F93\u9A8C\u8BC1\u7801\u3002",
    "phoneNumber": "\u90AE\u7BB1\u5730\u5740",
    "phonePlaceholder": "name@example.com",
    "phoneRateLimited": "\u8BF7\u6C42\u8FC7\u4E8E\u9891\u7E41\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5\u3002",
    "phoneSignIn": "\u90AE\u7BB1\u9A8C\u8BC1\u767B\u5F55",
    "phoneSignInForPay": "\u7B2C 1 \u6B65\uFF1A\u9A8C\u8BC1\u90AE\u7BB1\u4EE5\u7ED1\u5B9A Pro \u6743\u76CA",
    "phoneSignInForPaySub": "\u9A8C\u8BC1\u901A\u8FC7\u540E\u7ACB\u5373\u663E\u793A\u5FAE\u4FE1\u5F00\u901A\u4E8C\u7EF4\u7801",
    "phoneSignInHint": "\u591A\u7AEF\u81EA\u52A8\u6F2B\u6E38\u540C\u6B65",
    "phoneSignInSub": "\u9996\u6B21\u9A8C\u8BC1\u81EA\u52A8\u6CE8\u518C\uFF0C\u65E0\u9700\u5BC6\u7801",
    "phoneSignInSubMagic": "\u53D1\u9001\u90AE\u4EF6\u540E\u70B9\u51FB\u90AE\u4EF6\u5185\u6309\u94AE\u5373\u53EF\u5F00\u901A\u6216\u540C\u6B65 Pro\uFF0C\u65E0\u9700\u5BC6\u7801",
    "phoneSignInUnavailable": "\u90AE\u4EF6\u670D\u52A1\u6682\u4E0D\u53EF\u7528\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5\u3002",
    "phoneVerifyAndPay": "\u9A8C\u8BC1\u5E76\u7EE7\u7EED\uFF08%PRICE%%PER%\uFF09",
    "phoneVerifySubmit": "\u9A8C\u8BC1\u5E76\u767B\u5F55",
    "proActive": "Pro \u4F1A\u5458",
    "proActiveDetail": "\u4F1A\u5458\u6743\u76CA\u5DF2\u751F\u6548",
    "proBadge": "PRO",
    "proPerksTitle": "Pro \u4F1A\u5458\u6743\u76CA",
    "proPriceTag": "%PRICE%%PER%",
    "proSubtitle": "%TRIAL_LEAD%\u6BCF\u6708\u81EA\u52A8\u7EED\u8D39\uFF0C\u53EF\u968F\u65F6\u53D6\u6D88\uFF0C\u53D6\u6D88\u540E\u7528\u5230\u5DF2\u4ED8\u8D39\u7684\u5468\u671F\u7ED3\u675F",
    "proTitle": "%APP% Pro \u4F1A\u5458",
    "proUnlocked": "%APP% Pro \u4F1A\u5458\u5DF2\u5F00\u901A",
    "appleProUnlockedBindHint": "%APP% Pro \u5DF2\u6FC0\u6D3B \xB7 \u70B9\u53F3\u4E0A\u89D2\u300CPRO\u300D\u7ED1\u5B9A\u8D26\u53F7\u5373\u53EF\u5728 %APP% \u5404\u63D2\u4EF6\u540C\u6B65\u6743\u76CA",
    "resendPhoneCode": "{seconds}s \u540E\u91CD\u53D1",
    "resendPhoneCodeNow": "\u91CD\u65B0\u53D1\u9001\u9A8C\u8BC1\u7801",
    "sendPhoneCode": "\u83B7\u53D6\u9A8C\u8BC1\u7801",
    "signIn": "\u767B\u5F55",
    "signInAgainDetail": "\u767B\u5F55\u5DF2\u8FC7\u671F\uFF0C\u8BF7\u91CD\u65B0\u767B\u5F55\u4EE5\u4FDD\u6301 Pro \u6743\u76CA\u540C\u6B65",
    "signInFailed": "\u767B\u5F55\u5931\u8D25\uFF1A{error}",
    "signInOpened": "\u8BF7\u5728\u9A8C\u8BC1\u7A97\u53E3\u5B8C\u6210\u767B\u5F55\uFF0C\u5DF2\u6709 Pro \u6743\u76CA\u5C06\u81EA\u52A8\u540C\u6B65\u3002",
    "signInPageUnavailable": "\u6682\u65F6\u8FDE\u4E0D\u4E0A\u670D\u52A1\uFF0C\u8BF7\u68C0\u67E5\u7F51\u7EDC\u540E\u91CD\u8BD5\u3002",
    "signInSecondary": "\u5DF2\u5F00\u901A\uFF1F\u767B\u5F55\u540C\u6B65",
    "cancelRenewal": "\u53D6\u6D88\u81EA\u52A8\u7EED\u8D39",
    "cancelRenewalConfirm": "\u518D\u70B9\u4E00\u6B21\u786E\u8BA4\u53D6\u6D88\uFF08\u5DF2\u4ED8\u8D39\u7684\u5468\u671F\u4ECD\u53EF\u7528\uFF09",
    "cancelRenewalFailed": "\u6682\u65F6\u65E0\u6CD5\u53D6\u6D88\uFF0C\u6CA1\u6709\u4EFB\u4F55\u6539\u52A8\u3002\u8BF7\u7A0D\u540E\u518D\u8BD5\u3002",
    "cancelRenewalNone": "\u8FD9\u4E2A\u8D26\u53F7\u6CA1\u6709\u6B63\u5728\u7EED\u8D39\u7684\u8BA2\u9605\u3002",
    "cancelRenewalSignedOut": "\u767B\u5F55\u5DF2\u5931\u6548\uFF0C\u8BF7\u91CD\u65B0\u767B\u5F55\u540E\u518D\u53D6\u6D88\u3002",
    "renewalCancelled": "\u5DF2\u53D6\u6D88\u81EA\u52A8\u7EED\u8D39\uFF0C\u4E0D\u4F1A\u518D\u6263\u6B3E",
    "proRefundWindow": "\u6C38\u4E45\u6709\u6548 \xB7 {date} \u524D\u652F\u6301\u65E0\u7406\u7531\u9000\u6B3E",
    "refundOrder": "\u7533\u8BF7 %REFUND_DAYS% \u5929\u65E0\u7406\u7531\u9000\u6B3E",
    "refundOrderConfirm": "\u518D\u70B9\u4E00\u6B21\u786E\u8BA4\u5168\u989D\u9000\u6B3E",
    "refundOrderDone": "\u5DF2\u53D1\u8D77\u5168\u989D\u9000\u6B3E\uFF0C\u6B3E\u9879\u539F\u8DEF\u9000\u56DE\u5FAE\u4FE1",
    "refundOrderProcessing": "\u5DF2\u63D0\u4EA4\u5FAE\u4FE1\u9000\u6B3E\u5904\u7406\uFF0C\u6B3E\u9879\u5C06\u539F\u8DEF\u9000\u56DE",
    "refundOrderExpired": "\u5DF2\u8D85\u8FC7 %REFUND_DAYS% \u5929\u65E0\u7406\u7531\u9000\u6B3E\u671F\u9650\u3002",
    "refundOrderAlreadyUsed": "\u8BE5\u8D26\u53F7\u5DF2\u4F7F\u7528\u8FC7\u672C\u4EA7\u54C1\u7684 %REFUND_DAYS% \u5929\u65E0\u7406\u7531\u81EA\u52A9\u9000\u6B3E\uFF08\u6BCF\u4EA7\u54C1\u9650 1 \u6B21\uFF09\u3002",
    "refundOrderNone": "\u5F53\u524D\u8D26\u53F7\u6CA1\u6709\u53EF\u81EA\u52A9\u9000\u6B3E\u7684\u5FAE\u4FE1\u4E70\u65AD\u8BA2\u5355\u3002",
    "refundOrderSignedOut": "\u767B\u5F55\u5DF2\u5931\u6548\uFF0C\u8BF7\u91CD\u65B0\u767B\u5F55\u540E\u518D\u7533\u8BF7\u9000\u6B3E\u3002",
    "refundOrderFailed": "\u6682\u65F6\u65E0\u6CD5\u53D1\u8D77\u9000\u6B3E\uFF0C\u8BA2\u5355\u548C\u6743\u76CA\u672A\u6539\u52A8\u3002\u8BF7\u7A0D\u540E\u518D\u8BD5\u3002",
    "signOut": "\u9000\u51FA\u767B\u5F55",
    "signOutFailed": "\u9000\u51FA\u5931\u8D25\uFF1A{error}",
    "signedOut": "\u5DF2\u9000\u51FA\u8D26\u53F7",
    "switchAccount": "\u5207\u6362\u8D26\u53F7",
    "trialBadge": "\u8BD5\u7528 {days}\u5929",
    "trialEnded": "\u8BD5\u7528\u5DF2\u7ED3\u675F",
    "trialExpired": "%TRIAL_DAYS% \u5929\u514D\u8D39\u8BD5\u7528\u5DF2\u7ED3\u675F\u3002\u5F00\u901A Pro\uFF08%PRICE%%PER%\uFF0C\u81EA\u52A8\u7EED\u8D39\uFF0C\u53EF\u968F\u65F6\u53D6\u6D88\uFF09\u5373\u53EF\u7EE7\u7EED\u4F7F\u7528\uFF1B\u82E5\u5DF2\u5F00\u901A\u8BF7\u76F4\u63A5\u767B\u5F55\u3002",
    "trialExpiredNoAccount": "%TRIAL_DAYS% \u5929\u514D\u8D39\u8BD5\u7528\u5DF2\u7ED3\u675F\u3002\u8BF7\u5728\u652F\u6301\u8D26\u53F7\u767B\u5F55\u7684\u5BA2\u6237\u7AEF\u4E2D\u540C\u6B65 Pro \u6743\u76CA\u3002",
    "trialExpiredNoPro": "%TRIAL_DAYS% \u5929\u514D\u8D39\u8BD5\u7528\u5DF2\u7ED3\u675F\u3002\u8BF7\u67E5\u770B\u9A8C\u8BC1\u90AE\u4EF6\u4E2D\u7684\u4E13\u5C5E\u5F00\u901A\u94FE\u63A5\uFF0C\u6216\u5207\u6362\u5230\u5DF2\u5F00\u901A Pro \u7684\u90AE\u7BB1\u3002",
    "trialExpiredSignIn": "%TRIAL_DAYS% \u5929\u514D\u8D39\u8BD5\u7528\u5DF2\u7ED3\u675F\u3002\u83B7\u53D6\u9A8C\u8BC1\u7801\u540E\u4F1A\u6536\u5230\u5F00\u901A\u90AE\u4EF6\uFF1A\u5728\u90AE\u4EF6\u91CC\u5B8C\u6210\u5F00\u901A\uFF0C\u8FD9\u91CC\u4F1A\u81EA\u52A8\u89E3\u9501 Pro\uFF0C\u65E0\u9700\u8F93\u5165\u9A8C\u8BC1\u7801\uFF1B\u5DF2\u5F00\u901A Pro \u7684\u90AE\u7BB1\u8F93\u5165\u9A8C\u8BC1\u7801\u5373\u53EF\u767B\u5F55\u3002",
    "trialExpiredSignedIn": "%TRIAL_DAYS% \u5929\u514D\u8D39\u8BD5\u7528\u5DF2\u7ED3\u675F\u3002\u5F00\u901A Pro\uFF08%PRICE%%PER%\uFF09\u6216\u5207\u6362\u5230\u5DF2\u5F00\u901A\u7684\u8D26\u53F7\u3002",
    "trialPlan": "%TRIAL_DAYS% \u5929\u514D\u8D39\u8BD5\u7528",
    "trialUntil": "\u514D\u8D39\u8BD5\u7528\u81F3 {date}",
    "usageRecapBoth": "\u{1F4CA} \u4F60\u7684\u4F7F\u7528\u8BB0\u5F55\uFF1A\u5DF2\u6253\u5F00 {opens} \u6B21 \xB7 \u5B8C\u6210 {edits} \u6B21\u6838\u5FC3\u64CD\u4F5C",
    "usageRecapEdits": "\u{1F4CA} \u4F60\u7684\u4F7F\u7528\u8BB0\u5F55\uFF1A\u5DF2\u5B8C\u6210 {edits} \u6B21\u6838\u5FC3\u64CD\u4F5C",
    "usageRecapOpens": "\u{1F4CA} \u4F60\u7684\u4F7F\u7528\u8BB0\u5F55\uFF1A\u5DF2\u6253\u5F00\u4F7F\u7528 {opens} \u6B21",
    "wechatPayAccount": "\u7ED1\u5B9A\u8D26\u53F7\uFF1A{account}",
    "wechatPayExpired": "\u4E8C\u7EF4\u7801\u5DF2\u8FC7\u671F",
    "wechatPayNote": "%PRICE%%PER% \xB7 %TRIAL_NOTE%\u6BCF\u6708\u81EA\u52A8\u7EED\u8D39 \xB7 \u6263\u8D39\u524D\u901A\u77E5 \xB7 \u53EF\u968F\u65F6\u53D6\u6D88",
    "wechatPayProduct": "%APP% Pro \u8FDE\u7EED\u5305\u6708",
    "wechatPayRefresh": "\u5237\u65B0\u4E8C\u7EF4\u7801",
    "wechatPaySub": "\u5FAE\u4FE1\u626B\u4E00\u626B\u786E\u8BA4\u5F00\u901A\u81EA\u52A8\u7EED\u8D39 \xB7 \u786E\u8BA4\u540E\u5373\u523B\u81EA\u52A8\u89E3\u9501",
    "wechatPayTitle": "\u5FAE\u4FE1\u626B\u7801\u5F00\u901A Pro",
    "wechatPayWaiting": "\u7B49\u5F85\u5FAE\u4FE1\u626B\u7801\u786E\u8BA4 \xB7 \u6709\u6548\u81F3 {time}",
    "wechatPayWaitingSimple": "\u7B49\u5F85\u5FAE\u4FE1\u626B\u7801\u786E\u8BA4\u2026",
    "restoreApple": "\u6062\u590D Apple \u8D2D\u4E70",
    "appleFreeBadge": "\u89E3\u9501 Pro",
    "appleFreePlan": "\u514D\u8D39\u4E0B\u8F7D\u4F53\u9A8C\u7248",
    "appleBuyPro": "\u901A\u8FC7 Apple \u8D2D\u4E70\u7EC8\u8EAB\u7248\uFF08{price}\uFF09",
    "applePaywallNote": "\u514D\u8D39\u4E0B\u8F7D\u53EF\u9884\u89C8\u5185\u7F6E\u793A\u4F8B \xB7 \u4E00\u6B21\u6027\u4E70\u65AD\uFF08{price}\uFF09\u6C38\u4E45\u89E3\u9501\u5168\u90E8\u529F\u80FD\u3002\u4EA4\u6613\u4E0E\u552E\u540E\u9000\u6B3E\u53D7 Apple App Store \u5B98\u65B9\u653F\u7B56\u4FDD\u969C\u3002",
    "appleSignInExisting": "\u5DF2\u6709 %APP% Pro \u8D26\u53F7\uFF1F\u767B\u5F55\u540C\u6B65",
    "appleBindAccountSub": "\u7ED1\u5B9A\u4E91\u5E06\u8D26\u53F7\uFF0C\u5728 %APP% \u5404\u63D2\u4EF6\u5171\u4EAB Pro \u6743\u76CA",
    "appleBindAccountBtn": "\u7ED1\u5B9A\u4E91\u5E06\u8D26\u53F7\uFF08\u8DE8\u7AEF\u5171\u4EAB %APP% Pro\uFF09",
    "applePhoneNotPro": "\u5DF2\u9A8C\u8BC1\u8BE5\u90AE\u7BB1\uFF0C\u5F53\u524D\u5C1A\u672A\u5F00\u901A %APP% Pro\uFF08\u4E0D\u540C\u4EA7\u54C1\u7684 Pro \u6743\u76CA\u4E92\u4E0D\u901A\u7528\uFF09\u3002\u73B0\u5728\u70B9\u51FB\u4E0A\u65B9\u6309\u94AE\u901A\u8FC7 Apple \u8D2D\u4E70\uFF0C\u5C06\u81EA\u52A8\u7ED1\u5B9A\u81F3\u6B64\u90AE\u7BB1\u5E76\u540C\u6B65\u81F3\u63D2\u4EF6\u7AEF\uFF1B\u4E5F\u53EF\u5207\u6362\u81F3\u5DF2\u5F00\u901A\u8D26\u53F7\u3002",
    "appleRestoreNone": "\u672A\u67E5\u627E\u5230\u5F53\u524D Apple \u8D26\u53F7\u7684 %APP% Pro \u8D2D\u4E70\u8BB0\u5F55\u3002",
    "appleIapUnavailable": "\u6682\u65F6\u65E0\u6CD5\u8FDE\u63A5 App Store\uFF0C\u8BF7\u68C0\u67E5\u7F51\u7EDC\u6216\u786E\u8BA4\u5DF2\u767B\u5F55 Mac App Store\u3002",
    "applePerkUpdates": "\u4E00\u6B21\u4E70\u65AD\u6C38\u4E45\u514D\u8D39\u5347\u7EA7 \xB7 Apple \u5B98\u65B9\u6536\u6B3E\u4E0E\u552E\u540E\u4FDD\u969C",
    "feedbackMenu": "\u610F\u89C1\u53CD\u9988 / \u62A5 Bug",
    "feedbackUnreadPill": "{count} \u6761\u65B0\u56DE\u590D",
    "paywallQuotaGone": "{total} \u6B21\u514D\u8D39\u4F7F\u7528\u5DF2\u7528\u5B8C\uFF0C\u5F00\u901A Pro \u540E\u7EE7\u7EED\u4F7F\u7528\u3002",
    "paywallAssure": "\u5FAE\u4FE1\u626B\u7801\u4ED8\u6B3E\uFF0C\u65E0\u9700\u6CE8\u518C%REFUND_SUB%",
    "paywallMore": "\u67E5\u770B\u5168\u90E8 {count} \u9879 Pro \u529F\u80FD",
    "paywallLess": "\u6536\u8D77",
    "paywallFeedback": "\u8BD5\u7528\u9047\u5230\u95EE\u9898\u6216\u6709\u529F\u80FD\u5EFA\u8BAE\uFF1F\u76F4\u63A5\u544A\u8BC9\u5F00\u53D1\u8005 \u203A",
    "feedbackTitle": "%APP% \u610F\u89C1\u53CD\u9988",
    "feedbackTabCompose": "\u5199\u53CD\u9988",
    "feedbackTabMine": "\u6211\u7684\u53CD\u9988",
    "feedbackCatBug": "\u529F\u80FD\u5F02\u5E38",
    "feedbackCatFeature": "\u529F\u80FD\u5EFA\u8BAE",
    "feedbackCatBilling": "\u8D26\u53F7\u4E0E\u652F\u4ED8",
    "feedbackCatUx": "\u4F53\u9A8C\u4F18\u5316",
    "feedbackPlaceholder": "\u63CF\u8FF0\u4F60\u9047\u5230\u7684\u95EE\u9898\u6216\u5EFA\u8BAE\u2026 \u652F\u6301\u76F4\u63A5 Ctrl/Cmd + V \u7C98\u8D34\u622A\u56FE\uFF0C\u6216\u62D6\u62FD\u56FE\u7247\u5230\u8FD9\u91CC",
    "feedbackAddImage": "\u6DFB\u52A0\u56FE\u7247\uFF08\u652F\u6301\u76F4\u63A5\u7C98\u8D34\u622A\u56FE\uFF0C\u6700\u591A 4 \u5F20\uFF09",
    "feedbackRemoveImage": "\u79FB\u9664\u56FE\u7247",
    "feedbackContactLabel": "\u8054\u7CFB\u65B9\u5F0F\uFF08\u9009\u586B\uFF09",
    "feedbackContactPlaceholder": "\u9009\u586B\u90AE\u7BB1\u6216\u5FAE\u4FE1\uFF0C\u65B9\u4FBF\u4FEE\u590D\u540E\u901A\u77E5\u4F60",
    "feedbackContactSignedIn": "\u56DE\u590D\u5C06\u901A\u77E5\u81F3\u767B\u5F55\u8D26\u53F7\uFF08{account}\uFF09\uFF0C\u4E5F\u53EF\u5728\u300C\u6211\u7684\u53CD\u9988\u300D\u67E5\u770B",
    "feedbackEnvNote": "\u81EA\u52A8\u9644\u5E26\u57FA\u7840\u73AF\u5883\u4FE1\u606F\uFF08\u63D2\u4EF6\u7248\u672C\u4E0E\u7CFB\u7EDF\uFF0C\u4E0D\u542B\u4EFB\u4F55\u4EE3\u7801\u6216\u6587\u6863\u5185\u5BB9\uFF09",
    "feedbackSubmit": "\u63D0\u4EA4\u53CD\u9988",
    "feedbackSubmitting": "\u6B63\u5728\u63D0\u4EA4\u2026",
    "feedbackSubmitted": "\u611F\u8C22\u53CD\u9988\uFF01\u5F00\u53D1\u8005\u56DE\u590D\u540E\u5C06\u5728\u300C\u6211\u7684\u53CD\u9988\u300D\u63D0\u9192\u4F60\u3002",
    "feedbackEmptyError": "\u8BF7\u586B\u5199\u53CD\u9988\u8BF4\u660E\u6216\u7C98\u8D34\u81F3\u5C11\u4E00\u5F20\u622A\u56FE\u3002",
    "feedbackImageTypeError": "\u4EC5\u652F\u6301 PNG\u3001JPEG\u3001WebP \u6216 GIF \u56FE\u7247\u3002",
    "feedbackImageLimitError": "\u5355\u6B21\u6700\u591A\u9644\u5E26 4 \u5F20\u56FE\u7247\u3002",
    "feedbackImageSizeError": "\u56FE\u7247\u4F53\u79EF\u8FC7\u5927\uFF08\u538B\u7F29\u540E\u9700\u5C0F\u4E8E 512KB\uFF09\uFF0C\u8BF7\u88C1\u526A\u540E\u91CD\u8BD5\u3002",
    "feedbackMineEmpty": "\u8FD8\u6CA1\u6709\u63D0\u4EA4\u8FC7\u53CD\u9988\u8BB0\u5F55",
    "feedbackMineLoading": "\u6B63\u5728\u52A0\u8F7D\u53CD\u9988\u8BB0\u5F55\u2026",
    "feedbackStatusOpen": "\u5904\u7406\u4E2D",
    "feedbackStatusClosed": "\u5DF2\u5904\u7406",
    "feedbackNewReply": "\u65B0\u56DE\u590D",
    "feedbackBackToList": "\u2190 \u8FD4\u56DE\u5217\u8868",
    "feedbackReplyPlaceholder": "\u8865\u5145\u8BF4\u660E\u6216\u7EE7\u7EED\u8FFD\u95EE\uFF08\u652F\u6301\u76F4\u63A5\u7C98\u8D34\u622A\u56FE\uFF09\u2026",
    "feedbackReplySend": "\u53D1\u9001\u8FFD\u95EE",
    "reviewBannerAsk": "\u89C9\u5F97 %APP% \u597D\u7528\u5417\uFF1F",
    "reviewBannerGood": "\u{1F44D} \u5F88\u68D2\uFF0C\u53BB\u597D\u8BC4",
    "reviewBannerFeedback": "\u{1F4AC} \u6709\u69FD\u70B9 / \u63D0\u5EFA\u8BAE",
    "bindEmailBtn": "\u7ED1\u5B9A\u8DE8\u7AEF\u540C\u6B65\u90AE\u7BB1\uFF08\u9632\u6362\u673A\u4E22\u5931\uFF09",
    "bindEmailBadge": "Pro \u5DF2\u6FC0\u6D3B \xB7 \u7A7A\u95F2\u65F6\u8BF7\u7ED1\u5B9A\u90AE\u7BB1",
    "bindEmailTitle": "\u7ED1\u5B9A\u8DE8\u7AEF\u540C\u6B65\u90AE\u7BB1",
    "bindEmailSub": "\u9A8C\u8BC1\u540E\uFF0C\u5F53\u524D\u5DF2\u5F00\u901A\u7684 Pro \u6743\u76CA\u5C06\u5173\u8054\u81F3\u8BE5\u90AE\u7BB1\uFF0C\u6362\u7535\u8111\u6216\u591A\u7AEF\u53EF\u4E00\u952E\u6062\u590D",
    "bindEmailSubmit": "\u9A8C\u8BC1\u5E76\u7ED1\u5B9A\u90AE\u7BB1",
    "bindEmailUnlockedToast": "\u2713 %APP% Pro \u5DF2\u89E3\u9501\uFF01\u5EFA\u8BAE\u987A\u624B\u7ED1\u5B9A\u90AE\u7BB1\u4EE5\u4FBF\u591A\u53F0\u7535\u8111\u540C\u6B65",
    "bindEmailPlanNote": " \xB7 \u5EFA\u8BAE\u7ED1\u5B9A\u90AE\u7BB1\u4EE5\u4FBF\u6362\u7535\u8111\u540C\u6B65",
    "signOutUnboundConfirm": "\u672A\u7ED1\u90AE\u7BB1\uFF0C\u518D\u70B9\u786E\u8BA4\u9000\u51FA",
    "signOutUnboundWarn": "\u8BF7\u5148\u7ED1\u5B9A\u90AE\u7BB1\uFF0C\u518D\u9000\u51FA\uFF0C\u540E\u7EED\u4F7F\u7528\u90AE\u7BB1\u767B\u5F55\u3002",
    "wechatTxToggle": "\u672A\u7ED1\u90AE\u7BB1\uFF1F\u51ED\u5FAE\u4FE1\u652F\u4ED8\u8D26\u5355\u5355\u53F7\u627E\u56DE \u203A",
    "wechatTxToggleHide": "\u6536\u8D77\u5FAE\u4FE1\u652F\u4ED8\u5355\u53F7\u627E\u56DE",
    "wechatTxLabel": "\u5FAE\u4FE1\u652F\u4ED8\u4EA4\u6613\u5355\u53F7\uFF08\u5FAE\u4FE1 \u2192 \u6211 \u2192 \u670D\u52A1 \u2192 \u94B1\u5305 \u2192 \u8D26\u5355\u8BE6\u60C5\u4E2D 42000 \u5F00\u5934\u5355\u53F7\uFF09",
    "wechatTxPlaceholder": "\u7C98\u8D34\u5FAE\u4FE1\u8D26\u5355\u8BE6\u60C5\u4E2D\u7684\u4EA4\u6613\u5355\u53F7\uFF08\u5982 42000...\uFF09",
    "wechatTxInvalid": "\u8BF7\u8F93\u5165\u5FAE\u4FE1\u652F\u4ED8\u8D26\u5355\u8BE6\u60C5\u4E2D\u7684\u6709\u6548\u4EA4\u6613\u5355\u53F7\uFF08\u5982 42000 \u5F00\u5934\u7684 28 \u4F4D\u6570\u5B57\uFF09\u3002",
    "wechatTxNotFound": "\u672A\u627E\u5230\u8BE5\u5FAE\u4FE1\u652F\u4ED8\u5355\u53F7\u5BF9\u5E94\u7684\u6709\u6548\u8BA2\u5355\uFF0C\u8BF7\u6838\u5BF9\u5FAE\u4FE1\u8D26\u5355\u8BE6\u60C5\u4E2D\u7684\u300C\u4EA4\u6613\u5355\u53F7\u300D\u3002",
    "wechatTxAlreadyLinked": "\u8BE5\u5FAE\u4FE1\u652F\u4ED8\u8BA2\u5355\u5DF2\u7ED1\u5B9A\u5176\u4ED6\u90AE\u7BB1\uFF0C\u8BF7\u76F4\u63A5\u4F7F\u7528\u539F\u7ED1\u5B9A\u90AE\u7BB1\u9A8C\u8BC1\u767B\u5F55\u3002",
    "wechatPayExistingSignIn": "\u5DF2\u8D2D\u4E70\u8FC7\uFF1F\u9A8C\u8BC1\u90AE\u7BB1 / \u51ED\u5FAE\u4FE1\u8D26\u5355\u5355\u53F7\u6062\u590D \u203A",
    "freeQuotaReadyBadge": "\u514D\u8D39\u4F53\u9A8C {remaining}/{total}",
    "freeQuotaBadge": "\u514D\u8D39\u4F53\u9A8C\u5269\u4F59 {remaining}/{total}",
    "freeQuotaLastBadge": "\u6700\u540E 1 \u6B21\u514D\u8D39\u4F53\u9A8C",
    "freeQuotaEndedBadge": "\u514D\u8D39\u4F53\u9A8C\u5DF2\u7528\u5B8C",
    "freeQuotaPlan": "\u514D\u767B\u5F55\u5B8C\u6574\u4F53\u9A8C\uFF08\u5269\u4F59 {remaining}/{total} \u6B21\uFF09",
    "freeQuotaLastPlan": "\u672C\u6B21\u4E3A\u6700\u540E 1 \u6B21\u514D\u8D39\u5B8C\u6574\u4F53\u9A8C\uFF08\u7B2C {total}/{total} \u6B21\uFF09",
    "freeQuotaReadyDetail": "\u5185\u7F6E\u793A\u4F8B\u53EF\u65E0\u9650\u4F53\u9A8C\uFF1B\u6253\u5F00\u4F60\u81EA\u5DF1\u7684\u6587\u6863\u8FD8\u53EF\u514D\u767B\u5F55\u5B8C\u6574\u4F53\u9A8C {total} \u6B21\u3002",
    "freeQuotaDetail": "\u514D\u767B\u5F55\u53EF\u5B8C\u6574\u4F53\u9A8C {total} \u6B21\u81EA\u5DF1\u7684\u6587\u6863\uFF08\u5F53\u524D\u7B2C {used}/{total} \u6B21\uFF0C\u5269\u4F59 {remaining} \u6B21\uFF09\u3002",
    "freeQuotaLastDetail": "\u5F53\u524D\u6587\u6863\u672C\u6B21\u53EF\u7EE7\u7EED\u5B8C\u6574\u4F7F\u7528\u5168\u90E8\u529F\u80FD\uFF1B\u4E0B\u6B21\u6253\u5F00\u81EA\u6709\u6587\u6863\u9700\u5F00\u901A Pro\u3002",
    "freeQuotaExpired": "{total} \u6B21\u81EA\u6709\u6587\u6863\u514D\u8D39\u5B8C\u6574\u4F53\u9A8C\u5DF2\u7528\u5B8C\u3002\u5F00\u901A Pro\uFF08%PRICE%%PER%%TRIAL_OFFER%\uFF09\u5373\u53EF\u7EE7\u7EED\u65E0\u9650\u4F7F\u7528\uFF1B\u82E5\u5DF2\u5F00\u901A\u8BF7\u76F4\u63A5\u767B\u5F55\u3002",
    "freeQuotaExpiredSignedIn": "{total} \u6B21\u81EA\u6709\u6587\u6863\u514D\u8D39\u5B8C\u6574\u4F53\u9A8C\u5DF2\u7528\u5B8C\u3002\u5F00\u901A Pro\uFF08%PRICE%%PER%%TRIAL_OFFER%\uFF09\u6216\u5207\u6362\u5230\u5DF2\u5F00\u901A\u7684\u8D26\u53F7\u3002",
    "freeQuotaExpiredSignIn": "{total} \u6B21\u81EA\u6709\u6587\u6863\u514D\u8D39\u5B8C\u6574\u4F53\u9A8C\u5DF2\u7528\u5B8C\u3002\u83B7\u53D6\u9A8C\u8BC1\u7801\u540E\u4F1A\u6536\u5230\u5F00\u901A\u90AE\u4EF6\uFF1A\u5728\u90AE\u4EF6\u91CC\u5B8C\u6210\u5F00\u901A\uFF0C\u8FD9\u91CC\u4F1A\u81EA\u52A8\u89E3\u9501 Pro\uFF1B\u5DF2\u5F00\u901A Pro \u7684\u90AE\u7BB1\u8F93\u5165\u9A8C\u8BC1\u7801\u5373\u53EF\u767B\u5F55\u3002",
    "freeQuotaExpiredNoPro": "{total} \u6B21\u81EA\u6709\u6587\u6863\u514D\u8D39\u5B8C\u6574\u4F53\u9A8C\u5DF2\u7528\u5B8C\u3002\u8BF7\u67E5\u770B\u9A8C\u8BC1\u90AE\u4EF6\u4E2D\u7684\u4E13\u5C5E\u5F00\u901A\u94FE\u63A5\uFF0C\u6216\u5207\u6362\u5230\u5DF2\u5F00\u901A Pro \u7684\u90AE\u7BB1\u3002",
    "freeQuotaExpiredNoAccount": "{total} \u6B21\u81EA\u6709\u6587\u6863\u514D\u8D39\u5B8C\u6574\u4F53\u9A8C\u5DF2\u7528\u5B8C\u3002\u8BF7\u5728\u652F\u6301\u8D26\u53F7\u767B\u5F55\u7684\u5BA2\u6237\u7AEF\u4E2D\u540C\u6B65 Pro \u6743\u76CA\u3002"
  },
  "en": {
    "accountConnected": "Signed in",
    "accountHeading": "Signed in",
    "accountSignedOut": "Signed out",
    "accountSignedOutRestoreSub": "Verify email to sync or activate Pro",
    "accountSignedOutSub": "Membership \xB7 Synced across all platforms",
    "accountSync": "Sign in with email to sync Pro access (verification email includes a one-click upgrade link).",
    "accountTitle": "%APP% account",
    "accountUnavailable": "Account connection is not available in this panel.",
    "buyBundle": "Ask once to recall anything you noted \xB7 Try NoteHandoff AI Notes \u2192",
    "productPageLink": "\u{1F310} Explore %APP% official showcase, docs & downloads\xA0\u2192",
    "buyPro": "Subscribe (%PRICE%%PER%%TRIAL_OFFER%)",
    "cardComingSoon": "International card checkout (%PRICE%) is coming soon.",
    "cardPayBtn": "Pay in your browser \u2197",
    "newVersionTitle": "%APP% {version} is out",
    "newVersion.harness": "Close this panel and it updates itself within a few minutes. If it does not, update it under Settings \u2192 Plugins in Harness.",
    "newVersion.command": "Run this in a terminal, then restart the app:",
    "newVersion.market": "Update it in this app's plugin market.",
    "newVersion.reinstall": "Download the new version and install it again. Your sign-in and data stay.",
    "newVersionCopy": "Copy command",
    "newVersionCopied": "Copied",
    "newVersionDownload": "Download \u2197",
    "newVersionClose": "Dismiss",
    "cardPayBrowser": "Form not showing? Pay in your browser \u2197",
    "cardPayLoading": "Loading the card form\u2026",
    "cardPayConfirming": "Payment received. Unlocking Pro\u2026",
    "cardPayBank": "Continue to your bank's check \u2197",
    "cardPayBankWaiting": "Finish your bank's check in the browser. Pro unlocks here by itself.",
    "cardPaySub": "%PRICE%%PER% \xB7 Unlocks Pro in this panel automatically",
    "cardPayTitle": "Secure Card Checkout (%PRICE%%PER%)",
    "cardPayWaiting": "Waiting for payment confirmation\u2026",
    "checkoutFailed": "Could not start checkout: {error}",
    "checkoutOpened": "Finish in the checkout window \u2014 Pro unlocks automatically.",
    "close": "Close",
    "copyLink": "Copy link",
    "linkCopied": "Copied",
    "locked": "\u201C{feature}\u201D is a Pro feature",
    "magicSignedIn": "\u2713 Email verified & signed in automatically",
    "noProOnAccount": "Pro is inactive",
    "openLoginLink": "Continue to checkout",
    "phoneCode": "Verification code (auto-verifies at 6 digits)",
    "phoneCodeInvalid": "The code is incorrect or expired. Check it and try again.",
    "phoneCodePlaceholder": "Enter 6-digit code",
    "phoneCodeSent": "Code sent (valid for 10 min). Auto-verifies once entered.",
    "phoneCodeSentMagic": "Email sent! To activate Pro, click the button in the email \u2014 this window unlocks automatically once paid (no code needed). Already Pro? Enter the 6-digit code.",
    "phoneInvalid": "Enter a valid email address.",
    "phoneNotPro": "Email confirmed \u2014 this account doesn't have Pro yet. Click the button in the email we just sent to activate Pro; this window unlocks automatically once paid, no code needed.",
    "phoneNumber": "Email address",
    "phonePlaceholder": "you@example.com",
    "phoneRateLimited": "Too many attempts. Try again in a moment.",
    "phoneSignIn": "Sign in with Email",
    "phoneSignInForPay": "Step 1: Verify email to bind your Pro license",
    "phoneSignInForPaySub": "Proceeds immediately to checkout (%PRICE%%PER%) once verified",
    "phoneSignInHint": "Syncs Pro across all devices",
    "phoneSignInSub": "New emails register automatically \u2014 no password needed",
    "phoneSignInSubMagic": "Click the link in the email to activate or sync Pro \u2014 no password needed",
    "phoneSignInUnavailable": "Email verification is temporarily unavailable. Try again shortly.",
    "phoneVerifyAndPay": "Verify & Continue (%PRICE%%PER%)",
    "phoneVerifySubmit": "Verify & Sign in",
    "proActive": "Pro member",
    "proActiveDetail": "Pro membership is active",
    "proBadge": "PRO",
    "proPerksTitle": "Pro Membership Perks",
    "proPriceTag": "%PRICE%%PER%",
    "proSubtitle": "%TRIAL_LEAD%Renews automatically until you cancel; after cancelling, access lasts to the end of the paid period",
    "proTitle": "%APP% Pro Membership",
    "proUnlocked": "%APP% Pro membership is active",
    "appleProUnlockedBindHint": "%APP% Pro is active \xB7 Click 'PRO' in the toolbar to link your email for %APP% plugins",
    "resendPhoneCode": "Resend in {seconds}s",
    "resendPhoneCodeNow": "Resend code",
    "sendPhoneCode": "Send code",
    "signIn": "Sign in",
    "signInAgainDetail": "Your sign-in expired. Sign in again to keep Pro in sync.",
    "signInFailed": "Could not sign in: {error}",
    "signInOpened": "Finish signing in \u2014 any existing Pro access will sync automatically.",
    "signInPageUnavailable": "The service can't be reached right now. Check your connection and try again.",
    "signInSecondary": "Already subscribed? Sign in",
    "cancelRenewal": "Cancel renewal",
    "cancelRenewalConfirm": "Click again to cancel (the paid period stays)",
    "cancelRenewalFailed": "Could not cancel right now, and nothing was changed. Please try again later.",
    "cancelRenewalNone": "This account has no subscription that is still renewing.",
    "cancelRenewalSignedOut": "Your sign-in has expired. Sign in again, then cancel.",
    "renewalCancelled": "Renewal cancelled: you will not be charged again",
    "proRefundWindow": "Lifetime access \xB7 Refundable until {date}",
    "refundOrder": "Request %REFUND_DAYS%-day refund",
    "refundOrderConfirm": "Confirm full refund",
    "refundOrderDone": "Full refund issued to your original payment method",
    "refundOrderProcessing": "Refund is processing to your original payment method",
    "refundOrderExpired": "The %REFUND_DAYS%-day refund window has expired.",
    "refundOrderAlreadyUsed": "This account has already used its one-time self-service refund for this product.",
    "refundOrderNone": "No refundable one-time purchase was found on this account.",
    "refundOrderSignedOut": "Your sign-in has expired. Sign in again, then request a refund.",
    "refundOrderFailed": "Could not issue a refund right now, and nothing was changed. Please try again later.",
    "signOut": "Sign out",
    "signOutFailed": "Could not sign out: {error}",
    "signedOut": "Signed out",
    "switchAccount": "Switch account",
    "trialBadge": "{days}d trial",
    "trialEnded": "Trial ended",
    "trialExpired": "Your %TRIAL_DAYS%-day trial has ended. Subscribe to Pro (%PRICE%%PER%, cancel any time) to continue, or sign in if you already subscribed.",
    "trialExpiredNoAccount": "Your %TRIAL_DAYS%-day trial has ended. Open %APP% in a client that supports account sign-in.",
    "trialExpiredNoPro": "Your %TRIAL_DAYS%-day trial has ended. Use the one-click purchase link in your verification email, or switch accounts.",
    "trialExpiredSignIn": "Your %TRIAL_DAYS%-day trial has ended. Get a code to receive the upgrade email: pay from that email and Pro unlocks here automatically, no code needed. If this email already has Pro, enter the code to sign in.",
    "trialExpiredSignedIn": "Your %TRIAL_DAYS%-day trial has ended. Subscribe to Pro (%PRICE%%PER%) or switch to an account that has it.",
    "trialPlan": "%TRIAL_DAYS%-day free trial",
    "trialUntil": "Free trial ends {date}",
    "usageRecapBoth": "\u{1F4CA} Your activity: {opens} opened \xB7 {edits} actions completed",
    "usageRecapEdits": "\u{1F4CA} Your activity: {edits} actions completed",
    "usageRecapOpens": "\u{1F4CA} Your activity: {opens} sessions opened",
    "wechatPayAccount": "Account: {account}",
    "wechatPayExpired": "Session expired",
    "wechatPayNote": "%PRICE%%PER% \xB7 %TRIAL_NOTE%Renews automatically \xB7 Cancel any time",
    "wechatPayProduct": "%APP% Pro \xB7 Membership",
    "wechatPayRefresh": "Refresh",
    "wechatPaySub": "Scan to confirm auto-renewal \xB7 Unlocks Pro automatically",
    "wechatPayTitle": "WeChat Pay",
    "wechatPayWaiting": "Waiting for confirmation \xB7 Valid until {time}",
    "wechatPayWaitingSimple": "Waiting for confirmation\u2026",
    "restoreApple": "Restore Purchases",
    "appleFreeBadge": "Unlock Pro",
    "appleFreePlan": "Free Download Preview",
    "appleBuyPro": "Buy Lifetime Pro with Apple ({price})",
    "applePaywallNote": "Free download includes starter preview \xB7 One-time purchase ({price}) unlocks full access. Billing & refund requests are handled by Apple App Store.",
    "appleSignInExisting": "Already own %APP% Pro? Sign in to sync",
    "appleBindAccountSub": "Link a Yunfan account to share %APP% Pro across your %APP% plugins",
    "appleBindAccountBtn": "Link Yunfan Account (Sync %APP% Pro)",
    "applePhoneNotPro": "Email verified \u2014 this account does not have %APP% Pro yet (Pro licenses are separate per product). Purchase above with Apple now to auto-link %APP% Pro to this email, or switch accounts.",
    "appleRestoreNone": "No previous %APP% Pro purchase was found on this Apple Account.",
    "appleIapUnavailable": "Unable to connect to the App Store. Please check your connection and App Store sign-in.",
    "applePerkUpdates": "Free lifetime upgrades \xB7 Official Apple App Store purchase protection",
    "feedbackMenu": "Send Feedback / Report Bug",
    "feedbackUnreadPill": "{count} new",
    "paywallQuotaGone": "You've used all {total} free uses. Get Pro to continue.",
    "paywallAssure": "Pay by card, no sign-up needed%REFUND_SUB%",
    "paywallMore": "See all {count} Pro features",
    "paywallLess": "Show less",
    "paywallFeedback": "Hit an issue or have a suggestion? Tell the developer \u203A",
    "feedbackTitle": "%APP% Feedback",
    "feedbackTabCompose": "Write",
    "feedbackTabMine": "My Feedback",
    "feedbackCatBug": "Bug",
    "feedbackCatFeature": "Feature",
    "feedbackCatBilling": "Billing",
    "feedbackCatUx": "UX",
    "feedbackPlaceholder": "Describe the issue or idea\u2026 Press Ctrl/Cmd + V to paste screenshots, or drag images here",
    "feedbackAddImage": "Add image (or paste screenshot, max 4)",
    "feedbackRemoveImage": "Remove image",
    "feedbackContactLabel": "Contact (optional)",
    "feedbackContactPlaceholder": "Optional email so we can notify you when fixed",
    "feedbackContactSignedIn": "Replies notify {account} and appear in My Feedback",
    "feedbackEnvNote": "Includes basic app version & OS info (never your code or documents)",
    "feedbackSubmit": "Send Feedback",
    "feedbackSubmitting": "Sending\u2026",
    "feedbackSubmitted": "Thanks! You'll be notified in My Feedback when we reply.",
    "feedbackEmptyError": "Please enter a message or paste at least one screenshot.",
    "feedbackImageTypeError": "Only PNG, JPEG, WebP, and GIF images are supported.",
    "feedbackImageLimitError": "You can attach at most 4 images.",
    "feedbackImageSizeError": "Image is too large (must be under 512 KB after compression).",
    "feedbackMineEmpty": "No feedback submitted yet",
    "feedbackMineLoading": "Loading feedback\u2026",
    "feedbackStatusOpen": "Open",
    "feedbackStatusClosed": "Resolved",
    "feedbackNewReply": "New reply",
    "feedbackBackToList": "\u2190 Back",
    "feedbackReplyPlaceholder": "Add details or reply (paste screenshots supported)\u2026",
    "feedbackReplySend": "Send Reply",
    "reviewBannerAsk": "Enjoying %APP% so far?",
    "reviewBannerGood": "\u{1F44D} Love it, rate 5\u2605",
    "reviewBannerFeedback": "\u{1F4AC} Share feedback",
    "bindEmailBtn": "Link email for cross-device sync",
    "bindEmailBadge": "Pro active \xB7 link email later",
    "bindEmailTitle": "Link email for cross-device sync",
    "bindEmailSub": "Link your email so you can restore Pro on other computers anytime",
    "bindEmailSubmit": "Verify & Link Email",
    "bindEmailUnlockedToast": "\u2713 %APP% Pro unlocked! Link an email anytime to sync across devices",
    "bindEmailPlanNote": " \xB7 Link an email for multi-device sync",
    "signOutUnboundConfirm": "Unlinked \xB7 Click again to sign out",
    "signOutUnboundWarn": "Link an email first, then sign out. You\u2019ll sign in with that email from now on.",
    "wechatTxToggle": "Paid via WeChat without email? Recover by transaction ID \u203A",
    "wechatTxToggleHide": "Hide WeChat transaction ID recovery",
    "wechatTxLabel": "WeChat Pay transaction ID (28-digit 42000... ID in your WeChat receipt)",
    "wechatTxPlaceholder": "Paste your WeChat Pay transaction ID (42000...)",
    "wechatTxInvalid": "Enter a valid WeChat Pay transaction ID from your WeChat receipt.",
    "wechatTxNotFound": "No paid order matched that WeChat transaction ID. Check the ID in your WeChat receipt.",
    "wechatTxAlreadyLinked": "That WeChat purchase is already linked to another email. Sign in with that email directly.",
    "wechatPayExistingSignIn": "Already purchased? Sign in or recover by receipt ID \u203A",
    "freeQuotaReadyBadge": "Free {remaining}/{total}",
    "freeQuotaBadge": "Free {remaining}/{total} left",
    "freeQuotaLastBadge": "Last free use",
    "freeQuotaEndedBadge": "Free uses ended",
    "freeQuotaPlan": "Free full access ({remaining}/{total} left)",
    "freeQuotaLastPlan": "Final free full-access session ({total}/{total})",
    "freeQuotaReadyDetail": "The starter demo is always free, plus {total} full-featured sessions on your own files.",
    "freeQuotaDetail": "Enjoy {total} full-featured sessions on your own files without sign-in (session {used}/{total}, {remaining} left).",
    "freeQuotaLastDetail": "Full features remain active for this session; opening your next file requires Pro.",
    "freeQuotaExpired": "You've used all {total} free full-featured sessions on your own files. Subscribe to Pro (%PRICE%%PER%%TRIAL_OFFER%) for unlimited access, or sign in if you already have Pro.",
    "freeQuotaExpiredSignedIn": "You've used all {total} free sessions on your own files. Subscribe to Pro (%PRICE%%PER%%TRIAL_OFFER%) or switch to an account that has it.",
    "freeQuotaExpiredSignIn": "You've used all {total} free sessions on your own files. Get a code to receive the upgrade email \u2014 Pro unlocks here automatically once completed, or enter the code if you already own Pro.",
    "freeQuotaExpiredNoPro": "You've used all {total} free sessions on your own files. Use the one-click link in your verification email, or switch accounts.",
    "freeQuotaExpiredNoAccount": "You've used all {total} free sessions on your own files. Open %APP% in a client that supports account sign-in."
  }
};
var USAGE_TEMPLATES = {
  zh: {
    trialBadge: "\u8BD5\u7528 \xB7 \u5269 {days} \u4E2A\u4F7F\u7528\u65E5",
    trialPlan: "\u514D\u8D39\u8BD5\u7528 \xB7 \u5171 %TRIAL_DAYS% \u4E2A\u4F7F\u7528\u65E5",
    trialUntil: "\u8FD8\u5269 {days} \u4E2A\u4F7F\u7528\u65E5\uFF08\u7528\u5230 %APP% \u7684\u90A3\u5929\u624D\u7B97\u4E00\u5929\uFF09"
  },
  en: {
    trialBadge: "Trial \xB7 {days}d of use left",
    trialPlan: "Free trial \xB7 %TRIAL_DAYS% days of use",
    trialUntil: "Days of use left: {days}. Only a day on which you use %APP% counts."
  }
};
var USAGE_ENDED = {
  zh: ["%TRIAL_DAYS% \u5929\u514D\u8D39\u8BD5\u7528\u5DF2\u7ED3\u675F\u3002", "%TRIAL_DAYS% \u4E2A\u4F7F\u7528\u65E5\u7684\u514D\u8D39\u8BD5\u7528\u5DF2\u7ED3\u675F\u3002"],
  en: ["Your %TRIAL_DAYS%-day trial has ended.", "Your free trial (%TRIAL_DAYS% days of use) has ended."]
};
var SUBSCRIPTION_TEMPLATES = {
  zh: {
    paywallAssure: "\u5FAE\u4FE1\u626B\u7801\u4ED8\u6B3E\uFF0C\u65E0\u9700\u6CE8\u518C \xB7 %TRIAL_LEAD%\u6BCF\u6708\u81EA\u52A8\u7EED\u8D39\uFF0C\u53EF\u968F\u65F6\u53D6\u6D88",
    proRenewsOn: "\u4E0B\u6B21\u7EED\u8D39\uFF1A{date}",
    proEndsOn: "\u5DF2\u53D6\u6D88\u81EA\u52A8\u7EED\u8D39\uFF0C\u53EF\u7528\u5230 {date}",
    proTrialChargesOn: "\u514D\u8D39\u8BD5\u7528\u4E2D \xB7 {date} \u8D77\u81EA\u52A8\u6263\u8D39",
    proTrialEndsOn: "\u5DF2\u53D6\u6D88\u81EA\u52A8\u7EED\u8D39\uFF0C\u8BD5\u7528\u53EF\u7528\u5230 {date}"
  },
  en: {
    paywallAssure: "Pay by card, no sign-up needed. %TRIAL_LEAD%Renews automatically until you cancel",
    proRenewsOn: "Renews on {date}",
    proEndsOn: "Renewal cancelled \xB7 access until {date}",
    proTrialChargesOn: "Free trial \xB7 first charge on {date}",
    proTrialEndsOn: "Renewal cancelled \xB7 trial lasts until {date}"
  }
};
var NO_LOCAL_TRIAL_TEMPLATES = {
  zh: {
    trialEnded: "\u672A\u5F00\u901A Pro",
    trialExpired: "\u8FD9\u662F Pro \u529F\u80FD\u3002\u5F00\u901A Pro\uFF08%PRICE%%PER%%TRIAL_OFFER%\uFF0C\u81EA\u52A8\u7EED\u8D39\uFF0C\u53EF\u968F\u65F6\u53D6\u6D88\uFF09\u5373\u53EF\u4F7F\u7528\uFF1B\u82E5\u5DF2\u5F00\u901A\u8BF7\u76F4\u63A5\u767B\u5F55\u3002",
    trialExpiredNoAccount: "\u8FD9\u662F Pro \u529F\u80FD\u3002\u8BF7\u5728\u652F\u6301\u8D26\u53F7\u767B\u5F55\u7684\u5BA2\u6237\u7AEF\u4E2D\u540C\u6B65 Pro \u6743\u76CA\u3002",
    trialExpiredNoPro: "\u8FD9\u662F Pro \u529F\u80FD\u3002\u8BF7\u67E5\u770B\u9A8C\u8BC1\u90AE\u4EF6\u4E2D\u7684\u4E13\u5C5E\u5F00\u901A\u94FE\u63A5\uFF0C\u6216\u5207\u6362\u5230\u5DF2\u5F00\u901A Pro \u7684\u90AE\u7BB1\u3002",
    trialExpiredSignIn: "\u8FD9\u662F Pro \u529F\u80FD\u3002\u83B7\u53D6\u9A8C\u8BC1\u7801\u540E\u4F1A\u6536\u5230\u5F00\u901A\u90AE\u4EF6\uFF1A\u5728\u90AE\u4EF6\u91CC\u5B8C\u6210\u5F00\u901A\uFF0C\u8FD9\u91CC\u4F1A\u81EA\u52A8\u89E3\u9501 Pro\uFF0C\u65E0\u9700\u8F93\u5165\u9A8C\u8BC1\u7801\uFF1B\u5DF2\u5F00\u901A Pro \u7684\u90AE\u7BB1\u8F93\u5165\u9A8C\u8BC1\u7801\u5373\u53EF\u767B\u5F55\u3002",
    trialExpiredSignedIn: "\u5F53\u524D\u8D26\u53F7\u5C1A\u672A\u5F00\u901A Pro\u3002\u53EF\u7ACB\u5373\u5F00\u901A\uFF08%PRICE%%PER%%TRIAL_OFFER%\uFF09\u6216\u5207\u6362\u5230\u5DF2\u5F00\u901A\u7684\u8D26\u53F7\u3002"
  },
  en: {
    trialEnded: "Free plan",
    trialExpired: "This is a Pro feature. Subscribe to Pro (%PRICE%%PER%%TRIAL_OFFER%, cancel any time) to use it, or sign in if you already subscribed.",
    trialExpiredNoAccount: "This is a Pro feature. Open %APP% in a client that supports account sign-in.",
    trialExpiredNoPro: "This is a Pro feature. Use the one-click link in your verification email, or switch accounts.",
    trialExpiredSignIn: "This is a Pro feature. Get a code to receive the upgrade email: subscribe from that email and Pro unlocks here automatically, no code needed. If this email already has Pro, enter the code to sign in.",
    trialExpiredSignedIn: "This account has no Pro yet. Subscribe (%PRICE%%PER%%TRIAL_OFFER%) or switch to an account that has it."
  }
};
var LIFETIME_TEMPLATES = {
  zh: {
    paywallAssure: "\u5FAE\u4FE1\u626B\u7801\u4ED8\u6B3E\uFF0C\u65E0\u9700\u6CE8\u518C%REFUND_SUB%",
    accountSignedOutSub: "\u7EC8\u8EAB\u4E70\u65AD \xB7 \u5168\u5E73\u53F0\u4E00\u8D26\u901A\u7528",
    buyPro: "\u5F00\u901A Pro\uFF08%PRICE% \u7EC8\u8EAB\u4E70\u65AD%REFUND_TAG%\uFF09",
    phoneSignInForPaySub: "\u9A8C\u8BC1\u901A\u8FC7\u540E\u7ACB\u5373\u663E\u793A\u5FAE\u4FE1\u652F\u4ED8\u4E8C\u7EF4\u7801",
    phoneVerifyAndPay: "\u9A8C\u8BC1\u5E76\u7EE7\u7EED\uFF08%PRICE%\uFF09",
    proPriceTag: "%PRICE% \xB7 \u7EC8\u8EAB",
    proSubtitle: "\u4E00\u6B21\u4E70\u65AD\u6C38\u4E45\u6709\u6548\uFF0C\u65E0\u81EA\u52A8\u7EED\u8D39%REFUND_SUB%",
    trialExpired: "%TRIAL_DAYS% \u5929\u514D\u8D39\u8BD5\u7528\u5DF2\u7ED3\u675F\u3002\u5F00\u901A Pro\uFF08%PRICE% \u7EC8\u8EAB\u4E70\u65AD%REFUND_TAG%\uFF09\u5373\u53EF\u6C38\u4E45\u4F7F\u7528\uFF1B\u82E5\u5DF2\u5F00\u901A\u8BF7\u76F4\u63A5\u767B\u5F55\u3002",
    trialExpiredSignedIn: "%TRIAL_DAYS% \u5929\u514D\u8D39\u8BD5\u7528\u5DF2\u7ED3\u675F\u3002\u5F00\u901A Pro\uFF08%PRICE% \u7EC8\u8EAB\u4E70\u65AD%REFUND_TAG%\uFF09\u6216\u5207\u6362\u5230\u5DF2\u5F00\u901A\u7684\u8D26\u53F7\u3002",
    freeQuotaExpired: "{total} \u6B21\u81EA\u6709\u6587\u6863\u514D\u8D39\u5B8C\u6574\u4F53\u9A8C\u5DF2\u7528\u5B8C\u3002\u70B9\u51FB\u4E0B\u65B9\u6309\u94AE\u5FAE\u4FE1\u626B\u7801\uFF08%PRICE% \u7EC8\u8EAB\u4E70\u65AD%REFUND_TAG%\uFF09\u5373\u523B\u6C38\u4E45\u89E3\u9501\u65E0\u9650\u4F7F\u7528\uFF1B\u82E5\u5DF2\u8D2D\u4E70\u8BF7\u767B\u5F55\u6062\u590D\u3002",
    freeQuotaExpiredSignedIn: "{total} \u6B21\u81EA\u6709\u6587\u6863\u514D\u8D39\u5B8C\u6574\u4F53\u9A8C\u5DF2\u7528\u5B8C\u3002\u53EF\u7ACB\u5373\u5F00\u901A\uFF08%PRICE% \u7EC8\u8EAB\u4E70\u65AD%REFUND_TAG%\uFF09\u6216\u5207\u6362\u5230\u5DF2\u8D2D\u4E70\u7684\u8D26\u53F7\u3002",
    bindEmailSub: "\u9A8C\u8BC1\u540E\uFF0C\u5F53\u524D\u5FAE\u4FE1\u5DF2\u8D2D\u7684 Pro \u7EC8\u8EAB\u6743\u76CA\u5C06\u6C38\u4E45\u5173\u8054\u81F3\u8BE5\u90AE\u7BB1\uFF0C\u6362\u7535\u8111\u6216\u591A\u7AEF\u53EF\u4E00\u952E\u6062\u590D",
    bindEmailUnlockedToast: "\u2713 %APP% Pro \u5DF2\u6C38\u4E45\u89E3\u9501\uFF01\u5EFA\u8BAE\u987A\u624B\u7ED1\u5B9A\u90AE\u7BB1\u4EE5\u4FBF\u591A\u53F0\u7535\u8111\u540C\u6B65",
    wechatPayNote: "%PRICE% \u7EC8\u8EAB\u4E70\u65AD \xB7 %REFUND_NOTE%",
    wechatPayProduct: "%APP% Pro \u7EC8\u8EAB\u4F1A\u5458",
    wechatPaySub: "\u5FAE\u4FE1\u626B\u4E00\u626B\u652F\u4ED8 \xB7 \u4ED8\u6B3E\u540E\u5373\u523B\u6C38\u4E45\u89E3\u9501"
  },
  en: {
    paywallAssure: "Pay by card, no sign-up needed%REFUND_SUB%",
    accountSignedOutSub: "Lifetime access \xB7 Synced across all platforms",
    buyPro: "Unlock Pro (%PRICE% \xB7 Lifetime%REFUND_TAG%)",
    cardPaySub: "%PRICE% \xB7 Lifetime \xB7 Unlocks Pro in this panel automatically",
    phoneSignInForPaySub: "Proceeds immediately to checkout (%PRICE%) once verified",
    phoneVerifyAndPay: "Verify & Continue (%PRICE%)",
    proPriceTag: "%PRICE% \xB7 Lifetime",
    proSubtitle: "One-time purchase \xB7 Lifetime access \xB7 No subscription%REFUND_SUB%",
    signInSecondary: "Already purchased? Sign in",
    trialExpired: "Your %TRIAL_DAYS%-day trial has ended. Unlock Pro (%PRICE% one-time%REFUND_TAG%) to continue, or sign in if you already purchased.",
    trialExpiredSignedIn: "Your %TRIAL_DAYS%-day trial has ended. Unlock Pro (%PRICE% one-time%REFUND_TAG%) or switch to an account that has it.",
    freeQuotaExpired: "You've used all {total} free full-featured sessions on your own files. Unlock Pro (%PRICE% one-time%REFUND_TAG%) for unlimited lifetime access, or sign in if you already purchased.",
    freeQuotaExpiredSignedIn: "You've used all {total} free sessions on your own files. Unlock Pro (%PRICE% one-time%REFUND_TAG%) or switch to an account that has it.",
    wechatPayNote: "%PRICE% one-time \xB7 %REFUND_NOTE%",
    wechatPayProduct: "%APP% Pro \xB7 Lifetime"
  }
};
var LIFETIME_NO_LOCAL_TRIAL_TEMPLATES = {
  zh: {
    trialEnded: "\u672A\u5F00\u901A Pro",
    trialExpired: "\u8FD9\u662F Pro \u529F\u80FD\u3002\u5F00\u901A Pro\uFF08%PRICE% \u7EC8\u8EAB\u4E70\u65AD%REFUND_TAG%\uFF09\u5373\u53EF\u6C38\u4E45\u4F7F\u7528\uFF1B\u82E5\u5DF2\u5F00\u901A\u8BF7\u76F4\u63A5\u767B\u5F55\u3002",
    trialExpiredNoAccount: "\u8FD9\u662F Pro \u529F\u80FD\u3002\u8BF7\u5728\u652F\u6301\u8D26\u53F7\u767B\u5F55\u7684\u5BA2\u6237\u7AEF\u4E2D\u540C\u6B65 Pro \u6743\u76CA\u3002",
    trialExpiredNoPro: "\u8FD9\u662F Pro \u529F\u80FD\u3002\u8BF7\u67E5\u770B\u9A8C\u8BC1\u90AE\u4EF6\u4E2D\u7684\u4E13\u5C5E\u5F00\u901A\u94FE\u63A5\uFF0C\u6216\u5207\u6362\u5230\u5DF2\u5F00\u901A Pro \u7684\u90AE\u7BB1\u3002",
    trialExpiredSignIn: "\u8FD9\u662F Pro \u529F\u80FD\u3002\u83B7\u53D6\u9A8C\u8BC1\u7801\u540E\u4F1A\u6536\u5230\u5F00\u901A\u90AE\u4EF6\uFF1A\u5728\u90AE\u4EF6\u91CC\u5B8C\u6210\u5F00\u901A\uFF0C\u8FD9\u91CC\u4F1A\u81EA\u52A8\u89E3\u9501 Pro\uFF0C\u65E0\u9700\u8F93\u5165\u9A8C\u8BC1\u7801\uFF1B\u5DF2\u5F00\u901A Pro \u7684\u90AE\u7BB1\u8F93\u5165\u9A8C\u8BC1\u7801\u5373\u53EF\u767B\u5F55\u3002",
    trialExpiredSignedIn: "\u5F53\u524D\u8D26\u53F7\u5C1A\u672A\u5F00\u901A Pro\u3002\u53EF\u7ACB\u5373\u5F00\u901A\uFF08%PRICE% \u7EC8\u8EAB\u4E70\u65AD%REFUND_TAG%\uFF09\u6216\u5207\u6362\u5230\u5DF2\u5F00\u901A\u7684\u8D26\u53F7\u3002"
  },
  en: {
    trialEnded: "Free plan",
    trialExpired: "This is a Pro feature. Unlock Pro (%PRICE% one-time%REFUND_TAG%) to use it, or sign in if you already purchased.",
    trialExpiredNoAccount: "This is a Pro feature. Open %APP% in a client that supports account sign-in.",
    trialExpiredNoPro: "This is a Pro feature. Use the one-click link in your verification email, or switch accounts.",
    trialExpiredSignIn: "This is a Pro feature. Get a code to receive the upgrade email: pay from that email and Pro unlocks here automatically, no code needed. If this email already has Pro, enter the code to sign in.",
    trialExpiredSignedIn: "This account has no Pro yet. Unlock Pro (%PRICE% one-time%REFUND_TAG%) or switch to an account that has it."
  }
};
var PASS_WORDING_ZH = [
  ["%PRICE% \u7EC8\u8EAB\u4E70\u65AD", "%PRICE% / \u5E74"],
  ["\u5373\u53EF\u6C38\u4E45\u4F7F\u7528", "\u5373\u53EF\u4F7F\u7528"],
  ["\u5373\u523B\u6C38\u4E45\u89E3\u9501\u65E0\u9650\u4F7F\u7528", "\u5373\u523B\u89E3\u9501\u4E00\u5E74"],
  ["\u5373\u523B\u6C38\u4E45\u89E3\u9501", "\u5373\u523B\u89E3\u9501\u4E00\u5E74"]
];
var PASS_TEMPLATES = {
  zh: {
    paywallAssure: "\u5FAE\u4FE1\u626B\u7801\u4ED8\u6B3E\uFF0C\u65E0\u9700\u6CE8\u518C \xB7 \u5230\u671F\u4E0D\u81EA\u52A8\u7EED\u8D39%REFUND_SUB%",
    accountSignedOutSub: "\u4E00\u6B21\u4ED8\u6B3E\u7528\u4E00\u5E74 \xB7 \u5168\u5E73\u53F0\u4E00\u8D26\u901A\u7528",
    phoneVerifyAndPay: "\u9A8C\u8BC1\u5E76\u7EE7\u7EED\uFF08%PRICE% / \u5E74\uFF09",
    proPriceTag: "%PRICE% / \u5E74",
    proSubtitle: "\u4E00\u6B21\u4ED8\u6B3E\u7528\u4E00\u5E74\uFF0C\u5230\u671F\u4E0D\u81EA\u52A8\u7EED\u8D39%REFUND_SUB%",
    proEndsOn: "\u6709\u6548\u671F\u81F3 {date} \xB7 \u5230\u671F\u4E0D\u81EA\u52A8\u7EED\u8D39",
    bindEmailSub: "\u9A8C\u8BC1\u540E\uFF0C\u5F53\u524D\u5DF2\u5F00\u901A\u7684 Pro \u5C06\u5173\u8054\u81F3\u8BE5\u90AE\u7BB1\uFF0C\u6362\u7535\u8111\u6216\u591A\u7AEF\u53EF\u4E00\u952E\u6062\u590D",
    bindEmailUnlockedToast: "\u2713 %APP% Pro \u5DF2\u89E3\u9501\uFF01\u5EFA\u8BAE\u987A\u624B\u7ED1\u5B9A\u90AE\u7BB1\u4EE5\u4FBF\u591A\u53F0\u7535\u8111\u540C\u6B65",
    wechatPayNote: "%PRICE% \u4E00\u5E74 \xB7 \u5230\u671F\u4E0D\u81EA\u52A8\u7EED\u8D39%REFUND_SUB%",
    wechatPayProduct: "%APP% Pro \u4E00\u5E74",
    refundOrderNone: "\u5F53\u524D\u8D26\u53F7\u6CA1\u6709\u53EF\u81EA\u52A9\u9000\u6B3E\u7684\u5FAE\u4FE1\u8BA2\u5355\u3002"
  },
  en: {
    proEndsOn: "Access until {date} \xB7 does not renew"
  }
};
var FREE_USES_TEMPLATES = {
  zh: {
    freeQuotaBadge: "\u514D\u8D39\u5269\u4F59 {remaining}/{total} \u6B21",
    freeQuotaLastBadge: "\u514D\u8D39\u6B21\u6570\u5DF2\u7528\u5B8C",
    freeQuotaEndedBadge: "\u514D\u8D39\u6B21\u6570\u5DF2\u7528\u5B8C",
    freeQuotaPlan: "\u514D\u767B\u5F55\u514D\u8D39\u4F7F\u7528\uFF08\u5269\u4F59 {remaining}/{total} \u6B21\uFF09",
    freeQuotaLastPlan: "{total} \u6B21\u514D\u8D39\u4F7F\u7528\u5DF2\u5168\u90E8\u5F00\u59CB",
    freeQuotaReadyDetail: "\u5185\u7F6E\u793A\u4F8B\u4E0D\u8BA1\u6B21\uFF1B\u5904\u7406\u4F60\u81EA\u5DF1\u7684\u5185\u5BB9\u53EF\u514D\u8D39\u4F7F\u7528 {total} \u6B21\uFF0C\u65E0\u9700\u767B\u5F55\u3002",
    freeQuotaDetail: "\u5904\u7406\u4F60\u81EA\u5DF1\u7684\u5185\u5BB9\u53EF\u514D\u8D39\u4F7F\u7528 {total} \u6B21\uFF0C\u65E0\u9700\u767B\u5F55\uFF0C\u8FD8\u5269 {remaining} \u6B21\u3002\u5185\u7F6E\u793A\u4F8B\u4E0D\u8BA1\u6B21\u3002",
    freeQuotaLastDetail: "{total} \u6B21\u514D\u8D39\u4F7F\u7528\u5DF2\u5168\u90E8\u5F00\u59CB\u3002\u6B63\u5728\u5904\u7406\u7684\u5185\u5BB9\u53EF\u4EE5\u7EE7\u7EED\u505A\u5B8C\u5E76\u5BFC\u51FA\uFF0C\u5904\u7406\u65B0\u5185\u5BB9\u9700\u8981\u5F00\u901A Pro\u3002",
    freeQuotaExpired: "{total} \u6B21\u514D\u8D39\u4F7F\u7528\u5DF2\u7528\u5B8C\u3002\u5F00\u901A Pro\uFF08%PRICE%%PER%%TRIAL_OFFER%\uFF09\u540E\u53EF\u7EE7\u7EED\u4F7F\u7528\uFF1B\u5DF2\u5F00\u901A\u8BF7\u76F4\u63A5\u767B\u5F55\u3002",
    freeQuotaExpiredSignedIn: "{total} \u6B21\u514D\u8D39\u4F7F\u7528\u5DF2\u7528\u5B8C\u3002\u53EF\u5F00\u901A Pro\uFF08%PRICE%%PER%%TRIAL_OFFER%\uFF09\uFF0C\u6216\u5207\u6362\u5230\u5DF2\u5F00\u901A\u7684\u8D26\u53F7\u3002",
    freeQuotaExpiredSignIn: "{total} \u6B21\u514D\u8D39\u4F7F\u7528\u5DF2\u7528\u5B8C\u3002\u5DF2\u5F00\u901A Pro \u7684\u90AE\u7BB1\uFF0C\u8F93\u5165\u9A8C\u8BC1\u7801\u767B\u5F55\u540E\u5373\u53EF\u7EE7\u7EED\u4F7F\u7528\u3002",
    freeQuotaExpiredNoPro: "{total} \u6B21\u514D\u8D39\u4F7F\u7528\u5DF2\u7528\u5B8C\uFF0C\u5F53\u524D\u8D26\u53F7\u6CA1\u6709 Pro\u3002\u8BF7\u5207\u6362\u5230\u5DF2\u5F00\u901A Pro \u7684\u8D26\u53F7\u3002",
    freeQuotaExpiredNoAccount: "{total} \u6B21\u514D\u8D39\u4F7F\u7528\u5DF2\u7528\u5B8C\u3002\u8BF7\u5728\u652F\u6301\u8D26\u53F7\u767B\u5F55\u7684\u5BA2\u6237\u7AEF\u4E2D\u540C\u6B65 Pro \u6743\u76CA\u3002"
  },
  en: {
    freeQuotaBadge: "Free: {remaining}/{total} left",
    freeQuotaLastBadge: "Free uses used up",
    freeQuotaPlan: "Free uses ({remaining}/{total} left)",
    freeQuotaLastPlan: "All {total} free uses started",
    freeQuotaReadyDetail: "The built-in example is always free. Use it on your own content {total} times, no sign-in needed.",
    freeQuotaDetail: "{total} free uses on your own content, no sign-in needed; {remaining} left. The built-in example does not count.",
    freeQuotaLastDetail: "All {total} free uses have started. You can finish and export what you are working on; new content needs Pro.",
    freeQuotaExpired: "You've used all {total} free uses. Get Pro (%PRICE%%PER%%TRIAL_OFFER%) to continue, or sign in if you already have it.",
    freeQuotaExpiredSignedIn: "You've used all {total} free uses. Get Pro (%PRICE%%PER%%TRIAL_OFFER%) or switch to an account that has it.",
    freeQuotaExpiredSignIn: "You've used all {total} free uses. If your email already has Pro, enter the code to sign in and continue.",
    freeQuotaExpiredNoPro: "You've used all {total} free uses and this account has no Pro. Switch to an account that has it.",
    freeQuotaExpiredNoAccount: "You've used all {total} free uses. Open %APP% in a client that supports account sign-in."
  }
};
var FREE_USES_LIFETIME_TEMPLATES = {
  zh: {
    freeQuotaExpired: "{total} \u6B21\u514D\u8D39\u4F7F\u7528\u5DF2\u7528\u5B8C\u3002\u5FAE\u4FE1\u626B\u7801\u5F00\u901A Pro\uFF08%PRICE% \u7EC8\u8EAB\u4E70\u65AD%REFUND_TAG%\uFF09\u540E\u7ACB\u5373\u53EF\u7528\uFF0C\u65E0\u9700\u5148\u767B\u5F55\uFF1B\u5DF2\u8D2D\u4E70\u8BF7\u767B\u5F55\u3002",
    freeQuotaExpiredSignedIn: "{total} \u6B21\u514D\u8D39\u4F7F\u7528\u5DF2\u7528\u5B8C\u3002\u53EF\u5F00\u901A Pro\uFF08%PRICE% \u7EC8\u8EAB\u4E70\u65AD%REFUND_TAG%\uFF09\uFF0C\u6216\u5207\u6362\u5230\u5DF2\u8D2D\u4E70\u7684\u8D26\u53F7\u3002"
  },
  en: {
    freeQuotaExpired: "You've used all {total} free uses. Get Pro (%PRICE% one-time%REFUND_TAG%) to continue, or sign in if you already purchased.",
    freeQuotaExpiredSignedIn: "You've used all {total} free uses. Get Pro (%PRICE% one-time%REFUND_TAG%) or switch to an account that has it."
  }
};
var stringMeta = /* @__PURE__ */ new WeakMap();
function accountStrings(facts, overrides = {}) {
  const cardPeriod = facts.cardBillingPeriod ?? (facts.billingPeriod ? "year" : "once");
  const subTrial = facts.subscriptionTrialDays ?? 7;
  const refundDays = facts.refundDays ?? 0;
  const table = (locale, price) => {
    const zh = locale === "zh";
    const isSub = zh ? facts.billingPeriod === "month" : cardPeriod !== "once";
    const texts = { ...TEMPLATES[locale], ...SUBSCRIPTION_TEMPLATES[locale] };
    if (!isSub)
      Object.assign(texts, LIFETIME_TEMPLATES[locale]);
    if (facts.trialKind === "usage") {
      const [calendar, usage] = USAGE_ENDED[locale];
      for (const key of Object.keys(texts)) {
        if (texts[key].startsWith(calendar))
          texts[key] = usage + texts[key].slice(calendar.length);
      }
      Object.assign(texts, USAGE_TEMPLATES[locale]);
    }
    if (facts.trialDays === 0) {
      Object.assign(texts, isSub ? NO_LOCAL_TRIAL_TEMPLATES[locale] : LIFETIME_NO_LOCAL_TRIAL_TEMPLATES[locale]);
    }
    if (facts.freeUses)
      Object.assign(texts, FREE_USES_TEMPLATES[locale], !isSub && FREE_USES_LIFETIME_TEMPLATES[locale]);
    if (facts.passPeriod === "year") {
      if (zh) {
        for (const key of Object.keys(texts))
          for (const [lifetime, year] of PASS_WORDING_ZH)
            texts[key] = texts[key].replaceAll(lifetime, year);
      }
      Object.assign(texts, PASS_TEMPLATES[locale]);
    }
    if (/^notehandoff$/i.test(facts.appName.trim()))
      texts.buyBundle = "";
    Object.assign(texts, overrides[locale]);
    const per = zh ? isSub ? " / \u6708" : "" : !isSub ? "" : cardPeriod === "year" ? " / year" : " / month";
    const offer = isSub && subTrial > 0 ? zh ? `\uFF0C\u65B0\u7528\u6237\u514D\u8D39\u8BD5\u7528 ${subTrial} \u5929` : `, ${subTrial}-day free trial for new subscribers` : "";
    const lead = isSub && subTrial > 0 ? zh ? `\u65B0\u7528\u6237\u514D\u8D39\u8BD5\u7528 ${subTrial} \u5929\uFF1B\u4E4B\u540E` : `${subTrial}-day free trial for new subscribers. ` : "";
    const note = isSub && subTrial > 0 ? zh ? `\u65B0\u7528\u6237\u514D\u8D39\u8BD5\u7528 ${subTrial} \u5929 \xB7 ` : `${subTrial}-day free trial \xB7 ` : "";
    const refundTag = refundDays > 0 ? zh ? ` \xB7 ${refundDays} \u5929\u65E0\u7406\u7531\u9000\u6B3E` : ` \xB7 ${refundDays}-day refund` : "";
    const refundSub = refundDays > 0 ? zh ? ` \xB7 \u8D2D\u540E ${refundDays} \u5929\u5185\u65E0\u7406\u7531\u5168\u989D\u9000\u6B3E` : ` \xB7 ${refundDays}-day money-back guarantee` : "";
    const refundNote = refundDays > 0 ? zh ? `\u8D2D\u540E ${refundDays} \u5929\u5185\u53EF\u4E00\u952E\u5168\u989D\u9000\u6B3E` : `${refundDays}-day money-back guarantee` : zh ? "\u6C38\u4E45\u6709\u6548 \xB7 \u65E0\u81EA\u52A8\u7EED\u8D39" : "Lifetime access \xB7 No renewal";
    const effectiveRefundDays = String(refundDays > 0 ? refundDays : 7);
    return Object.fromEntries(Object.entries(texts).map(([key, text]) => [
      key,
      text.replaceAll("%APP%", facts.appName).replaceAll("%PRICE%", price).replaceAll("%TRIAL_DAYS%", String(facts.trialDays)).replaceAll("%PER%", per).replaceAll("%TRIAL_OFFER%", offer).replaceAll("%TRIAL_LEAD%", lead).replaceAll("%TRIAL_NOTE%", note).replaceAll("%REFUND_DAYS%", effectiveRefundDays).replaceAll("%REFUND_TAG%", refundTag).replaceAll("%REFUND_SUB%", refundSub).replaceAll("%REFUND_NOTE%", refundNote)
    ]));
  };
  const out = { zh: table("zh", facts.priceZh), en: table("en", facts.priceEn) };
  stringMeta.set(out, { facts, overrides });
  return out;
}
function applyLivePricingToStrings(target, pricing, fallbackFacts, fallbackOverrides) {
  const meta = stringMeta.get(target);
  const baseFacts = meta?.facts ?? fallbackFacts;
  if (!baseFacts)
    return false;
  const baseOverrides = meta?.overrides ?? fallbackOverrides ?? {};
  const nextFacts = {
    ...baseFacts,
    priceZh: pricing.priceZh || baseFacts.priceZh,
    priceEn: pricing.priceEn ?? baseFacts.priceEn,
    billingPeriod: pricing.billingPeriod,
    passPeriod: pricing.passPeriod,
    cardBillingPeriod: pricing.cardBillingPeriod ?? (pricing.billingPeriod ? "year" : "once"),
    subscriptionTrialDays: pricing.trialDays ?? 0,
    refundDays: pricing.refundDays ?? 0
  };
  const nextOverrides = {
    ...baseOverrides.zh || pricing.copy?.zh ? { zh: { ...baseOverrides.zh, ...pricing.copy?.zh } } : {},
    ...baseOverrides.en || pricing.copy?.en ? { en: { ...baseOverrides.en, ...pricing.copy?.en } } : {}
  };
  const rebuilt = accountStrings(nextFacts, nextOverrides);
  Object.assign(target.zh, rebuilt.zh);
  Object.assign(target.en, rebuilt.en);
  stringMeta.set(target, { facts: baseFacts, overrides: baseOverrides });
  return true;
}
function defaultProductUrl(source) {
  const appName = typeof source === "string" ? source : stringMeta.get(source)?.facts.appName;
  if (!appName)
    return void 0;
  const normalized = appName.trim().toLowerCase();
  const matched = YUNFAN_PRODUCTS.find((p) => p.name.toLowerCase() === normalized || p.id === normalized);
  if (!matched || matched.id === "planvas" || matched.id === "bothpage")
    return void 0;
  return {
    zh: `https://www.zhiyuanv.com/${matched.id}.html`,
    en: `https://www.zhiyuanv.com/${matched.id}.html?lang=en`
  };
}

// ../../packages/kit-web/dist/promo.js
var LABELS = {
  zh: { sponsored: "\u63A8\u5E7F", cta: "\u4E86\u89E3\u4E00\u4E0B", close: "\u5173\u95ED", more: "\u66F4\u591A", dismissApp: "\u4E0D\u518D\u63A8\u8350\u8FD9\u4E2A\u4EA7\u54C1" },
  en: { sponsored: "Promoted", cta: "Take a look", close: "Close", more: "More", dismissApp: "Don't recommend this product" }
};
var pageLocale = () => /^zh/i.test(document.documentElement.lang || navigator.language || "") ? "zh" : "en";
function promoLabels(locale = pageLocale()) {
  return { ...LABELS[locale] };
}
function promoAnswer(raw) {
  if (!raw || typeof raw !== "object")
    return {};
  const { item, retryInMs } = raw;
  const wait = typeof retryInMs === "number" && Number.isFinite(retryInMs) && retryInMs > 0 ? Math.min(retryInMs, 12e4) : void 0;
  return { ...item && typeof item === "object" && { item }, ...wait && { retryInMs: wait } };
}
var dismissAppLabel = () => LABELS[pageLocale()].dismissApp;
function el(tag, className, text) {
  const node = document.createElement(tag);
  node.className = className;
  if (text !== void 0)
    node.textContent = text;
  return node;
}
function promoTemplate(item, form) {
  if (form === "inline")
    return "row";
  const wanted = item.template ?? (item.image ? "banner" : "card");
  return wanted === "banner" && !item.image ? "card" : wanted === "row" ? "card" : wanted;
}
function showPromo(parent, view) {
  const { item, labels } = view;
  const template = promoTemplate(item, view.form);
  const root = el("aside", `yf-promo yf-promo-${view.form} yf-promo-${template}`);
  root.setAttribute("role", "complementary");
  root.setAttribute("aria-label", labels.sponsored);
  let gone = false;
  let menuOpen = false;
  const remove = () => {
    if (gone)
      return;
    gone = true;
    document.removeEventListener("pointerdown", outside, true);
    root.remove();
  };
  if (template === "banner" && item.image) {
    const media = el("div", "yf-promo-media");
    if (item.imageRatio && /^[1-9]\d?:[1-9]\d?$/.test(item.imageRatio))
      media.style.setProperty("--yf-promo-ratio", item.imageRatio.replace(":", " / "));
    const img = el("img", "yf-promo-image");
    img.alt = "";
    img.src = item.image;
    img.addEventListener("error", () => media.remove());
    media.append(img);
    root.append(media);
  }
  const body = el("div", "yf-promo-body");
  const head = el("div", "yf-promo-head");
  const title = el("strong", "yf-promo-title", item.title);
  const text = el("p", "yf-promo-text", item.body);
  title.title = item.title;
  text.title = item.body;
  head.append(el("span", "yf-promo-tag", labels.sponsored), title);
  body.append(head, text);
  const actions = el("div", "yf-promo-actions");
  const go = el("button", "yf-promo-cta", item.cta || labels.cta);
  go.type = "button";
  go.addEventListener("click", () => {
    view.onEvent("clicked");
    view.open(attributedUrl(item));
    remove();
  });
  const more = el("button", "yf-promo-more", "\u22EF");
  more.type = "button";
  more.title = labels.more ?? "More";
  more.setAttribute("aria-label", labels.more ?? "More");
  more.setAttribute("aria-haspopup", "menu");
  more.setAttribute("aria-expanded", "false");
  const menu = el("div", "yf-promo-menu");
  menu.setAttribute("role", "menu");
  menu.hidden = true;
  const entry = (label, choose) => {
    const button = el("button", "yf-promo-menu-item", label);
    button.type = "button";
    button.setAttribute("role", "menuitem");
    button.addEventListener("click", () => {
      choose();
      remove();
    });
    menu.append(button);
  };
  entry(labels.dismissApp || dismissAppLabel(), () => {
    view.onEvent("dismissed_app");
    view.onNever?.("app");
  });
  const setMenu = (open, focus = false) => {
    menuOpen = open;
    menu.hidden = !open;
    more.setAttribute("aria-expanded", String(open));
    if (open) {
      const room = actions.clientWidth - menu.offsetWidth;
      menu.style.left = `${Math.max(0, Math.min(more.offsetLeft, room))}px`;
    }
    if (open)
      menu.querySelector("button")?.focus();
    else if (focus)
      more.focus();
  };
  more.addEventListener("click", () => setMenu(!menuOpen));
  menu.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      event.stopPropagation();
      setMenu(false, true);
    }
  });
  function outside(event) {
    if (menuOpen && event.target instanceof Node && !menu.contains(event.target) && event.target !== more)
      setMenu(false);
  }
  document.addEventListener("pointerdown", outside, true);
  actions.append(go, more, menu);
  body.append(actions);
  const close = el("button", "yf-promo-close", "\xD7");
  close.type = "button";
  close.title = labels.close;
  close.setAttribute("aria-label", labels.close);
  close.addEventListener("click", () => {
    view.onEvent("dismissed");
    remove();
  });
  root.append(body, close);
  parent.append(root);
  view.onEvent("shown");
  return remove;
}

// ../../packages/kit-web/dist/account-host.js
var PopupBlockedError = class extends Error {
  url;
  constructor(message, url) {
    super(message);
    this.url = url;
    this.name = "PopupBlockedError";
  }
};
function popupFallbackUrl(error) {
  return error instanceof PopupBlockedError ? error.url : void 0;
}
var AccountRequestError = class extends Error {
  status;
  constructor(message, status) {
    super(message);
    this.status = status;
    this.name = "AccountRequestError";
  }
};
var HTTPS = /^https:\/\//i;
function createAccountHost(given) {
  const openUrl = given.openUrl ?? editorOpener();
  const options = { ...given, ...openUrl && { openUrl } };
  const account = options.accountMode ?? "purchase";
  const query = new URLSearchParams(options.query);
  if (options.hostName)
    query.set("host", options.hostName);
  if (account !== "purchase")
    query.set("account", "restore");
  const address = (path, extraQuery) => {
    const merged = new URLSearchParams(query);
    if (extraQuery) {
      for (const [k, v] of Object.entries(extraQuery))
        merged.set(k, v);
    }
    return options.base + path + (merged.size ? `?${merged}` : "");
  };
  const locale = () => options.locale ? { locale: options.locale() } : {};
  async function request(path, body, extraQuery) {
    const send = options.fetch ?? globalThis.fetch;
    const res = await send(address(path, extraQuery), {
      method: body ? "POST" : "GET",
      headers: { ...options.headers, ...body && { "content-type": "application/json" } },
      ...body && { body: JSON.stringify(body) }
    });
    const answer = await res.json().catch(() => ({}));
    if (!res.ok)
      throw new AccountRequestError(typeof answer.error === "string" ? answer.error : `HTTP ${res.status}`, res.status);
    return answer;
  }
  const license = () => request("state");
  const listeners = /* @__PURE__ */ new Set();
  let events;
  let pushed = 0;
  const tell = (state) => listeners.forEach((listener) => listener(state));
  const ask = () => {
    const before = pushed;
    void license().then((state) => {
      if (pushed === before)
        tell(state);
    }).catch(() => {
    });
  };
  const onFocus = ask;
  const hidden = () => typeof document !== "undefined" && document.hidden;
  function disconnect() {
    events?.close();
    events = void 0;
  }
  function connect() {
    const Source = options.EventSource === void 0 ? globalThis.EventSource : options.EventSource;
    if (!Source || events)
      return;
    events = new Source(address("events"));
    events.addEventListener("license", (event) => {
      try {
        const state = JSON.parse(event.data);
        pushed++;
        tell(state);
      } catch {
      }
    });
  }
  const onVisibility = () => {
    if (hidden())
      return disconnect();
    if (!events) {
      connect();
      ask();
    }
  };
  const onPageShow = (event) => {
    if (event.persisted && listeners.size) {
      startListening();
      ask();
    }
  };
  function stopListening() {
    disconnect();
    if (typeof window !== "undefined") {
      window.removeEventListener("focus", onFocus);
      window.removeEventListener("pagehide", stopListening);
      window.removeEventListener("pageshow", onPageShow);
    }
    if (typeof document !== "undefined")
      document.removeEventListener("visibilitychange", onVisibility);
  }
  function startListening() {
    if (!hidden())
      connect();
    if (typeof window !== "undefined") {
      window.addEventListener("focus", onFocus);
      window.addEventListener("pagehide", stopListening);
      window.addEventListener("pageshow", onPageShow);
    }
    if (typeof document !== "undefined")
      document.addEventListener("visibilitychange", onVisibility);
  }
  async function checkout(mode) {
    const blocked = (url) => new PopupBlockedError(options.popupBlockedMessage ?? "popup blocked", url);
    if (options.open === "local") {
      const { url, opened } = await request("checkout", { mode, ...locale(), open: true });
      if (opened)
        return;
      if (options.openUrl)
        return options.openUrl(url);
      if (!window.open(url, "_blank", "noopener,noreferrer"))
        throw blocked(url);
      return;
    }
    if (options.openUrl) {
      const { url } = await request("checkout", { mode, ...locale() });
      return options.openUrl(url);
    }
    const tab = window.open("about:blank", "_blank");
    if (tab)
      tab.opener = null;
    try {
      const { url } = await request("checkout", { mode, ...locale() });
      if (!tab)
        throw blocked(url);
      tab.location.replace(url);
    } catch (error) {
      tab?.close();
      throw error;
    }
  }
  function openExternalUrl(url) {
    if (!HTTPS.test(url))
      return;
    if (options.openUrl)
      void Promise.resolve(options.openUrl(url)).catch(() => {
      });
    else
      window.open(url, "_blank", "noopener,noreferrer");
  }
  async function orderPro(options2) {
    let result;
    try {
      result = (await request("order-pro", { ...locale(), ...options2?.prepared && { prepared: true } })).result;
    } catch (error) {
      if (!(error instanceof AccountRequestError) || error.status !== 501)
        throw error;
      if (options2?.prepared)
        throw error;
      await checkout("buy");
      return { status: "redirect", url: "about:blank" };
    }
    return result;
  }
  const unavailable = () => ({ result: { ok: false, reason: "unavailable" } });
  const phoneSignIn = {
    send: async (phone) => (await request("phone-send", { phone, ...locale() }).catch(unavailable)).result,
    verify: async (phone, code, wechatTransactionId) => (await request("phone-verify", {
      phone,
      code,
      ...wechatTransactionId && { wechatTransactionId },
      ...locale()
    }).catch(unavailable)).result
  };
  const feedback = {
    list: (opts) => request("feedback", void 0, opts?.live ? { live: "1" } : void 0),
    get: async (id) => (await request("feedback-thread", void 0, { id })).ticket,
    submit: async (input) => (await request("feedback", input)).ticket,
    reply: async (id, input) => (await request("feedback-reply", { id, ...input })).ticket,
    async openReview() {
      const { url, opened } = await request("review-open", { open: options.open === "local" });
      if (!opened && url)
        openExternalUrl(url);
    }
  };
  const askPromo = async (form, placement, seenMs) => promoAnswer(await request("promo", { form, ...placement && { placement }, ...seenMs !== void 0 && { seenMs } }).catch(() => void 0));
  return {
    capabilities: { account },
    license,
    checkout,
    // Only where buying is possible: the account UI takes the method's presence as "orders can be placed in the panel".
    ...account === "purchase" && { orderPro },
    ...options.appleIap && { appleIap: options.appleIap },
    openExternalUrl,
    phoneSignIn,
    feedback,
    async signOut() {
      await request("signout", {});
    },
    async cancelSubscription() {
      return (await request("subscription-cancel", {})).result;
    },
    async refundOrder() {
      return (await request("refund-order", {})).result;
    },
    onLicenseChange(listener) {
      if (!listeners.size)
        startListening();
      listeners.add(listener);
      return () => {
        if (listeners.delete(listener) && !listeners.size)
          stopListening();
      };
    },
    track(event) {
      void request("track", { event }).catch(() => {
      });
    },
    nextPromo: async (form, placement) => (await askPromo(form, placement)).item,
    askPromo,
    async moreTools() {
      return (await request("promo-tools", {}).catch(() => void 0))?.tools;
    },
    promoEvent(id, event, form) {
      void request("promo-event", { id, event, form }).catch(() => {
      });
    },
    disablePromo() {
      void request("promo-off", {}).catch(() => {
      });
    },
    close() {
      listeners.clear();
      stopListening();
    }
  };
}
function createAccountUi(options) {
  const locale = typeof options.locale === "function" ? options.locale : () => options.locale;
  const t = (key, vars = {}) => (options.strings[locale()][key] ?? key).replace(/\{(\w+)\}/g, (_, name) => String(vars[name] ?? ""));
  const ui = {
    t,
    applyI18n(root) {
      root.querySelectorAll("[data-i18n]").forEach((el2) => {
        el2.textContent = t(el2.dataset.i18n);
      });
      root.querySelectorAll("[data-i18n-title]").forEach((el2) => {
        el2.title = t(el2.dataset.i18nTitle);
      });
      root.querySelectorAll("[data-i18n-aria]").forEach((el2) => el2.setAttribute("aria-label", t(el2.dataset.i18nAria)));
      root.querySelectorAll("[data-i18n-placeholder]").forEach((el2) => {
        el2.placeholder = t(el2.dataset.i18nPlaceholder);
      });
    },
    locale,
    dateTag: options.dateTag ?? (() => locale() === "zh" ? "zh-CN" : "en-US"),
    cardAmountCents: options.cardAmountCents,
    features: options.features,
    ...options.applePrice && { applePrice: options.applePrice },
    ...(options.productUrl ?? defaultProductUrl(options.strings)) && {
      productUrl: options.productUrl ?? defaultProductUrl(options.strings)
    },
    ...options.bundleUrl && { bundleUrl: options.bundleUrl },
    popupFallbackUrl,
    applyPricing(pricing) {
      applyLivePricingToStrings(options.strings, pricing);
      if (typeof pricing.priceCents === "number" && pricing.priceCents > 0) {
        this.cardAmountCents = pricing.priceCents;
      }
    }
  };
  return ui;
}

// ../../packages/kit-web/dist/more-tools.js
var HEADING = { zh: "\u66F4\u591A\u5DE5\u5177", en: "More tools" };
function mountMoreTools(host, options = {}) {
  const panel = document.querySelector("#account-panel");
  if (!panel)
    return;
  const label = options.label ?? HEADING[options.locale ?? (/^zh/i.test(document.documentElement.lang || navigator.language || "") ? "zh" : "en")];
  const fixed = panel.querySelector("#account-buy-bundle");
  if (fixed)
    fixed.style.display = "none";
  let drawn = "[]";
  let asked = 0;
  const load = async () => {
    if (panel.hidden)
      return;
    const turn = ++asked;
    const tools = await host.moreTools().catch(() => void 0);
    const list = JSON.stringify(tools ?? []);
    if (!tools || turn !== asked || options.signal?.aborted || list === drawn)
      return;
    drawn = list;
    panel.querySelector(".account-tools")?.remove();
    if (!tools.length)
      return;
    const section = document.createElement("div");
    section.className = "account-tools";
    const heading = document.createElement("p");
    heading.textContent = label;
    section.append(heading);
    for (const tool of tools) {
      const button = document.createElement("button");
      button.type = "button";
      const name = document.createElement("strong");
      name.textContent = tool.title;
      const detail = document.createElement("span");
      detail.textContent = tool.body;
      button.append(name, detail);
      button.addEventListener("click", () => {
        host.promoEvent(tool.id, "clicked", "inline");
        host.openExternalUrl(attributedUrl(tool));
      });
      section.append(button);
    }
    const feedback = panel.querySelector("#account-feedback-bar");
    if (feedback)
      feedback.before(section);
    else
      panel.append(section);
  };
  const observer = new window.MutationObserver(() => void load());
  observer.observe(panel, { attributes: true, attributeFilter: ["hidden"] });
  options.signal?.addEventListener("abort", () => observer.disconnect(), { once: true });
  void load();
}

// ../../packages/kit-web/dist/promo-moments.js
var VIEW_TIMINGS = { viewedMs: 5e3, busyRetryMs: 1e3, busyGiveUpMs: 10 * 6e4 };
function createViewWatch(options) {
  const timings = { ...VIEW_TIMINGS, ...options.timings };
  const visible = options.visible ?? (() => !document.hidden);
  let timer;
  let views = 0;
  return {
    opened() {
      window.clearTimeout(timer);
      const view = ++views;
      let seenMs = 0;
      let busySince;
      const wait = (ms) => {
        timer = window.setTimeout(() => void viewed(ms), ms);
      };
      const viewed = async (waited) => {
        if (view !== views)
          return;
        if (!visible()) {
          seenMs = 0;
          wait(timings.viewedMs);
          return;
        }
        seenMs += waited;
        const free = options.free();
        if (!free) {
          busySince ??= Date.now();
          if (Date.now() - busySince < timings.busyGiveUpMs) {
            wait(timings.busyRetryMs);
            return;
          }
        }
        const answer = await options.ask(seenMs, free).catch(() => void 0);
        if (answer?.retryInMs && view === views)
          wait(answer.retryInMs);
      };
      wait(timings.viewedMs);
    },
    cancel() {
      views++;
      window.clearTimeout(timer);
    }
  };
}
var EDITABLE = 'textarea, select, input:not([type="button"]):not([type="checkbox"]):not([type="radio"]), [contenteditable]:not([contenteditable="false"])';
var shown = (selector) => {
  const element = document.querySelector(selector);
  return Boolean(element && !element.hidden);
};
function createPromoMoments(host, options) {
  const { slot, form } = options;
  let turn = 0;
  let remove;
  const asked = /* @__PURE__ */ new Set();
  let viewing;
  const typing = () => {
    const focused = document.activeElement;
    return Boolean(focused?.matches(EDITABLE) && !slot.contains(focused));
  };
  const welcome = () => slot.isConnected && !document.hidden && !slot.childElementCount && !shown("#upgrade") && !shown("#account-panel") && !typing() && !options.busy?.();
  const draw = (item) => {
    const take = showPromo(slot, {
      item,
      form,
      labels: (typeof options.labels === "function" ? options.labels() : options.labels) ?? promoLabels(),
      onEvent: (event) => {
        host.promoEvent(item.id, event, form);
        if (event !== "shown")
          queueMicrotask(() => {
            if (remove === take)
              remove = void 0;
            options.onChange?.(false);
          });
      },
      open: (url) => host.openExternalUrl(url)
    });
    remove = take;
    options.onChange?.(true);
  };
  const watch = createViewWatch({
    free: welcome,
    timings: options.timings,
    async ask(seenMs, free) {
      const key = viewing;
      if (!free || key === void 0 || asked.has(key))
        return;
      const mine = turn;
      const answer = await host.askPromo(form, PROMO_VIEW_PLACEMENT, seenMs);
      if (answer.retryInMs)
        return answer;
      asked.add(key);
      if (answer.item && mine === turn && key === viewing && welcome())
        draw(answer.item);
      return answer;
    }
  });
  return {
    async done(placement) {
      if (!welcome())
        return false;
      const mine = ++turn;
      const { item } = await host.askPromo(form, placement).catch(() => ({}));
      if (!item || mine !== turn || !welcome())
        return false;
      draw(item);
      return true;
    },
    opened(key) {
      viewing = key;
      if (asked.has(key))
        watch.cancel();
      else
        watch.opened();
    },
    closed() {
      viewing = void 0;
      watch.cancel();
    },
    dismiss() {
      turn++;
      viewing = void 0;
      watch.cancel();
      const take = remove;
      remove = void 0;
      if (take) {
        take();
        options.onChange?.(false);
      }
    }
  };
}

// ../../packages/kit-web/dist/demo.js
var TEXT = {
  zh: {
    purchase: { badge: "\u793A\u4F8B", hint: "\u8FD9\u662F\u5185\u7F6E\u793A\u4F8B\u7684\u7ED3\u679C\u3002\u5F00\u901A Pro \u540E\u53EF\u7528\u4E8E\u4F60\u81EA\u5DF1\u7684\u5185\u5BB9\u3002", action: "\u5F00\u901A Pro" },
    restore: { badge: "\u793A\u4F8B", hint: "\u8FD9\u662F\u5185\u7F6E\u793A\u4F8B\u7684\u7ED3\u679C\u3002\u767B\u5F55\u5DF2\u5F00\u901A Pro \u7684\u8D26\u53F7\u540E\u53EF\u7528\u4E8E\u4F60\u81EA\u5DF1\u7684\u5185\u5BB9\u3002", action: "\u767B\u5F55" },
    precomputed: "\u8FD9\u662F\u5185\u7F6E\u793A\u4F8B\u9884\u5148\u7B97\u597D\u7684\u7ED3\u679C\u3002"
  },
  en: {
    purchase: { badge: "Example", hint: "This is the result of the built-in example. Get Pro to run it on your own content.", action: "Get Pro" },
    restore: { badge: "Example", hint: "This is the result of the built-in example. Sign in to an account with Pro to run it on your own content.", action: "Sign in" },
    precomputed: "This is the stored result of the built-in example."
  }
};
function demoNoteText(options) {
  const table = TEXT[options.locale];
  const base = table[options.mode ?? "purchase"];
  const first = options.locale === "zh" ? "\u8FD9\u662F\u5185\u7F6E\u793A\u4F8B\u7684\u7ED3\u679C\u3002" : "This is the result of the built-in example.";
  const hint = options.precomputed ? table.precomputed + base.hint.slice(first.length) : base.hint;
  return { badge: base.badge, hint, action: base.action, ...options.text };
}
var NOTE_CLASS = "yunfan-demo-note";
function showDemoNote(slot, options) {
  clearDemoNote(slot);
  const text = demoNoteText(options);
  const doc = slot.ownerDocument;
  const note = doc.createElement("div");
  note.className = NOTE_CLASS;
  note.setAttribute("role", "note");
  note.dataset.demoNote = options.precomputed ? "precomputed" : "computed";
  const badge = doc.createElement("span");
  badge.className = "yunfan-demo-badge";
  badge.textContent = text.badge;
  const hint = doc.createElement("span");
  hint.className = "yunfan-demo-hint";
  hint.textContent = text.hint;
  note.append(badge, hint);
  if (options.onUpgrade && text.action) {
    const action = doc.createElement("button");
    action.type = "button";
    action.className = "yunfan-demo-action";
    action.textContent = text.action;
    action.addEventListener("click", () => options.onUpgrade?.());
    note.append(action);
  }
  slot.prepend(note);
  return () => note.remove();
}
function clearDemoNote(slot) {
  for (const old of slot.querySelectorAll(`:scope > .${NOTE_CLASS}`))
    old.remove();
}

// web/page.ts
var OWN_ACCOUNT_TEXT = {
  zh: {
    "feature.inspect": "\u4E00\u952E\u89E3\u6790 SQL / Prisma / Drizzle Schema \u5E76\u6E32\u67D3\u4EA4\u4E92\u5F0F ER \u5173\u7CFB\u56FE",
    "featureName.inspect": "ER \u56FE\u4E0E\u8868\u7ED3\u6784\u89E3\u6790",
    "feature.audit": "\u79BB\u7EBF\u8FC1\u79FB\u98CE\u9669\u5BA1\u8BA1\uFF080\u2013100 \u5B89\u5168\u8BC4\u5206\u4E0E Expand-and-Contract \u6539\u9020\u65B9\u6848\uFF09",
    "featureName.audit": "\u8FC1\u79FB\u98CE\u9669\u62A4\u76FE",
    "feature.dryrun": "\u672C\u673A node:sqlite SAVEPOINT \u4E8B\u52A1\u6C99\u7BB1\u8BD5\u8DD1\u3001\u884C\u7EA7 Diff \u4E0E\u7D22\u5F15\u626B\u63CF\u8BCA\u65AD",
    "featureName.dryrun": "SQL \u4E8B\u52A1\u6C99\u7BB1",
    "perk.er": "SQL / Prisma / Drizzle \u4E00\u952E\u89E3\u6790\u4EA4\u4E92\u5F0F ER \u56FE",
    "perk.guard": "\u8FC1\u79FB\u98CE\u9669\u5BA1\u8BA1\u4E0E Expand-and-Contract \u4FEE\u590D\u5EFA\u8BAE",
    "perk.sandbox": "node:sqlite Savepoint \u96F6\u6C61\u67D3\u5E72\u8DD1\u4E0E EXPLAIN \u8BCA\u65AD",
    "perk.once": "\u4E00\u6B21\u4E70\u65AD\u6C38\u4E45\u6709\u6548\uFF0C\u5404\u7F16\u8F91\u5668\u4E0E\u667A\u80FD\u4F53\u91CC\u901A\u7528"
  },
  en: {
    "feature.inspect": "Parse SQL DDL, Prisma, and Drizzle schemas into an interactive ER diagram",
    "featureName.inspect": "ER Diagram & Schema Parser",
    "feature.audit": "Deterministic migration safety audit (0-100 score + expand-and-contract SQL)",
    "featureName.audit": "Migration Risk Shield",
    "feature.dryrun": "In-memory node:sqlite SAVEPOINT dry-run with row diffs & EXPLAIN QUERY PLAN",
    "featureName.dryrun": "SQL Savepoint Sandbox",
    "perk.er": "Interactive ER diagram from SQL, Prisma & Drizzle",
    "perk.guard": "Migration risk shield with expand-and-contract SQL plans",
    "perk.sandbox": "node:sqlite SAVEPOINT dry-run & EXPLAIN scan warnings",
    "perk.once": "One-time purchase \xB7 7-day full refund"
  }
};
var FEATURES = ["inspect", "audit", "dryrun"];
var PERKS = ["perk.er", "perk.guard", "perk.sandbox", "perk.once"];
var TEXT2 = {
  zh: {
    needPro: "\u514D\u8D39\u6B21\u6570\u5DF2\u7528\u5B8C\uFF0C\u5904\u7406\u65B0\u7684\u8868\u7ED3\u6784\u6216 SQL\u9700\u8981\u5F00\u901A Pro\u3002",
    title: "SchemaDock \u2014 \u6570\u636E\u5E93 ER \u56FE\u4E0E SQL \u5B89\u5168\u6C99\u7BB1",
    tryExample: "\u4E00\u952E\u8BD5\u73A9\u793A\u4F8B",
    copyBrief: "\u590D\u5236 Agent \u7B80\u62A5",
    inputHeading: "Schema \u4E0E SQL \u5DE5\u4F5C\u53F0",
    inspectBtn: "\u89E3\u6790 ER \u56FE",
    auditBtn: "\u5BA1\u8BA1\u8FC1\u79FB\u98CE\u9669",
    dryrunBtn: "\u6C99\u7BB1\u8BD5\u8DD1 SQL",
    seedBtn: "\u751F\u6210\u62D3\u6251\u6D4B\u8BD5\u6570\u636E",
    repoLabel: "\u4ED3\u5E93\u8DEF\u5F84",
    schemaLabel: "Schema \u5B9A\u4E49\uFF08SQL DDL / Prisma / Drizzle\uFF09",
    migrationLabel: "\u5F85\u5BA1\u8BA1\u8FC1\u79FB SQL\uFF08Migration DDL/DML\uFF09",
    dryrunLabel: "\u5F85\u8BD5\u8DD1 SQL / DML\uFF08SAVEPOINT \u81EA\u52A8\u56DE\u6EDA\uFF09",
    erHeading: "\u4EA4\u4E92\u5F0F ER \u5173\u7CFB\u56FE",
    shieldHeading: "\u8FC1\u79FB\u98CE\u9669\u62A4\u76FE",
    sandboxHeading: "SQL Savepoint \u4E8B\u52A1\u6C99\u7BB1",
    explainHeading: "EXPLAIN QUERY PLAN \u626B\u63CF\u8BCA\u65AD",
    diffsHeading: "\u4E8B\u52A1\u524D\u540E\u884C\u7EA7 Diff\uFF08\u5DF2\u81EA\u52A8\u56DE\u6EDA\uFF09",
    seedHeading: "FK \u62D3\u6251\u6709\u5E8F\u6D4B\u8BD5\u6570\u636E\uFF08Seed SQL\uFF09",
    briefHeading: "\u667A\u80FD\u4F53\u7B80\u62A5\uFF08<schemadock_brief>\uFF09",
    noTables: "\u6682\u65E0\u8868\u7ED3\u6784\u3002\u8BF7\u7C98\u8D34 SQL/Prisma/Drizzle \u6216\u70B9\u51FB\u300C\u4E00\u952E\u8BD5\u73A9\u793A\u4F8B\u300D\u3002",
    erSummary: "{tables} \u5F20\u8868 \xB7 {relations} \u6761\u5916\u952E\u5173\u8054",
    safeFindings: "\u672A\u53D1\u73B0\u9AD8\u5371\u8FC1\u79FB\u9879\uFF0C\u53EF\u5B89\u5168\u6267\u884C\u3002",
    scoreText: "\u5B89\u5168\u5206 {score}/100 ({level})",
    dryrunOk: "\u8BD5\u8DD1\u5B8C\u6210\uFF0C\u6539\u52A8\u5DF2\u56DE\u6EDA \xB7 \u5F71\u54CD {affected} \u884C \xB7 \u8017\u65F6 {ms}ms",
    dryrunFail: "{where}\u6267\u884C\u51FA\u9519\uFF08\u6539\u52A8\u5DF2\u56DE\u6EDA\uFF09\uFF1A{err}",
    badgeOk: "\u5DF2\u56DE\u6EDA \xB7 {affected} \u884C",
    badgeRefused: "\u5DF2\u62D2\u7EDD",
    badgeError: "\u51FA\u9519 \xB7 \u5DF2\u56DE\u6EDA",
    inSchema: "\u201CSchema \u5B9A\u4E49\u201D\u91CC\u7684\u8BED\u53E5",
    inSeed: "\u201C\u521D\u59CB\u6570\u636E\u201D\u91CC\u7684\u8BED\u53E5",
    inCandidate: "\u201C\u5F85\u8BD5\u8DD1 SQL / DML\u201D\u91CC\u7684\u8BED\u53E5",
    needSchemaHint: "\uFF08\u8FD8\u6CA1\u6709\u8868\u7ED3\u6784\uFF1A\u8BF7\u5148\u628A\u5EFA\u8868\u8BED\u53E5\u8D34\u8FDB\u201CSchema \u5B9A\u4E49\u201D\u3002\uFF09",
    dataGenerated: "\u6CE8\u610F\uFF1A\u7528\u7684\u662F\u81EA\u52A8\u9020\u7684\u5047\u6570\u636E\uFF08\u6BCF\u5F20\u8868 {rows} \u884C\uFF09\uFF0C\u4E0D\u662F\u4F60\u7684\u771F\u5B9E\u6570\u636E\uFF1B\u5F71\u54CD\u884C\u6570\u548C\u524D\u540E\u5BF9\u6BD4\u90FD\u53EA\u9488\u5BF9\u8FD9\u4E9B\u5047\u6570\u636E\u3002\u60F3\u7528\u81EA\u5DF1\u7684\u6570\u636E\uFF0C\u8BF7\u628A INSERT \u8BED\u53E5\u8D34\u8FDB\u201C\u8BD5\u8DD1\u7528\u521D\u59CB\u6570\u636E\u201D\u3002",
    dataProvided: "\u7528\u7684\u662F\u4F60\u5728\u201C\u8BD5\u8DD1\u7528\u521D\u59CB\u6570\u636E\u201D\u91CC\u7ED9\u7684\u6570\u636E\u3002",
    dataNone: "\u8BD5\u8DD1\u5E93\u91CC\u6CA1\u6709\u4EFB\u4F55\u6570\u636E\u3002",
    diffsCut: "\u884C\u7EA7\u5BF9\u6BD4\u53EA\u8986\u76D6\u6BCF\u5F20\u8868\u524D 50 \u884C\u3001\u6700\u591A 60 \u5904\u53D8\u5316\uFF0C\u8FD8\u6709\u53D8\u5316\u6CA1\u6709\u5217\u51FA\u3002",
    queryHeading: "\u67E5\u8BE2\u7ED3\u679C",
    noQuery: "\u672C\u6B21\u6CA1\u6709 SELECT \u67E5\u8BE2",
    queryRows: "{sql} \u2014 \u5171 {total} \u884C",
    queryRowsCut: "{sql} \u2014 \u5171 {total} \u884C\uFF0C\u53EA\u663E\u793A\u524D {shown} \u884C",
    schemaHint: "\u53EF\u7C98\u8D34\u3001\u9009\u62E9\u6587\u4EF6\uFF0C\u6216\u628A\u6587\u4EF6\u62D6\u8FDB\u6846\u91CC\u3002",
    migrationHint: "\u201C\u5BA1\u8BA1\u8FC1\u79FB\u98CE\u9669\u201D\u8BFB\u8FD9\u4E2A\u6846\uFF1A\u53EA\u68C0\u67E5\u6253\u5206\uFF0C\u4E0D\u6267\u884C\u3002",
    dryrunHint: "\u201C\u6C99\u7BB1\u8BD5\u8DD1 SQL\u201D\u8BFB\u8FD9\u4E2A\u6846\uFF1A\u5728\u4E34\u65F6\u5185\u5B58\u5E93\u91CC\u771F\u7684\u6267\u884C\uFF0C\u7136\u540E\u56DE\u6EDA\u3002",
    seedInputLabel: "\u8BD5\u8DD1\u7528\u521D\u59CB\u6570\u636E / Seed SQL\uFF08\u53EF\u9009\uFF09",
    seedInputHint: "\u4F60\u81EA\u5DF1\u7684 INSERT \u8BED\u53E5\uFF1B\u7559\u7A7A\u5219\u81EA\u52A8\u9020\u5047\u6570\u636E\u3002",
    importSchema: "\u5BFC\u5165 Schema \u6587\u4EF6",
    importMigration: "\u5BFC\u5165\u8FC1\u79FB\u6587\u4EF6",
    loaded: "\u5DF2\u8F7D\u5165 {name}",
    fileTooBig: "{name} \u8D85\u8FC7 900 KB\uFF0C\u653E\u4E0D\u8FDB\u6765\u3002\u8BF7\u53EA\u4FDD\u7559\u9700\u8981\u7684\u90E8\u5206\u3002",
    fileUnreadable: "\u8BFB\u4E0D\u51FA {name}\u3002",
    copySeed: "\u590D\u5236\u79CD\u5B50 SQL",
    downloadSeed: "\u4E0B\u8F7D .sql",
    copiedSeed: "\u5DF2\u590D\u5236\u79CD\u5B50 SQL",
    copyFailed: "\u6D4F\u89C8\u5668\u4E0D\u5141\u8BB8\u5199\u526A\u8D34\u677F\u3002\u5185\u5BB9\u5DF2\u9009\u4E2D\uFF0C\u8BF7\u6309 Ctrl/\u2318 + C\u3002",
    nothingToCopy: "\u8FD8\u6CA1\u6709\u53EF\u590D\u5236\u7684\u5185\u5BB9\uFF1A\u8BF7\u5148\u89E3\u6790\u3001\u5BA1\u8BA1\u3001\u8BD5\u8DD1\u6216\u751F\u6210\u79CD\u5B50\u3002",
    needSchema: "\u8BF7\u5148\u5728\u201CSchema \u5B9A\u4E49\u201D\u91CC\u7C98\u8D34\u6216\u5BFC\u5165\u5EFA\u8868\u8BED\u53E5\uFF08\u6216\u586B\u5199\u4ED3\u5E93\u8DEF\u5F84\uFF09\u3002",
    needMigration: "\u8BF7\u5148\u628A\u8981\u5BA1\u8BA1\u7684 SQL \u586B\u8FDB\u201C\u5F85\u5BA1\u8BA1\u8FC1\u79FB SQL\u201D\u3002",
    wrongBoxMigration: "\u4F60\u7684 SQL \u73B0\u5728\u5728\u201C\u5F85\u8BD5\u8DD1 SQL / DML\u201D\u6846\u91CC\uFF1A\u79FB\u8FC7\u6765\uFF0C\u6216\u6539\u70B9\u201C\u6C99\u7BB1\u8BD5\u8DD1 SQL\u201D\u3002",
    needCandidate: "\u8BF7\u5148\u628A\u8981\u8BD5\u8DD1\u7684 SQL \u586B\u8FDB\u201C\u5F85\u8BD5\u8DD1 SQL / DML\u201D\u3002",
    wrongBoxCandidate: "\u4F60\u7684 SQL \u73B0\u5728\u5728\u201C\u5F85\u5BA1\u8BA1\u8FC1\u79FB SQL\u201D\u6846\u91CC\uFF1A\u79FB\u8FC7\u6765\uFF0C\u6216\u6539\u70B9\u201C\u5BA1\u8BA1\u8FC1\u79FB\u98CE\u9669\u201D\u3002",
    noTableFound: "\u6CA1\u6709\u627E\u5230\u4EFB\u4F55\u8868\u5B9A\u4E49\u3002\u652F\u6301 SQL \u7684 CREATE TABLE\u3001Prisma \u7684 model\u3001Drizzle \u7684 pgTable / sqliteTable / mysqlTable\u3002",
    noSchemaInRepo: "\u8FD9\u4E2A\u76EE\u5F55\u91CC\u6CA1\u6709\u627E\u5230\u8868\u5B9A\u4E49\uFF08\u4F1A\u67E5\u627E .sql\u3001.prisma \u548C Drizzle \u7684 .ts \u6587\u4EF6\uFF09\u3002",
    pathNotFound: "\u76EE\u5F55\u6216\u6587\u4EF6\u4E0D\u5B58\u5728\uFF0C\u8BF7\u68C0\u67E5\u201C\u4ED3\u5E93\u8DEF\u5F84\u201D\u3002",
    notSql: "\u8FD9\u4E0D\u662F SQL\uFF0C\u6CA1\u6CD5\u6253\u5206\u3002\u8BF7\u7C98\u8D34\u8FC1\u79FB\u91CC\u7684 DDL / DML \u8BED\u53E5\u3002",
    level_safe: "\u5B89\u5168",
    level_caution: "\u9700\u6CE8\u610F",
    level_dangerous: "\u5371\u9669",
    noExplain: "\u6682\u65E0\u67E5\u8BE2\u8BA1\u5212",
    noDiffs: "\u672C\u6B21\u8BD5\u8DD1\u65E0\u884C\u7EA7\u53D8\u66F4",
    copiedBrief: "\u5DF2\u590D\u5236 <schemadock_brief> \u5230\u526A\u8D34\u677F",
    requestFailed: "\u8BF7\u6C42\u5931\u8D25\uFF1A{reason}"
  },
  en: {
    needPro: "Your free uses are used up. New schemas and SQL need Pro.",
    title: "SchemaDock \u2014 Database GUI, ER Diagram & SQL Guard",
    tryExample: "Try example",
    copyBrief: "Copy Agent Brief",
    inputHeading: "Schema & SQL Workspace",
    inspectBtn: "Inspect ER",
    auditBtn: "Audit Migration",
    dryrunBtn: "Dry-Run SQL",
    seedBtn: "Generate Seed",
    repoLabel: "Repo path",
    schemaLabel: "Schema Definition (SQL DDL / Prisma / Drizzle)",
    migrationLabel: "Candidate Migration SQL",
    dryrunLabel: "Candidate SQL / DML (SAVEPOINT auto-rollback)",
    erHeading: "Interactive ER Diagram",
    shieldHeading: "Migration Risk Shield",
    sandboxHeading: "SQL Savepoint Dry-Run",
    explainHeading: "EXPLAIN QUERY PLAN Diagnostics",
    diffsHeading: "Before / After Row Diffs (Rolled Back)",
    seedHeading: "FK-Topological Seed SQL",
    briefHeading: "Agent Brief (<schemadock_brief>)",
    noTables: "No tables yet. Paste SQL/Prisma/Drizzle or click Try example.",
    erSummary: "{tables} tables \xB7 {relations} relations",
    safeFindings: "No risky migration patterns detected.",
    scoreText: "Safety {score}/100 ({level})",
    dryrunOk: "Dry-run finished and was rolled back \xB7 {affected} row(s) affected \xB7 {ms}ms",
    dryrunFail: "Error in {where} (changes rolled back): {err}",
    badgeOk: "ROLLED BACK \xB7 {affected} ROWS",
    badgeRefused: "REFUSED",
    badgeError: "ROLLED BACK \xB7 ERROR",
    inSchema: "Schema Definition",
    inSeed: "Test data",
    inCandidate: "Candidate SQL / DML",
    needSchemaHint: " (There are no tables yet: paste your CREATE TABLE statements into Schema Definition.)",
    dataGenerated: "Note: this ran on made-up, auto-generated data ({rows} rows per table), not your real data. Row counts and diffs refer to those rows only. To use your own, paste INSERT statements into Test data.",
    dataProvided: "This ran on your test data from the Test data box.",
    dataNone: "The sandbox database held no data.",
    diffsCut: "Row diffs cover the first 50 rows of each table and at most 60 changes; some changes are not listed.",
    queryHeading: "Query results",
    noQuery: "No SELECT query in this run",
    queryRows: "{sql} \u2014 {total} row(s)",
    queryRowsCut: "{sql} \u2014 {total} rows, showing the first {shown}",
    schemaHint: "Paste, choose a file, or drop one onto the box.",
    migrationHint: "Used by Audit Migration: checked and scored, never executed.",
    dryrunHint: "Used by Dry-Run SQL: really executed on a throwaway in-memory database, then rolled back.",
    seedInputLabel: "Test data / Seed SQL for dry-run (optional)",
    seedInputHint: "Your own INSERT statements. Leave empty to use made-up rows.",
    importSchema: "Import schema file",
    importMigration: "Import migration file",
    loaded: "Loaded {name}",
    fileTooBig: "{name} is larger than 900 KB. Keep only the part you need.",
    fileUnreadable: "Could not read {name}.",
    copySeed: "Copy seed SQL",
    downloadSeed: "Download .sql",
    copiedSeed: "Copied seed SQL",
    copyFailed: "The browser blocked the clipboard. The text is selected: press Ctrl/\u2318 + C.",
    nothingToCopy: "Nothing to copy yet: run Inspect ER, Audit Migration, Dry-Run SQL or Generate Seed first.",
    needSchema: "Paste or import your table definitions into Schema Definition first (or fill in Repo path).",
    needMigration: "Put the SQL to audit into Candidate Migration SQL first.",
    wrongBoxMigration: "Your SQL is in Candidate SQL / DML: move it here, or click Dry-Run SQL instead.",
    needCandidate: "Put the SQL to test into Candidate SQL / DML first.",
    wrongBoxCandidate: "Your SQL is in Candidate Migration SQL: move it here, or click Audit Migration instead.",
    noTableFound: "No table definition found. Supported: SQL CREATE TABLE, Prisma model, Drizzle pgTable / sqliteTable / mysqlTable.",
    noSchemaInRepo: "No table definition found in that folder (.sql, .prisma and Drizzle .ts files are searched).",
    pathNotFound: "That folder or file does not exist. Check Repo path.",
    notSql: "This is not SQL, so there is nothing to score. Paste the migration's DDL / DML statements.",
    level_safe: "safe",
    level_caution: "caution",
    level_dangerous: "dangerous",
    noExplain: "No query plan steps",
    noDiffs: "No row mutations recorded",
    copiedBrief: "Copied <schemadock_brief> to clipboard",
    requestFailed: "Request failed: {reason}"
  }
};
var $2 = (selector) => document.querySelector(selector);
function showToast(text) {
  const toast = $2("#toast");
  toast.textContent = text;
  toast.hidden = false;
  window.setTimeout(() => {
    toast.hidden = true;
  }, 3e3);
}
var LOCAL_OPEN_HOSTS = /* @__PURE__ */ new Set(["vscode", "cursor", "antigravity"]);
function openViaParent(url) {
  return new Promise((resolve, reject) => {
    const id = crypto.randomUUID();
    const type = "schemadock:open-external";
    const done = (ok) => {
      window.clearTimeout(timer);
      window.removeEventListener("message", receive);
      if (ok) resolve();
      else reject(new Error("Could not open external link"));
    };
    const receive = (event) => {
      if (event.source === window.parent && event.data?.type === type && event.data.id === id) {
        done(event.data.ok === true);
      }
    };
    const timer = window.setTimeout(() => done(false), 1e4);
    window.addEventListener("message", receive);
    window.parent.postMessage({ type, id, url }, "*");
  });
}
async function mountAccount(info, appName, signal) {
  const query = new URLSearchParams(window.location.search);
  const hostName = query.get("host")?.trim().toLowerCase() || void 0;
  const viaParent = query.get("external") === "host" && window.parent !== window;
  const accountMode = query.get("account") === "restore" || !purchaseAllowed(hostName) ? "restore" : "purchase";
  const openMode = !viaParent && hostName !== void 0 && LOCAL_OPEN_HOSTS.has(hostName) ? "local" : "tab";
  const host = createAccountHost({
    base: "/api/account/",
    accountMode,
    open: openMode,
    ...viaParent && { openUrl: openViaParent },
    ...hostName && { hostName },
    locale: () => info.locale
  });
  const strings = accountStrings({
    appName,
    priceZh: info.priceZh,
    priceEn: info.priceEn,
    trialDays: info.trialDays,
    ...info.billingPeriod && { billingPeriod: info.billingPeriod },
    ...info.cardBillingPeriod && { cardBillingPeriod: info.cardBillingPeriod },
    ...info.subscriptionTrialDays !== void 0 && { subscriptionTrialDays: info.subscriptionTrialDays },
    ...info.refundDays !== void 0 && { refundDays: info.refundDays },
    freeUses: true
  }, OWN_ACCOUNT_TEXT);
  const ui = createAccountUi({ strings, locale: info.locale, features: FEATURES, cardAmountCents: info.cardAmountCents });
  const removeMarkup = mountAccountMarkup($2("#account-slot"), PERKS);
  ui.applyI18n(document);
  const pro = await createPro(host, ui, showToast, { signal });
  mountMoreTools(host, { locale: info.locale, signal });
  signal.addEventListener("abort", () => {
    host.close();
    removeMarkup();
  });
  return { host, pro, mode: accountMode, form: accountMode === "purchase" ? "popup" : "inline" };
}
async function mountPage() {
  const stop = new AbortController();
  followColorScheme(stop.signal);
  const info = await (await fetch("/api/app")).json();
  const locale = info.account?.locale ?? (typeof navigator !== "undefined" && (Array.isArray(navigator.languages) && navigator.languages.length ? navigator.languages : [navigator.language ?? ""]).some((l) => /^zh(?:[-_.]|$)/i.test(l ?? "")) ? "zh" : "en");
  const t = (key, vars = {}) => (TEXT2[locale][key] ?? TEXT2.en[key] ?? key).replace(/\{(\w+)\}/g, (_, name) => String(vars[name] ?? ""));
  document.documentElement.lang = locale === "zh" ? "zh-CN" : "en";
  document.title = t("title");
  $2("#app-name").textContent = info.name;
  $2("#app-version").textContent = info.version;
  document.querySelectorAll("[data-sd-text]").forEach((el2) => {
    el2.textContent = t(el2.dataset.sdText);
  });
  const account = info.account ? await mountAccount(info.account, info.name, stop.signal) : void 0;
  const moments = account && createPromoMoments(account.host, { slot: $2("#promo-slot"), form: account.form, labels: promoLabels(locale) });
  let promoResults = 0;
  stop.signal.addEventListener("abort", () => moments?.dismiss());
  const schemaInput = $2("#schema-input");
  const migrationInput = $2("#migration-input");
  const seedInput = $2("#seed-input");
  const dryrunInput = $2("#dryrun-input");
  const repoInput = $2("#repo-input");
  const query = new URLSearchParams(window.location.search);
  repoInput.value = query.get("repo") || info.repoPath || "";
  const state = { graph: null, audit: null, dryrun: null, seed: null };
  const showMessage = (text) => {
    const el2 = $2("#form-message");
    el2.textContent = text;
    el2.hidden = !text;
  };
  let schemaFileName;
  let demoShown = false;
  const denied = (feature) => Boolean(account && !account.pro.allow(feature));
  const ownResult = () => {
    demoShown = false;
    clearDemoNote($2("#demo-note"));
  };
  async function postJson(url, payload, feature) {
    if (denied(feature)) return void 0;
    try {
      const res = await fetch(url, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(payload)
      });
      const data = await res.json().catch(() => ({}));
      if (res.status === 402) {
        account?.pro.openUpgrade(feature);
        showMessage(t("needPro"));
        return void 0;
      }
      if (!res.ok) {
        const known = data.error === "pathNotFound" || data.error === "notSql";
        showMessage(known ? t(data.error) : t("requestFailed", { reason: data.error || `HTTP ${res.status}` }));
        return void 0;
      }
      return { status: res.status, data };
    } catch (error) {
      showMessage(t("requestFailed", { reason: error instanceof Error ? error.message : String(error) }));
      return void 0;
    }
  }
  function buildAgentBrief() {
    const lines = ["<schemadock_brief>"];
    if (state.graph) {
      lines.push(
        `<schema dialect="${state.graph.dialect}" tables="${state.graph.tables.length}" relations="${state.graph.relations.length}">`
      );
      for (const tbl of state.graph.tables) {
        lines.push(`- ${tbl.name} (${tbl.columns.map((c) => `${c.name}:${c.normalizedType}${c.primaryKey ? " PK" : ""}${c.references ? ` FK->${c.references.table}` : ""}`).join(", ")})`);
      }
      lines.push("</schema>");
    }
    if (state.audit) {
      lines.push(`<migration_audit score="${state.audit.safetyScore}" risk="${state.audit.riskLevel}">`);
      for (const f of state.audit.findings) {
        lines.push(`- [${f.rule}] (${f.severity}) ${f.message}`);
      }
      lines.push("</migration_audit>");
    }
    if (state.dryrun) {
      lines.push(`<sql_dryrun ok="${state.dryrun.ok}" rolledBack="${state.dryrun.rolledBack}" affectedRows="${state.dryrun.affectedRows}" scanWarnings="${state.dryrun.scanWarnings.length}">`);
      lines.push(`data: ${state.dryrun.dataSource === "generated" ? "auto-generated synthetic rows, not the real database" : state.dryrun.dataSource === "provided" ? "caller-provided test rows" : "empty database"}`);
      if (state.dryrun.error) lines.push(`error: ${state.dryrun.error}`);
      for (const warn of state.dryrun.scanWarnings) lines.push(`- ${warn}`);
      lines.push("</sql_dryrun>");
    }
    if (state.seed?.sql) {
      lines.push(`<seed_sql order="${state.seed.tableOrder.join(" -> ")}">`, state.seed.sql, "</seed_sql>");
    }
    lines.push("</schemadock_brief>");
    return lines.join("\n");
  }
  const hasResults = () => Boolean(state.graph || state.audit || state.dryrun || state.seed);
  function updateBrief() {
    $2("#agent-brief-output").value = hasResults() ? buildAgentBrief() : "";
  }
  function renderErDiagram(graph) {
    state.graph = graph.tables.length ? graph : null;
    $2("#dialect-badge").textContent = graph.dialect.toUpperCase();
    $2("#dialect-badge").classList.toggle("hidden", !graph.tables.length);
    $2("#er-summary").textContent = t("erSummary", { tables: graph.tables.length, relations: graph.relations.length });
    const svg = $2("#er-svg");
    svg.replaceChildren();
    const ns = "http://www.w3.org/2000/svg";
    if (graph.tables.length === 0) {
      const txt = document.createElementNS(ns, "text");
      txt.setAttribute("x", "20");
      txt.setAttribute("y", "40");
      txt.setAttribute("fill", "currentColor");
      txt.textContent = t("noTables");
      svg.append(txt);
      updateBrief();
      return;
    }
    const colWidth = 220;
    const gapX = 48;
    const gapY = 36;
    const colsPerRow = Math.max(1, Math.min(3, graph.tables.length));
    const boxes = /* @__PURE__ */ new Map();
    let maxY = 240;
    graph.tables.forEach((tbl, idx) => {
      const gridX = idx % colsPerRow;
      const gridY = Math.floor(idx / colsPerRow);
      const h = 34 + Math.min(8, tbl.columns.length) * 20 + 8;
      const x = 20 + gridX * (colWidth + gapX);
      const y = 20 + gridY * (200 + gapY);
      boxes.set(tbl.name, { x, y, w: colWidth, h });
      if (y + h + 20 > maxY) maxY = y + h + 20;
    });
    svg.setAttribute("viewBox", `0 0 ${Math.max(540, colsPerRow * (colWidth + gapX) + 20)} ${maxY}`);
    for (const rel of graph.relations) {
      const from = boxes.get(rel.fromTable);
      const to = boxes.get(rel.toTable);
      if (!from || !to) continue;
      const path = document.createElementNS(ns, "path");
      const x1 = from.x + from.w / 2;
      const y1 = from.y + from.h / 2;
      const x2 = to.x + to.w / 2;
      const y2 = to.y + to.h / 2;
      const mx = (x1 + x2) / 2;
      path.setAttribute("d", `M ${x1} ${y1} C ${mx} ${y1}, ${mx} ${y2}, ${x2} ${y2}`);
      path.setAttribute("fill", "none");
      path.setAttribute("stroke", "#0284c7");
      path.setAttribute("stroke-width", "2");
      path.setAttribute("data-edge", rel.id);
      svg.append(path);
    }
    for (const tbl of graph.tables) {
      const box = boxes.get(tbl.name);
      const g = document.createElementNS(ns, "g");
      g.setAttribute("data-table", tbl.name);
      const rect = document.createElementNS(ns, "rect");
      rect.setAttribute("x", String(box.x));
      rect.setAttribute("y", String(box.y));
      rect.setAttribute("width", String(box.w));
      rect.setAttribute("height", String(box.h));
      rect.setAttribute("rx", "6");
      rect.setAttribute("fill", "#ffffff");
      rect.setAttribute("stroke", "#0f766e");
      rect.setAttribute("stroke-width", "1.5");
      g.append(rect);
      const title = document.createElementNS(ns, "text");
      title.setAttribute("x", String(box.x + 10));
      title.setAttribute("y", String(box.y + 21));
      title.setAttribute("font-weight", "bold");
      title.setAttribute("font-size", "13");
      title.setAttribute("fill", "#0f766e");
      title.textContent = tbl.name;
      g.append(title);
      tbl.columns.slice(0, 8).forEach((col, cIdx) => {
        const line = document.createElementNS(ns, "text");
        line.setAttribute("x", String(box.x + 10));
        line.setAttribute("y", String(box.y + 42 + cIdx * 20));
        line.setAttribute("font-size", "11");
        line.setAttribute("fill", "#18202c");
        const tag = col.primaryKey ? "PK " : col.references ? "FK " : "";
        line.textContent = `${tag}${col.name}: ${col.normalizedType}`;
        g.append(line);
      });
      svg.append(g);
    }
    updateBrief();
  }
  function renderAudit(audit, promo = true) {
    state.audit = audit;
    const badge = $2("#audit-score-badge");
    const headerBadge = $2("#score-badge");
    const cls = `pill pill-${audit.riskLevel}`;
    badge.className = cls;
    badge.textContent = t("scoreText", { score: audit.safetyScore, level: t(`level_${audit.riskLevel}`) });
    headerBadge.className = cls;
    headerBadge.textContent = `${audit.safetyScore}/100`;
    headerBadge.classList.remove("hidden");
    $2("#audit-summary").textContent = audit.summary;
    const list = $2("#findings-list");
    list.replaceChildren();
    if (audit.findings.length === 0) {
      const ok = document.createElement("p");
      ok.className = "muted";
      ok.textContent = t("safeFindings");
      list.append(ok);
    } else {
      for (const f of audit.findings) {
        const card = document.createElement("div");
        card.className = `finding-card ${f.severity}`;
        const head = document.createElement("strong");
        head.textContent = `[${f.rule}] (${f.severity}) ${f.table ?? ""}${f.column ? `.${f.column}` : ""}`;
        const msg = document.createElement("div");
        msg.textContent = f.message;
        const fix = document.createElement("pre");
        fix.textContent = f.suggestionSql;
        card.append(head, msg, fix);
        list.append(card);
      }
    }
    updateBrief();
    if (promo) maybeOfferPromo();
  }
  function renderQueries(res) {
    const box = $2("#query-results");
    box.replaceChildren();
    if (res.queryResults.length === 0) {
      const p = document.createElement("p");
      p.className = "muted";
      p.textContent = t("noQuery");
      box.append(p);
      return;
    }
    const cell = (tag, text) => {
      const el2 = document.createElement(tag);
      if (tag === "th") el2.setAttribute("scope", "col");
      el2.textContent = text;
      return el2;
    };
    for (const query2 of res.queryResults) {
      const table = document.createElement("table");
      const caption = document.createElement("caption");
      const key = query2.totalRows > query2.rows.length ? "queryRowsCut" : "queryRows";
      caption.textContent = t(key, { sql: query2.sql.slice(0, 80), total: query2.totalRows, shown: query2.rows.length });
      const head = document.createElement("tr");
      head.append(...query2.columns.map((name) => cell("th", name)));
      const thead = document.createElement("thead");
      thead.append(head);
      const tbody = document.createElement("tbody");
      for (const row of query2.rows) {
        const tr = document.createElement("tr");
        tr.append(...query2.columns.map((name) => cell("td", row[name] === null ? "NULL" : String(row[name]))));
        tbody.append(tr);
      }
      table.append(caption, thead, tbody);
      box.append(table);
    }
  }
  function renderDryrun(res, promo = true) {
    state.dryrun = res;
    const badge = $2("#dryrun-status-badge");
    badge.className = `pill ${res.ok ? "pill-safe" : "pill-dangerous"}`;
    badge.textContent = res.ok ? t("badgeOk", { affected: res.affectedRows }) : res.refused ? t("badgeRefused") : t("badgeError");
    const where = t(res.failedIn === "schemaSql" ? "inSchema" : res.failedIn === "seedSql" ? "inSeed" : "inCandidate");
    const noTables = /no such table/i.test(res.error ?? "") && !schemaInput.value.trim() ? t("needSchemaHint") : "";
    $2("#dryrun-result").textContent = res.ok ? t("dryrunOk", { affected: res.affectedRows, ms: res.durationMs }) : res.refused ? res.error ?? "error" : t("dryrunFail", { where, err: res.error ?? "error" }) + noTables;
    const note = $2("#data-note");
    note.hidden = Boolean(res.refused);
    note.textContent = [
      res.dataSource === "generated" ? t("dataGenerated", { rows: res.generatedRowsPerTable ?? 5 }) : t(res.dataSource === "provided" ? "dataProvided" : "dataNone"),
      res.diffsTruncated ? t("diffsCut") : ""
    ].filter(Boolean).join(" ");
    renderQueries(res);
    const explainEl = $2("#explain-list");
    explainEl.replaceChildren();
    if (res.explainPlan.length === 0) {
      const li = document.createElement("li");
      li.textContent = t("noExplain");
      explainEl.append(li);
    } else {
      for (const step of res.explainPlan) {
        const li = document.createElement("li");
        if (step.isFullScan) li.className = "scan-warn";
        li.textContent = `${step.isFullScan ? "[WARN] " : ""}${step.detail}`;
        explainEl.append(li);
      }
    }
    const diffsEl = $2("#diffs-list");
    diffsEl.replaceChildren();
    if (res.rowDiffs.length === 0) {
      const li = document.createElement("li");
      li.textContent = t("noDiffs");
      diffsEl.append(li);
    } else {
      for (const diff of res.rowDiffs) {
        const li = document.createElement("li");
        li.textContent = `[${diff.operation}] ${diff.table}: ${JSON.stringify(diff.before ?? {})} -> ${JSON.stringify(diff.after ?? {})}`;
        diffsEl.append(li);
      }
    }
    updateBrief();
    if (promo) maybeOfferPromo();
  }
  function renderSeed(seed) {
    state.seed = seed?.sql ? seed : null;
    $2("#seed-order-badge").textContent = state.seed ? state.seed.tableOrder.join(" -> ") : "";
    $2("#seed-output").value = state.seed?.sql ?? "";
    $2("#copy-seed").disabled = !state.seed;
    $2("#download-seed").disabled = !state.seed;
    updateBrief();
  }
  function maybeOfferPromo() {
    void moments?.done("migration_verified");
    moments?.opened(`migration_verified-${++promoResults}`);
  }
  function schemaSource() {
    const content = schemaInput.value;
    if (content.trim()) return { content, ...schemaFileName && { fileName: schemaFileName } };
    const repoPath = repoInput.value.trim();
    return repoPath ? { repoPath } : void 0;
  }
  async function doInspect() {
    showMessage("");
    const source = schemaSource();
    if (!source) return showMessage(t("needSchema"));
    const res = await postJson("/api/inspect", source, "inspect");
    if (!res) return;
    ownResult();
    renderErDiagram(res.data);
    if (!res.data.tables.length) showMessage(t(source.content ? "noTableFound" : "noSchemaInRepo"));
  }
  async function doAudit() {
    showMessage("");
    if (!migrationInput.value.trim()) {
      return showMessage([t("needMigration"), dryrunInput.value.trim() ? t("wrongBoxMigration") : ""].filter(Boolean).join(" "));
    }
    const res = await postJson(
      "/api/audit-migration",
      { migrationSql: migrationInput.value, currentSchema: schemaInput.value },
      "audit"
    );
    if (!res) return;
    ownResult();
    renderAudit(res.data);
  }
  async function doDryrun() {
    showMessage("");
    if (!dryrunInput.value.trim()) {
      return showMessage([t("needCandidate"), migrationInput.value.trim() ? t("wrongBoxCandidate") : ""].filter(Boolean).join(" "));
    }
    const res = await postJson(
      "/api/dryrun",
      { schemaSql: schemaInput.value, seedSql: seedInput.value, candidateSql: dryrunInput.value, autoSeed: true, locale },
      "dryrun"
    );
    if (!res) return;
    ownResult();
    renderDryrun(res.data);
  }
  async function doSeed() {
    showMessage("");
    const source = schemaSource();
    if (!source) return showMessage(t("needSchema"));
    const res = await postJson("/api/seed", { ...source, locale, rowsPerTable: 5 }, "inspect");
    if (!res) return;
    ownResult();
    renderSeed(res.data);
    if (!res.data.sql) showMessage(t(source.content ? "noTableFound" : "noSchemaInRepo"));
  }
  async function loadFile(file, target) {
    if (!file) return;
    showMessage("");
    if (file.size > 900 * 1024) return showMessage(t("fileTooBig", { name: file.name }));
    try {
      target.value = await file.text();
    } catch {
      return showMessage(t("fileUnreadable", { name: file.name }));
    }
    if (target === schemaInput) schemaFileName = file.name;
    showToast(t("loaded", { name: file.name }));
  }
  async function copy(text, from, done) {
    showMessage("");
    try {
      await copyText(text);
      showToast(done);
    } catch {
      from.focus();
      from.select();
      showMessage(t("copyFailed"));
    }
  }
  for (const target of [schemaInput, migrationInput, dryrunInput, seedInput]) {
    target.addEventListener("dragover", (event) => {
      if (!event.dataTransfer?.types.includes("Files")) return;
      event.preventDefault();
      target.classList.add("dropping");
    }, { signal: stop.signal });
    target.addEventListener("dragleave", () => target.classList.remove("dropping"), { signal: stop.signal });
    target.addEventListener("drop", (event) => {
      target.classList.remove("dropping");
      const file = event.dataTransfer?.files[0];
      if (!file) return;
      event.preventDefault();
      void loadFile(file, target);
    }, { signal: stop.signal });
  }
  for (const [id, target] of [["#schema-file", schemaInput], ["#migration-file", migrationInput]]) {
    const picker = $2(id);
    picker.addEventListener("change", () => {
      void loadFile(picker.files?.[0], target).then(() => {
        picker.value = "";
      });
    }, { signal: stop.signal });
  }
  schemaInput.addEventListener("input", () => schemaFileName = void 0, { signal: stop.signal });
  const seedOutput = $2("#seed-output");
  $2("#copy-seed").addEventListener("click", () => {
    if (demoShown && denied("inspect")) return;
    void copy(seedOutput.value, seedOutput, t("copiedSeed"));
  }, { signal: stop.signal });
  $2("#download-seed").addEventListener("click", () => {
    if (demoShown && denied("inspect")) return;
    const link = document.createElement("a");
    const url = URL.createObjectURL(new Blob([seedOutput.value], { type: "application/sql" }));
    link.href = url;
    link.download = "schemadock-seed.sql";
    link.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1e4);
  }, { signal: stop.signal });
  async function runBuiltInDemo() {
    schemaInput.value = info.demo.schemaSql;
    migrationInput.value = info.demo.migrationSql;
    dryrunInput.value = info.demo.dryrunSql;
    seedInput.value = "";
    schemaFileName = void 0;
    showMessage("");
    const ask = async (url) => {
      try {
        const res = await fetch(url, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ demo: "sample" }) });
        const data = await res.json().catch(() => ({}));
        if (res.ok) return data;
        showMessage(t("requestFailed", { reason: data.error || `HTTP ${res.status}` }));
      } catch (error) {
        showMessage(t("requestFailed", { reason: error instanceof Error ? error.message : String(error) }));
      }
      return void 0;
    };
    const graph = await ask("/api/inspect");
    if (!graph) return;
    demoShown = true;
    showDemoNote($2("#demo-note"), {
      locale,
      mode: account?.mode,
      onUpgrade: () => account?.pro.openUpgrade("inspect")
    });
    renderErDiagram(graph);
    const audit = await ask("/api/audit-migration");
    if (audit) renderAudit(audit, false);
    const dryrun = await ask("/api/dryrun");
    if (dryrun) renderDryrun(dryrun, false);
    const seed = await ask("/api/seed");
    if (seed) renderSeed(seed);
  }
  async function runDemo() {
    if (account && !account.pro.isPro()) return runBuiltInDemo();
    if (!schemaInput.value.trim()) schemaInput.value = info.demo.schemaSql;
    if (!migrationInput.value.trim()) migrationInput.value = info.demo.migrationSql;
    if (!dryrunInput.value.trim()) dryrunInput.value = info.demo.dryrunSql;
    await doInspect();
    await doAudit();
    await doDryrun();
    await doSeed();
  }
  const onInspect = () => void doInspect();
  const onAudit = () => void doAudit();
  const onDryrun = () => void doDryrun();
  const onSeed = () => void doSeed();
  const onTryExample = () => void runDemo();
  const onCopyBrief = () => {
    if (demoShown && denied("inspect")) return;
    if (!hasResults()) return showMessage(t("nothingToCopy"));
    updateBrief();
    const output = $2("#agent-brief-output");
    void copy(output.value, output, t("copiedBrief"));
  };
  $2("#btn-inspect").addEventListener("click", onInspect);
  $2("#btn-audit").addEventListener("click", onAudit);
  $2("#btn-dryrun").addEventListener("click", onDryrun);
  $2("#btn-seed").addEventListener("click", onSeed);
  $2("#try-example").addEventListener("click", onTryExample);
  $2("#copy-agent-brief").addEventListener("click", onCopyBrief);
  if (query.get("demo") === "1") {
    void runDemo();
  }
  return {
    ...account && { account: { host: account.host, pro: account.pro } },
    dispose() {
      $2("#btn-inspect").removeEventListener("click", onInspect);
      $2("#btn-audit").removeEventListener("click", onAudit);
      $2("#btn-dryrun").removeEventListener("click", onDryrun);
      $2("#btn-seed").removeEventListener("click", onSeed);
      $2("#try-example").removeEventListener("click", onTryExample);
      $2("#copy-agent-brief").removeEventListener("click", onCopyBrief);
      account?.pro.dispose();
      stop.abort();
    }
  };
}

// web/main.ts
void mountPage();
