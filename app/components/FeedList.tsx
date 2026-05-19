import FeedCard from "./FeedCard";

import { Feed } from "../services/api";

interface Props {
  feeds: Feed[];
}

const FeedList = ({ feeds }: Props) => {
  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
      {feeds.map((feed) => (
        <FeedCard
          key={feed._id}
          feed={feed}
        />
      ))}
    </div>
  );
};

export default FeedList;