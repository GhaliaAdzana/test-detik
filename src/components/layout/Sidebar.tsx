import PopularList from "@/components/sidebar/PopularList";
import TagList from "@/components/sidebar/TagList";

export default function Sidebar() {
  return (
    <aside aria-label="Sidebar" className="flex w-sidebar shrink-0 flex-col gap-7">
      <TagList />
      <PopularList />
    </aside>
  );
}
