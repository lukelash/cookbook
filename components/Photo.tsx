export default function Photo({ src, alt }: { src: string | null; alt: string }) {
  return src ? (
    <img className="photo" src={src} alt={alt} />
  ) : (
    <div className="photo placeholder">No photo yet</div>
  );
}
