import { GraduationCap, Code2 } from "lucide-react";

// ---- Edit these two lines ------------------------------------------------
const DEVELOPERS = "Pranabesh Basu, Pritam Karak, Rajbir Dey, Parthib Ranjan Sarbajana, Pousali Kundu";          // e.g. "Rahul Sharma, Priya Das & Team"
const INSTITUTION = "Institute of Engineering and Management, Kolkata"; // optional, set to "" to hide
// --------------------------------------------------------------------------

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-surface/60">
      <div className="w-full px-3 py-3 sm:px-5 lg:px-8 2xl:px-12">

        {/* bottom row: copyright + credits */}
        <div className="flex flex-col items-center justify-between gap-1.5 text-center text-[11px] text-muted md:flex-row md:text-left">
          <span className="flex flex-wrap items-center justify-center gap-x-1.5 gap-y-0.5">
            <span>© {year} BreatheSafe. All rights reserved.</span>
            <span className="hidden text-border md:inline">|</span>
            <span className="inline-flex items-center gap-1 font-semibold text-fg">
              <GraduationCap size={13} className="text-accent" />
              Dept. of CSE (AI) and CSE (AI &amp; ML)
              {INSTITUTION && <span className="font-medium text-muted">· {INSTITUTION}</span>}
            </span>
          </span>

          <span className="inline-flex items-center gap-1">
            <Code2 size={13} className="text-accent" />
            Designed &amp; developed by{" "}
            <span className="font-semibold text-fg">{DEVELOPERS}</span>
          </span>
        </div>
      </div>
    </footer>
  );
}
