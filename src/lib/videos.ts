// Background videos, served from Cloudinary instead of /public. Cloudinary
// compresses each one for the device (q_auto), caps it at 1920px wide and
// serves it from a CDN near the visitor, so the videos start sooner and the
// repo stays light. Each video also gets a poster: its first frame as a
// JPG, shown while the video loads.

const UPLOAD = "/video/upload/";

/** The video, compressed and capped at 1920px wide. */
export function cloudinaryVideo(url: string) {
  return url.replace(UPLOAD, `${UPLOAD}q_auto,w_1920,c_limit/`);
}

/** The video's first frame as a JPG. */
export function cloudinaryPoster(url: string) {
  return url
    .replace(UPLOAD, `${UPLOAD}so_0,q_auto,w_1600,c_limit/`)
    .replace(/\.mp4$/, ".jpg");
}

export type CloudVideo = { src: string; poster: string };

export const video = (url: string): CloudVideo => ({
  src: cloudinaryVideo(url),
  poster: cloudinaryPoster(url),
});

/** The closing video every market shares. It stands in as the home
 *  hero for a market that doesn't have its own city video yet. */
export const STAND_IN_HERO_VIDEO =
  "https://res.cloudinary.com/dkxlrhwjd/video/upload/v1795993642/heroiv_blbv6v.mp4";

/** Shared by every market. Each market's home hero video is in its own
 *  file (src/markets/<id>.ts, `video`). */
export const VIDEOS = {
  airports: video(
    "https://res.cloudinary.com/dkxlrhwjd/video/upload/v1795993028/airport_jishen.mp4",
  ),
  about: video(
    "https://res.cloudinary.com/dkxlrhwjd/video/upload/v1795993190/mesa_mffax6.mp4",
  ),
  finalCta: video(STAND_IN_HERO_VIDEO),
  whyChooseUs: video(
    "https://res.cloudinary.com/dkxlrhwjd/video/upload/v1795993379/mesaii_hvdu6s.mp4",
  ),
} satisfies Record<string, CloudVideo>;
