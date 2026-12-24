import elissa from "@/assets/artists/elissa.webp.asset.json";
import nawal from "@/assets/artists/nawal.webp.asset.json";
import haifa from "@/assets/artists/haifa.webp.asset.json";
import carole from "@/assets/artists/carole.webp.asset.json";
import cyrine from "@/assets/artists/cyrine.webp.asset.json";
import nadine from "@/assets/artists/nadine.webp.asset.json";
import sherine from "@/assets/artists/sherine.webp.asset.json";
import ahlam from "@/assets/artists/ahlam.webp.asset.json";
import angham from "@/assets/artists/angham.webp.asset.json";
import najwa from "@/assets/artists/najwa.webp.asset.json";
import nancy from "@/assets/artists/nancy.webp.asset.json";

/** Portraits by artist id; an artist without one falls back to her letter monogram. */
const PHOTOS: Readonly<Record<string, string>> = {
  elissa: elissa.url,
  nawal: nawal.url,
  haifa: haifa.url,
  carole: carole.url,
  cyrine: cyrine.url,
  nadine: nadine.url,
  sherine: sherine.url,
  ahlam: ahlam.url,
  angham: angham.url,
  najwa: najwa.url,
  nancy: nancy.url,
};

export function artistPhoto(id: string): string | undefined {
  return PHOTOS[id];
}
