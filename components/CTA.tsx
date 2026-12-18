"use client";
import PixelSpriteSheet from "./PixelSpriteSheet";
export default function CTA() {
  return (
    <section id="demo" className="cta-editorial section-pad">
      <div className="cta-top">
        <span className="tiny-label">See River at work</span>
        <PixelSpriteSheet
          sheetSrc="/sprites/sleeping-spritesheet.png"
          totalFrames={4}
          frameWidth={44}
          frameHeight={41}
          durationSeconds={1.8}
          alt="A small resting pixel character"
        />
      </div>
      <h2 className="font-display">
        Leave the accounting
        <br />
        to River
      </h2>
      <div className="cta-bottom">
        <p>
          River is open. Start with your income side — invoices, what clients
          owe, and payments, with GST and TDS worked out along the way. If
          you want us to handle your full bookkeeping, book a call.
        </p>
        <div className="mt-8 flex w-full shrink-0 flex-col gap-3 sm:mt-0 sm:w-[360px]">
          <a
            href="https://river.asynarch.com/register"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between gap-6 rounded-[2px] bg-[#172554] px-[26px] py-5 text-[13px] leading-none text-[#FBFAF6] transition-all hover:-translate-y-[3px] hover:bg-[#24396e]"
          >
            Open River <span aria-hidden="true" className="text-2xl leading-none">↗</span>
          </a>
          <a
            href="https://calendly.com/asynarch-team/30min"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between gap-6 rounded-[2px] border border-[#172554]/25 bg-transparent px-[26px] py-5 text-[13px] leading-none text-[#172554] transition-all hover:-translate-y-[3px] hover:border-[#172554]/50"
          >
            Book a call for full bookkeeping <span aria-hidden="true" className="text-2xl leading-none">↗</span>
          </a>
        </div>
      </div>
    </section>
  );
}
