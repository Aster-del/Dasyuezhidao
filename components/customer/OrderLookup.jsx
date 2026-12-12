"use client";

import { useEffect, useRef, useState } from "react";
import { supabase } from "../../lib/supabaseClient";

export const STATUS_LABEL = {
  pending: "待處理",
  preparing: "製作中",
  ready: "可取餐",
  completed: "已完成",
  cancelled: "已取消",
};

const ORDER_TYPE_LABEL = {
  dine_in: "內用",
  takeout_wait: "外帶（現場等）",
  takeout_later: "外帶（稍後取）",
};

function beep() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    gain.gain.value = 0.18;
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.frequency.setValueAtTime(880, ctx.currentTime);
    osc.frequency.setValueAtTime(1174, ctx.currentTime + 0.18);
    osc.stop(ctx.currentTime + 0.4);
  } catch { /* 忽略 */ }
  if (navigator.vibrate) navigator.vibrate([200, 100, 200]);
}

// 以手機號碼查詢今天的訂單狀態（透過 Supabase RPC，不開放 anon 直接讀 orders）
export function OrderStatusList({ phone, highlightId }) {
  const [orders, setOrders] = useState(null);
  const [error, setError] = useState("");
  const [soundOn, setSoundOn] = useState(false);
  const readySeen = useRef(new Set());

  useEffect(() => {
    let alive = true;
    async function load() {
      const { data, error } = await supabase.rpc("lookup_orders_by_phone", { p_phone: phone });
      if (!alive) return;
      if (error) {
        setError("查詢功能尚未啟用，請稍後再試，或直接打電話到店裡詢問。");
        setOrders([]);
        return;
      }
      const list = Array.isArray(data) ? data : [];
      setOrders(list);
      setError("");
      if (soundOn) {
        list.forEach((o) => {
          if (o.status === "ready" && !readySeen.current.has(o.id)) {
            readySeen.current.add(o.id);
            beep();
          }
        });
      }
    }
    load();
    const timer = setInterval(load, 5000);
    return () => { alive = false; clearInterval(timer); };
  }, [phone, soundOn]);

  if (orders === null) return <p className="text-ink/50 text-sm py-6 text-center">查詢中…</p>;
  if (error) return <p className="text-clay text-sm py-6 text-center">{error}</p>;
  if (orders.length === 0)
    return <p className="text-ink/50 text-sm py-6 text-center">今天查不到這支電話的訂單，請確認號碼是否正確。</p>;

  return (
    <div className="space-y-3">
      <button
        onClick={() => { setSoundOn((v) => !v); if (!soundOn) beep(); }}
        className={`w-full py-2 rounded-full border text-sm ${soundOn ? "bg-leaf text-cream border-leaf" : "border-line text-ink/70"}`}
      >
        {soundOn ? "取餐提示音已開啟" : "開啟取餐提示音／震動"}
      </button>
      {orders.map((order) => (
        <div
          key={order.id}
          className={`border rounded-card p-4 bg-white ${order.id === highlightId ? "border-clay ring-2 ring-clay/40" : "border-line"}`}
        >
          <div className="flex justify-between items-start">
            <div>
              <p className="font-semibold text-ink">
                取餐號碼 {String(order.id).slice(0, 6).toUpperCase()}
              </p>
              <p className="text-xs text-ink/50 mt-0.5">
                {ORDER_TYPE_LABEL[order.order_type] || order.order_type}
                {order.order_type === "dine_in" && order.table_number ? `・${order.table_number} 號桌` : ""}
                {" "}· {new Date(order.created_at).toLocaleTimeString("zh-TW", { hour: "2-digit", minute: "2-digit" })}
              </p>
            </div>
            <span className="text-sm font-semibold text-clay">NT$ {Number(order.total_price).toFixed(0)}</span>
          </div>

          {order.status === "ready" ? (
            <p className="mt-3 bg-leaf text-cream text-center font-bold rounded-card py-3 text-lg">
              餐點好了，請到櫃檯取餐
            </p>
          ) : (
            <p className="mt-3 text-center text-sm text-ink/70">
              目前狀態：<span className="font-semibold text-ink">{STATUS_LABEL[order.status] || order.status}</span>
              {order.status !== "completed" && order.status !== "cancelled" ? "（每 5 秒自動更新）" : ""}
            </p>
          )}

          <div className="border-t border-line pt-2 mt-3 space-y-1">
            {(order.items || []).map((item, i) => (
              <p key={i} className="text-sm text-ink">
                {item.dish_name} × {item.quantity}
                {item.options?.length > 0 && (
                  <span className="text-ink/50 text-xs">（{item.options.join("、")}）</span>
                )}
                {item.note && <span className="text-ink/50 text-xs"> 備註：{item.note}</span>}
              </p>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export default function OrderLookupModal({ onClose }) {
  const [phone, setPhone] = useState("");
  const [submittedPhone, setSubmittedPhone] = useState("");
  const [error, setError] = useState("");

  function submit() {
    const clean = phone.replace(/\D/g, "");
    if (!/^09\d{8}$/.test(clean)) {
      setError("請輸入 09 開頭的 10 碼手機號碼");
      return;
    }
    setError("");
    setSubmittedPhone(clean);
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/40">
      <div className="w-full sm:max-w-md rounded-t-card sm:rounded-card bg-cream shadow-xl max-h-[90vh] overflow-y-auto">
        <div className="border-b border-line px-5 py-4 flex items-center justify-between sticky top-0 bg-cream">
          <h2 className="font-display text-xl text-ink">查詢訂單</h2>
          <button onClick={onClose} className="text-ink/50 hover:text-ink text-2xl leading-none px-2">×</button>
        </div>
        <div className="px-5 py-4 space-y-4">
          <div>
            <label className="text-sm font-semibold text-ink mb-1 block">手機號碼</label>
            <div className="flex gap-2">
              <input
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                type="tel"
                placeholder="0912345678"
                className="flex-1 rounded-lg border border-line bg-white px-3 py-2 focus:outline-none focus:ring-2 focus:ring-clay/40"
              />
              <button onClick={submit} className="bg-clay text-cream rounded-full px-5 font-semibold">查詢</button>
            </div>
            {error && <p className="text-xs text-clay mt-1">{error}</p>}
            <p className="text-xs text-ink/40 mt-2">只要輸入下單時的手機號碼，就能看今天的訂單好了沒。</p>
          </div>
          {submittedPhone && <OrderStatusList phone={submittedPhone} />}
        </div>
      </div>
    </div>
  );
}
