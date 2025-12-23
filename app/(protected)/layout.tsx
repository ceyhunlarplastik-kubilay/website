import { redirect } from "next/navigation";
import { checkRole } from "@/utils/roles";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // RBAC: Role Based Access Control
  // Kullanıcı admin veya moderator rolüne sahip değilse, giriş sayfasına yönlendir
  if (!(checkRole("admin") || checkRole("moderator"))) {
    redirect("/sign-in");
  }
  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Global Container (Hem sol hem sağ boşluk ayarı burada yapılır) */}
      <div className="px-4 sm:px-6 lg:px-8 py-6 max-w-7xl mx-auto w-full">
        {children}
      </div>
    </div>
  );
}
