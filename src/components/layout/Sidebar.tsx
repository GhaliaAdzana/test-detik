type SidebarProps = {
  children: React.ReactNode;
};

export default function Sidebar({ children }: SidebarProps) {
  return (
    <aside aria-label="Sidebar" className="flex w-full shrink-0 flex-col gap-7 xl:w-sidebar">
      {children}
    </aside>
  );
}
