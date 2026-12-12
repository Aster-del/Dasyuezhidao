"use client";

import { useEffect, useMemo, useState } from "react";
import { supabase } from "../lib/supabaseClient";
import CustomizeModal from "../components/customer/CustomizeModal";
import CartPanel from "../components/customer/CartPanel";
import CheckoutModal from "../components/customer/CheckoutModal";
import OrderLookupModal, { OrderStatusList } from "../components/customer/OrderLookup";
import { STORE, FALLBACK_CATEGORIES, FALLBACK_DISHES, FALLBACK_OPTION_GROUPS, FALLBACK_OPTION_CHOICES } from "../lib/menuData";

export default function CustomerPage() {
  const [categories, setCategories] = useState([]);
  const [dishes, setDishes] = useState([]);
  const [optionGroups, setOptionGroups] = useState([]);
  const [optionChoices, setOptionChoices] = useState([]);
  const [dishOptionGroups, setDishOptionGroups] = useState([]);
  const [loading, setLoading] = useState(true);

  const [activeCategoryId, setActiveCategoryId] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [customizingDish, setCustomizingDish] = useState(null);
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);
  const [showCheckout, setShowCheckout] = useState(false);
  const [completedOrder, setCompletedOrder] = useState(null);
  const [showLookup, setShowLookup] = useState(false);

  useEffect(() => {
    async function load() {
      const [c, d, og, oc, dog] = await Promise.all([
        supabase.from("categories").select("*").order("sort_order"),
        supabase.from("dishes").select("*").eq("is_available", true).order("sort_order"),
        supabase.from("option_groups").select("*").order("sort_order"),
        supabase.from("option_choices").select("*").order("sort_order"),
        supabase.from("dish_option_groups").select("*"),
      ]);
      // 只有資料庫菜單確實是明明德真實菜單時才用資料庫版；
      // 若混有舊範例菜（例如錯誤的湯類），改用內建正確菜單。
      const dbDishes = d.data || [];
      const hasDish = (name, price) =>
        dbDishes.some((dish) => dish.name === name && Number(dish.price) === price);
      const sampleDishNames = ["味噌湯", "貢丸湯", "紫菜蛋花湯", "什錦炒/湯麵", "沙茶牛/羊肉米粉"];
      const dbReady =
        dbDishes.length >= 101 &&
        hasDish("什錦炒麵", 90) &&
        hasDish("什錦湯麵", 90) &&
        hasDish("沙茶牛肉米粉", 95) &&
        hasDish("沙茶羊肉米粉", 95) &&
        hasDish("涮片羊肉爐", 420) &&
        hasDish("蛤仔湯", 50) &&
        hasDish("蚵仔湯", 70) &&
        hasDish("鮮魚湯", 90) &&
        hasDish("當歸羊肉湯", 100) &&
        hasDish("當歸羊骨湯(限量)", 90) &&
        hasDish("牛肉湯", 120) &&
        !dbDishes.some((dish) => sampleDishNames.includes(dish.name));
      const cats = dbReady ? c.data : FALLBACK_CATEGORIES;
      setCategories(cats);
      setDishes(dbReady ? d.data : FALLBACK_DISHES);
      setOptionGroups(dbReady && (og.data || []).length > 0 ? og.data : FALLBACK_OPTION_GROUPS);
      setOptionChoices(dbReady && (oc.data || []).length > 0 ? oc.data : FALLBACK_OPTION_CHOICES);
      setDishOptionGroups(dbReady ? dog.data || [] : []);
      if (cats.length > 0) setActiveCategoryId(cats[0].id);
      setLoading(false);
    }
    load();
  }, []);

  function groupsForDish(dish) {
    if (dish.name === "白飯" || dish.name === "荷包蛋") return [];
    const overrideIds = dishOptionGroups
      .filter((row) => row.dish_id === dish.id)
      .map((row) => row.group_id);

    const groupIds =
      overrideIds.length > 0
        ? overrideIds
        : optionGroups
            .filter(
              (g) =>
                g.is_default &&
                (!g.applies_to_dish_type || g.applies_to_dish_type === dish.dish_type)
            )
            .map((g) => g.id);

    return groupIds
      .map((id) => optionGroups.find((g) => g.id === id))
      .filter(Boolean)
      .sort((a, b) => a.sort_order - b.sort_order)
      .map((group) => ({
        group,
        choices: optionChoices
          .filter((c) => c.group_id === group.id && c.label !== "")
          .sort((a, b) => a.sort_order - b.sort_order),
      }));
  }

  // 搜尋模式：跨分類搜尋
  const isSearching = searchQuery.trim().length > 0;

  const displayedDishes = useMemo(() => {
    if (isSearching) {
      return dishes.filter((d) =>
        d.name.includes(searchQuery.trim()) ||
        (d.description && d.description.includes(searchQuery.trim()))
      );
    }
    return dishes.filter((d) => d.category_id === activeCategoryId);
  }, [dishes, activeCategoryId, searchQuery, isSearching]);

  function addToCart(item) {
    setCart((prev) => [...prev, item]);
    setCustomizingDish(null);
  }

  function removeFromCart(tempId) {
    setCart((prev) => prev.filter((i) => i.tempId !== tempId));
  }

  function handleOrderSuccess(order) {
    setCompletedOrder(order);
    setCart([]);
    setShowCheckout(false);
    setShowCart(false);
  }

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center text-ink/50">載入菜單中…</div>;
  }

  if (completedOrder) {
    const orderTypeLabel = {
      dine_in: `內用（${completedOrder.table_number} 號桌）`,
      takeout_wait: "外帶（現場等候）",
      takeout_later: "外帶（稍後取餐）",
    }[completedOrder.order_type] || "";

    return (
      <div className="min-h-screen flex items-center justify-center px-6">
        <div className="text-center max-w-md w-full py-10">
          <h1 className="font-display text-3xl text-ink mb-2">訂單已送出</h1>
          <p className="text-ink/60 mb-2">{orderTypeLabel}</p>
          <p className="text-ink/60 mb-2">
            取餐號碼 <span className="font-bold text-ink">{String(completedOrder.id).slice(0, 6).toUpperCase()}</span>
          </p>
          <p className="text-ink/60 mb-6">
            請以{completedOrder.payment_method === "cash" ? "現金" : "轉帳"}現場付款，感謝您的光臨！
          </p>
          <div className="text-left mb-6">
            <OrderStatusList phone={completedOrder.customer_phone} highlightId={completedOrder.id} />
          </div>
          <button
            onClick={() => setCompletedOrder(null)}
            className="bg-clay text-cream rounded-full px-6 py-3 font-semibold"
          >
            再點一份
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pb-24">
      <header className="bg-ink text-cream px-5 py-6">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h1 className="font-display text-2xl">{STORE.name}</h1>
            <p className="text-cream/60 text-sm mt-1">{STORE.address}</p>
            <p className="text-cream/60 text-sm">電話：{STORE.phone}</p>
          </div>
          <button
            onClick={() => setShowLookup(true)}
            className="shrink-0 bg-cream text-ink rounded-full px-4 py-2 text-sm font-semibold"
          >
            查詢訂單
          </button>
        </div>
      </header>

      {/* 搜尋欄 */}
      <div className="px-4 pt-3 pb-1 bg-cream border-b border-line">
        <input
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="搜尋餐點名稱…"
          className="w-full rounded-full border border-line bg-white px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-clay/40"
        />
      </div>

      {/* 分類列（搜尋時隱藏） */}
      {!isSearching && (
        <nav className="sticky top-0 z-30 bg-cream border-b border-line overflow-x-auto whitespace-nowrap px-4 py-3 flex gap-2">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategoryId(cat.id)}
              className={`px-4 py-1.5 rounded-full text-sm shrink-0 border ${
                activeCategoryId === cat.id
                  ? "bg-ink text-cream border-ink"
                  : "border-line text-ink/70"
              }`}
            >
              {cat.name}
            </button>
          ))}
        </nav>
      )}

      {isSearching && (
        <p className="px-4 pt-3 text-xs text-ink/40">
          搜尋「{searchQuery}」，共 {displayedDishes.length} 個結果
        </p>
      )}

      <main className="px-4 py-4 grid gap-3 sm:grid-cols-2">
        {displayedDishes.length === 0 && (
          <p className="text-ink/40 text-sm col-span-full text-center py-10">
            {isSearching ? "找不到符合的餐點" : "這個分類目前沒有餐點"}
          </p>
        )}
        {displayedDishes.map((dish) => (
          <button
            key={dish.id}
            onClick={() => setCustomizingDish(dish)}
            className="text-left bg-white border border-line rounded-card p-4 hover:border-clay/50 transition"
          >
            <p className="font-semibold text-ink">{dish.name}</p>
            {dish.description && <p className="text-sm text-ink/50 mt-1">{dish.description}</p>}
            <p className="text-clay font-display mt-2">NT$ {dish.price}</p>
          </button>
        ))}
      </main>

      {cart.length > 0 && (
        <button
          onClick={() => setShowCart(true)}
          className="fixed bottom-5 left-4 right-4 bg-clay text-cream rounded-full py-3.5 font-semibold shadow-lg flex items-center justify-center gap-2"
        >
          查看購物車（{cart.length}）· NT$ {cart.reduce((s, i) => s + i.subtotal, 0).toFixed(0)}
        </button>
      )}

      {customizingDish && (
        <CustomizeModal
          dish={customizingDish}
          groupsForDish={groupsForDish(customizingDish)}
          onClose={() => setCustomizingDish(null)}
          onConfirm={addToCart}
        />
      )}

      {showCart && (
        <CartPanel
          items={cart}
          onRemove={removeFromCart}
          onClose={() => setShowCart(false)}
          onCheckout={() => { setShowCart(false); setShowCheckout(true); }}
        />
      )}

      {showLookup && <OrderLookupModal onClose={() => setShowLookup(false)} />}

      {showCheckout && (
        <CheckoutModal
          items={cart}
          onClose={() => setShowCheckout(false)}
          onSuccess={handleOrderSuccess}
        />
      )}
    </div>
  );
}
