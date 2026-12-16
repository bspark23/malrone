import MalroneNavbar from '@/components/shared/malrone-navbar';
import MalroneFooter from '@/components/shared/malrone-footer';

export default function MalroneLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <MalroneNavbar />
      <main>{children}</main>
      <MalroneFooter />
    </>
  );
}
