import Image, { type StaticImageData } from "next/image";
import { ChevronDown, Cpu, Keyboard, Laptop, Printer, type LucideIcon } from "lucide-react";

/*
 * To add the printer photo: put it in public/setup/, then
 *   import PRINTER from "@/public/setup/printer.webp";
 * and set PRINTER_PHOTO = PRINTER below. Until then no image is rendered.
 */
const PRINTER_PHOTO: StaticImageData | null = null;

type Spec = { label: string; value: string };
type Group = { icon: LucideIcon; title: string; specs: Spec[] };

// Two columns of groups. Rows with an empty value are not rendered.
const desk: Group[][] = [
  [
    {
      icon: Cpu,
      title: "Desktop",
      specs: [
        { label: "CPU", value: "AMD Ryzen 5 3600" },
        { label: "GPU", value: "ASUS GeForce RTX 3060 12 GB OC" },
        { label: "RAM", value: "HyperX Predator DDR4, 2 × 8 GB" },
        { label: "Motherboard", value: "ROG Strix X470-F Gaming" },
        { label: "SSD", value: "WD_Black SN750 SE NVMe 500 GB" },
        { label: "HDD", value: "Seagate BarraCuda 2 TB" },
        { label: "Case", value: "Corsair Obsidian 500D" },
      ],
    },
    {
      icon: Laptop,
      title: "On the go",
      specs: [{ label: "Laptop", value: "ASUS Zenbook Duo (UX8406)" }],
    },
  ],
  [
    {
      icon: Keyboard,
      title: "Peripherals",
      specs: [
        { label: "Main monitor", value: "HP OMEN 27\" 165 Hz" },
        { label: "Second monitor", value: "LG UltraGear 27GN650-B" },
        { label: "Keyboard", value: "SteelSeries Apex Pro Gen 3" },
        { label: "Mouse", value: "Logitech G502 HERO" },
        { label: "Headphones", value: "SteelSeries Arctis Nova Pro Wireless" },
        { label: "Tablet", value: "Wacom Intuos Pro S" },
        { label: "Chair", value: "HBADA E3 Pro" },
      ],
    },
    {
      icon: Printer,
      title: "Workshop",
      specs: [
        { label: "Printer", value: "Bambu Lab P2S" },
        { label: "CAD", value: "Fusion 360, still learning" },
      ],
    },
  ],
];

function SpecList({ specs }: { specs: Spec[] }) {
  return (
    <dl className="divide-y divide-border">
      {specs
        .filter((s) => s.value.trim() !== "")
        .map((s) => (
          <div key={s.label} className="flex items-baseline justify-between gap-4 py-2.5">
            <dt className="shrink-0 text-sm text-muted-foreground">{s.label}</dt>
            <dd className="text-right text-sm font-medium">{s.value}</dd>
          </div>
        ))}
    </dl>
  );
}

function GroupTitle({ icon: Icon, title }: { icon: LucideIcon; title: string }) {
  return (
    <div className="mb-2 flex items-center gap-2.5">
      <div className="flex size-8 items-center justify-center rounded-lg bg-primary/10">
        <Icon className="size-4 text-primary" />
      </div>
      <h4 className="font-medium">{title}</h4>
    </div>
  );
}

/** The desk and workshop list, folded away inside About. */
export default function Setup() {
  return (
    <details id="setup" className="group scroll-mt-28 rounded-lg border bg-card">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-lg px-6 py-4 transition-colors hover:text-primary md:px-7 [&::-webkit-details-marker]:hidden">
        <h3 className="font-medium">What&apos;s on my desk</h3>
        <ChevronDown className="size-5 shrink-0 transition-transform group-open:rotate-180" />
      </summary>
      <div className="px-6 pb-6 md:px-7">
        {PRINTER_PHOTO && (
          <Image
            src={PRINTER_PHOTO}
            alt="My Bambu Lab P2S 3D printer"
            sizes="(max-width: 1152px) 100vw, 1050px"
            className="mb-8 rounded-lg"
          />
        )}
        <div className="grid gap-8 md:grid-cols-2 md:gap-12">
          {desk.map((column, i) => (
            <div key={i} className="space-y-8">
              {column.map((group) => (
                <div key={group.title}>
                  <GroupTitle icon={group.icon} title={group.title} />
                  <SpecList specs={group.specs} />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </details>
  );
}
