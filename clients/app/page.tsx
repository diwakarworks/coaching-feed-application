"use client";
import { useEffect, useState } from "react";
import FeedList from "../app/components/FeedList";
import Navbar from "./components/Navbar";
import { Feed, getFeeds } from "../app/services/api";
import socket from "../app/services/socket";

export default function HomePage() {
  const [feeds, setFeeds] = useState<Feed[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [liveCount, setLiveCount] = useState(0);

  useEffect(() => {
    fetchFeeds();
    socket.on("new_feed", (newFeed: Feed) => {
      setFeeds((prev) => [newFeed, ...prev]);
      setLiveCount((c) => c + 1);
    });
    return () => {
      socket.off("new_feed");
    };
  }, []);

  const fetchFeeds = async () => {
    setIsLoading(true);
    const data = await getFeeds();
    setFeeds(data);
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen bg-[#0f1117] text-white font-sans">
      {/* Ambient background glow */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute -top-32 -left-32 w-[500px] h-[500px] bg-indigo-700/20 rounded-full blur-[120px]" />
        <div className="absolute top-1/2 -right-40 w-[400px] h-[400px] bg-violet-600/15 rounded-full blur-[100px]" />
        <div className="absolute bottom-0 left-1/3 w-[300px] h-[300px] bg-sky-700/10 rounded-full blur-[80px]" />
      </div>

      {/* Navbar */}
      <div className="relative z-10">
        <Navbar />
      </div>

      <main className="relative z-10 max-w-5xl mx-auto px-6 py-12">
        {/* Header Section */}
        <div className="mb-10 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <div>
            {/* Live badge */}
            <div className="inline-flex items-center gap-2 mb-3 px-3 py-1 bg-emerald-500/10 border border-emerald-500/20 rounded-full">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span className="text-xs font-semibold tracking-widest uppercase text-emerald-400">
                Live
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight leading-tight">
              Realtime{" "}
              <span className="bg-gradient-to-r from-indigo-400 via-violet-400 to-sky-400 bg-clip-text text-transparent">
                Feed
              </span>
            </h1>
            <p className="mt-2 text-sm text-slate-400 max-w-md">
              Updates stream in instantly as they happen — no refresh needed.
            </p>
          </div>

          {/* Stats bar */}
          <div className="flex items-center gap-4 shrink-0">
            <div className="flex flex-col items-center justify-center bg-white/5 border border-white/10 rounded-2xl px-5 py-3 min-w-[80px]">
              <span className="text-2xl font-bold text-white">{feeds.length}</span>
              <span className="text-[11px] text-slate-400 uppercase tracking-widest">Total</span>
            </div>
            <div className="flex flex-col items-center justify-center bg-emerald-500/10 border border-emerald-500/20 rounded-2xl px-5 py-3 min-w-[80px]">
              <span className="text-2xl font-bold text-emerald-400">+{liveCount}</span>
              <span className="text-[11px] text-emerald-500/70 uppercase tracking-widest">New</span>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent mb-8" />

        {/* Loading State */}
        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-28 gap-4">
            <div className="relative w-10 h-10">
              <div className="absolute inset-0 rounded-full border-2 border-indigo-500/30" />
              <div className="absolute inset-0 rounded-full border-t-2 border-indigo-400 animate-spin" />
            </div>
            <p className="text-slate-500 text-sm tracking-wide">Fetching feed data…</p>
          </div>
        ) : feeds.length === 0 ? (
          /* Empty State */
          <div className="flex flex-col items-center justify-center py-28 gap-3">
            <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-2xl mb-1">
              📭
            </div>
            <p className="text-white/70 font-medium">No feeds yet</p>
            <p className="text-slate-500 text-sm">New posts will appear here in real time.</p>
          </div>
        ) : (
          /* Feed List */
          <div className="rounded-2xl overflow-hidden border border-white/[0.07] bg-white/[0.03] backdrop-blur-sm shadow-2xl shadow-black/40">
            <FeedList feeds={feeds} />
          </div>
        )}

        {/* Footer hint */}
        <p className="mt-8 text-center text-xs text-slate-600 tracking-wide">
          Connected via WebSocket · Updates appear automatically
        </p>
      </main>
    </div>
  );
}