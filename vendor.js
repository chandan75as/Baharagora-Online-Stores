listenOrders() {
    if (!this.vendor) return;
    db.collection("orders").limit(100).onSnapshot((snap) => {
      const all = snap.docs.map(d => ({ docId: d.id, ...d.data() }));
      const myUid = this.vendor.uid;
      const myName = (this.store && this.store.name) ? this.store.name.trim().toLowerCase() : "";

      this.orders = all.filter(o =>
        (o.storeId === myUid) ||
        (Array.isArray(o.storeIds) && o.storeIds.includes(myUid)) ||
        (Array.isArray(o.itemsDetailed) && o.itemsDetailed.some(it => it.storeId === myUid)) ||
        (myName && Array.isArray(o.items) && o.items.some(it => String(it).toLowerCase().includes(myName)))
      );

      this.orders.sort((a, b) => {
        const ta = a.ts || (a.createdAt && a.createdAt.seconds ? a.createdAt.seconds * 1000 : 0);
        const tb = b.ts || (b.createdAt && b.createdAt.seconds ? b.createdAt.seconds * 1000 : 0);
        return tb - ta;
      });

      const so = document.getElementById("statOrders");
      if (so) so.textContent = this.orders.length;
      if (document.body.dataset.page === "orders") this.renderOrders();
    }, (err) => {
      this.toast("Orders Read Error: " + err.code);
    });
  },
