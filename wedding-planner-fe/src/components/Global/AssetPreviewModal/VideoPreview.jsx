import { Box } from "@mui/material";

function VideoPreview({ url }) {
  const isDirectLink = (videoUrl) => /\.(mp4|webm|ogg|mov|avi|mkv|3gp|mpeg)$/i.test(videoUrl);

  const isYouTubeLink = (videoUrl) => /youtube\.com|youtu\.be/i.test(videoUrl);

  const isVimeoLink = (videoUrl) => /vimeo\.com/i.test(videoUrl);

  const isDailymotionEmbedLink = (videoUrl) => /dailymotion\.com/i.test(videoUrl);
  const isDailymotionLink = (videoUrl) => /^https?:\/\/dai\.ly\/[a-zA-Z0-9]+/.test(videoUrl);

  const getYouTubeEmbedURL = (videoUrl) => {
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
    const match = videoUrl.match(regExp);
    return match && match[2].length === 11 ? `https://www.youtube.com/embed/${match[2]}?controls=0&modestbranding=1&rel=0&disablekb=1` : "";
  };

  const getVimeoEmbedURL = (videoUrl) => {
    const match = videoUrl.match(/^.+vimeo.com\/(.*\/)?([^#\\?]*)/);
    return match ? `https://player.vimeo.com/video/${match[2]}` : "";
  };

  const getDailymotionEmbedURL = (videoUrl) => {
    const match = videoUrl.match(/^.+dailymotion.com\/video\/([^_]+)/);
    return match ? `https://www.dailymotion.com/embed/video/${match[1]}` : "";
  };
  const getDailymotionURL = (videoUrl) => {
    const match = videoUrl.match(/dai\.ly\/[a-zA-Z0-9]+/);
    const link = match[0].split("/")[1];
    return match ? `https://www.dailymotion.com/embed/video/${link}` : "";
  };

  const isYouTubeShortsLink = (videoUrl) => /youtube\.com\/shorts/i.test(videoUrl);

  const getYouTubeVideoID = (videoUrl) => {
    const regExp = /^.*(youtu.be\/|shorts\/)([^#&?]*).*/;
    const match = videoUrl.match(regExp);
    return match && match[2].length === 11 ? `https://www.youtube.com/embed/${match[2]}` : "";
  };

  const renderVideo = () => {
    if (isDirectLink(url)) {
      // eslint-disable-next-line jsx-a11y/media-has-caption
      return <video controlsList="nodownload" controls src={url} width="100%" height="100%" />;
    }

    if (isYouTubeShortsLink(url)) {
      return (
        <iframe
          title="Video Preview"
          width="100%"
          height="100%"
          src={getYouTubeVideoID(url)} // you can reuse this method as the structure is the same
          frameBorder="0"
          allowFullScreen
        />
      );
    }

    if (isYouTubeLink(url)) {
      return (
        <iframe
          title="Video Preview"
          width="100%"
          height="100%"
          src={getYouTubeEmbedURL(url)}
          frameBorder="0"
          allowFullScreen
        />
      );
    }
    if (isVimeoLink(url)) {
      return (
        <iframe
          title="Video Preview"
          width="100%"
          height="100%"
          src={getVimeoEmbedURL(url)}
          frameBorder="0"
          allowFullScreen
        />
      );
    }
    if (isDailymotionEmbedLink(url)) {
      return (
        <iframe
          title="Video Preview"
          width="100%"
          height="100%"
          src={getDailymotionEmbedURL(url)}
          frameBorder="0"
          allowFullScreen
        />
      );
    }
    if (isDailymotionLink(url)) {
      return (
        <iframe
          title="Video Preview"
          width="100%"
          height="100%"
          src={getDailymotionURL(url)}
          frameBorder="0"
          allowFullScreen
        />
      );
    }
    return (
      <div>
        <p className="text-sm">Unsupported video format or platform</p>
      </div>
    );
  };

  return <Box css={{ height: "100%" }}>{renderVideo()}</Box>;
}

export default VideoPreview;
