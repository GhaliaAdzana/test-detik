type SkeletonProps = {
  className?: string;
};

export default function Skeleton({ className = "" }: SkeletonProps) {
  return <span className={`block animate-pulse rounded bg-black-lighter-5 ${className}`} />;
}
