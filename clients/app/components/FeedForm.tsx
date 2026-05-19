"use client";

import { useState } from "react";

import { createFeed } from "../services/api";

const FeedForm = () => {
  const [author, setAuthor] =
    useState("");

  const [content, setContent] =
    useState("");

  const handleSubmit = async (
    e: React.FormEvent
  ) => {
    e.preventDefault();

    await createFeed({
      author,
      content,
    });

    setAuthor("");
    setContent("");
  };

  return (
    <div className="flex items-center justify-center">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-xl rounded-3xl border border-zinc-800 bg-zinc-900/80 p-8 shadow-2xl backdrop-blur-xl"
      >
        <div className="mb-8">
          <h1 className="text-3xl font-bold tracking-tight text-white">
            Create Feed
          </h1>

          <p className="mt-2 text-sm text-zinc-400">
            Publish realtime updates instantly.
          </p>
        </div>

        <div className="space-y-5">
          <div>
            <label className="mb-2 block text-sm font-medium text-zinc-300">
              Author
            </label>

            <input
              type="text"
              placeholder="Enter author name"
              value={author}
              onChange={(e) =>
                setAuthor(e.target.value)
              }
              className="w-full rounded-xl border border-zinc-700 bg-zinc-950 px-4 py-3 text-white outline-none transition-all duration-300 placeholder:text-zinc-500 focus:border-zinc-500 focus:ring-2 focus:ring-zinc-700"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-zinc-300">
              Content
            </label>

            <textarea
              placeholder="Write something..."
              value={content}
              onChange={(e) =>
                setContent(e.target.value)
              }
              rows={5}
              className="w-full resize-none rounded-xl border border-zinc-700 bg-zinc-950 px-4 py-3 text-white outline-none transition-all duration-300 placeholder:text-zinc-500 focus:border-zinc-500 focus:ring-2 focus:ring-zinc-700"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-xl bg-white px-4 py-3 font-semibold text-black transition-all duration-300 hover:scale-[1.02] hover:bg-zinc-200 active:scale-[0.98]"
          >
            Add Feed
          </button>
        </div>
      </form>
    </div>
  );
};

export default FeedForm;