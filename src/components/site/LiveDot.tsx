const LiveDot = ({ on = true, className = "" }: { on?: boolean; className?: string }) => (
  <span className={`relative inline-flex h-2 w-2 ${className}`}>
    {on && <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--red)] opacity-60" />}
    <span className={`relative inline-flex h-2 w-2 rounded-full ${on ? "bg-[var(--red)]" : "bg-zinc-600"}`} />
  </span>
);

export default LiveDot;
