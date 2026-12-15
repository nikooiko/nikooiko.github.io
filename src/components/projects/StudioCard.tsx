import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import * as React from "react";

export type GameProps = {
  name: string;
  kicker: string;
  tagline: string;
  description: string;
  status: string;
  url?: string;
  image: {
    src: string;
    alt: string;
    caption?: string;
    /** "wide" for landscape art, "phone" for a portrait phone screenshot */
    variant: "wide" | "phone";
  };
};

export type StudioCardProps = {
  name: string;
  tagline: string;
  url: string;
  logo: string;
  description: React.ReactNode;
  games: GameProps[];
};

const GameCard: React.FC<GameProps> = ({
  name,
  kicker,
  tagline,
  description,
  status,
  url,
  image,
}) => {
  return (
    <article className="flex flex-col border border-border overflow-hidden">
      <figure
        className={cn(
          "relative aspect-video overflow-hidden",
          image.variant === "phone" &&
            "bg-linear-to-b from-[#0d1420] to-[#070b12] flex justify-center pt-4",
        )}
      >
        <img
          src={image.src}
          alt={image.alt}
          loading="lazy"
          className={cn(
            image.variant === "wide"
              ? "w-full h-full object-cover"
              : "w-2/5 object-cover object-top rounded-t-xl shadow-lg",
          )}
        />
        {image.caption && (
          <figcaption className="absolute bottom-1.5 right-2 font-mono text-[10px] uppercase tracking-wider text-white/85 bg-black/45 px-1.5 py-0.5">
            {image.caption}
          </figcaption>
        )}
      </figure>
      <div className="flex flex-col gap-2 p-4 flex-1">
        <div className="flex items-center justify-between gap-2">
          <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
            {kicker}
          </p>
          <span className="shrink-0 inline-flex items-center gap-2 border border-border px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
            <span className="size-1.5 rounded-full bg-amber-500" />
            {status}
          </span>
        </div>
        <h4 className="font-serif text-2xl leading-tight">{name}</h4>
        <p className="text-sm italic text-primary">{tagline}</p>
        <p className="text-sm text-muted-foreground leading-relaxed">
          {description}
        </p>
        {url && (
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-auto pt-1 text-sm font-medium inline-flex items-center gap-1 hover:underline w-fit"
          >
            {url.replace(/^https?:\/\//, "")}
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        )}
      </div>
    </article>
  );
};

export const StudioCard: React.FC<StudioCardProps> = ({
  name,
  tagline,
  url,
  logo,
  description,
  games,
}) => {
  return (
    <div className="border-t border-border py-6 flex flex-col gap-5">
      <div className="flex items-start gap-4">
        <div className="shrink-0 w-14 h-14 rounded-sm overflow-hidden bg-[#1b1a17] ring-1 ring-border">
          <img
            src={logo}
            alt={`${name} logo`}
            className="w-full h-full object-cover"
          />
        </div>
        <div>
          <h3 className="font-serif text-2xl sm:text-3xl leading-tight">
            {name}
          </h3>
          <p className="text-sm text-primary">{tagline}</p>
        </div>
      </div>
      <div className="text-sm text-muted-foreground leading-relaxed flex flex-col gap-2">
        {description}
      </div>
      <div>
        <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground mb-3">
          Games in development
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {games.map((game) => (
            <GameCard key={game.name} {...game} />
          ))}
        </div>
      </div>
      <div>
        <Button variant="cta" size={null} asChild>
          <a href={url} target="_blank" rel="noopener noreferrer">
            Visit {url.replace(/^https?:\/\//, "")}
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </Button>
      </div>
    </div>
  );
};
