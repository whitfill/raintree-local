// A made-up example of the free score, clearly labelled, so people know what they will get.
const ROWS: [string, number, number][] = [
  ["Claimed by the owner", 15, 15],
  ["Main category names what you sell", 15, 10],
  ["Name, phone and address match your website", 10, 10],
  ["Hours listed and correct", 10, 5],
  ["Website link opens and reads well on a phone", 10, 10],
  ["Services and description in plain words", 10, 5],
  ["Clear, recent photos", 10, 5],
  ["Reviews compared with nearby competitors", 10, 5],
  ["Owner replies to reviews", 5, 0],
  ["Extra details filled in (parking, payment…)", 5, 0],
];

export default function SampleReport() {
  return (
    <div className="rounded-xl border border-white/20 bg-white/5 p-5 text-sm">
      <p className="text-xs font-bold uppercase tracking-wider text-brass-light mb-1">Example score</p>
      <p className="text-white/70 mb-4">A made-up business, to show what you&apos;d get. Scored by hand against the 10 things I check.</p>
      <ul className="space-y-1.5 mb-4">
        {ROWS.map(([name, max, got]) => (
          <li key={name} className="flex justify-between gap-4 text-white/85"><span>{name}</span><span className="tabular-nums text-white/70 shrink-0">{got}/{max}</span></li>
        ))}
      </ul>
      <p className="flex justify-between border-t border-white/15 pt-3 font-bold text-white"><span>Example bakery, Bryan, TX</span><span>65 / 100</span></p>
      <p className="text-white/70 mt-3"><strong className="text-white/90">First fix in this example:</strong> correct the hours, including holidays, so customers don&apos;t show up to a closed door.</p>
      <p className="text-xs text-white/60 mt-3">This is my own checklist, not a Google rating.</p>
    </div>
  );
}
