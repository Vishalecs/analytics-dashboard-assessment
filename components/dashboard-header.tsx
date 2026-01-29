/**
 * Enhanced Dashboard Header Component
 * Modern premium look using Apple logo (apple-icon.png)
 * Features: glowing logo effect, status pill, backdrop blur, responsive
 */

import { Activity } from 'lucide-react';

export default function DashboardHeader() {
  return (
    <header 
      className="
        sticky top-0 z-30 
        border-b border-border/40 
        bg-gradient-to-b from-background to-background/80 
        backdrop-blur-sm backdrop-saturate-150
        transition-all duration-200
      "
    >
      <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          
          {/* Left: Logo + Title */}
          <div className="flex items-center gap-3 sm:gap-4">
            {/* Logo */}
            <img 
              src="/apple-icon.png" 
              alt="EV Analytics Logo" 
              className="h-10 w-10 sm:h-12 sm:w-12 object-contain transition-transform duration-300 hover:scale-105"
            />

            {/* Text */}
            <div className="flex flex-col">
              <h1 
                className="
                  text-xl sm:text-2xl font-bold 
                  tracking-tight text-foreground 
                  bg-gradient-to-r from-foreground to-foreground/90 
                  bg-clip-text text-transparent
                "
              >
                EV Population Analytics
              </h1>
              
              <div className="flex items-center gap-2 mt-0.5">
                <p className="text-xs sm:text-sm text-muted-foreground font-medium">
                  Real-time Electric Vehicle Insights • India
                </p>
                <span className="hidden sm:inline text-xs text-muted-foreground/70">•</span>
                <div className="hidden sm:flex items-center gap-1.5">
                  <Activity className="h-3.5 w-3.5 text-emerald-500" />
                  <span className="text-xs font-medium text-emerald-600 dark:text-emerald-400">
                    Active
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Live status indicator */}
          <div className="flex items-center">
            <div 
              className="
                flex items-center gap-2 
                px-3.5 py-1.5 rounded-full 
                bg-emerald-500/10 dark:bg-emerald-950/30 
                border border-emerald-500/30 dark:border-emerald-500/20 
                shadow-sm
              "
            >
              <div className="relative flex h-2.5 w-2.5">
                <span 
                  className="
                    animate-ping absolute inline-flex 
                    h-full w-full rounded-full 
                    bg-emerald-500 opacity-70
                  "
                />
                <span 
                  className="
                    relative inline-flex rounded-full 
                    h-2.5 w-2.5 bg-emerald-500 
                    ring-1 ring-emerald-400/40
                  "
                />
              </div>
              <span className="text-xs font-semibold text-emerald-700 dark:text-emerald-300 tracking-wide">
                LIVE
              </span>
            </div>
          </div>

        </div>
      </div>
    </header>
  );
}