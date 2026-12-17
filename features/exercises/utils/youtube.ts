/** The embed URL of a YouTube link (watch, youtu.be, shorts, embed), or "" when it isn't one. */
export function getYoutubeEmbedUrl(url: string): string {
    const match = url.match(/(?:youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/);
    return match ? `https://www.youtube.com/embed/${match[1]}` : "";
}
