import SpotlightCard from './SpotlightCard';

export interface ModuleCardItem {
  tag: string;
  title: string;
  body: string;
  imageSrc: string;
  imageAlt: string;
}

interface EsmedaModuleGridProps {
  items: ModuleCardItem[];
}

export default function EsmedaModuleGrid({ items }: EsmedaModuleGridProps) {
  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-6">
      {items.map((item, idx) => {
        const isWide = idx < 2;
        return (
          <SpotlightCard
            key={item.title}
            theme="light"
            spotlightColor="rgba(37, 99, 235, 0.14)"
            intensity={0.38}
            spotlightSize={isWide ? 340 : 240}
            borderGlow={0.6}
            className={`card-lift flex h-full flex-col justify-between !rounded-2xl !p-6 !shadow-none border border-[#e2e8f0] ${
              isWide ? 'lg:col-span-3' : 'lg:col-span-2'
            }`}
          >
            <div>
              <span className="inline-block rounded-md border border-[#e2e8f0] bg-[#f4f7fa] px-2.5 py-1 font-mono text-[12px] font-medium text-[#2563eb]">
                {item.tag}
              </span>
              <h3 className={`mt-4 font-medium leading-snug tracking-tight text-[#0f172a] ${isWide ? 'text-xl' : 'text-lg'}`}>
                {item.title}
              </h3>
              <p className="mt-2 text-base leading-relaxed text-[#5a6b82]">{item.body}</p>
            </div>
            <div className="mt-5 overflow-hidden rounded-xl border border-[#e2e8f0] bg-[#060913]">
              <img
                src={item.imageSrc}
                alt={item.imageAlt}
                loading="lazy"
                className="aspect-video w-full object-contain"
              />
            </div>
          </SpotlightCard>
        );
      })}
    </div>
  );
}
