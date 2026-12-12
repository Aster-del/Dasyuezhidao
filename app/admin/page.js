"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "../../lib/supabaseClient";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showReset, setShowReset] = useState(false);
  const [resetSent, setResetSent] = useState(false);
  const [resetLoading, setResetLoading] = useState(false);

  async function handleLogin(e) {
    e.preventDefault();
    setLoading(true);
    setError("");
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    setLoading(false);
    if (error) {
      setError("帳號或密碼錯誤");
      return;
    }
    router.push("/admin/dashboard");
  }

  async function handleResetPassword(e) {
    e.preventDefault();
    setResetLoading(true);
    setError("");
    // 不論帳號是否存在都顯示相同訊息，避免洩漏帳號資訊
    await supabase.auth.resetPasswordForEmail(email.trim(), {
      redirectTo: window.location.origin + "/admin/reset",
    });
    setResetLoading(false);
    setResetSent(true);
  }

  if (showReset) {
    return (
      <div className="min-h-screen flex items-center justify-center px-6">
        <form onSubmit={handleResetPassword} className="w-full max-w-sm bg-white border border-line rounded-card p-6">
          <h1 className="font-display text-2xl text-ink mb-1">重設密碼</h1>
          <p className="text-ink/50 text-sm mb-6">輸入登入用的 Email，我們會寄一封重設密碼的信給你</p>

          <label className="text-sm font-semibold text-ink mb-1 block">帳號（Email）</label>
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            type="email"
            className="w-full rounded-lg border border-line px-3 py-2 mb-4 focus:outline-none focus:ring-2 focus:ring-clay/40"
            required
          />

          {resetSent && (
            <p className="text-sm text-ink/70 mb-4">
              如果這個 Email 有註冊，重設密碼的信已經寄出了。請到信箱點連結設定新密碼（沒看到的話檢查一下垃圾郵件）。
            </p>
          )}

          <button
            disabled={resetLoading}
            className="w-full bg-ink text-cream rounded-full py-3 font-semibold disabled:opacity-50"
          >
            {resetLoading ? "寄送中…" : "寄出重設密碼信"}
          </button>

          <button
            type="button"
            onClick={() => { setShowReset(false); setResetSent(false); }}
            className="w-full mt-3 text-sm text-ink/60 underline"
          >
            回到登入
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-6">
      <form onSubmit={handleLogin} className="w-full max-w-sm bg-white border border-line rounded-card p-6">
        <h1 className="font-display text-2xl text-ink mb-1">店家後台</h1>
        <p className="text-ink/50 text-sm mb-6">請登入以管理菜單與訂單</p>

        <label className="text-sm font-semibold text-ink mb-1 block">帳號（Email）</label>
        <input
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          type="email"
          className="w-full rounded-lg border border-line px-3 py-2 mb-4 focus:outline-none focus:ring-2 focus:ring-clay/40"
          required
        />

        <label className="text-sm font-semibold text-ink mb-1 block">密碼</label>
        <input
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          type="password"
          className="w-full rounded-lg border border-line px-3 py-2 mb-4 focus:outline-none focus:ring-2 focus:ring-clay/40"
          required
        />

        {error && <p className="text-sm text-clay mb-4">{error}</p>}

        <button
          disabled={loading}
          className="w-full bg-ink text-cream rounded-full py-3 font-semibold disabled:opacity-50"
        >
          {loading ? "登入中…" : "登入"}
        </button>

        <button
          type="button"
          onClick={() => setShowReset(true)}
          className="w-full mt-3 text-sm text-ink/60 underline"
        >
          忘記密碼？
        </button>
      </form>
    </div>
  );
}
