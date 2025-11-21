import Link from "next/link";
import type { ReactNode } from "react";

const navItems = [
  { label: "대시보드", href: "/admin" },
  { label: "콘텐츠 관리", href: "/admin/content" },
  { label: "사용자 관리", href: "/admin/users" },
  { label: "설정", href: "/admin/settings" },
];

type AdminLayoutProps = {
  children: ReactNode;
};

export default function AdminLayout({ children }: AdminLayoutProps) {
  return (
    <div className="flex min-h-screen bg-gray-50 text-gray-900">
      <aside className="flex w-64 flex-col border-r border-gray-200 bg-gray-900 text-gray-100">
        <div className="px-6 py-6 text-lg font-semibold">Union Admin</div>
        <nav className="flex-1 space-y-1 px-4">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="block rounded-md px-3 py-2 text-sm font-medium text-gray-300 transition hover:bg-gray-800 hover:text-white"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="px-6 py-4 text-xs text-gray-500">
          © {new Date().getFullYear()} Union System
        </div>
      </aside>

      <div className="flex flex-1 flex-col">
        <header className="sticky top-0 z-10 border-b border-gray-200 bg-white/80 px-6 py-4 backdrop-blur">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-gray-500">관리자 센터</p>
              <h1 className="text-xl font-bold text-gray-900">
                시스템 현황
              </h1>
            </div>
            <div className="flex items-center gap-3">
              <button className="rounded-full border border-gray-200 px-4 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-100">
                알림
              </button>
              <div className="h-9 w-9 rounded-full bg-gray-200" />
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto bg-gray-50 p-6">{children}</main>
      </div>
    </div>
  );
}


