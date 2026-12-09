/**
 * The looping logo animations behind the page headlines. Home and contact share
 * one; services and products each have their own (six service tiles that fly
 * into the mark, and the logo rebuilt on a design grid).
 *
 * The CMS still holds the paths of the two clips it replaced, so those count as
 * "no video chosen". Any other path an admin enters is used as it is.
 */
const logoAnimation = {
  src: "/assets/hero/infobytes-logo.mp4",
  poster: "/assets/hero/infobytes-logo-poster.webp",
};

const replacedClips = ["/assets/hero/infobytes-hero.mp4", "/assets/hero/infobytes-contact-hero.mp4"];

export type HeroVideo = { src: string; poster?: string };

export function heroVideo(src: string, poster?: string): HeroVideo {
  return src && src !== logoAnimation.src && !replacedClips.includes(src) ? { src, poster } : logoAnimation;
}

export const servicesHeroVideo: HeroVideo = {
  src: "/assets/hero/infobytes-services.mp4",
  poster: "/assets/hero/infobytes-services-poster.webp",
};

export const productsHeroVideo: HeroVideo = {
  src: "/assets/hero/infobytes-products.mp4",
  poster: "/assets/hero/infobytes-products-poster.webp",
};
