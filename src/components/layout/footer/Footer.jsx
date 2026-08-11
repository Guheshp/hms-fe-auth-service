export default function Footer() {
  return (
    <footer className="border-t bg-white px-6 py-4">
      <div className="flex flex-col items-center justify-between gap-2 text-sm text-slate-500 md:flex-row">
        <p>
          © {new Date().getFullYear()} HMS Auth Service. All rights reserved.
        </p>

        <p>Version 1.0.0</p>
      </div>
    </footer>
  );
}
