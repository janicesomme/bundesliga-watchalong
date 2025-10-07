import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { supabase } from '../integrations/supabase/client';
import { supabaseFutv } from '../integrations/supabase/clientFutv';
import { Menu, X } from 'lucide-react';
import {
  Drawer,
  DrawerContent,
  DrawerTrigger,
} from "@/components/ui/drawer";
import { ExternalLinkButton, ExternalLinkDiv } from '@/lib/external-link-utils';
// ⬇️ REMOVED: MatchBingo import
// import { MatchBingoAdBanner } from '../components/MatchBingoAdBanner';
import { WeeklyShoutSubscription } from '../components/WeeklyShoutSubscription';

interface Video {
  video_id: string;
  title: string;
  description: string;
  thumbnail_url: string;
  youtube_url: string;
  published_at: string;
}

interface NewsArticle {
  id: string;
  title: string;
  description: string | null;
  snippet: string | null;
  url: string;
  source: string;
  published_at: string | null;
  image_url: string | null;
  is_breaking: boolean | null;
  is_transfer: boolean | null;
}

export default function HomePage() {
  const navigate = useNavigate();
  const [latestVideo, setLatestVideo] = useState<Video | null>(null);
  const [newsArticles, setNewsArticles] = useState<NewsArticle[]>([]);
  const [loading, setLoading] = useState(true);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const navigationItems = [
    { label: 'Home', path: '/' },
    { label: 'News', path: '/news' },
    { label: 'YT Videos', path: '/youtube' },
    { label: 'Starting XI', path: '/pick-your-xi' },
    { label: 'Player Ratings', path: '/player-ratings' },
    { label: 'Final Player Ratings', path: '/final-player-ratings' },
    { label: 'SPFC', path: 'https://stretfordpaddockfc.com/' }
  ];

  const handleNavigation = (path: string) => {
    // open external links in a new tab
    if (path.startsWith('http')) {
      window.open(path, '_blank', 'noopener,noreferrer');
      setIsDrawerOpen(false);
      return;
    }
    navigate(path);
    setIsDrawerOpen(false);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      // Latest video
      try {
        const { data, error } = await supabase
          .from('howson_videos')
          .select('video_id,title,description,thumbnail_url,youtube_url,published_at')
          .order('published_at', { ascending: false })
          .limit(1);

        if (error) {
          console.error('Error fetching video:', error);
        } else {
          const row = data?.[0];
          if (row) {
            setLatestVideo({
              video_id: row.video_id || '',
              title: row.title || '',
              description: row.description || '',
              thumbnail_url: row.thumbnail_url || '',
              youtube_url: row.youtube_url || '',
              published_at: row.published_at || ''
            });
          }
        }
      } catch (err) {
        console.error('Error fetching video:', err);
      }

    // Latest 3 news
      try {
        const { data: newsData, error: newsError } = await supabaseFutv
          .from('man_utd_news')
          .select('id, title, description, snippet, url, source, published_at, image_url, is_breaking, is_transfer')
          .eq('is_active', true)
          .order("published_at", { ascending: false })
          .limit(6);

        if (newsError) {
          console.error('Error fetching news:', newsError);
        } else if (newsData && newsData.length > 0) {
          const uniqueArticles = newsData.reduce((acc: NewsArticle[], current) => {
            const isDuplicate = acc.some(article =>
              article.title === current.title ||
              (article.url && current.url && article.url === current.url)
            );
            if (!isDuplicate) acc.push(current);
            return acc;
          }, []).slice(0, 3);
          setNewsArticles(uniqueArticles);
        }
      } catch (err) {
        console.error('Error fetching news:', err);
      }
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };
  

  const formatTimeAgo = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));
    if (diffInHours < 1) return 'Just now';
    if (diffInHours < 24) return `${diffInHours}h ago`;
    const diffInDays = Math.floor(diffInHours / 24);
    if (diffInDays < 7) return `${diffInDays}d ago`;
    return date.toLocaleDateString();
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-white text-lg">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black">
      {/* Banner Header */}
      <div className="w-full py-1 sm:py-5 px-4">
        <div className="flex items-center justify-center max-w-4xl mx-auto relative">
          <img 
            src="/banner-howson-png.png"
            alt="Stephen Howson banner"
            className="object-cover rounded-lg"
            style={{
              height: '130px',
              width: 'calc(100vw + 30px)',
              marginLeft: '-15px',
              marginRight: '-15px'
            }}
          />

          {/* Hamburger Menu - Mobile First */}
          <Drawer open={isDrawerOpen} onOpenChange={setIsDrawerOpen}>
            <DrawerTrigger asChild>
              <button 
                className="absolute md:hidden text-white hover:text-gray-200 transition-colors z-10"
                style={{ right: '15px', top: '15px' }}
                aria-label="Open navigation menu"
              >
                <Menu size={24} />
              </button>
            </DrawerTrigger>
            <DrawerContent 
              className="h-full w-[75%] ml-auto mr-0 rounded-none border-none"
              style={{ backgroundColor: '#ec1c24' }}
            >
              <div className="flex flex-col h-full p-6">
                {/* Close Button */}
                <button
                  onClick={() => setIsDrawerOpen(false)}
                  className="self-end text-white hover:text-gray-200 mb-4"
                  aria-label="Close navigation menu"
                >
                  <X size={24} />
                </button>
                
                {/* Banner in drawer */}
                <div className="flex justify-center mb-8" style={{ marginTop: '-80px' }}>
                  <img 
                    src="/banner-howson-png.png"
                    alt="Stephen Howson banner"
                    className="w-full h-40 md:h-56 object-cover rounded-lg"
                  />
                </div>
                
                {/* Navigation Links */}
                <nav className="flex flex-col items-start space-y-0" style={{ marginTop: '-50px' }}>
                  {navigationItems.map((item, index) => (
                    <div key={item.path} className="w-full">
                      <button
                        onClick={() => handleNavigation(item.path)}
                        className="w-full text-left py-4 text-white hover:text-gray-200 text-lg font-medium transition-colors"
                      >
                        {item.label}
                      </button>
                      {index < navigationItems.length - 1 && (
                        <div className="w-full h-px bg-white/30" />
                      )}
                    </div>
                  ))}
                </nav>
              </div>
            </DrawerContent>
          </Drawer>
        </div>
      </div>

      {/* YouTube Video Section */}
      <div className="px-3 sm:px-4 py-6 sm:py-8 flex flex-col items-center">
        {latestVideo?.youtube_url ? (
          <ExternalLinkButton
            url={latestVideo.youtube_url}
            className="w-full max-w-[340px] sm:max-w-4xl mx-auto block"
          >
            <div className="relative group cursor-pointer w-full">
              <img 
                src={latestVideo?.thumbnail_url || "https://img.youtube.com/vi/VIDEO_ID/maxresdefault.jpg"}
                alt={latestVideo?.title || "Latest Video"}
                className="rounded-lg shadow-lg w-full h-auto border-2 border-red-500 object-contain"
                loading="lazy"
              />
              {/* Play Overlay */}
              <div className="absolute inset-0 flex items-center justify-center bg-black/20 opacity-100 hover:bg-black/30 transition-all rounded-lg">
                <div className="bg-red-600 hover:bg-red-700 rounded-full p-3 sm:p-4 shadow-lg transition-colors">
                  <svg className="w-6 h-6 sm:w-8 sm:h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z"/>
                  </svg>
                </div>
              </div>
            </div>
          </ExternalLinkButton>
        ) : (
          <button
            className="w-full max-w-[340px] sm:max-w-4xl mx-auto block"
            onClick={() => navigate('/youtube')}
          >
            <div className="relative group cursor-pointer w-full">
              <img 
                src={latestVideo?.thumbnail_url || "https://img.youtube.com/vi/VIDEO_ID/maxresdefault.jpg"}
                alt={latestVideo?.title || "Latest Video"}
                className="rounded-lg shadow-lg w-full h-auto border-2 border-red-500 object-contain"
                loading="lazy"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-black/20 opacity-100 hover:bg-black/30 transition-all rounded-lg">
                <div className="bg-red-600 hover:bg-red-700 rounded-full p-3 sm:p-4 shadow-lg transition-colors">
                  <svg className="w-6 h-6 sm:w-8 sm:h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z"/>
                  </svg>
                </div>
              </div>
            </div>
          </button>
        )}

        {/* Video Title */}
        {latestVideo && (
          <div className="w-full max-w-[340px] sm:max-w-4xl mx-auto">
            <h3 className="text-white text-lg sm:text-xl font-bold text-center mt-1 leading-tight px-1">
              {latestVideo.title}
            </h3>
          </div>
        )}

        {/* ⬇️ Manscaped Ad (centered + /public image) */}
