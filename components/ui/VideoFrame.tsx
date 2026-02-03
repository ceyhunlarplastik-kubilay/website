type VideoFrameProps =
  | {
      type: "youtube";
      src: string;
      title?: string;
    }
  | {
      type: "self";
      src: string;
      poster?: string;
    };

export function VideoFrame(props: VideoFrameProps) {
  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-black shadow-2xl">
      {props.type === "youtube" ? (
        <iframe
          src={props.src}
          title={props.title ?? "Video"}
          className="absolute inset-0 h-full w-full"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      ) : (
        <video
          className="absolute inset-0 h-full w-full object-cover"
          controls
          preload="metadata"
          playsInline
          poster={props.poster}
        >
          <source src={props.src} type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      )}
    </div>
  );
}
