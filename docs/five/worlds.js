/* Copyright 2026 NullRecords | SPDX-License-Identifier: GPL-3.0-only */
export const worlds = {
  "Star Wars":
    "Tatooine|Naboo|Coruscant|Kamino|Alderaan|Kashyyyk|Mustafar|Geonosis|Yavin|Hoth|Dagobah|Bespin|Endor",
  Marvel:
    "Queens|Wakanda|Asgard|Sokovia|Titan|Sanctum|Latveria|Madripoor|Knowhere|Vormir|Attilan|Malibu|Manhattan",
  "Star Trek":
    "Vulcan|Risa|Andoria|Bajor|Deep Space Nine|Qo’noS|Romulus|Talos IV|P’Jem|Trill|Nimbus III|San Francisco|Starfleet",
  "The Lord of the Rings":
    "Shire|Bree|Weathertop|Rivendell|Moria|Lothlórien|Argonath|Rohan|Hornburg|Isengard|Gondor|Mordor|Mithlond",
  "Game of Thrones":
    "Winterfell|Hardhome|Nightfort|Eyrie|Riverrun|Blackwater|Dragonstone|Highgarden|Sunspear|Braavos|Meereen|Valyria|Oldtown",
};
for (const name in worlds) worlds[name] = worlds[name].split("|");
export const themes = Object.keys(worlds);
export const iso = (d) => d.toISOString().slice(0, 10);
export function earth(year, month, day) {
  return iso(new Date(Date.UTC(year, 0, month * 28 + day)));
}
export function galactic(key) {
  const year = Number(key.slice(0, 4)),
    index = (Date.parse(key) - Date.UTC(year, 0, 1)) / 86400000;
  const month = Math.min(12, Math.floor(index / 28));
  return { year, month, day: index - month * 28 + 1 };
}
export function dates(year, month) {
  const count =
    month === 12
      ? earth(year, 12, 30).startsWith(String(year))
        ? 30
        : 29
      : 28;
  return Array.from({ length: count }, (_, i) => earth(year, month, i + 1));
}
