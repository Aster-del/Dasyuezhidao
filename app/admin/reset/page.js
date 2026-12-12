"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "../../../lib/supabaseClient";

export default function AdminResetPasswordPage() {
  const router = useRouter();
  // checking: 驗證連結中 / ready: 可設定新密碼 / invalid: 連結失效 / done: 已完成
  const [status, setStatus] = useState("checking");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let cancelled = false;

    const { data: listener } = supabase.auth.onAuthStateChange((event, session) => {
      if (cancelled) return;
      if (event === "PASSWORD_RECOVERY" && session) {
        setStatus("ready");
      }
    });

    async function init() {
      // PKCE 流程：連結帶 ?code= 時交換 session
      const params = new URLSearchParams(window.location.search);
      const code = params.get("code");
      if (code) {
        const { error } = await supabase.auth.exchangeCodeForSession(code);
        if (!cancelled && !error) {
          setStatus("ready");
          return;
        }
      }
      // Implicit 流程：supabase-js 會自動解析網址 # 後面的 token
      const { data } = await supabase.auth.getSession();
      if (cancelled) return;
      if (data.session) {
        setStatus("ready");
      } else {
        // 給 PASSWORD_RECOVERY 事件一點時間，逾時才判定連結失效
        setTimeout(() => {
          if (!cancelled) setStatus((s) => (s === "checking" ? "invalid" : s));
        }, 3000);
      }
    }
    init();

    return () => {
      cancelled = true;
      listener.subscription.unsubscribe();
    };
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    if (password.length < 6) {
      setError("新密碼至少要 6 碼");
      return;
    }
    if (password !== confirm) {
      setError("兩次輸入的密碼不一樣");
      return;
    }
    setLoading(true);
    const { error } = await supabase.auth.updateUser({ password });
    setLoading(false);
    if (error) {
      setError("設定失敗，連結可能已過期，請回登入頁重新寄一封重設信");
      return;
    }
    await supabase.auth.signOut();
    setStatus("done");
    setTimeout(() => router.push("/admin"), 2000);
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-6">
      <div className="w-full max-w-sm bg-white border border-line rounded-card p-6">
        <h1 className="font-display text-2xl text-ink mb-1">設定新密碼</h1>

        {status === "checking" && (
          <p className="text-ink/50 text-sm mt-4">正在驗證連結，請稍候…</p>
        )}

        {status === "invalid" && (
          <>
            <p className="text-ink/70 text-sm mt-4 mb-6">
              這個連結已經失效或過期了。請回登入頁點「忘記密碼？」，重新寄一封重設信。
            </p>
            <button
              onClick={() => router.push("/admin")}
              className="w-full bg-ink text-cream rounded-full py-3 font-semibold"
            >
              回到登入
            </button>
          </>
        )}

        {status === "done" && (
          <p className="text-ink/70 text-sm mt-4">
            新密碼設定好了，正在帶你回登入頁，用新密碼登入即可。
          </p>
        )}

        {status === "ready" && (
          <form onSubmit={handleSubmit} className="mt-4">
            <p className="text-ink/50 text-sm mb-6">請輸入新的登入密碼（至少 6 碼）</p>

            <label className="text-sm font-semibold text-ink mb-1 block">新密碼</label>
            <input
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              type="password"
              className="w-full rounded-lg border border-line px-3 py-2 mb-4 focus:outline-none focus:ring-2 focus:ring-clay/40"
              required
            />

            <label className="text-sm font-semibold text-ink mb-1 block">再輸入一次新密碼</label>
            <input
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              type="password"
              className="w-full rounded-lg border border-line px-3 py-2 mb-4 focus:outline-none focus:ring-2 focus:ring-clay/40"
              required
            />

            {error && <p className="text-sm text-clay mb-4">{error}</p>}

            <button
              disabled={loading}
              className="w-full bg-ink text-cream rounded-full py-3 font-semibold disabled:opacity-50"
            >
              {loading ? "設定中…" : "設定新密碼"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
