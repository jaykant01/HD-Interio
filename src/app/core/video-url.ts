export interface Video {
  kind: 'embed' | 'file';
  src: string;
}

/** Accepts YouTube, Vimeo or a direct https/relative .mp4/.webm link. Anything else returns null. */
export function parseVideo(url: string): Video | null {
  const value = url.trim();
  const youtube = value.match(
    /^https:\/\/(?:www\.)?(?:youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/)|youtu\.be\/)([\w-]{11})(?:[?&#/]|$)/,
  );
  if (youtube)
    return {
      kind: 'embed',
      src: `https://www.youtube-nocookie.com/embed/${youtube[1]}?autoplay=1&rel=0`,
    };

  const vimeo = value.match(
    /^https:\/\/(?:www\.|player\.)?vimeo\.com\/(?:video\/)?(\d+)(?:\/([\da-f]+))?(?:[?#/]|$)/,
  );
  if (vimeo)
    return {
      kind: 'embed',
      src: `https://player.vimeo.com/video/${vimeo[1]}?autoplay=1${vimeo[2] ? `&h=${vimeo[2]}` : ''}`,
    };

  const isFile =
    /\.(mp4|webm)(\?.*)?$/i.test(value) && (value.startsWith('https://') || !value.includes(':'));
  return isFile ? { kind: 'file', src: value } : null;
}