<div
  className="mt-[30px] rounded-xl overflow-hidden border w-full max-w-[340px] sm:max-w-4xl"
  style={{ borderColor: "#b88348" }}
>
  <div
    className="
      relative flex items-center justify-center text-center
      px-4 py-8 sm:py-10
      min-h-[220px] sm:min-h-[300px]
    "
    style={{
      backgroundImage: "url('/manscaped-ad-bg.png')", // <-- /public/manscaped-ad-bg.png
      backgroundRepeat: "no-repeat",
      backgroundPosition: "center",
      backgroundSize: "contain", // use 'cover' for full-bleed (may crop)
      backgroundColor: "black",  // fills any letterboxing when using 'contain'
    }}
  >
    {/* readability overlay */}
    <div className="absolute inset-0 bg-black/45" />

    <div className="relative z-10">
      <p className="text-white text-2xl sm:text-3xl font-extrabold leading-tight">
        Mancare Your Everywhere
        <span className="block">with Manscaped</span>
      </p>
      <p className="text-gray-200 mt-2">
        Free shipping on orders over{" "}
        <span className="text-[#b88348] font-semibold">£39</span>
      </p>

      <Link
  to="/manscaped"
  className="inline-block mt-4 rounded-lg px-5 py-2 font-semibold"
  style={{ background: "#b88348", color: "black" }}
