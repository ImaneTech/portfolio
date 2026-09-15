/** Slow-drifting blurred gradient blobs behind the starfield — atmospheric depth, not decoration on top. */
export default function NebulaGlow() {
  return (
    <div className="nebula-layer" aria-hidden="true">
      <div className="nebula-blob nebula-blob--amber" />
      <div className="nebula-blob nebula-blob--cyan" />
    </div>
  );
}
