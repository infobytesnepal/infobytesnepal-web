import type { ReactNode } from "react";
import DeferredVideo from "@/components/public/deferred-video";
import type { HeroVideo } from "@/lib/hero-video";

/**
 * A headline with the logo animation beside it.
 *
 * The clip is 16:9 with the logo on the right and nothing on the left, and its
 * background is the section's own colour. From `xl` it fills the section, whose
 * height is capped at the clip's shape so the logo is never cropped or pushed
 * under the text. On tablets a square cut of its right side sits next to the
 * text, its edges faded because browsers decode the background a shade apart
 * from the page colour. Phones get no video, which keeps it off mobile data.
 */
export default function HeroSection({ video, children }: { video: HeroVideo; children: ReactNode }) {
  return (
    <section className="page-x relative flex items-center overflow-hidden bg-soft-blue pb-16 pt-32 md:min-h-[38rem] xl:min-h-[min(100svh,56vw)]">
      <DeferredVideo
        src={video.src}
        poster={video.poster}
        className="absolute right-0 top-1/2 hidden aspect-square w-[44%] -translate-y-1/2 object-cover object-right [mask-image:radial-gradient(closest-side,#000_85%,transparent)] md:block xl:[mask-image:none] xl:inset-0 xl:aspect-auto xl:h-full xl:w-full xl:translate-y-0 xl:object-center"
      />
      <div className="relative z-10 mx-auto w-full max-w-7xl">
        <div className="md:w-[52%] xl:w-[46%]">{children}</div>
      </div>
    </section>
  );
}