>
  Learn More
</Link>
    </div>
   </div>
  </div>
  

        {/* Weekly Shout Subscription */}
        <WeeklyShoutSubscription />
       </div>
      
      {/* Latest News Section */}
      <div className="px-4 sm:px-8 md:px-16 lg:px-24 xl:px-32 pb-4">
        <h3 className="text-youtube-yellow text-lg font-semibold mb-4 text-center uppercase">Latest News</h3>
        
        {newsArticles.length > 0 ? (
          <div className="space-y-3 max-w-4xl mx-auto">
            {newsArticles.map((article) => (
              <ExternalLinkDiv
                key={article.id}
                url={article.url}
                className="bg-black rounded-lg hover:bg-gray-900 transition-colors"
              >
                <div className="flex flex-col sm:flex-row min-h-32 sm:min-h-40">
                  {article.image_url && (
                    <div className="w-full h-48 sm:w-32 sm:h-32 md:w-40 md:h-40 flex-shrink-0">
                      <img 
                        src={article.image_url}
                        alt={article.title}
                        className="w-full h-full object-cover rounded-t-lg sm:rounded-l-lg sm:rounded-tr-none"
                        onError={(e) => { e.currentTarget.style.display = 'none'; }}
                      />
                    </div>
                  )}
                  <div className="flex-1 min-w-0 p-3 sm:p-4 flex flex-col justify-start overflow-hidden">
                    <h4 className="text-white text-lg sm:text-xl md:text-2xl font-medium mb-2 sm:mb-3 leading-tight break-words hyphens-auto">
                      {article.title}
                    </h4>
                    <div className="text-gray-400 text-sm sm:text-base leading-relaxed break-words hyphens-auto flex-1">
                      <p className="mb-2 line-clamp-3 sm:line-clamp-none">
                        {article.description}
                      </p>
                      {article.snippet && article.snippet !== article.description && (
                        <p className="line-clamp-2 sm:line-clamp-none">
                          {article.snippet}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </ExternalLinkDiv>
            ))}
          </div>
        ) : (
          <div className="text-gray-400 text-center py-4">
            No news articles available
          </div>
        )}
      </div>

      {/* Pick Your XI Section */}
      <div className="px-4 sm:px-8 md:px-16 lg:px-24 xl:px-32 pb-6 mt-[15px] sm:mt-0">
        <div className="bg-blue-950/40 rounded-lg p-6 border border-white">
          <h2 className="text-youtube-yellow text-2xl sm:text-3xl font-bold text-center mb-3">Fan Football Starts Now</h2>
          <p className="text-white text-lg sm:text-xl text-center mb-4">Share your Starting XI and Player Ratings with the Community!</p>
          <div className="w-full h-0.5 bg-red-600 mb-6 max-w-4xl mx-auto"></div>
          <h3 className="text-white text-xl sm:text-2xl font-bold text-center mb-2 uppercase">Pick the Starting XI</h3>
          <p className="text-youtube-yellow text-base sm:text-lg text-center mb-1 sm:mb-4">Pick It, Share It, Discuss It</p>
          <button 
            onClick={() => navigate('/pick-your-xi')}
            className="w-full relative max-w-4xl mx-auto block mt-2.5"
          >
            <div className="relative rounded-lg overflow-hidden w-full h-[378px] sm:h-[474px] md:h-[538px] lg:h-[602px]">
              <img 
                src="/lovable-uploads/0f3f8042-8468-4f58-a444-404003a1b24c.png"
                alt="Pick Your XI"
                className="w-full h-full object-cover"
              />
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 -translate-y-[30px] -translate-x-[30px] bg-white/90 rounded-full p-4 sm:p-5 shadow-lg">
                <svg className="w-8 h-8 sm:w-10 sm:h-10 text-red-600" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8.59 16.58L13.17 12L8.59 7.42L10 6l6 6-6 6-1.41-1.42z"/>
                </svg>
              </div>
            </div>
          </button>
        </div>
      </div>

      {/* Red line above Player Ratings */}
      <div className="px-4 sm:px-8 md:px-16 lg:px-24 xl:px-32 pt-8 pb-2">
        <div className="w-full h-0.5 bg-red-600 max-w-4xl mx-auto"></div>
      </div>

      {/* Player Ratings Section */}
      <div className="px-4 sm:px-8 md:px-16 lg:px-24 xl:px-32 pb-6">
        <div className="bg-blue-950/40 rounded-lg p-6 border border-white">
          <h3 className="text-white text-xl sm:text-2xl font-bold text-center mb-2 uppercase mt-5">Submit Your Player Ratings</h3>
          <p className="text-youtube-yellow text-base sm:text-lg text-center mb-0 sm:mb-4">Rate the Players After Every Match</p>
          <button 
            onClick={() => navigate('/player-ratings')}
            className="w-full relative max-w-4xl mx-auto block mt-2.5"
          >
            <div className="relative rounded-lg overflow-hidden w-full h-[378px] sm:h-[474px] md:h-[538px] lg:h-[602px]">
              <img 
                src="/lovable-uploads/2fd0f491-ae05-4be2-bb8c-10194730ef07.png"
                alt="Submit Your Player Ratings"
                className="w-full h-full object-contain"
              />
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white/90 rounded-full p-4 sm:p-5 shadow-lg">
                <svg className="w-8 h-8 sm:w-10 sm:h-10 text-red-600" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8.59 16.58L13.17 12L8.59 7.42L10 6l6 6-6 6-1.41-1.42z"/>
                </svg>
              </div>
            </div>
          </button>
          
          <button 
            onClick={() => navigate('/final-player-ratings')}
            className="w-full max-w-4xl mx-auto block mt-4 bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-6 rounded-lg transition-colors text-sm sm:text-base"
          >
            Final Player Ratings
          </button>
        </div>
      </div>

      {/* Red line above Shop */}
      <div className="px-4 sm:px-8 md:px-16 lg:px-24 xl:px-32 pt-8 pb-2">
        <div className="w-full h-0.5 bg-red-600 max-w-4xl mx-auto"></div>
      </div>

      {/* Shop Section (SPFC) */}
      <div className="px-4 sm:px-8 md:px-16 lg:px-24 xl:px-32 pb-6">
        <div className="bg-blue-950/40 rounded-lg p-6 border border-white">
          <h3 className="text-white text-xl sm:text-2xl font-bold text-center mb-2 uppercase mt-3">
            Support Stretford Paddock Football Club!
          </h3>
          <p className="text-youtube-yellow text-base sm:text-lg text-center mb-4">
            Official store
          </p>
          <a
            href="https://shop.stretfordpaddockfc.com/collections/all"
            target="_blank"
            rel="noopener noreferrer"
            className="block w-full max-w-4xl mx-auto mt-2.5"
          >
            <img
              src="/spfc-shop-card.png"
              alt="SPFC Shop"
              className="w-full h-auto rounded-lg"
            />
          </a>
        </div>
      </div>
    </div>  
  );
}





