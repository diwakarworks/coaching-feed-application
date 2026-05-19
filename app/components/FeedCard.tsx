import { Feed } from "../services/api";

interface Props {
  feed: Feed;
}

const FeedCard = ({ feed }: Props) => {
  return (
    <div className="group relative overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900/80 p-5 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:border-zinc-700 hover:shadow-2xl">
      
      <div className="absolute inset-0 bg-gradient-to-br from-zinc-800/20 via-transparent to-zinc-700/10 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

      <div className="relative z-10">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-zinc-800 text-lg font-bold text-white">
            {feed.author.charAt(0).toUpperCase()}
          </div>

          <div>
            <h2 className="text-lg font-semibold tracking-tight text-white">
              {feed.author}
            </h2>

            <p className="text-xs text-zinc-400">
              Live Feed Update
            </p>
          </div>
        </div>

        <p className="mt-4 text-sm leading-7 text-zinc-300">
          {feed.content}
        </p>
      </div>
    </div>
  );
};

export default FeedCard;