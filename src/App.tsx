import { useState } from 'react';
import { Check, Copy, MessageCircle } from 'lucide-react';
import logoImg from '../logo.png';

const PHONE_DISPLAY = '+27 82 385 1349';
const PHONE_WA_DIGITS = '27823851349';

const SERVICE_ROWS = [
  [
    { id: 'tree-felling', label: 'Tree felling' },
    { id: 'plot-clearing', label: 'Plot clearing' },
    { id: 'stump-removal', label: 'Stump removal' },
  ],
  [
    { id: 'fencing', label: 'Fencing' },
    { id: 'roof-cleaning', label: 'Roof cleaning' },
  ],
  [
    { id: 'washing', label: 'Washing' },
    { id: 'painting', label: 'Painting' },
  ],
] as const;

const ALL_SERVICES = SERVICE_ROWS.flat();

export function App() {
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [copiedNumber, setCopiedNumber] = useState(false);

  const toggleService = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const selectedLabels = ALL_SERVICES.filter((s) =>
    selectedIds.includes(s.id)
  ).map((s) => s.label);

  const whatsappText =
    selectedLabels.length > 0
      ? `Hi Eco Earth Projects, I'd like a free, no-obligation quote for: ${selectedLabels.join(', ')}.`
      : `Hi Eco Earth Projects, I'd like to ask about a free, no-obligation quote.`;

  const whatsappHref = `https://wa.me/${PHONE_WA_DIGITS}?text=${encodeURIComponent(
    whatsappText
  )}`;

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(PHONE_DISPLAY);
      setCopiedNumber(true);
      window.setTimeout(() => setCopiedNumber(false), 2000);
    } catch {
      const temp = document.createElement('textarea');
      temp.value = PHONE_DISPLAY;
      temp.style.position = 'fixed';
      temp.style.opacity = '0';
      document.body.appendChild(temp);
      temp.select();
      document.execCommand('copy');
      document.body.removeChild(temp);
      setCopiedNumber(true);
      window.setTimeout(() => setCopiedNumber(false), 2000);
    }
  };

  return (
    <main className="min-h-screen w-full flex items-center justify-center px-4 py-10 sm:px-6">
      <article
        aria-label="Eco Earth Projects business card"
        className="business-card w-full max-w-[440px] rounded-[20px] px-6 py-8 sm:px-8 sm:py-9"
      >
        {/* Top-Centered Logo Lockup */}
        <header className="flex flex-col items-center text-center">
          <h1 className="sr-only">Eco Earth Projects</h1>
          <div className="w-[220px] sm:w-[244px] -mt-6 -mb-5 select-none">
            <img
              src={logoImg}
              alt="Eco Earth Projects"
              referrerPolicy="no-referrer"
              className="w-full h-auto block mix-blend-multiply"
            />
          </div>
        </header>

        {/* Hairline separator */}
        <div
          aria-hidden="true"
          className="my-6 h-px bg-[var(--border-hairline)]"
        />

        {/* Services: centered, unnumbered typographic rows */}
        <section
          aria-label="Services offered"
          className="flex flex-col items-center gap-1.5"
        >
          {SERVICE_ROWS.map((row, rowIndex) => (
            <div
              key={rowIndex}
              className="flex flex-wrap items-center justify-center gap-y-1"
            >
              {row.map((service, itemIndex) => {
                const selected = selectedIds.includes(service.id);
                return (
                  <span key={service.id} className="inline-flex items-center">
                    {itemIndex > 0 && (
                      <span
                        aria-hidden="true"
                        className="mx-1.5 text-[var(--ink-muted)] select-none text-[13px]"
                      >
                        ·
                      </span>
                    )}
                    <button
                      type="button"
                      aria-pressed={selected}
                      onClick={() => toggleService(service.id)}
                      className={`tactile-press cursor-pointer inline-flex items-center gap-1.5 px-2.5 py-1.5 min-h-[36px] rounded-[7px] text-[14px] font-medium whitespace-nowrap transition-colors ${
                        selected
                          ? 'bg-[var(--accent-tint)] text-[var(--accent)]'
                          : 'text-[var(--ink-primary)] hover:bg-[var(--bg-inset)]'
                      }`}
                    >
                      {selected && (
                        <Check className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      )}
                      <span>{service.label}</span>
                    </button>
                  </span>
                );
              })}
            </div>
          ))}
        </section>

        {/* Primary WhatsApp Action & Click-to-Copy Phone Number */}
        <div className="mt-7 flex flex-col items-center gap-3">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Message Eco Earth Projects on WhatsApp"
            className="tactile-press w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 min-h-[46px] rounded-[10px] text-[14.5px] font-medium bg-[var(--accent)] text-white hover:bg-[var(--accent-hover)] shadow-[var(--shadow-control)] whitespace-nowrap"
          >
            <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={handleCopyPhone}
            aria-label={`Copy phone number ${PHONE_DISPLAY}`}
            className="tactile-press cursor-pointer inline-flex items-center justify-center gap-2 px-3 py-1.5 min-h-[36px] rounded-[8px] text-[14px] font-medium text-[var(--ink-primary)] hover:bg-[var(--bg-inset)] tabular-nums whitespace-nowrap"
          >
            <span>{PHONE_DISPLAY}</span>
            {copiedNumber ? (
              <span className="inline-flex items-center gap-1 text-[12.5px] text-[var(--accent)]">
                <Check className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Copied</span>
              </span>
            ) : (
              <Copy
                className="w-3.5 h-3.5 text-[var(--ink-muted)] shrink-0"
                aria-hidden="true"
              />
            )}
          </button>
        </div>

        {/* Hairline separator */}
        <div
          aria-hidden="true"
          className="my-5 h-px bg-[var(--border-hairline)]"
        />

        {/* Quiet Closing Note */}
        <p className="text-[13.5px] leading-[1.6] text-[var(--ink-muted)] text-center">
          No pressure at all.{' '}
          <strong className="font-medium text-[var(--ink-secondary)]">
            Whenever you need something done
          </strong>
          , just send a message for a free, no-obligation quote.
        </p>
      </article>
    </main>
  );
}

export default App;
