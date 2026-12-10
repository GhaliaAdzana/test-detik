import Container from "./Container";
import Sidebar from "./Sidebar";

type TwoColumnLayoutProps = {
  children: React.ReactNode;
};

export default function TwoColumnLayout({ children }: TwoColumnLayoutProps) {
  return (
    <Container className="flex flex-col gap-6 py-6 lg:flex-row">
      <main className="flex min-w-0 flex-1 flex-col gap-6 lg:max-w-main">{children}</main>
      <Sidebar />
    </Container>
  );
}
