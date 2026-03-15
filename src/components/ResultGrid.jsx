import React, { useEffect } from "react";
import { fetchPhotos, fetchVideos, fetchGIF } from "../api/media.api";
import {
  setLoading,
  setError,
  setResults,
} from "../store/features/search.slice";
import { useSelector, useDispatch } from "react-redux";
import ResultCard from "./ResultCard";

const ResultGrid = () => {
  const dispatch = useDispatch();

  const { query, activeTab, results, loading, error } = useSelector(
    (store) => store.search,
  );

  useEffect(() => {
    if (!query) return;

    const getData = async () => {
      try {
        dispatch(setLoading());
        let data = [];

        if (activeTab === "Photos") {
          let response = await fetchPhotos(query);
          data = response.results.map((items) => ({
            id: items.id,
            type: "photo",
            title: items.alt_description,
            src: items.urls.full,
            thumbnail: items.urls.regular,
            url: items.links.html,
          }));
        }

        if (activeTab === "Videos") {
          let response = await fetchVideos(query);
          data = response.videos.map((items) => ({
            id: items.id,
            type: "video",
            title: items.user.name || "video",
            src: items.video_files[0].link,
            thumbnail: items.image,
            url: items.url,
          }));
        }

        if (activeTab === "GIFs") {
          let response = await fetchGIF(query);
          data = response.data.map((items) => ({
            id: items.id,
            type: "gif",
            title: items.title,
            src: items.images.original.url,
            thumbnail: items.images.fixed_height_small.url,
            url: items.url,
          }));
        }

        dispatch(setResults(data));
      } catch (error) {
        dispatch(setError(error.message));
      }
    };

    getData();
  }, [query, activeTab, dispatch]);

  if (error) return <h1 className="text-center mt-10 text-red-500">Error</h1>;

  if (loading) {
    return (
      <div className="flex justify-center items-center h-60">
        <div className="w-10 h-10 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mt-4">
      {results.map((item) => (
        <ResultCard key={item.id} item={item} />
      ))}
    </div>
  );
};

export default ResultGrid;
