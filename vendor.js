const firebaseConfig = {
  apiKey: "AIzaSyDJpAJnpDwmgoTKFQfPcM-_viLC_2PsIBs",
  authDomain: "baharagora-market.firebaseapp.com",
  projectId: "baharagora-market",
  storageBucket: "baharagora-market.firebasestorage.app",
  messagingSenderId: "880763988361",
  appId: "1:880763988361:web:987f88ff6ee4acba955958",
  measurementId: "G-7J2D6YGGJY"
};

if (!firebase.apps.length) firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();
const db = firebase.firestore();
try { db.enablePersistence({ synchronizeTabs: true }).catch(() => {}); } catch (e) {}

const DEFAULT_STORE_SVG = '<svg viewBox="0 0 64 64" fill="none"><rect x="12" y="22" width="40" height="30" rx="5" fill="#FFF" fill-opacity=".16" stroke="#FFF" stroke-width="2.5"/><path d="M8 22L14 12H50L56 22H8Z" fill="#A7F3D0" stroke="#FFF" stroke-width="2.5"/><rect x="25" y="34" width="14" height="18" rx="2" fill="#FFF"/></svg>';
const FALLBACK_PROD_SVG = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#047857" stroke-width="2"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/></svg>';

const safeJSON = (k, fb) => {
  try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : fb; }
  catch (e) { return fb; }
};
const saveJSON = (k, v) => {
  try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {}
};
const todayKey = () => {
  const d = new Date();
  return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
};
const getYouTubeVideoId = (url) => {
  if (!url) return "";
  const m = String(url).trim().match(/(?:youtube\.com\/(?:watch\?v=|shorts\/|embed\/|live\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/);
  return m ? m[1] : (/^[a-zA-Z0-9_-]{11}$/.test(url.trim()) ? url.trim() : "");
};

const I18N = {
  hi: {
    langBtn: "English", logout: "अकाउंट से लॉगआउट करें (Logout)",
    pendingBadge: "दुकान रजिस्टर होना बाकी है", approvalPendingBadge: "एडमिन अप्रूवल पेंडिंग है",
    suspendedBadge: "दुकान सस्पेंड (रोकी गई) है", liveBadge: "BAHARAGORA MARKET पर लाइव",
    defStoreName: "आपकी दुकान का नाम", defStoreMeta: "'मेरी दुकान' पेज पर जाकर जानकारी भरें",
    statProds: "कुल प्रोडक्ट", statOrders: "लाइव ऑर्डर", statMin: "मिनिमम ऑर्डर", noMin: "कोई सीमा नहीं",
    btnOpenAdd: "नया प्रोडक्ट जोड़ें (+ Add Product)", addProdTitle: "नया प्रोडक्ट जोड़ें", editProdTitle: "प्रोडक्ट एडिट करें",
    lblProdName: "प्रोडक्ट का नाम", lblProdCat: "प्रोडक्ट कैटेगरी (चुनें या नई कैटेगरी लिखें)",
    lblImgUrl: "प्रोडक्ट फोटो (दाईं ओर UPLOAD बटन दबाकर अपलोड करें या लिंक डालें)",
    lblUnit: "मात्रा / पैक (Unit)", lblSinglePrice: "1 पीस की कीमत (Rs.)",
    bulkTitle: "ज्यादा पीस लेने पर छूट (Bulk Offer - Optional)", lblBulkQty: "कम से कम पीस (Min Qty)",
    lblBulkPrice: "प्रति पीस रेट (Rs. / Pc)", lblBazaar: "Bazaar Rate बैज दिखाएं (सही बाज़ार दाम)",
    btnPublish: "प्रोडक्ट लाइव करें", btnUpdateProd: "प्रोडक्ट अपडेट करें", btnCancelEdit: "कैंसिल",
    myProdsTitle: "आपकी दुकान के प्रोडक्ट्स", liveOrdersTitle: "Current Live Orders (चालू ऑर्डर्स)",
    pastOrdersTitle: "Past Orders (पुराने / पूरे हुए ऑर्डर्स)", regStoreTitle: "अपनी दुकान रजिस्टर / अपडेट करें",
    lblStoreName: "दुकान का नाम", lblStoreLogo: "दुकान का लोगो लिंक (Store Logo URL - Optional)",
    lblStoreCat: "दुकान की कैटेगरी", lblStorePhone: "दुकानदार मोबाइल नंबर",
    lblStoreArea: "बहरागोड़ा में पता (Area)", lblDelTime: "डिलीवरी समय",
    lblMinOrder: "मिनिमम ऑर्डर (Rs. - 0 = कोई सीमा नहीं)", lblPartnerCode: "आपका हेल्पर / पार्टनर कोड (6-Digit)",
    btnRemovePartner: "हटाएं", partnerCodeHint: "पार्टनर का 6-अंकों का कोड डालें या खाली छोड़कर हटाएं।",
    btnSaveStore: "दुकान सेव करें (Save Store)", navHome: "प्रोडक्ट्स", navOrders: "ऑर्डर्स", navStore: "मेरी दुकान",
    emptyProds: "अभी तक कोई प्रोडक्ट नहीं जोड़ा गया है। ऊपर '+ Add Product' बटन दबाकर सामान जोड़ें।",
    emptyLiveOrders: "अभी कोई लाइव ऑर्डर नहीं है।", emptyPastOrders: "अभी कोई पुराना ऑर्डर नहीं है।",
    editBtn: "एडिट", delBtn: "हटाएं", cancelOrdBtn: "ऑर्डर कैंसिल", callAgentBtn: "Call Delivery Agent",
    selfDelBtn: "अपना Boy (Self)", agentCalledTag: "Delivery Partner को भेजा गया",
    selfDelTag: "Self Delivery (अपना Boy)", lockedTag: "Final Locked", itemsWord: "सामान", ordersWord: "ऑर्डर",
    installSub: "होम स्क्रीन पर इंस्टॉल करें"
  },
  en: {
    langBtn: "हिंदी", logout: "Logout from Account",
    pendingBadge: "Store Registration Pending", approvalPendingBadge: "Admin Approval Pending",
    suspendedBadge: "Store Suspended", liveBadge: "LIVE ON BAHARAGORA MARKET",
    defStoreName: "Your Store Name", defStoreMeta: "Go to 'My Store' page to register your shop",
    statProds: "Total Products", statOrders: "Live Orders", statMin: "Min Order", noMin: "No Limit",
    btnOpenAdd: "Add New Product (+)", addProdTitle: "Add New Product", editProdTitle: "Edit Product",
    lblProdName: "Product Name", lblProdCat: "Product Category (Pick existing or type new)",
    lblImgUrl: "Product Photo (Tap UPLOAD button on right or paste URL)",
    lblUnit: "Pack Size / Unit", lblSinglePrice: "1 Piece Price (Rs.)",
    bulkTitle: "Bulk Quantity Offer (Optional)", lblBulkQty: "Min Quantity (Pcs)",
    lblBulkPrice: "Offer Price / Pc (Rs.)", lblBazaar: "Show Bazaar Rate badge",
    btnPublish: "Publish Product", btnUpdateProd: "Update Product", btnCancelEdit: "Cancel",
    myProdsTitle: "Your Store Products", liveOrdersTitle: "Current Live Orders",
    pastOrdersTitle: "Past Orders", regStoreTitle: "Register / Update Your Store",
    lblStoreName: "Store Name", lblStoreLogo: "Store Logo Image URL (Optional)",
    lblStoreCat: "Store Category", lblStorePhone: "Owner Mobile Number",
    lblStoreArea: "Area in Baharagora", lblDelTime: "Delivery Time",
    lblMinOrder: "Minimum Order (Rs. - 0 = No Limit)", lblPartnerCode: "Your Helper / Partner Code (6-Digit)",
    btnRemovePartner: "Remove", partnerCodeHint: "Enter partner's 6-digit code or leave blank to disconnect.",
    btnSaveStore: "Save Store", navHome: "Products", navOrders: "Orders", navStore: "My Store",
    emptyProds: "No products added yet. Tap '+ Add Product' above to add items.",
    emptyLiveOrders: "No active live orders right now.", emptyPastOrders: "No past orders yet.",
    editBtn: "Edit", delBtn: "Delete", cancelOrdBtn: "Cancel Order", callAgentBtn: "Call Delivery Agent",
    selfDelBtn: "Self Delivery", agentCalledTag: "Sent to Delivery Partner",
    selfDelTag: "Self Delivery Boy", lockedTag: "Final Locked", itemsWord: "items", ordersWord: "orders",
    installSub: "Install on Home Screen"
  }
};

const BOS = {
  lang: localStorage.getItem("bos_lang") || "hi",
  vendor: safeJSON("bos_vendor_user", null),
  store: safeJSON("bos_store_cache", null),
  orders: safeJSON("bos_orders_cache", []),
  storeFormFilled: false,
  editingProdId: null,
  lastSeenImgUrl: "",
  deferredPrompt: null,
  ytShownId: "",

  esc(str) {
    return String(str || "").replace(/[&<>"']/g, m => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    }[m]));
  },

  t(k) { return (I18N[this.lang] && I18N[this.lang][k]) || I18N.hi[k] || k; },

  toast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(this._toastTimer);
    this._toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
  },

  initPWA() {
    if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(() => {});
    const isStandalone = window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;
    const banner = document.getElementById("installBanner");
    if (banner && !isStandalone && sessionStorage.getItem("bos_inst_dismissed") !== "1") banner.classList.add("v");
    window.addEventListener("beforeinstallprompt", e => {
      e.preventDefault();
      this.deferredPrompt = e;
      if (banner && !isStandalone) banner.classList.add("v");
    });
  },

  async triggerInstall() {
    if (this.deferredPrompt) {
      this.deferredPrompt.prompt();
      await this.deferredPrompt.userChoice;
      this.deferredPrompt = null;
      const b = document.getElementById("installBanner");
      if (b) b.classList.remove("v");
    } else {
      const m = document.getElementById("iosInstallModal");
      if (m) m.classList.add("open");
    }
  },

  dismissInstall() {
    const b = document.getElementById("installBanner");
    if (b) b.classList.remove("v");
    sessionStorage.setItem("bos_inst_dismissed", "1");
  },

  // Vendor YouTube Popup (runs on home.html; shares hide key with index.html)
  initYtPopup() {
    if (document.body.dataset.page !== "home") return;
    const cached = safeJSON("bos_yt_cfg", {});
    if (cached.vendorYtVideoUrl) this.maybeShowYtPopup(cached.vendorYtVideoUrl, cached.vendorYtVideoRatio);

    db.collection("settings").doc("homeConfig").onSnapshot(doc => {
      if (!doc.exists) return;
      const d = doc.data();
      const cfg = {
        vendorYtVideoUrl: d.vendorYtVideoUrl || "",
        vendorYtVideoRatio: d.vendorYtVideoRatio || "16/9"
      };
      saveJSON("bos_yt_cfg", cfg);
      if (cfg.vendorYtVideoUrl) this.maybeShowYtPopup(cfg.vendorYtVideoUrl, cfg.vendorYtVideoRatio);
    }, () => {});
  },

  maybeShowYtPopup(url, ratio) {
    const modal = document.getElementById("ytPopupModal");
    const box = document.getElementById("ytPopupBox");
    const frame = document.getElementById("ytFrameBox");
    if (!modal || !box || !frame || !url) return;

    const id = getYouTubeVideoId(url);
    if (!id || id === this.ytShownId || localStorage.getItem("bos_yt_hide_" + id) === todayKey()) return;

    this.ytShownId = id;
    const isShort = ratio === "9/16";
    box.style.maxWidth = isShort ? "300px" : "420px";
    frame.style.aspectRatio = isShort ? "9/16" : "16/9";
    frame.innerHTML = `<iframe src="https://www.youtube.com/embed/${id}?autoplay=1&rel=0&playsinline=1" style="width:100%;height:100%;border:0" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>`;
    modal.dataset.vid = id;
    modal.classList.add("open");
  },

  closeYtPopup() {
    const modal = document.getElementById("ytPopupModal");
    const frame = document.getElementById("ytFrameBox");
    const chk = document.getElementById("ytDontShowChk");
    if (!modal) return;
    const id = modal.dataset.vid;
    if (id && chk && chk.checked) localStorage.setItem("bos_yt_hide_" + id, todayKey());
    if (frame) frame.innerHTML = "";
    modal.classList.remove("open");
  },

  applyLang() {
    document.documentElement.lang = this.lang;
    const lb = document.getElementById("langBtnText");
    if (lb) lb.textContent = this.t("langBtn");
    document.querySelectorAll("[data-i18n]").forEach(el => {
      const k = el.getAttribute("data-i18n");
      if (k) el.textContent = this.t(k);
    });
    this.updateFormModeUI();
    const page = document.body.dataset.page;
    if (page === "home") this.renderHome();
    if (page === "orders") this.renderOrders();
    if (page === "store") this.renderStoreHeader();
  },

  toggleLang() {
    this.lang = this.lang === "hi" ? "en" : "hi";
    localStorage.setItem("bos_lang", this.lang);
    this.applyLang();
  },

  hydrateCache() {
    const lbl = document.getElementById("vendorOwnerLabel");
    if (lbl && this.vendor && this.vendor.ownerName) lbl.textContent = this.vendor.ownerName;
    const page = document.body.dataset.page;
    if (page === "home" && this.store) this.renderHome();
    if (page === "orders" && this.orders.length) this.renderOrders();
    if (page === "store" && this.store) {
      this.storeFormFilled = true;
      this.fillStorePage();
    }
  },

  init() {
    this.initPWA();
    this.applyLang();
    this.hydrateCache();
    this.initYtPopup();

    const page = document.body.dataset.page;
    if (page === "home") {
      setInterval(() => {
        const drawer = document.getElementById("prodFormDrawer");
        if (!drawer || !drawer.classList.contains("open")) return;
        const inp = document.getElementById("pImgUrl");
        if (inp) {
          const val = inp.value.trim();
          if (val !== this.lastSeenImgUrl) {
            this.lastSeenImgUrl = val;
            this.previewImg(val);
            if (val) this.toast(this.lang === "hi" ? "फोटो लिंक जुड़ गया!" : "Photo link added!");
          }
        }
      }, 600);
    }

    auth.onAuthStateChanged((user) => {
      if (!user) {
        localStorage.removeItem("bos_vendor_user");
        localStorage.removeItem("bos_store_cache");
        localStorage.removeItem("bos_orders_cache");
        window.location.replace("index.html");
        return;
      }

      // Clear stale cache if a different account logs in on this device
      if (this.vendor && this.vendor.uid && this.vendor.uid !== user.uid) {
        this.store = null;
        this.orders = [];
        this.storeFormFilled = false;
        localStorage.removeItem("bos_store_cache");
        localStorage.removeItem("bos_orders_cache");
      }

      this.vendor = {
        uid: user.uid,
        ownerName: user.displayName || "Baharagora Vendor",
        email: user.email || "",
        photo: user.photoURL || ""
      };
      saveJSON("bos_vendor_user", this.vendor);

      const lbl = document.getElementById("vendorOwnerLabel");
      if (lbl) lbl.textContent = this.vendor.ownerName;

      this.ensureVendorDoc();
      this.listenStore();
      if (page === "home" || page === "orders") this.listenOrders();
    });
  },

  async ensureVendorDoc() {
    if (!this.vendor) return;
    try {
      await db.collection("vendors").doc(this.vendor.uid).set({
        uid: this.vendor.uid,
        ownerName: this.vendor.ownerName,
        email: this.vendor.email,
        photo: this.vendor.photo,
        lastLogin: firebase.firestore.FieldValue.serverTimestamp()
      }, { merge: true });
    } catch (err) {}
  },

  async logout() {
    await auth.signOut();
    localStorage.removeItem("bos_vendor_user");
    localStorage.removeItem("bos_store_cache");
    localStorage.removeItem("bos_orders_cache");
    window.location.replace("index.html");
  },

  listenStore() {
    if (!this.vendor) return;
    db.collection("stores").doc(this.vendor.uid).onSnapshot((snap) => {
      this.store = snap.exists ? { id: snap.id, ...snap.data() } : null;
      const hasStore = Boolean(this.store && String(this.store.name || "").trim());
      localStorage.setItem("bos_has_store_" + this.vendor.uid, hasStore ? "1" : "0");
      if (this.store) saveJSON("bos_store_cache", this.store);
      else localStorage.removeItem("bos_store_cache");

      const page = document.body.dataset.page;
      if ((page === "home" || page === "orders") && !hasStore) {
        window.location.replace("store.html");
        return;
      }

      if (page === "home") this.renderHome();
      if (page === "store") {
        this.renderStoreHeader();
        if (!this.storeFormFilled && this.store) {
          this.storeFormFilled = true;
          this.fillStorePage();
        }
      }
    }, (err) => {
      this.toast("Firestore Read Error: " + err.code);
    });
  },

  isStoreApproved(storeObj) {
    if (!storeObj || !storeObj.name) return false;
    return storeObj.isApproved !== false && storeObj.status !== "pending";
  },

  renderStoreHeader() {
    const badge = document.getElementById("storeLiveBadge");
    const heroName = document.getElementById("heroStoreName");
    const heroMeta = document.getElementById("heroStoreMeta");
    const heroLogoBox = document.getElementById("heroStoreLogo");
    if (!badge || !heroName || !heroMeta) return;

    if (this.store && this.store.name) {
      const minOrd = Number(this.store.minOrder || 0);
      const isPending = !this.isStoreApproved(this.store);
      const isSuspended = Boolean(this.store.isSuspended);

      if (isPending) { badge.textContent = this.t("approvalPendingBadge"); badge.classList.add("pending"); }
      else if (isSuspended) { badge.textContent = this.t("suspendedBadge"); badge.classList.add("pending"); }
      else { badge.textContent = this.t("liveBadge"); badge.classList.remove("pending"); }

      heroName.textContent = this.store.name;
      heroMeta.textContent = `${this.store.category} • ${this.store.area} • ${this.store.time}` +
        (minOrd > 0 ? ` • Min: Rs. ${minOrd}` : "") +
        (this.store.partnerReferralCode ? ` • Partner: ${this.store.partnerReferralCode}` : "");

      if (heroLogoBox) {
        heroLogoBox.innerHTML = this.store.logo
          ? `<img src="${this.esc(this.store.logo)}" alt="${this.esc(this.store.name)}" loading="lazy" decoding="async" style="width:100%;height:100%;object-fit:cover;border-radius:14px" onerror="this.style.display='none';if(this.nextElementSibling)this.nextElementSibling.style.display='flex'"/><span style="display:none;width:100%;height:100%;align-items:center;justify-content:center">${DEFAULT_STORE_SVG}</span>`
          : DEFAULT_STORE_SVG;
      }
    } else {
      badge.textContent = this.t("pendingBadge");
      badge.classList.add("pending");
      heroName.textContent = this.t("defStoreName");
      heroMeta.textContent = this.t("defStoreMeta");
    }
  },

  previewImg(url) {
    const img = document.getElementById("imgPreviewTag");
    const svg = document.getElementById("imgPreviewSvg");
    if (!img || !svg) return;
    const clean = (url || "").trim();
    this.lastSeenImgUrl = clean;
    if (!clean) { img.style.display = "none"; svg.style.display = "block"; return; }
    img.onload = () => { svg.style.display = "none"; img.style.display = "block"; };
    img.onerror = () => { img.style.display = "none"; svg.style.display = "block"; };
    img.src = clean;
  },

  previewStoreLogo(url) {
    const img = document.getElementById("sLogoPrevImg");
    const svg = document.getElementById("sLogoPrevSvg");
    if (!img || !svg) return;
    const clean = (url || "").trim();
    if (!clean) { img.style.display = "none"; svg.style.display = "block"; return; }
    img.onload = () => { svg.style.display = "none"; img.style.display = "block"; };
    img.onerror = () => { img.style.display = "none"; svg.style.display = "block"; };
    img.src = clean;
  },

  renderCategorySuggestions() {
    const products = (this.store && Array.isArray(this.store.products)) ? this.store.products : [];
    const customCats = products.map(p => (p.category || "").trim()).filter(Boolean);
    const baseCats = ["Biscuit", "Snacks", "Oil & Spices", "Atta & Rice", "Cold Drinks", "Dairy & Bakery", "Daily Needs"];
    const uniqueCats = Array.from(new Set([...customCats, ...baseCats]));
    const dl = document.getElementById("storeCategoryList");
    if (dl) dl.innerHTML = uniqueCats.map(c => `<option value="${this.esc(c)}"></option>`).join("");
    const chipsWrap = document.getElementById("vendorCatChips");
    if (chipsWrap) {
      chipsWrap.innerHTML = uniqueCats.slice(0, 8).map(c =>
        `<button type="button" class="cat-chip" onclick="document.getElementById('pCategory').value='${this.esc(c).replace(/'/g, "\\'")}'">${this.esc(c)}</button>`
      ).join("");
    }
  },

  openProductForm() {
    const drawer = document.getElementById("prodFormDrawer");
    const openBtn = document.getElementById("openProdFormBtn");
    if (drawer) drawer.classList.add("open");
    if (openBtn) openBtn.style.display = "none";
    this.renderCategorySuggestions();
    this.updateFormModeUI();
  },

  closeProductForm() {
    const drawer = document.getElementById("prodFormDrawer");
    const openBtn = document.getElementById("openProdFormBtn");
    if (drawer) drawer.classList.remove("open");
    if (openBtn) openBtn.style.display = "flex";
  },

  updateFormModeUI() {
    const titleEl = document.getElementById("prodFormTitle");
    const subBtn = document.getElementById("prodSubmitBtn");
    const cancelBtn = document.getElementById("cancelEditBtn");
    if (!titleEl || !subBtn) return;
    if (this.editingProdId) {
      titleEl.textContent = this.t("editProdTitle");
      subBtn.textContent = this.t("btnUpdateProd");
    } else {
      titleEl.textContent = this.t("addProdTitle");
      subBtn.textContent = this.t("btnPublish");
    }
    if (cancelBtn) {
      cancelBtn.textContent = this.t("btnCancelEdit");
      cancelBtn.style.display = "inline-flex";
    }
  },

  editProduct(prodId) {
    if (!this.store || !Array.isArray(this.store.products)) return;
    const prod = this.store.products.find(p => p.id === prodId);
    if (!prod) return;
    this.editingProdId = prodId;
    this.openProductForm();
    document.getElementById("pName").value = prod.name || "";
    const catInp = document.getElementById("pCategory");
    if (catInp) catInp.value = prod.category || "";
    document.getElementById("pImgUrl").value = prod.image || "";
    document.getElementById("pUnit").value = prod.unit || "";
    document.getElementById("pPrice").value = prod.price || "";
    document.getElementById("pBulkQty").value = prod.bulkQty || "";
    document.getElementById("pBulkPrice").value = prod.bulkPrice || "";
    document.getElementById("pBazaar").checked = Boolean(prod.bazaar);
    this.previewImg(prod.image || "");
    this.updateFormModeUI();
    window.scrollTo({ top: 0, behavior: "smooth" });
    this.toast(this.lang === "hi" ? "ऊपर फॉर्म में प्रोडक्ट एडिट करें" : "Edit product details in the form above");
  },

  cancelEdit() {
    this.editingProdId = null;
    ["pName", "pCategory", "pImgUrl", "pUnit", "pPrice", "pBulkQty", "pBulkPrice"].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.value = "";
    });
    const bzInp = document.getElementById("pBazaar");
    if (bzInp) bzInp.checked = true;
    this.previewImg("");
    this.updateFormModeUI();
    this.closeProductForm();
  },

  renderHome() {
    this.renderStoreHeader();
    this.renderCategorySuggestions();
    const products = (this.store && Array.isArray(this.store.products)) ? this.store.products : [];
    const minOrd = (this.store && this.store.minOrder) ? Number(this.store.minOrder) : 0;
    const liveCount = this.orders.filter(o => !this.isOrderFinal(o.status)).length;
    const sp = document.getElementById("statProducts");
    const so = document.getElementById("statOrders");
    const sm = document.getElementById("statMinOrder");
    const pb = document.getElementById("prodCountBadge");
    if (sp) sp.textContent = products.length;
    if (so) so.textContent = liveCount;
    if (sm) sm.textContent = minOrd > 0 ? `Rs. ${minOrd}` : this.t("noMin");
    if (pb) pb.textContent = `${products.length} ${this.t("itemsWord")}`;

    const wrap = document.getElementById("productsListWrap");
    if (!wrap) return;
    if (!products.length) {
      wrap.innerHTML = `<div class="empty-box">${this.t("emptyProds")}</div>`;
      return;
    }

    wrap.innerHTML = `<div class="prod-list">${products.map(p => {
      const hasBulk = p.bulkQty && p.bulkPrice && Number(p.bulkQty) >= 2 && Number(p.bulkPrice) > 0;
      const bulkText = hasBulk
        ? (this.lang === "hi" ? `${p.bulkQty}+ पीस लेने पर Rs. ${p.bulkPrice}/पीस` : `Buy ${p.bulkQty}+ pcs @ Rs. ${p.bulkPrice}/pc`)
        : "";
      return `
        <div class="prod-item">
          <div class="prod-left">
            <div class="prod-thumb">
              ${p.image
                ? `<img src="${this.esc(p.image)}" alt="${this.esc(p.name)}" loading="lazy" decoding="async" onerror="this.style.display='none';if(this.nextElementSibling)this.nextElementSibling.style.display='flex'" /><span style="display:none;align-items:center;justify-content:center">${FALLBACK_PROD_SVG}</span>`
                : FALLBACK_PROD_SVG}
            </div>
            <div style="min-width:0;">
              <div class="p-name">${this.esc(p.name)}</div>
              <div class="p-meta">${this.esc(p.unit)} • <strong>Rs. ${Number(p.price || 0)}</strong></div>
              <div>
                ${p.category ? `<span class="cat-tag">${this.esc(p.category)}</span>` : ""}
                ${hasBulk ? `<span class="bulk-tag">${this.esc(bulkText)}</span>` : ""}
                ${p.bazaar ? `<span class="bazaar-tag">Bazaar Rate</span>` : ""}
              </div>
            </div>
          </div>
          <div class="prod-actions">
            <button type="button" class="edit-btn" onclick="BOS.editProduct('${this.esc(p.id)}')">${this.t("editBtn")}</button>
            <button type="button" class="del-btn" onclick="BOS.deleteProduct('${this.esc(p.id)}')">${this.t("delBtn")}</button>
          </div>
        </div>
      `;
    }).join("")}</div>`;
  },

  async saveProduct(e) {
    e.preventDefault();
    if (!this.vendor) return;
    if (!this.store || !this.store.name) {
      this.toast(this.lang === "hi" ? "पहले 'मेरी दुकान' पेज पर दुकान रजिस्टर करें" : "Register your store on 'My Store' page first");
      setTimeout(() => { window.location.replace("store.html"); }, 1000);
      return;
    }

    const name = document.getElementById("pName").value.trim();
    const catInp = document.getElementById("pCategory");
    const category = catInp ? (catInp.value.trim() || "General Items") : "General Items";
    const image = document.getElementById("pImgUrl").value.trim();
    const unit = document.getElementById("pUnit").value.trim();
    const price = Number(document.getElementById("pPrice").value);
    const bulkQty = Number(document.getElementById("pBulkQty").value || 0);
    const bulkPrice = Number(document.getElementById("pBulkPrice").value || 0);
    const bazaar = document.getElementById("pBazaar").checked;

    const existing = Array.isArray(this.store.products) ? this.store.products : [];
    const oldProd = this.editingProdId ? existing.find(p => p.id === this.editingProdId) : null;

    const prodData = {
      ...(oldProd || {}),
      id: this.editingProdId || ("prd-" + Date.now()),
      name, category, image, unit, price, bazaar
    };
    if (bulkQty >= 2 && bulkPrice > 0) { prodData.bulkQty = bulkQty; prodData.bulkPrice = bulkPrice; }
    else { delete prodData.bulkQty; delete prodData.bulkPrice; }

    const updatedProducts = this.editingProdId
      ? existing.map(p => (p.id === this.editingProdId ? prodData : p))
      : [prodData, ...existing];

    try {
      await db.collection("stores").doc(this.vendor.uid).set({
        products: updatedProducts,
        updatedAt: firebase.firestore.FieldValue.serverTimestamp()
      }, { merge: true });
      const wasEditing = Boolean(this.editingProdId);
      this.store.products = updatedProducts;
      saveJSON("bos_store_cache", this.store);
      this.cancelEdit();
      this.renderHome();
      this.toast(wasEditing
        ? (this.lang === "hi" ? "प्रोडक्ट अपडेट हो गया!" : "Product updated!")
        : (this.lang === "hi" ? "प्रोडक्ट सेव हो गया!" : "Product saved!"));
    } catch (err) {
      this.toast("Save Error: " + err.code + " - " + err.message);
    }
  },

  async deleteProduct(prodId) {
    if (!this.vendor || !this.store) return;
    const updatedProducts = (this.store.products || []).filter(p => p.id !== prodId);
    try {
      await db.collection("stores").doc(this.vendor.uid).set({
        products: updatedProducts,
        updatedAt: firebase.firestore.FieldValue.serverTimestamp()
      }, { merge: true });
      if (this.editingProdId === prodId) this.cancelEdit();
      this.store.products = updatedProducts;
      saveJSON("bos_store_cache", this.store);
      this.renderHome();
      this.toast(this.lang === "hi" ? "प्रोडक्ट हटा दिया गया" : "Product deleted");
    } catch (err) {
      this.toast("Delete Error: " + err.code);
    }
  },

  fillStorePage() {
    this.renderStoreHeader();
    if (!this.store) return;
    document.getElementById("sName").value = this.store.name || "";
    const logoInp = document.getElementById("sLogo");
    if (logoInp) { logoInp.value = this.store.logo || ""; this.previewStoreLogo(this.store.logo || ""); }
    document.getElementById("sCat").value = this.store.category || "Grocery";
    document.getElementById("sPhone").value = this.store.phone || "";
    document.getElementById("sArea").value = this.store.area || "";
    document.getElementById("sTime").value = this.store.time || "25 mins";
    document.getElementById("sMinOrder").value = Number(this.store.minOrder || 0);
    const pCodeInp = document.getElementById("sPartnerCode");
    if (pCodeInp) pCodeInp.value = this.store.partnerReferralCode || "";
  },

  async removePartnerCode() {
    const inp = document.getElementById("sPartnerCode");
    if (inp) inp.value = "";
    if (!this.vendor || !this.store) {
      this.toast(this.lang === "hi" ? "पार्टनर कोड खाली किया गया" : "Partner code cleared");
      return;
    }
    try {
      await db.collection("stores").doc(this.vendor.uid).set({
        partnerReferralCode: "",
        updatedAt: firebase.firestore.FieldValue.serverTimestamp()
      }, { merge: true });
      this.store.partnerReferralCode = "";
      saveJSON("bos_store_cache", this.store);
      this.renderStoreHeader();
      this.toast(this.lang === "hi" ? "पार्टनर हटा दिया गया!" : "Partner disconnected!");
    } catch (err) {
      this.toast("Error: " + err.code);
    }
  },

  async saveStore(e) {
    e.preventDefault();
    if (!this.vendor) return;

    const pCodeInp = document.getElementById("sPartnerCode");
    const partnerCode = pCodeInp ? pCodeInp.value.replace(/[^0-9]/g, "").trim() : "";
    if (partnerCode && partnerCode.length !== 6) {
      this.toast(this.lang === "hi" ? "पार्टनर कोड पूरे 6 अंकों का होना चाहिए (या खाली छोड़ें)" : "Partner code must be 6 digits (or leave blank)");
      return;
    }

    const isFirstJoin = !this.store || !String(this.store.name || "").trim();
    let alreadyApproved = this.isStoreApproved(this.store);

    if (!isFirstJoin && !alreadyApproved) {
      try {
        const fresh = await db.collection("stores").doc(this.vendor.uid).get();
        if (fresh.exists && this.isStoreApproved(fresh.data())) alreadyApproved = true;
      } catch (err) {}
    }

    const storePayload = {
      id: this.vendor.uid,
      uid: this.vendor.uid,
      ownerName: this.vendor.ownerName,
      ownerEmail: this.vendor.email,
      name: document.getElementById("sName").value.trim(),
      logo: document.getElementById("sLogo").value.trim(),
      category: document.getElementById("sCat").value,
      phone: document.getElementById("sPhone").value.trim(),
      area: document.getElementById("sArea").value.trim(),
      time: document.getElementById("sTime").value.trim(),
      minOrder: Math.max(0, Number(document.getElementById("sMinOrder").value || 0)),
      bg: (this.store && this.store.bg) ? this.store.bg : "linear-gradient(135deg,#064E3B,#10B981)",
      partnerReferralCode: partnerCode,
      svg: DEFAULT_STORE_SVG,
      rating: (this.store && this.store.rating) ? this.store.rating : "4.8",
      products: (this.store && Array.isArray(this.store.products)) ? this.store.products : [],
      isSuspended: (this.store && this.store.isSuspended) ? true : false,
      updatedAt: firebase.firestore.FieldValue.serverTimestamp()
    };

    if (isFirstJoin) {
      storePayload.isApproved = false;
      storePayload.status = "pending";
      storePayload.createdAt = firebase.firestore.FieldValue.serverTimestamp();
    } else if (alreadyApproved) {
      storePayload.isApproved = true;
      storePayload.status = "active";
    } else {
      storePayload.isApproved = false;
      storePayload.status = "pending";
    }

    try {
      await db.collection("stores").doc(this.vendor.uid).set(storePayload, { merge: true });
      this.store = { ...(this.store || {}), ...storePayload };
      saveJSON("bos_store_cache", this.store);
      localStorage.setItem("bos_has_store_" + this.vendor.uid, "1");
      this.renderStoreHeader();

      if (isFirstJoin) {
        this.toast(this.lang === "hi" ? "दुकान सेव हो गई! डैशबोर्ड खुल रहा है..." : "Store saved! Opening dashboard...");
        setTimeout(() => { window.location.replace("home.html"); }, 450);
      } else if (alreadyApproved) {
        this.toast(this.lang === "hi" ? "दुकान अपडेट हो गई! (बिना अप्रूवल के लाइव)" : "Store updated live!");
      } else {
        this.toast(this.lang === "hi" ? "अपडेट सेव हो गया! (पहली बार अप्रूवल बाकी है)" : "Updated! Waiting for first-time Admin approval.");
      }
    } catch (err) {
      this.toast("Store Save Error: " + err.code + " - " + err.message);
    }
  },

  isOrderFinal(status) {
    const s = String(status || "").toLowerCase();
    return s.includes("delivered") || s.includes("cancel");
  },

  listenOrders() {
    if (!this.vendor) return;
    const myUid = this.vendor.uid;
    db.collection("orders").limit(150).onSnapshot((snap) => {
      const all = snap.docs.map(d => ({ docId: d.id, ...d.data() }));
      this.orders = all.filter(o =>
        (o.storeId === myUid) ||
        (Array.isArray(o.storeIds) && o.storeIds.includes(myUid)) ||
        (Array.isArray(o.itemsDetailed) && o.itemsDetailed.some(it => it.storeId === myUid))
      );
      this.orders.sort((a, b) => {
        const ta = a.ts || (a.createdAt && a.createdAt.seconds ? a.createdAt.seconds * 1000 : 0);
        const tb = b.ts || (b.createdAt && b.createdAt.seconds ? b.createdAt.seconds * 1000 : 0);
        return tb - ta;
      });
      saveJSON("bos_orders_cache", this.orders);
      const liveCount = this.orders.filter(o => !this.isOrderFinal(o.status)).length;
      const so = document.getElementById("statOrders");
      if (so) so.textContent = liveCount;
      if (document.body.dataset.page === "orders") this.renderOrders();
    }, (err) => {
      this.toast("Orders Read Error: " + err.code);
    });
  },

  renderOrderCard(o) {
    const st = o.status || "Confirmed • Out in 25 mins";
    const isCancelled = st.toLowerCase().includes("cancel");
    const isDelivered = st.toLowerCase().includes("delivered");
    const isLocked = isCancelled || isDelivered;
    const myUid = this.vendor ? this.vendor.uid : "";
    let itemText = Array.isArray(o.items) ? o.items.join(", ") : "";
    if (Array.isArray(o.itemsDetailed) && o.itemsDetailed.length > 0) {
      const mine = o.itemsDetailed.filter(it => it.storeId === myUid);
      if (mine.length > 0) itemText = mine.map(it => `${it.name} (${it.unit}) x${it.qty}`).join(", ");
    }
    const delMode = o.deliveryMode || "";
    const delStatus = o.deliveryStatus || "";

    return `
      <div class="ord-card ${isLocked ? "locked" : ""}">
        <div class="ord-top">
          <div>
            <span class="ord-id">Order #${this.esc(o.id || o.docId)}</span>
            ${delMode === "Delivery Partner"
              ? `<span class="del-badge partner">${this.t("agentCalledTag")}${delStatus ? " • " + this.esc(delStatus) : ""}</span>`
              : (delMode === "Self Delivery" ? `<span class="del-badge self">${this.t("selfDelTag")}</span>` : "")}
          </div>
          <span class="ord-st ${isCancelled ? "cancelled" : (isDelivered ? "delivered" : "")}">${this.esc(st)}</span>
        </div>
        <div class="ord-body-grid">
          <div class="ord-left">
            <div class="ord-info">
              ${this.lang === "hi" ? "ग्राहक" : "Customer"}: <strong>${this.esc(o.customer || "Customer")}</strong> • ${this.lang === "hi" ? "मोबाइल" : "Mobile"}: <a href="tel:${this.esc(o.phone || "")}" style="color:var(--em);font-weight:800">${this.esc(o.phone || "-")}</a><br/>
              ${this.lang === "hi" ? "पता" : "Address"}: ${this.esc(o.address || "Baharagora")} • ${this.esc(o.date || "")}
            </div>
            <div class="ord-items">${this.esc(itemText)}</div>
            <strong style="font-size:14.5px; color:${isCancelled ? "var(--dng)" : "var(--emd)"};">
              ${this.lang === "hi" ? "कुल बिल" : "Total"}: Rs. ${Number(o.total || 0)}
            </strong>
          </div>
          <div class="ord-right">
            ${isLocked
              ? `<div class="locked-pill">${this.t("lockedTag")}</div>`
              : `
                <button type="button" class="agent-btn ${delMode === "Delivery Partner" ? "sent" : ""}" onclick="BOS.requestDeliveryAgent('${this.esc(o.docId)}')">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3"><rect x="1" y="3" width="15" height="13"></rect><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"></polygon><circle cx="5.5" cy="18.5" r="2.5"></circle><circle cx="18.5" cy="18.5" r="2.5"></circle></svg>
                  <span>${this.t("callAgentBtn")}</span>
                </button>
                <button type="button" class="self-btn ${delMode === "Self Delivery" ? "active" : ""}" onclick="BOS.assignSelfDelivery('${this.esc(o.docId)}')"><span>${this.t("selfDelBtn")}</span></button>
                <select class="st-select" onchange="BOS.updateOrderStatus('${this.esc(o.docId)}', this.value)">
                  <option value="Confirmed • Out in 25 mins" ${st === "Confirmed • Out in 25 mins" ? "selected" : ""}>Confirmed</option>
                  <option value="Packing Order" ${st === "Packing Order" ? "selected" : ""}>Packing Order</option>
                  <option value="Out for Delivery" ${st === "Out for Delivery" ? "selected" : ""}>Out for Delivery</option>
                  <option value="Delivered">Delivered (Final)</option>
                </select>
                <button type="button" class="cancel-ord-btn" onclick="BOS.cancelOrder('${this.esc(o.docId)}')">${this.t("cancelOrdBtn")}</button>
              `
            }
          </div>
        </div>
      </div>
    `;
  },

  renderOrders() {
    const liveOrders = this.orders.filter(o => !this.isOrderFinal(o.status));
    const pastOrders = this.orders.filter(o => this.isOrderFinal(o.status));
    const liveBadge = document.getElementById("liveOrderBadge");
    const pastBadge = document.getElementById("pastOrderBadge");
    const liveWrap = document.getElementById("liveOrdersWrap");
    const pastWrap = document.getElementById("pastOrdersWrap");
    if (liveBadge) liveBadge.textContent = `${liveOrders.length} ${this.t("ordersWord")}`;
    if (pastBadge) pastBadge.textContent = `${pastOrders.length} ${this.t("ordersWord")}`;
    if (liveWrap) liveWrap.innerHTML = liveOrders.length ? liveOrders.map(o => this.renderOrderCard(o)).join("") : `<div class="empty-box">${this.t("emptyLiveOrders")}</div>`;
    if (pastWrap) pastWrap.innerHTML = pastOrders.length ? pastOrders.map(o => this.renderOrderCard(o)).join("") : `<div class="empty-box">${this.t("emptyPastOrders")}</div>`;
  },

  async requestDeliveryAgent(docId) {
    const ord = this.orders.find(o => o.docId === docId);
    if (!ord || this.isOrderFinal(ord.status)) return;
    const storeName = (this.store && this.store.name) ? this.store.name : this.vendor.ownerName;
    const storeArea = (this.store && this.store.area) ? this.store.area : "Baharagora";
    const storePhone = (this.store && this.store.phone) ? this.store.phone : "";
    try {
      await db.collection("orders").doc(docId).set({
        deliveryRequested: true, deliveryMode: "Delivery Partner", deliveryStatus: "Waiting for Delivery Boy",
        pickupStoreId: this.vendor.uid, pickupStoreName: storeName, pickupStoreArea: storeArea,
        pickupStorePhone: storePhone, deliveryRequestedAt: firebase.firestore.FieldValue.serverTimestamp()
      }, { merge: true });
      this.toast(this.lang === "hi" ? "Delivery Partner साइट पर ऑर्डर भेज दिया गया!" : "Order dispatched to Delivery Partner site!");
    } catch (err) { this.toast("Dispatch Error: " + err.code); }
  },

  async assignSelfDelivery(docId) {
    const ord = this.orders.find(o => o.docId === docId);
    if (!ord || this.isOrderFinal(ord.status)) return;
    try {
      await db.collection("orders").doc(docId).set({
        deliveryRequested: false, deliveryMode: "Self Delivery",
        deliveryStatus: "Store Delivery Boy Assigned", status: "Out for Delivery"
      }, { merge: true });
      this.toast(this.lang === "hi" ? "अपना डिलीवरी बॉय सेट किया गया (Out for Delivery)" : "Self delivery assigned (Out for Delivery)");
    } catch (err) { this.toast("Update Error: " + err.code); }
  },

  async updateOrderStatus(docId, newStatus) {
    const ord = this.orders.find(o => o.docId === docId);
    if (!ord || this.isOrderFinal(ord.status)) {
      this.toast(this.lang === "hi" ? "यह ऑर्डर लॉक हो चुका है" : "This order is already locked");
      return;
    }
    if (this.isOrderFinal(newStatus)) {
      const confirmMsg = this.lang === "hi"
        ? `क्या आप इस ऑर्डर को '${newStatus}' करना चाहते हैं? इसके बाद यह लॉक हो जाएगा और बदला नहीं जा सकेगा।`
        : `Mark this order as '${newStatus}'? Once finalized, it cannot be changed again.`;
      if (!confirm(confirmMsg)) { this.renderOrders(); return; }
    }
    try {
      await db.collection("orders").doc(docId).set({
        status: newStatus,
        finalizedAt: this.isOrderFinal(newStatus) ? firebase.firestore.FieldValue.serverTimestamp() : null
      }, { merge: true });
      this.toast(this.lang === "hi" ? "ऑर्डर स्टेटस अपडेट हो गया" : "Order status updated");
    } catch (err) { this.toast("Status Error: " + err.code); }
  },

  async cancelOrder(docId) {
    await this.updateOrderStatus(docId, "Cancelled by Store");
  }
};

window.BOS = BOS;
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", () => BOS.init());
} else {
  BOS.init();
}
