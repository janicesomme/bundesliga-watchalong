import React from "react";

type Props = {
  href: string;                 // where the ad should go when tapped
  shippingText?: string;        // e.g. "$49" or "£39"
};

export default function ManscapedAd({ href, shippingText = "$49" }: Props) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="block w-full no-underline"
      aria-label="Learn more about Manscaped (opens in new tab)"
    >
      <div className="relative overflow-hidden rounded-2xl bg-black border border-[#b88348]/40 shadow-lg">
        {/* keep the same height as the Match Bingo card */}
        <div className="relative px-5 py-5 md:px-7 md:py-6 aspect-[16/9] flex flex-col justify-between">
          <div>
            <span className="inline-block text-[10px] tracking-widest uppercase text-[#b88348] mb-2">
              Sponsored
            </span>

            <h3 className="text-white font-extrabold leading-tight text-2xl md:text-3xl">
              Mancare Your Everywhere
              <br />
              with <span className="text-[#b88348]">MANSCAPED®</span>
            </h3>

            <p className="text-sm text-gray-300 mt-3">
              Free shipping on orders over{" "}
              <span className="text-[#b88348] font-semibold">{shippingText}</span>.
            </p>
          </div>

          <span className="inline-block mt-4 rounded-xl px-4 py-2 text-black font-semibold bg-[#b88348] hover:brightness-110 transition">
            Learn more
          </span>
        </div>

        {/* soft gold glow for a premium feel */}
        <div className="pointer-events-none absolute -right-24 -bottom-24 w-72 h-72 rounded-full bg-[#b88348]/10 blur-2xl" />
      </div>
    </a>
  );
}
