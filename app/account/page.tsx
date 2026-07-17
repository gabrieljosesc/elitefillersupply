"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { User } from "@supabase/supabase-js";
import { getSupabase, supabaseConfigured } from "@/lib/supabase";
import { site } from "@/lib/site";

type OrderRow = {
  id: number;
  order_number: string;
  total: number;
  status: string;
  created_at: string;
};

export default function AccountPage() {
  const [user, setUser] = useState<User | null>(null);
  const [orders, setOrders] = useState<OrderRow[]>([]);
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const supabase = getSupabase();
    if (!supabase) return;
    supabase.auth.getUser().then(({ data }) => setUser(data.user ?? null));
  }, []);

  useEffect(() => {
    const supabase = getSupabase();
    if (!supabase || !user?.email) return;
    supabase
      .from("orders")
      .select("id, order_number, total, status, created_at")
      .eq("email", user.email)
      .order("created_at", { ascending: false })
      .then(({ data }) => setOrders((data as OrderRow[]) ?? []));
  }, [user]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const supabase = getSupabase();
    if (!supabase) return;
    setBusy(true);
    setMessage(null);
    if (mode === "signup") {
      const { error } = await supabase.auth.signUp({ email, password });
      setMessage(
        error
          ? error.message
          : "Account created! Check your email to confirm, then sign in."
      );
    } else {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });
      if (error) setMessage(error.message);
      else setUser(data.user);
    }
    setBusy(false);
  };

  const signOut = async () => {
    await getSupabase()?.auth.signOut();
    setUser(null);
    setOrders([]);
  };

  if (!supabaseConfigured) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-24 text-center">
        <div className="text-5xl">👤</div>
        <h1 className="mt-4 text-3xl font-extrabold text-ink-900">My Account</h1>
        <p className="mx-auto mt-3 max-w-md text-ink-700/70">
          Customer accounts are almost ready. In the meantime, you can place
          orders as a guest — or reach us directly at{" "}
          <a href={`mailto:${site.email}`} className="font-semibold text-brand-600">
            {site.email}
          </a>{" "}
          for help with an existing order.
        </p>
        <Link
          href="/shop"
          className="mt-8 inline-block rounded-full bg-gradient-to-r from-brand-600 to-brand-500 px-8 py-3 font-semibold text-white shadow-md shadow-brand-600/25"
        >
          Shop All Products
        </Link>
      </div>
    );
  }

  if (user) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-12">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-extrabold text-ink-900">My Account</h1>
          <button
            onClick={signOut}
            className="rounded-full border border-brand-200 px-5 py-2 text-sm font-semibold text-brand-700 hover:bg-brand-50"
          >
            Sign Out
          </button>
        </div>
        <p className="mt-2 text-ink-700/70">Signed in as {user.email}</p>

        <h2 className="mt-10 text-xl font-bold text-ink-900">Order History</h2>
        {orders.length === 0 ? (
          <p className="mt-3 text-sm text-ink-700/60">
            No orders yet — orders placed with this email will show up here.
          </p>
        ) : (
          <div className="mt-4 overflow-x-auto rounded-2xl border border-brand-100 bg-white">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-brand-100 text-xs uppercase tracking-wider text-ink-700/60">
                <tr>
                  <th className="px-4 py-3">Order</th>
                  <th className="px-4 py-3">Date</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3 text-right">Total</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((o) => (
                  <tr key={o.id} className="border-b border-brand-50 last:border-0">
                    <td className="px-4 py-3 font-semibold text-ink-900">
                      {o.order_number}
                    </td>
                    <td className="px-4 py-3 text-ink-700/70">
                      {new Date(o.created_at).toLocaleDateString()}
                    </td>
                    <td className="px-4 py-3">
                      <span className="rounded-full bg-brand-50 px-2.5 py-1 text-xs font-semibold capitalize text-brand-700">
                        {o.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right font-semibold">
                      ${Number(o.total).toFixed(2)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-md px-4 py-16">
      <h1 className="text-center text-3xl font-extrabold text-ink-900">
        {mode === "signin" ? "Welcome back" : "Create your account"}
      </h1>
      <p className="mt-2 text-center text-sm text-ink-700/70">
        {mode === "signin"
          ? "Sign in to view your orders."
          : "Register to track orders and check out faster."}
      </p>

      <form
        onSubmit={submit}
        className="mt-8 space-y-4 rounded-2xl border border-brand-100 bg-white p-6"
      >
        <input
          type="email"
          required
          placeholder="Email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full rounded-xl border border-brand-200 px-4 py-2.5 text-sm outline-none focus:border-brand-500"
        />
        <input
          type="password"
          required
          minLength={6}
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full rounded-xl border border-brand-200 px-4 py-2.5 text-sm outline-none focus:border-brand-500"
        />
        {message && <p className="text-xs text-brand-700">{message}</p>}
        <button
          type="submit"
          disabled={busy}
          className="w-full rounded-full bg-gradient-to-r from-brand-600 to-brand-500 py-3 font-semibold text-white shadow-md shadow-brand-600/25 disabled:opacity-60"
        >
          {busy ? "Please wait…" : mode === "signin" ? "Sign In" : "Sign Up"}
        </button>
      </form>

      <p className="mt-4 text-center text-sm text-ink-700/70">
        {mode === "signin" ? "New here?" : "Already have an account?"}{" "}
        <button
          onClick={() => {
            setMode(mode === "signin" ? "signup" : "signin");
            setMessage(null);
          }}
          className="font-semibold text-brand-600 hover:text-brand-700"
        >
          {mode === "signin" ? "Create an account" : "Sign in"}
        </button>
      </p>
    </div>
  );
}
