/**
 * The looping logo animation behind the home and contact headlines.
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
