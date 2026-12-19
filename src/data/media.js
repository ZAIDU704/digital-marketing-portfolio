// ─────────────────────────────────────────────────────────────
//  EDIT ME — video & creative showcase.
//  Files live in public/assets/. Add more by copying a block.
//  kind: 'video' (needs src + poster) or 'image'.
// ─────────────────────────────────────────────────────────────
export const featuredVideo = {
  title: 'ZAID — Introduction',
  caption: 'A short cinematic introduction.',
  src: 'zaid-intro.mp4',
  poster: 'zaid-intro-poster.jpg',
}

export const creativeItems = [
  { id: 'c1', kind: 'image', title: 'Portfolio Creative', caption: 'ZAID — Digital Marketing & Automation thumbnail', image: 'zaid-thumbnail.webp', fallback: 'zaid-thumbnail.jpg' },
  { id: 'c2', kind: 'video', title: 'Introduction Video', caption: 'Tap to play', src: 'zaid-intro.mp4', poster: 'zaid-intro-poster.jpg' },
  { id: 'c3', kind: 'placeholder', title: 'Your Next Reel', caption: 'Placeholder — add a video in src/data/media.js' },
  { id: 'c4', kind: 'placeholder', title: 'Your Next Thumbnail', caption: 'Placeholder — add an image in src/data/media.js' },
]
