type ContainerProps = {
  children: React.ReactNode;
  className?: string;
};

export default function Container({ children, className = "" }: ContainerProps) {
  return <div className={`mx-auto w-full max-w-page px-[18px] md:px-8 xl:px-0 ${className}`}>{children}</div>;
}
