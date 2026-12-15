import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { ExternalLink } from "lucide-react";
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
    <article className="flex flex-col rounded-lg border border-stone-200 dark:border-stone-700 overflow-hidden bg-background">
      <figure
        className={cn(
          "relative aspect-[16/10] overflow-hidden",
          image.variant === "phone" &&
            "bg-gradient-to-b from-stone-800 to-stone-950 flex justify-center pt-4"
        )}
      >
        <img
          src={image.src}
          alt={image.alt}
          loading="lazy"
          className={cn(
            image.variant === "wide"
              ? "w-full h-full object-cover"
              : "w-2/5 object-cover object-top rounded-t-xl shadow-lg"
          )}
        />
        {image.caption && (
          <figcaption className="absolute bottom-1.5 right-2 text-[10px] uppercase tracking-wide text-white/80 bg-black/40 rounded px-1.5 py-0.5">
            {image.caption}
          </figcaption>
        )}
      </figure>
      <div className="flex flex-col gap-2 p-4 flex-1">
        <div className="flex items-center justify-between gap-2">
          <p className="text-xs uppercase tracking-wide text-muted-foreground">
            {kicker}
          </p>
          <span className="flex-shrink-0 inline-flex items-center gap-1.5 rounded-full bg-amber-100 text-amber-900 dark:bg-amber-900/40 dark:text-amber-200 px-2 py-0.5 text-[11px] font-semibold">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse motion-reduce:animate-none" />
            {status}
          </span>
        </div>
        <h4 className="text-lg font-bold leading-tight">{name}</h4>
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
    <div className="border border-stone-200 dark:border-stone-700 rounded-xl p-6 flex flex-col gap-5 bg-card shadow-sm">
      <div className="flex items-start gap-4">
        <div className="flex-shrink-0 w-14 h-14 rounded-xl overflow-hidden bg-stone-900">
          <img
            src={logo}
            alt={`${name} logo`}
            className="w-full h-full object-cover"
          />
        </div>
        <div>
          <h3 className="text-xl font-bold">{name}</h3>
          <p className="text-sm text-primary">{tagline}</p>
        </div>
      </div>
      <div className="text-sm text-muted-foreground leading-relaxed flex flex-col gap-2">
        {description}
      </div>
      <div>
        <h4 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground mb-3">
          Games in development
        </h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {games.map((game) => (
            <GameCard key={game.name} {...game} />
          ))}
        </div>
      </div>
      <div>
        <Button size="sm" asChild>
          <a href={url} target="_blank" rel="noopener noreferrer">
            Visit {url.replace(/^https?:\/\//, "")}
            <ExternalLink className="w-3.5 h-3.5 ml-1" />
          </a>
        </Button>
      </div>
    </div>
  );
};
