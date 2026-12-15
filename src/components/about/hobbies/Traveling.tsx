import { Luggage } from "lucide-react";
import React from "react";
import { ComposableMap, Geographies, Geography } from "react-simple-maps";
import { cn } from "@/lib/utils";
import AT from "../../../images/countries/at.svg";
import BE from "../../../images/countries/be.svg";
import BG from "../../../images/countries/bg.svg";
import CH from "../../../images/countries/ch.svg";
import DE from "../../../images/countries/de.svg";
import FI from "../../../images/countries/fi.svg";
import FR from "../../../images/countries/fr.svg";
import GB from "../../../images/countries/gb.svg";
import GR from "../../../images/countries/gr.svg";
import HU from "../../../images/countries/hu.svg";
import IT from "../../../images/countries/it.svg";
import MK from "../../../images/countries/mk.svg";
import MT from "../../../images/countries/mt.svg";
import NL from "../../../images/countries/nl.svg";
import NO from "../../../images/countries/no.svg";
import PL from "../../../images/countries/pl.svg";
import RO from "../../../images/countries/ro.svg";
import SE from "../../../images/countries/se.svg";
import SI from "../../../images/countries/si.svg";
import SK from "../../../images/countries/sk.svg";
import HR from "../../../images/countries/hr.svg";
import TR from "../../../images/countries/tr.svg";
import US from "../../../images/countries/us.svg";
import ES from "../../../images/countries/es.svg";

// ISO 3166-1 numeric code → country name
const VISITED: Record<string, string> = {
  "300": "Greece",
  "840": "USA",
  "040": "Austria",
  "056": "Belgium",
  "100": "Bulgaria",
  "276": "Germany",
  "246": "Finland",
  "348": "Hungary",
  "380": "Italy",
  "807": "North Macedonia",
  "528": "Netherlands",
  "616": "Poland",
  "642": "Romania",
  "752": "Sweden",
  "756": "Switzerland",
  "703": "Slovakia",
  "470": "Malta",
  "826": "UK",
  "792": "Turkey",
  "250": "France",
  "578": "Norway",
  "705": "Slovenia",
  "191": "Croatia",
  "724": "Spain",
};

const countries = [
  { name: "Greece", id: "300", flag: GR },
  { name: "USA", id: "840", flag: US },
  { name: "Austria", id: "040", flag: AT },
  { name: "Belgium", id: "056", flag: BE },
  { name: "Bulgaria", id: "100", flag: BG },
  { name: "Germany", id: "276", flag: DE },
  { name: "Finland", id: "246", flag: FI },
  { name: "Hungary", id: "348", flag: HU },
  { name: "Italy", id: "380", flag: IT },
  { name: "North Macedonia", id: "807", flag: MK },
  { name: "Netherlands", id: "528", flag: NL },
  { name: "Poland", id: "616", flag: PL },
  { name: "Romania", id: "642", flag: RO },
  { name: "Sweden", id: "752", flag: SE },
  { name: "Switzerland", id: "756", flag: CH },
  { name: "Slovakia", id: "703", flag: SK },
  { name: "Malta", id: "470", flag: MT },
  { name: "UK", id: "826", flag: GB },
  { name: "Turkey", id: "792", flag: TR },
  { name: "France", id: "250", flag: FR },
  { name: "Norway", id: "578", flag: NO },
  { name: "Slovenia", id: "705", flag: SI },
  { name: "Croatia", id: "191", flag: HR },
  { name: "Spain", id: "724", flag: ES },
];

type WorldMapProps = {
  selected?: string | null;
  onSelect?: (id: string | null) => void;
};

const WorldMap: React.FC<WorldMapProps> = ({ selected = null, onSelect }) => {
  const [hovered, setHovered] = React.useState<string | null>(null);

  return (
    <div className="relative w-full print:hidden" aria-hidden="true">
      <ComposableMap
        projectionConfig={{ rotate: [-10, 0, 0], scale: 147 }}
        width={800}
        height={380}
        className="w-full"
      >
        <Geographies geography="/countries-110m.json">
          {({ geographies }) =>
            geographies.map((geo) => {
              const id = String(geo.id);
              const isVisited = id in VISITED;
              const isSelected = selected === id;
              const isHovered = hovered === id;

              let fill = "hsl(var(--muted))";
              if (isSelected)
                fill = "#f59e0b"; // amber-500
              else if (isVisited) fill = "hsl(var(--primary))";
              if (isHovered && isVisited && !isSelected)
                fill = "hsl(var(--primary) / 0.7)";

              return (
                <Geography
                  key={geo.rsmKey}
                  geography={geo}
                  // The flag buttons below are the keyboard and screen reader way in.
                  tabIndex={-1}
                  fill={fill}
                  stroke="hsl(var(--background))"
                  strokeWidth={0.5}
                  onClick={
                    isVisited
                      ? () => onSelect?.(isSelected ? null : id)
                      : undefined
                  }
                  onMouseEnter={() => setHovered(id)}
                  onMouseLeave={() => setHovered(null)}
                  style={{
                    outline: "none",
                    cursor: isVisited ? "pointer" : "default",
                  }}
                />
              );
            })
          }
        </Geographies>
      </ComposableMap>
    </div>
  );
};

export const Traveling: React.FC = () => {
  const [selected, setSelected] = React.useState<string | null>(null);

  const toggle = (id: string) =>
    setSelected((prev) => (prev === id ? null : id));

  return (
    <div className="flex flex-col border-t border-border pt-3 pb-2">
      <div className="flex flex-row gap-1 items-center">
        <Luggage className="w-8" />
        <h3 className="font-serif text-2xl pr-1">
          Traveling ({countries.length} of 195)
        </h3>
      </div>
      <p className="text-sm text-muted-foreground mt-1">
        Exploring diverse cultures and landscapes across Europe and North
        America.
      </p>
      <WorldMap selected={selected} onSelect={setSelected} />
      <div className="flex flex-wrap gap-1 mt-1">
        {countries.map(({ name, id, flag }) => (
          <div key={name} className="relative">
            <button
              aria-label={name}
              onClick={() => toggle(id)}
              className={cn(
                "rounded transition-all",
                selected === id
                  ? "ring-2 ring-primary ring-offset-1 ring-offset-background"
                  : selected !== null
                    ? "opacity-40 hover:opacity-100"
                    : "hover:opacity-80",
              )}
            >
              <img src={flag} alt="" width={32} height={24} className="h-6 w-8 block" />
            </button>
            {selected === id && (
              <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1.5 px-2 py-0.5 rounded text-xs font-medium bg-popover text-popover-foreground border whitespace-nowrap pointer-events-none">
                {name}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
