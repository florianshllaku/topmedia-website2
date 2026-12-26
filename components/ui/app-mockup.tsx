import Image from "next/image";
import { EllipsisVertical, House, Lock, Plus, Signal } from "lucide-react";

// The real app: the desktop screenshot in a browser window, with the phone one overlapping its bottom left corner.
// Both images are crops (no browser bars or side menu) of public/images/website-image.png and phone-app-image.jpeg.
export function AppMockup({ desktopAlt, phoneAlt }: { desktopAlt: string; phoneAlt: string }) {
  return (
    <div className="relative mx-auto w-full max-w-6xl pb-[14%] pl-[6%] sm:pb-[7%] sm:pl-[10%]">
      <div className="overflow-hidden rounded-lg bg-brand-blue shadow-[0_24px_60px_rgb(15_15_15/0.5)] ring-1 ring-brand-white/25 sm:rounded-2xl">
        <div aria-hidden className="flex items-center gap-3 px-3 py-2 sm:px-5 sm:py-3">
          <span className="flex flex-1 gap-1.5 sm:gap-2">
            <span className="size-2 rounded-full bg-brand-red sm:size-3" />
            <span className="size-2 rounded-full bg-brand-white sm:size-3" />
            <span className="size-2 rounded-full bg-brand-lime sm:size-3" />
          </span>
          <span className="flex items-center gap-1.5 rounded-full bg-brand-white/20 px-4 py-1 text-[0.625rem] leading-none text-brand-white sm:px-10 sm:py-1.5 sm:text-sm">
            <Lock className="size-2.5 sm:size-3.5" />
            app.topmedia.wtf
          </span>
          <span className="flex-1" />
        </div>
        <Image
          src="/images/app-desktop.png"
          alt={desktopAlt}
          width={1676}
          height={952}
          sizes="(min-width: 1280px) 1040px, 90vw"
          className="block h-auto w-full"
        />
      </div>
      <div className="absolute bottom-0 left-0 w-[27%] rounded-[14%/7%] bg-brand-onyx p-[1%] shadow-[0_16px_40px_rgb(15_15_15/0.55)] ring-1 ring-brand-white/40 sm:w-[21%] sm:p-[0.7%]">
        {/* Everything in the phone's bars is sized in cqw (1% of the screen width), so it scales with the phone. */}
        <div className="@container overflow-hidden rounded-[12%/6%] bg-[#1f1f1f]">
          <div aria-hidden className="text-brand-white">
            <div className="relative flex items-center justify-between px-[7cqw] pt-[3.5cqw] pb-[1.5cqw]">
              <span className="text-[4.6cqw] leading-none font-bold">10:58</span>
              <span className="absolute left-1/2 size-[4cqw] -translate-x-1/2 rounded-full bg-black" />
              <span className="flex items-center gap-[1.6cqw]">
                <span className="text-[3.4cqw] leading-none font-bold">5G</span>
                <Signal className="size-[4.6cqw]" strokeWidth={3} />
                <span className="rounded-full bg-brand-white px-[1.8cqw] py-[0.8cqw] text-[3.2cqw] leading-none font-bold text-brand-onyx">
                  69
                </span>
              </span>
            </div>
            <div className="flex items-center gap-[3cqw] px-[4cqw] pt-[1.5cqw] pb-[3cqw]">
              <House className="size-[5.5cqw] shrink-0" />
              <span className="flex min-w-0 flex-1 items-center gap-[2cqw] rounded-full bg-brand-white/20 px-[4cqw] py-[2.8cqw] text-[4.4cqw] leading-none">
                <Lock className="size-[3.6cqw] shrink-0" />
                app.topmedia.wtf
              </span>
              <Plus className="size-[5.5cqw] shrink-0" />
              <span className="flex size-[4.8cqw] shrink-0 items-center justify-center rounded-[1.2cqw] border border-current text-[2.8cqw] leading-none font-bold">
                1
              </span>
              <EllipsisVertical className="size-[5.5cqw] shrink-0" />
            </div>
          </div>
          <Image
            src="/images/app-phone.jpg"
            alt={phoneAlt}
            width={738}
            height={1388}
            sizes="(min-width: 640px) 240px, 27vw"
            className="block h-auto w-full"
          />
        </div>
      </div>
    </div>
  );
}
