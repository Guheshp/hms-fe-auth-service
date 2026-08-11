import Footer from "@/components/layout/footer/Footer";
import Header from "@/components/layout/header/Header";
import Sidebar from "@/components/layout/sidebar/Sidebar";

export default function DashboardLayout({ children }) {
  return (
    <div className="min-h-screen bg-slate-100">
      {/* Fixed Header */}
      <Header />

      {/* Body */}
      <div className="flex pt-16">
        {/* Fixed Sidebar */}
        <Sidebar />

        {/* Content */}
        <div className="ml-20 flex min-h-[calc(100vh-64px)] flex-1 flex-col">
          <main className="flex-1 p-6">{children}</main>

          <Footer />
        </div>
      </div>
    </div>
  );
}
