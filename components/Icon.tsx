const PATHS: Record<string, string> = {
 "store": "<path d=\"M3 9l1.5-5h15L21 9\"/><path d=\"M4 9v11h16V9\"/><path d=\"M3 9c0 2 3 2 3 0 0 2 3 2 3 0 0 2 3 2 3 0 0 2 3 2 3 0 0 2 3 2 3 0\"/><path d=\"M9 20v-6h6v6\"/>",
 "register": "<rect x=\"3\" y=\"4\" width=\"18\" height=\"12\" rx=\"2\"/><path d=\"M8 20h8M12 16v4\"/>",
 "offline": "<path d=\"M13 2L4 14h7l-1 8 9-12h-7l1-8z\"/>",
 "phone": "<rect x=\"7\" y=\"2\" width=\"10\" height=\"20\" rx=\"2\"/><path d=\"M11 18h2\"/>",
 "chart": "<path d=\"M4 20V4M4 20h16\"/><path d=\"M8 16v-5M12 16V8M16 16v-9\"/>",
 "camera": "<path d=\"M4 8h3l2-3h6l2 3h3v11H4z\"/><circle cx=\"12\" cy=\"13\" r=\"3.5\"/>",
 "tag": "<path d=\"M3 12V4h8l10 10-8 8z\"/><circle cx=\"7.5\" cy=\"8.5\" r=\"1.2\"/>",
 "mail": "<rect x=\"3\" y=\"5\" width=\"18\" height=\"14\" rx=\"2\"/><path d=\"M3 7l9 7 9-7\"/>",
 "file": "<path d=\"M6 3h9l4 4v14H6z\"/><path d=\"M15 3v4h4M9 12h7M9 16h7\"/>",
 "calendar": "<rect x=\"3\" y=\"5\" width=\"18\" height=\"16\" rx=\"2\"/><path d=\"M3 10h18M8 3v4M16 3v4\"/>",
 "bell": "<path d=\"M6 16v-5a6 6 0 0112 0v5l2 2H4z\"/><path d=\"M10 21h4\"/>",
 "bulb": "<path d=\"M9 18h6M10 21h4\"/><path d=\"M12 3a6 6 0 00-3 11c.7.6 1 1.2 1 2h4c0-.8.3-1.4 1-2a6 6 0 00-3-11z\"/>",
 "megaphone": "<path d=\"M3 10v4h4l9 5V5l-9 5z\"/><path d=\"M19 9a4 4 0 010 6M7 14l1 6h3\"/>",
 "box": "<path d=\"M3 7l9-4 9 4v10l-9 4-9-4z\"/><path d=\"M3 7l9 4 9-4M12 11v10\"/>",
 "window": "<rect x=\"3\" y=\"4\" width=\"18\" height=\"16\" rx=\"2\"/><path d=\"M3 9h18M6.5 6.5h.01M9.5 6.5h.01\"/>",
 "search": "<circle cx=\"11\" cy=\"11\" r=\"6.5\"/><path d=\"M16 16l5 5\"/>",
 "spark": "<path d=\"M12 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2z\"/><path d=\"M19 3v4M17 5h4\"/>",
 "wrench": "<path d=\"M14 6a4 4 0 005 5l-9 9a2 2 0 01-3-3l9-9a4 4 0 00-2-2z\"/><path d=\"M14 6a4 4 0 015-3l-3 3 2 2 3-3a4 4 0 01-2 6\"/>",
 "bed": "<path d=\"M3 19V6M3 15h18v4M21 15v-3a3 3 0 00-3-3h-7v6\"/><circle cx=\"7\" cy=\"11\" r=\"2\"/>",
 "gem": "<path d=\"M6 4h12l3 5-9 11L3 9z\"/><path d=\"M3 9h18M9 4l-1 5 4 11 4-11-1-5\"/>",
 "frame": "<rect x=\"3\" y=\"3\" width=\"18\" height=\"18\"/><rect x=\"7\" y=\"7\" width=\"10\" height=\"10\"/>",
 "gift": "<path d=\"M4 11h16v10H4zM3 7h18v4H3zM12 7v14\"/><path d=\"M12 7C8 7 7 3 9.5 3S12 7 12 7s0-4 2.500-4S16 7 12 7\"/>",
 "fork": "<path d=\"M7 3v18M5 3v5a2 2 0 004 0V3M17 21V3c-3 2-3 8 0 10\"/>",
 "home": "<path d=\"M3 11l9-8 9 8\"/><path d=\"M5 10v11h14V10M10 21v-6h4v6\"/>",
 "briefcase": "<rect x=\"3\" y=\"7\" width=\"18\" height=\"13\" rx=\"2\"/><path d=\"M9 7V4h6v3M3 13h18\"/>"
}

export default function Icon({ name, size = 28 }: { name: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" dangerouslySetInnerHTML={{ __html: PATHS[name] }} />
  )
}
