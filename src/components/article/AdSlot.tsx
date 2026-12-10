type AdSlotProps = {
  width: number;
  height: number;
  label: string;
  className?: string;
};

export default function AdSlot({ width, height, label, className = "" }: AdSlotProps) {
  return (
    <div
      className={`flex items-center justify-center rounded bg-white-dark-1 text-xxs text-black-lighter-3 ${className}`}
      style={{ width, height }}
    >
      {label}
    </div>
  );
}
