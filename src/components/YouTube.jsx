import { useState } from 'react';
import Img from './Img';

// "Lite" embed: shows a thumbnail and only loads the heavy YouTube player when clicked.
export default function YouTube({ id, title, thumb }) {
  const [play, setPlay] = useState(false);
  if (play) {
    return (
      <div className="yt">
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1`}
          title={title}
          allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
    );
  }
  return (
    <button className="yt yt-thumb" onClick={() => setPlay(true)} aria-label={`Play video: ${title}`}>
      {thumb ? (
        <Img src={thumb} alt="" />
      ) : (
        <img src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="" loading="lazy" decoding="async" />
      )}
      <span className="yt-play" aria-hidden>▶</span>
    </button>
  );
}
