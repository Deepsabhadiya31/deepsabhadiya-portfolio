import React from 'react';
import { SectionHeading } from '../components/ui/SectionHeading';
import { skillsData } from '../data/skills';
import { Code2, Cpu, Wrench, Terminal, Sparkles, Binary, ArrowUpRight, Trophy } from 'lucide-react';
import { CodeforcesIcon } from '../components/ui/Icons';

const SECTOR_ICONS: Record<string, React.FC<{ className?: string }>> = {
  languages: Code2,
  automation: Cpu,
  tools: Wrench,
  other: Terminal,
  'competitive-programming': Binary,
};

export const SkillsSection: React.FC = () => {
  return (
    <section
      id="skills"
      aria-label="Skills Section: Technical Skills and Automation Capabilities"
      className="relative py-24 bg-[#0B0B0F] border-t border-[#303038]/60 overflow-hidden"
    >
      {/* Background Decorative Ambient Glows */}
      <div 
        aria-hidden="true" 
        className="pointer-events-none absolute top-1/4 -right-40 w-96 h-96 bg-[#FF4655]/5 rounded-full blur-[110px]"
      />
      <div 
        aria-hidden="true" 
        className="pointer-events-none absolute bottom-10 -left-40 w-80 h-80 bg-[#FF4655]/5 rounded-full blur-[100px]"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
        <SectionHeading
          indicator="03 // LOADOUT"
          title="TECHNICAL SKILLS LOADOUT"
          subtitle="Core programming foundations, competitive problem-solving, visual automation pipelines, and developer tooling."
        />

        {/* Tactical Sub-header Status Bar */}
        <div className="mb-10 p-4 bg-[#141419] border-l-4 border-l-[#FF4655] border-y border-r border-[#303038] clip-badge flex items-center justify-between flex-wrap gap-3 shadow-md">
          <div className="flex items-center gap-2.5 text-xs font-mono-tactical text-[#A1A1AA]">
            <Sparkles className="w-4 h-4 text-[#FF4655] shrink-0" />
            <span className="text-[#F5F5F5] font-bold">TACTICAL ARSENAL:</span>
            <span>Hands-on proficiencies focused on DSA problem-solving, Python scripting, webhook workflows, and modern web interfaces.</span>
          </div>
          <span className="text-[11px] font-mono-tactical text-[#FF4655] px-2.5 py-0.5 bg-[#1B1B22] border border-[#303038] clip-badge uppercase">
            STATUS // COMBAT READY
          </span>
        </div>

        {/* Categorized Sectors Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skillsData.map((category) => {
            const SectorIcon = SECTOR_ICONS[category.id] || Code2;
            const isHighlightSector = category.id === 'languages' || category.id === 'competitive-programming';

            return (
              <div
                key={category.id}
                className="p-6 md:p-8 bg-[#141419] border border-[#303038] hover:border-[#FF4655] transition-all duration-300 clip-chamfer group shadow-[0_0_20px_rgba(0,0,0,0.3)] hover:shadow-[0_0_30px_rgba(255,70,85,0.15)] flex flex-col justify-between"
              >
                <div>
                  {/* Category Tactical Header */}
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <SectorIcon className="w-4 h-4 text-[#FF4655]" />
                      <span className="text-[11px] font-mono-tactical text-[#FF4655] tracking-widest uppercase">
                        {category.subtitle}
                      </span>
                    </div>
                    <span className="text-xs font-mono-tactical text-[#71717A] bg-[#1B1B22] px-2 py-0.5 border border-[#303038] clip-badge">
                      {category.skills.length} ITEMS
                    </span>
                  </div>

                  {/* Exact Sector Title */}
                  <h3 className="font-display font-black text-2xl uppercase tracking-wider text-[#F5F5F5] group-hover:text-[#FF4655] transition-colors mb-6 border-b border-[#303038]/60 pb-3">
                    {category.title}
                  </h3>

                  {/* Skills List */}
                  <div className={isHighlightSector ? "space-y-4" : "space-y-3"}>
                    {category.skills.map((skill) => (
                      <div
                        key={skill.name}
                        className={`p-4 bg-[#1B1B22] border border-[#303038] hover:border-[#FF4655] clip-badge transition-all duration-200 group/item hover:translate-x-1 shadow-sm ${
                          isHighlightSector ? "border-l-2 border-l-[#FF4655]/60 hover:border-l-[#FF4655]" : ""
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2 mb-1.5">
                          <div className="flex items-center gap-2">
                            <span className="w-2 h-2 bg-[#FF4655] clip-badge shrink-0" />
                            <span className="font-display font-bold text-base md:text-lg text-[#F5F5F5] group-hover/item:text-[#FF4655] transition-colors tracking-wide">
                              {skill.name}
                            </span>
                          </div>
                          {skill.tag && (
                            <span className="text-[10px] font-mono-tactical text-[#A1A1AA] bg-[#0B0B0F] px-2 py-0.5 border border-[#303038] clip-badge shrink-0">
                              {skill.tag}
                            </span>
                          )}
                        </div>

                        {skill.description && (
                          <p className="text-xs text-[#A1A1AA] font-light leading-relaxed pl-4 border-l border-[#303038]/60 mt-1">
                            {skill.description}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Tactical Footer Tag */}
                <div className="pt-6 mt-6 border-t border-[#303038]/60 flex items-center justify-between text-[10px] font-mono-tactical text-[#71717A]">
                  <span>CATEGORY // {category.id.toUpperCase()}</span>
                  <span className="text-[#A1A1AA]">SYS // VERIFIED PROMPT PROFILE</span>
                </div>
              </div>
            );
          })}

          {/* Distinctive Codeforces Profile Dossier Card (Fills the 6th Grid Slot) */}
          <div className="relative p-6 md:p-8 bg-[#141419] border-2 border-[#303038] hover:border-[#FF4655] transition-all duration-300 clip-chamfer shadow-[0_0_25px_rgba(0,0,0,0.4)] group overflow-hidden flex flex-col justify-between">
            {/* Subtle animated bracket / code background watermark */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-6 -bottom-6 font-mono text-8xl md:text-9xl text-white/[0.02] select-none font-bold"
            >
              {`{ }`}
            </div>

            <div className="relative z-10">
              {/* Category Tactical Header */}
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <Trophy className="w-4 h-4 text-[#FF4655]" />
                  <span className="text-[11px] font-mono-tactical text-[#FF4655] tracking-widest uppercase">
                    SECTOR // 05 · LIVE ARENA
                  </span>
                </div>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 bg-[#10B981]/10 border border-[#10B981]/30 text-[10px] font-mono-tactical text-[#10B981] clip-badge font-bold">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] animate-ping" />
                  ACTIVE CONTESTANT
                </span>
              </div>

              {/* Exact Sector Title */}
              <h3 className="font-display font-black text-2xl uppercase tracking-wider text-[#F5F5F5] group-hover:text-[#FF4655] transition-colors mb-6 border-b border-[#303038]/60 pb-3">
                COMPETITIVE ARENA // CODEFORCES
              </h3>

              {/* Codeforces Main Profile Box */}
              <div className="p-5 bg-[#1B1B22] border border-[#303038] group-hover:border-[#FF4655]/60 clip-badge transition-colors shadow-inner space-y-4 mb-4">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-[#0B0B0F] border border-[#303038] clip-badge shrink-0 shadow-sm">
                    <CodeforcesIcon className="w-8 h-8" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono-tactical text-[#71717A] uppercase block">
                      OFFICIAL CONTEST HANDLE
                    </span>
                    <h4 className="font-display font-black text-2xl uppercase text-[#F5F5F5] group-hover:text-[#FF4655] transition-colors leading-tight">
                      deepsabhadiya
                    </h4>
                    <span className="text-xs font-mono-tactical text-[#FF4655]">
                      codeforces.com/profile/deepsabhadiya
                    </span>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-[#A1A1AA] font-light leading-relaxed pl-3 border-l-2 border-l-[#FF4655]">
                  Practicing algorithmic problem-solving and strengthening my DSA fundamentals through competitive programming.
                </p>
              </div>

              {/* Highlight Focus Badges */}
              <div className="grid grid-cols-2 gap-2 text-xs font-mono-tactical">
                <div className="p-2.5 bg-[#1B1B22] border border-[#303038] clip-badge">
                  <span className="text-[10px] text-[#71717A] block uppercase">Platform</span>
                  <span className="text-[#F5F5F5] font-bold">Codeforces</span>
                </div>
                <div className="p-2.5 bg-[#1B1B22] border border-[#303038] clip-badge">
                  <span className="text-[10px] text-[#71717A] block uppercase">Discipline</span>
                  <span className="text-[#10B981] font-bold">Contest DSA</span>
                </div>
              </div>
            </div>

            {/* Bottom CTA Button & Tactical Footer */}
            <div className="pt-6 mt-6 border-t border-[#303038]/60 relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <a
                href="https://codeforces.com/profile/deepsabhadiya"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3 bg-[#FF4655] hover:bg-[#E03B49] text-white font-display font-bold text-sm tracking-wider uppercase clip-btn transition-all duration-200 shadow-[0_0_20px_rgba(255,70,85,0.3)] hover:shadow-[0_0_30px_rgba(255,70,85,0.5)] group/link"
              >
                <span>VIEW CODEFORCES PROFILE</span>
                <ArrowUpRight className="w-4 h-4 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
              </a>

              <span className="text-[10px] font-mono-tactical text-[#71717A] self-center sm:self-auto">
                EXTERNAL VERIFICATION // LIVE
              </span>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};