import { useState, useEffect } from "react";
import { FaTimes } from "react-icons/fa";
import { getActiveAds } from "../../services/Ads/adsService";

const convertToEmbedUrl = (url) => {
  if (!url) return null;

  const youtubeRegex =
    /(?:youtube\.com\/(?:[^/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?/\s]{11})/;
  const yt = url.match(youtubeRegex);
  if (yt) return `https://www.youtube.com/embed/${yt[1]}`;

  const vimeoRegex = /vimeo\.com\/(?:.*\/)?(\d+)/;
  const vm = url.match(vimeoRegex);
  if (vm) return `https://player.vimeo.com/video/${vm[1]}`;

  return url;
};

const AdsBanner = () => {
  const [currentAd, setCurrentAd] = useState(null);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const fetchAds = async () => {
      try {
        const ads = await getActiveAds();
        if (ads?.length) {
          setCurrentAd(ads[Math.floor(Math.random() * ads.length)]);
        }
      } catch (e) {
        console.error(e);
      }
    };
    fetchAds();
  }, []);

  if (!currentAd || !visible) return null;

  const videoEmbedUrl =
    currentAd.ads_type === "video"
      ? convertToEmbedUrl(currentAd.video_url)
      : null;

  return (
    <div className="fixed z-50 bottom-4 left-4 w-[90vw] max-w-[280px] sm:max-w-[300px] md:max-w-[320px] lg:max-w-[340px]">
      <div className="relative bg-white rounded-2xl border border-gray-200 shadow-xl overflow-hidden">
        {/* Close */}
        <button
          onClick={() => setVisible(false)}
          className="absolute top-2 right-2 z-50 bg-white/90 hover:bg-red-50 p-2 rounded-full shadow transition"
        >
          <FaTimes className="text-xs text-gray-500 hover:text-red-600" />
        </button>

        {/* Badge */}
        <span className="absolute top-2 left-2 z-40 bg-blue-600 text-white text-[10px] font-semibold px-2 py-0.5 rounded-full">
          Iklan
        </span>

        {/* Content */}
        <div
          onClick={() =>
            currentAd.onclick_url &&
            window.open(currentAd.onclick_url, "_blank", "noopener,noreferrer")
          }
          className={currentAd.onclick_url ? "cursor-pointer" : ""}
        >
          {currentAd.ads_type === "image" && currentAd.image_path && (
            <img
              src={currentAd.image_path}
              alt={currentAd.title}
              className="w-full h-36 sm:h-40 md:h-44 object-cover"
            />
          )}

          {currentAd.ads_type === "video" && videoEmbedUrl && (
            <iframe
              src={videoEmbedUrl}
              title={currentAd.title}
              className="w-full h-36 sm:h-40 md:h-44"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              frameBorder="0"
            />
          )}

          {currentAd.ads_type === "video" &&
            !videoEmbedUrl &&
            currentAd.video_url && (
              <div className="h-36 sm:h-40 md:h-44 bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center">
                <a
                  href={currentAd.video_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white text-sm font-semibold underline"
                >
                  Tonton Video
                </a>
              </div>
            )}

          {currentAd.title && (
            <div className="px-3 sm:px-4 py-2.5 sm:py-3 border-t border-gray-100 bg-white">
              <p className="text-xs sm:text-sm font-semibold text-gray-800 line-clamp-2">
                {currentAd.title}
              </p>
              {currentAd.onclick_url && (
                <p className="text-[10px] sm:text-xs text-blue-600 mt-1 font-medium">
                  Klik untuk detail →
                </p>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdsBanner;
