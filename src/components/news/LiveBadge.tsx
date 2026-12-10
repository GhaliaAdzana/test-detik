export default function LiveBadge() {
  return (
    <span className="flex w-fit items-center gap-1 rounded-2xl bg-gradient-to-r from-red-light-1 to-red-dark px-2 py-1 text-2xs font-bold text-white">
      <span className="size-1 rounded-full bg-white" />
      LIVE
    </span>
  );
}
