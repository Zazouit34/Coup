import { Button } from "@/components/ui/button";

export default function Hero() {
  return (
    <section className="relative flex w-full justify-center overflow-hidden pt-12">
      <div className="relative z-10 flex w-full max-w-[560px] flex-col items-center px-4 text-center md:px-6">
        <div className="inline-flex items-center gap-2 rounded-full bg-white/85 px-[8px] py-[5px] text-xs font-semibold text-[#92a9c7]">
          <span className="flex h-4 w-6 items-center justify-center rounded-xl bg-[#007AFF]">
            <span className="flex gap-0.5">
              <span className="h-[3px] w-[3px] rounded-full bg-white" />
              <span className="h-[3px] w-[3px] rounded-full bg-white" />
              <span className="h-[3px] w-[3px] rounded-full bg-white" />
            </span>
          </span>
          <span className="text-[#007AFF]">#1 iMessage Automation Tool</span>
        </div>

        <h1 
          className="mt-4 text-[#1D2026] font-extrabold"
          style={{
            fontFamily: 'General Sans, var(--font-sans), "Inter", system-ui, -apple-system, sans-serif',
            fontSize: '39px',
            lineHeight: '120%',
            letterSpacing: '-0.02em',
            textAlign: 'center',
          }}
        >
          <span className="text-[#007AFF]">iMessage</span> Automation
          <br className="hidden md:block" />
          <span className="md:hidden"> </span>
          for Teams and AI
          <br className="hidden md:block" />
          <span className="md:hidden"> </span>
          Workflows.
        </h1>

        <p 
          className="mt-6 max-w-2xl text-center"
          style={{
            fontFamily: 'General Sans, var(--font-sans), "Inter", system-ui, -apple-system, sans-serif',
            fontSize: '12px',
            lineHeight: '130%',
            letterSpacing: '-0.04em',
          }}
        >
          Coup lets you, your team, or AI workflows send iMessages directly from your phone number,
          running securely on your Mac or Mac Mini.
        </p>

        <div className="mt-6 flex flex-col items-center gap-2.5 md:flex-row md:gap-3">
          <Button className="rounded-full bg-[#007AFF] px-3 py-3 text-xs font-semibold text-white hover:bg-[#007AFF]/90">
            Get Started
          </Button>
          <Button 
            variant="outline"
            className="flex items-center gap-2 rounded-full border border-[#6C788F] bg-transparent px-3 py-2 text-xs font-semibold text-[#1f262e] transition-transform duration-150 hover:-translate-y-px"
          >
            <svg className="size-5" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z"/>
            </svg>
            <span className="text-[#6C788F]">|</span>
            <span>Download the Mac app</span>
          </Button>
        </div>
       
      </div>
    </section>
  );
}
