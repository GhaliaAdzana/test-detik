type LiveBadgeProps = {
  compact?: boolean;
};

export default function LiveBadge({ compact = false }: LiveBadgeProps) {
  return (
    <span
      className={
        compact
          ? "flex w-fit items-center gap-[3px] rounded-[11px] bg-gradient-to-r from-red-light-1 to-red-dark px-[5px] py-[3px] text-[8px] font-bold leading-none text-white"
          : "flex w-fit items-center gap-1 rounded-2xl bg-gradient-to-r from-red-light-1 to-red-dark px-2 py-1 text-2xs font-bold text-white"
      }
    >
      <span className={`rounded-full bg-white ${compact ? "size-[3px]" : "size-1"}`} />
      LIVE
    </span>
  );
}
