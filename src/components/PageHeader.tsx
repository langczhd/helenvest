import { Link } from "react-router-dom";
import { ChevronLeft } from "lucide-react";
import type { ReactNode } from "react";

interface Props {
  title: string;
  subtitle?: string;
  backTo?: string;
  right?: ReactNode;
}

export default function PageHeader({ title, subtitle, backTo, right }: Props) {
  return (
    <header className="sticky top-0 z-40 border-b border-gold-700/20 bg-ink-950/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-5xl items-center gap-3 px-4 py-3">
        {backTo && (
          <Link
            to={backTo}
            className="flex h-8 w-8 items-center justify-center rounded-sm border border-gold-700/30 text-gold-400 transition-all hover:border-gold-400 hover:text-gold-200"
          >
            <ChevronLeft size={18} />
          </Link>
        )}
        <div className="flex-1">
          <h1 className="font-display text-xl text-gold-200">{title}</h1>
          {subtitle && (
            <p className="font-serif text-xs text-parchment-100/40">{subtitle}</p>
          )}
        </div>
        {right}
      </div>
    </header>
  );
}
