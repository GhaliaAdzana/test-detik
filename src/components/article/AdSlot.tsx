type AdSlotProps = {
  width: number;
  height: number;
  className?: string;
};

export default function AdSlot({ width, height, className = "" }: AdSlotProps) {
  return (
    <div className={`flex items-center justify-center bg-white-dark-1 ${className}`} style={{ width, height }}>
      <div className="flex flex-col items-center gap-1">
        <img src="/images/ad-mark.webp" alt="" width={32} height={32} className="opacity-20" />
        <p className="text-xxs tracking-[1.2px] text-black-lighter-3">Advertisement</p>
      </div>
    </div>
  );
}
