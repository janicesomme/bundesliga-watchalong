import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";

type VideoRow = {
  video_id: string;
  title: string;
  thumbnail_url: string;
  published_at: string;
  youtube_url: string;
};

export default function VideosPage() {
  const [videos, setVideos] = useState<VideoRow[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const { data, error } = await supabase
        .from("howson_videos")
        .select("video_id,title,thumbnail_url,published_at,youtube_url")
        .order("published_at", { ascending: false })
        .limit(24);

      if (!error && data) setVideos(data);
      setLoading(false);
    })();
  }, []);

  return (
    <div className="p-4">
      {/* HOWSON banner */}
      <img
        src="/banner-howson-png.png"
        alt="Stephen Howson banner"
        className="object-cover rounded-lg"
        style={{
          height: "130px",
          width: "calc(100vw + 30px)",
          marginLeft: "-15px",
          marginRight: "-15px",
        }}
      />

      <h1 className="mt-4 text-xl font-semibold">Latest Videos</h1>

      {loading ? (
        <p className="mt-3">Loading…</p>
      ) : (
        // Stack videos, nice card style
        <div className="mt-4 space-y-6">
          {videos.map((v) => (
            <a
              key={v.video_id}
              href={v.youtube_url || `https://www.youtube.com/watch?v=${v.video_id}`}
              target="_blank"
              rel="noreferrer"
              className="block"
            >
              {/* Card: slightly smaller than full width */}
              <div className="w-[92%] mx-auto rounded-xl border border-red-500 overflow-hidden">
                <img
                  src={v.thumbnail_url}
                  alt={v.title}
                  className="block w-full h-auto"
                />
              </div>

              {/* Centered, bold title */}
              <p className="mt-2 text-center font-bold px-3">{v.title}</p>
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
