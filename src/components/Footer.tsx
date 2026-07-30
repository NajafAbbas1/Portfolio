import { profile } from "../data/portfolio";

export default function Footer() {
  return (
    <footer className="border-t border-white/5 py-10">
      <div className="mx-auto w-full max-w-5xl px-6 text-center text-sm text-slate-500">
        {`© ${new Date().getFullYear()} ${profile.name}. Built with React, Vite and Tailwind CSS.`}
      </div>
    </footer>
  );
}
