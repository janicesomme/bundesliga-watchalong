export default function Spfc() {
  return (
    <div className="relative min-h-screen w-full overflow-hidden">
      {/* Background image */}
      <img
        src="/spfc-bg.png"        // <-- make sure the file in /public is exactly this name
        alt="SPFC background"
        className="absolute inset-0 h-full w-full object-cover"
      />
      {/* Spacer so the container has height; we'll add real content later */}
      <div className="relative min-h-screen" />
    </div>
  );
}

