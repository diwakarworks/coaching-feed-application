import axios from "axios";



const API = axios.create({
  baseURL: process.env.NEXT_PUBLIC_BACKEND_URL
});


export interface Feed {
  _id: string;
  author: string;
  content: string;
}

export const getFeeds = async (): Promise<
  Feed[]
> => {
  const response = await API.get("/api/feed");

  return response.data.data;
};

export const createFeed = async (
  data: Omit<Feed, "_id">
) => {
  const response = await API.post(
    "/api/feed",
    data
  );

  return response.data;
};