import PopularList from "@/components/sidebar/PopularList";
import TagList from "@/components/sidebar/TagList";
import Container from "./Container";
import Sidebar from "./Sidebar";

type TwoColumnLayoutProps = {
  children: React.ReactNode;
  sidebar?: React.ReactNode;
};

export default function TwoColumnLayout({ children, sidebar }: TwoColumnLayoutProps) {
  return (
    <Container className="flex flex-col gap-6 py-6 xl:flex-row">
      <main className="flex min-w-0 flex-1 flex-col gap-6 xl:max-w-main">{children}</main>
      <Sidebar>
        {sidebar ?? (
          <>
            <TagList />
            <PopularList />
          </>
        )}
      </Sidebar>
    </Container>
  );
}
