import { Link } from "react-router-dom";

export default function ManscapedAd() {
  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-black">
      {/* Background image */}
      <img
        src="/ManscapedPageBg.png"  // <-- your uploaded image
        alt="Manscaped Performance Package 5.0 Ultra"
        className="absolute inset-0 h-full w-full object-cover"
      />

      {/* Tap target button positioned like your beige button */}
      <a
  href="https://www.manscaped.com/"
  target="_blank"
  rel="noopener noreferrer"
  className="absolute bottom-[16%] right-[7%] sm:bottom-[14%] sm:right-[10%] rounded-full px-6 py-3 font-semibold text-black shadow-md transform -translate-y-[50px]"
  style={{ background: "linear-gradient(180deg, #f3b261 0%, #b88348 100%)" }}
>
  Shop Now
</a>
    </div>
  );
}

