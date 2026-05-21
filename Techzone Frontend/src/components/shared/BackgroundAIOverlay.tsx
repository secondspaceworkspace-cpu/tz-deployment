import React from 'react';

export function BackgroundAIOverlay() {
  return (
    <div className="fixed inset-0 pointer-events-none select-none z-0 overflow-hidden">
      {/* ========================================================================= */}
      {/* TOP-LEFT: Neural Network / Node Cluster                                   */}
      {/* ========================================================================= */}
      <svg
        className="absolute top-12 left-0 w-[350px] h-[350px] opacity-[0.45] sm:opacity-[0.38] md:opacity-[0.32] lg:opacity-[0.26]"
        viewBox="0 0 400 400"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="glow-grad-1" x1="0" y1="0" x2="400" y2="400">
            <stop offset="0%" stopColor="#025091" />
            <stop offset="100%" stopColor="#00d2ff" />
          </linearGradient>
        </defs>

        {/* Connection Paths */}
        <line x1="50" y1="100" x2="150" y2="70" stroke="url(#glow-grad-1)" strokeWidth="1.5" />
        <line x1="150" y1="70" x2="280" y2="120" stroke="url(#glow-grad-1)" strokeWidth="1.5" />
        <line x1="150" y1="70" x2="180" y2="200" stroke="url(#glow-grad-1)" strokeWidth="1.5" />
        <line x1="50" y1="100" x2="80" y2="240" stroke="url(#glow-grad-1)" strokeWidth="1.5" />
        <line x1="80" y1="240" x2="180" y2="200" stroke="url(#glow-grad-1)" strokeWidth="1.5" />
        <line x1="180" y1="200" x2="310" y2="220" stroke="url(#glow-grad-1)" strokeWidth="1.5" />
        <line x1="280" y1="120" x2="310" y2="220" stroke="url(#glow-grad-1)" strokeWidth="1.5" />
        <line x1="80" y1="240" x2="120" y2="340" stroke="url(#glow-grad-1)" strokeWidth="1.5" />
        <line x1="180" y1="200" x2="120" y2="340" stroke="url(#glow-grad-1)" strokeWidth="1.5" />

        {/* Animated flow line */}
        <path
          d="M 50 100 L 150 70 L 180 200 L 120 340"
          stroke="#00d2ff"
          strokeWidth="2"
          className="animate-ai-flow"
          fill="none"
        />

        {/* Node Circles (Stationary & Animated Pulse) */}
        {/* Node 1 */}
        <circle cx="50" cy="100" r="6" fill="#025091" />
        <circle cx="50" cy="100" r="12" stroke="#025091" strokeWidth="1" className="animate-ai-pulse" />

        {/* Node 2 */}
        <circle cx="150" cy="70" r="8" fill="#00d2ff" />
        <circle cx="150" cy="70" r="16" stroke="#00d2ff" strokeWidth="1" className="animate-ai-pulse" style={{ animationDelay: '1.5s' }} />

        {/* Node 3 */}
        <circle cx="280" cy="120" r="5" fill="#025091" />

        {/* Node 4 */}
        <circle cx="80" cy="240" r="7" fill="#025091" />
        <circle cx="80" cy="240" r="14" stroke="#025091" strokeWidth="1" className="animate-ai-pulse" style={{ animationDelay: '0.8s' }} />

        {/* Node 5 */}
        <circle cx="180" cy="200" r="10" fill="#00d2ff" />
        <circle cx="180" cy="200" r="20" stroke="#00d2ff" strokeWidth="1" className="animate-ai-pulse" style={{ animationDelay: '2.2s' }} />

        {/* Node 6 */}
        <circle cx="310" cy="220" r="6" fill="#025091" />

        {/* Node 7 */}
        <circle cx="120" cy="340" r="9" fill="#6c5ce7" />
        <circle cx="120" cy="340" r="18" stroke="#6c5ce7" strokeWidth="1" className="animate-ai-pulse" style={{ animationDelay: '0.4s' }} />

        {/* Decorative Grid Marker / Crosshair */}
        <path d="M 30 180 L 40 180 M 35 175 L 35 185" stroke="#025091" strokeWidth="1" />
        <text x="45" y="184" fill="#025091" fontSize="9" fontFamily="monospace" fontWeight="500" letterSpacing="1">
          TZ_NODE_01
        </text>
      </svg>

      {/* ========================================================================= */}
      {/* MIDDLE-LEFT: Tech Crosshair and Binary Stream Coordinate                  */}
      {/* ========================================================================= */}
      <div className="absolute top-[40%] left-6 opacity-[0.45] sm:opacity-[0.36] md:opacity-[0.28] hidden md:flex flex-col gap-2 font-mono text-[9px] text-primary tracking-widest">
        <div className="flex items-center gap-1.5">
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <path d="M 0 6 L 12 6 M 6 0 L 6 12" stroke="currentColor" strokeWidth="1" />
            <circle cx="6" cy="6" r="3" stroke="currentColor" strokeWidth="1" />
          </svg>
          <span>SYS_ACTIVE [LAT.45.09]</span>
        </div>
        <div className="text-muted-foreground/60 leading-none">
          01100001 01101001 00100000
        </div>
      </div>

      {/* ========================================================================= */}
      {/* MIDDLE-RIGHT: Floating Data Streams and AI Module                         */}
      {/* ========================================================================= */}
      <div className="absolute top-[30%] right-8 opacity-[0.45] sm:opacity-[0.36] md:opacity-[0.28] hidden lg:flex flex-col gap-3 font-mono text-[9px] text-primary tracking-widest text-right">
        <div className="border border-primary/20 rounded-md p-2 bg-white/30 backdrop-blur-sm shadow-sm">
          <div>MODEL: DEEP_LEARN_V3</div>
          <div className="text-[#00d2ff] font-bold">STATUS: RUNNING...</div>
        </div>
        <div className="text-muted-foreground/50">
          EPOCHS: 240/1000<br />
          LOSS: 0.0024<br />
          ACCURACY: 99.87%
        </div>
      </div>

      {/* ========================================================================= */}
      {/* BOTTOM-RIGHT: Rotating Futuristic Tech Wheel / Motherboard Circuits       */}
      {/* ========================================================================= */}
      <svg
        className="absolute bottom-12 right-0 w-[380px] h-[380px] opacity-[0.45] sm:opacity-[0.38] md:opacity-[0.32] lg:opacity-[0.26]"
        viewBox="0 0 400 400"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="glow-grad-2" x1="400" y1="400" x2="0" y2="0">
            <stop offset="0%" stopColor="#00d2ff" />
            <stop offset="100%" stopColor="#6c5ce7" />
          </linearGradient>
        </defs>

        {/* Rotating Circular HUD/Gears */}
        <g className="animate-ai-rotate-cw">
          {/* Inner ring */}
          <circle cx="250" cy="250" r="70" stroke="url(#glow-grad-2)" strokeWidth="1" strokeDasharray="5 15" />
          {/* Outer ring */}
          <circle cx="250" cy="250" r="100" stroke="url(#glow-grad-2)" strokeWidth="1.5" strokeDasharray="40 20 10 20" />
        </g>
        <g className="animate-ai-rotate-ccw">
          {/* Middle Ring */}
          <circle cx="250" cy="250" r="85" stroke="#00d2ff" strokeWidth="1" strokeDasharray="15 30" />
        </g>

        {/* Fixed Circuit Board Paths (Snaking lines) */}
        {/* Path 1 */}
        <path
          d="M 150 180 L 220 250 L 250 250"
          stroke="url(#glow-grad-2)"
          strokeWidth="1.5"
          fill="none"
        />
        {/* Path 2 */}
        <path
          d="M 250 100 L 250 150 L 285 185"
          stroke="url(#glow-grad-2)"
          strokeWidth="1.5"
          fill="none"
        />
        {/* Path 3 */}
        <path
          d="M 50 250 L 150 250 L 180 280 L 180 350"
          stroke="url(#glow-grad-2)"
          strokeWidth="1.5"
          fill="none"
        />

        {/* Flow pulses */}
        <path
          d="M 50 250 L 150 250 L 180 280 L 180 350"
          stroke="#00d2ff"
          strokeWidth="2"
          className="animate-ai-flow"
          fill="none"
        />

        {/* Tech cross/crosshairs */}
        <path d="M 330 250 L 340 250 M 335 245 L 335 255" stroke="url(#glow-grad-2)" strokeWidth="1" />
        <circle cx="250" cy="250" r="4" fill="#6c5ce7" />

        {/* Terminal nodes */}
        <circle cx="150" cy="180" r="3" fill="#00d2ff" />
        <circle cx="285" cy="185" r="3" fill="#6c5ce7" />
        <circle cx="50" cy="250" r="4" fill="#025091" />

        <text x="210" y="380" fill="#025091" fontSize="9" fontFamily="monospace" fontWeight="500" letterSpacing="1">
          TZ_CIRCUIT_v2.6
        </text>
      </svg>

      {/* ========================================================================= */}
      {/* BOTTOM-LEFT: Tech Grid Coordinates and Crosshairs                         */}
      {/* ========================================================================= */}
      <div className="absolute bottom-[10%] left-8 opacity-[0.45] sm:opacity-[0.36] md:opacity-[0.28] hidden md:flex flex-col gap-1 font-mono text-[9px] text-primary tracking-widest">
        <span>LOC // 19.043.204</span>
        <span className="text-muted-foreground/60">TZ_ACADEMY_CORE_INIT</span>
      </div>
    </div>
  );
}
