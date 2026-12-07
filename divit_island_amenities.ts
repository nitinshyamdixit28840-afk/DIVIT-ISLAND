import type {
  VoxelBlueprint,
  WorldCreation,
  WorldPath,
  WorldProp,
  WorldVillager,
} from "./types";
import { normalizeAndGroundBlueprint } from "./voxel_dsl";

function buildCedarHotSpringsBathhouseBlueprint(): VoxelBlueprint {
  return normalizeAndGroundBlueprint(
    {
      name: "Divit Cedar Hot Springs & Bathhouse",
      description:
        "Steaming cedarwood onsen and terraced limestone thermal spa pavilion with bamboo screens and glowing brass lanterns.",
      category: "building",
      scaleClass: "large",
      palette: {
        stoneBase: "#cfc6b4",
        stoneTrim: "#e6decb",
        cedar: "#a96d3f",
        cedarDark: "#704223",
        slateRoof: "#3c4b57",
        mossTile: "#448a6b",
        creamPlaster: "#f6efe1",
        warmShoji: "#ffe5a3",
        aquaSteam: "#5ce6db",
        waterDeep: "#2591a8",
        brass: "#d9a74a",
        bamboo: "#6cb85b",
      },
      ops: [
        // Stepped limestone thermal courtyard foundation
        { op: "roundedBox", x0: -15, y0: 0, z0: -13, x1: 15, y1: 2, z1: 13, radius: 1.5, color: "stoneBase" },
        { op: "box", x0: -14, y0: 2, z0: -12, x1: 14, y1: 3, z1: 12, color: "stoneTrim" },
        // Rear Cedar Bathhouse Pavilion (-Z..-1)
        { op: "roundedBox", x0: -13, y0: 3, z0: -11, x1: 13, y1: 12, z1: 0, radius: 0.9, color: "creamPlaster" },
        { op: "pillars", x0: -13, y0: 3, z0: -11, x1: 13, y1: 12, z1: 0, color: "cedarDark" },
        // Warm illuminated shoji windows along +Z facade and sides
        { op: "box", x0: -10, y0: 5, z0: -1, x1: -4, y1: 10, z1: 0, color: "warmShoji", emit: 0.72, mirrorX: true },
        { op: "arch", cx: 0, y0: 3, cz: 0, halfSpan: 3, height: 7, depth: 2, axis: "z", color: "cedarDark" },
        { op: "box", x0: -2, y0: 4, z0: -2, x1: 2, y1: 9, z1: -1, color: "warmShoji", emit: 0.75 },
        // Two-tier pagoda roof over bathhouse
        { op: "roofGable", x0: -15, yBase: 12, z0: -12, x1: 15, z1: 2, rise: 4, axis: "x", color: "slateRoof", trim: "cedarDark" },
        { op: "box", x0: -9, y0: 15, z0: -9, x1: 9, y1: 18, z1: -2, color: "cedar" },
        { op: "roofGable", x0: -10, yBase: 18, z0: -10, x1: 10, z1: -1, rise: 3, axis: "x", color: "mossTile", trim: "stoneTrim" },
        // Foreground sunken courtyard hot-spring soaking pool (+Z: +2..+10)
        { op: "roundedBox", x0: -9, y0: 2, z0: 2, x1: 9, y1: 4, z1: 10, radius: 1.4, color: "stoneTrim" },
        { op: "box", x0: -7, y0: 3, z0: 3, x1: 7, y1: 4, z1: 9, color: "waterDeep", emit: 0.35 },
        { op: "box", x0: -5, y0: 3.6, z0: 4, x1: 5, y1: 4, z1: 8, color: "aquaSteam", emit: 0.75 },
        // Bamboo privacy screens & glowing brass courtyard lanterns
        { op: "box", x0: 10, y0: 3, z0: 3, x1: 12, y1: 9, z1: 10, color: "bamboo", mirrorX: true },
        { op: "box", x0: 9, y0: 3, z0: 10, x1: 10, y1: 7, z1: 11, color: "brass", mirrorX: true },
        { op: "box", x0: 9, y0: 7, z0: 10, x1: 10, y1: 8, z1: 11, color: "warmShoji", emit: 1.25, mirrorX: true },
        // Entrance boardwalk steps at +Z edge
        { op: "stairs", x0: -3, y0: 0, z0: 11, steps: 3, width: 6, dir: "-z", color: "cedar" },
      ],
      parts: [
        {
          name: "onsen-steam-wisp",
          kind: "bob",
          speed: 1.35,
          amp: 0.4,
          phase: 0,
          pivot: [0, 7.2, 6],
          ops: [
            { op: "sphere", cx: -2.2, cy: 0, cz: 0, rx: 1.3, ry: 0.8, rz: 1.2, color: "creamPlaster", emit: 0.45 },
            { op: "sphere", cx: 2.2, cy: 0.4, cz: 0.4, rx: 1.2, ry: 0.8, rz: 1.1, color: "creamPlaster", emit: 0.45 },
          ],
        },
      ],
    },
    "Divit Cedar Hot Springs & Bathhouse",
  );
}

function buildCoastalLighthouseFerryBlueprint(): VoxelBlueprint {
  return normalizeAndGroundBlueprint(
    {
      name: "Divit Point Coastal Lighthouse & Ferry House",
      description:
        "Crimson-and-cream striped stone lighthouse beacon with an adjoining harbor ferry ticket house overlooking the eastern sea.",
      category: "building",
      scaleClass: "large",
      palette: {
        granite: "#7d828c",
        limestone: "#ece3cf",
        whiteWash: "#fbf8f2",
        crimsonStripe: "#cf413a",
        terracotta: "#c96743",
        woodDeck: "#b37c4c",
        brass: "#e0ab3e",
        glass: "#b8ebfa",
        beaconGlow: "#fff0a3",
        slate: "#3c434f",
      },
      ops: [
        // Elevated coastal breakwater stone & timber deck plinth
        { op: "box", x0: -13, y0: 0, z0: -11, x1: 13, y1: 3, z1: 11, color: "granite" },
        { op: "box", x0: -12, y0: 3, z0: -10, x1: 12, y1: 4, z1: 10, color: "woodDeck" },
        // Ferry House & Waiting Hall on -X wing
        { op: "roundedBox", x0: -11, y0: 4, z0: -7, x1: -1, y1: 11, z1: 7, radius: 0.8, color: "limestone" },
        { op: "roofGable", x0: -12, yBase: 11, z0: -8, x1: 0, z1: 8, rise: 5, axis: "x", color: "terracotta", trim: "whiteWash" },
        { op: "arch", cx: -6, y0: 4, cz: 7, halfSpan: 2, height: 5, depth: 2, axis: "z", color: "woodDeck" },
        { op: "box", x0: -10, y0: 6, z0: 6, x1: -9, y1: 9, z1: 7, color: "beaconGlow", emit: 0.7 },
        { op: "box", x0: -3, y0: 6, z0: 6, x1: -2, y1: 9, z1: 7, color: "beaconGlow", emit: 0.7 },
        // Striped Lighthouse Tower rising on +X wing (cx=6, cz=0)
        { op: "cylinder", axis: "y", cx: 6, y0: 4, y1: 10, cz: 0, radius: 5.2, color: "whiteWash" },
        { op: "cylinder", axis: "y", cx: 6, y0: 10, y1: 15, cz: 0, radius: 4.6, color: "crimsonStripe" },
        { op: "cylinder", axis: "y", cx: 6, y0: 15, y1: 20, cz: 0, radius: 4.0, color: "whiteWash" },
        { op: "cylinder", axis: "y", cx: 6, y0: 20, y1: 25, cz: 0, radius: 3.6, color: "crimsonStripe" },
        // Gallery balcony ring & brass roof cap elevated above open lantern room
        { op: "ring", axis: "y", cx: 6, y0: 25, y1: 26, cz: 0, outerR: 4.8, innerR: 2.5, color: "slate" },
        // Slender corner mullions holding roof high (open central cylinder void y=26..31 for spinning beacon)
        { op: "box", x0: 3, y0: 26, z0: -3, x1: 4, y1: 31, z1: -2, color: "slate" },
        { op: "box", x0: 8, y0: 26, z0: -3, x1: 9, y1: 31, z1: -2, color: "slate" },
        { op: "box", x0: 3, y0: 26, z0: 2, x1: 4, y1: 31, z1: 3, color: "slate" },
        { op: "box", x0: 8, y0: 26, z0: 2, x1: 9, y1: 31, z1: 3, color: "slate" },
        { op: "cone", cx: 6, y0: 31, y1: 36, cz: 0, rBottom: 4.4, rTop: 0.7, color: "crimsonStripe" },
        { op: "sphere", cx: 6, cy: 36.5, cz: 0, rx: 0.9, ry: 0.9, rz: 0.9, color: "brass" },
      ],
      parts: [
        {
          name: "lighthouse-lantern-beacon",
          kind: "spinY",
          speed: 1.5,
          pivot: [6, 28.5, 0],
          ops: [
            { op: "cylinder", axis: "y", cx: 0, y0: -1.4, y1: 1.4, cz: 0, radius: 1.3, color: "brass" },
            { op: "box", x0: -2.0, y0: -1, z0: -0.9, x1: 2.0, y1: 1, z1: 0.9, color: "beaconGlow", emit: 1.9 },
          ],
        },
      ],
    },
    "Divit Point Coastal Lighthouse & Ferry House",
  );
}

function buildOutdoorCinemaPavilionBlueprint(): VoxelBlueprint {
  return normalizeAndGroundBlueprint(
    {
      name: "Divit Starlight Cinema & Bandstand",
      description:
        "Retro teal-and-cream outdoor movie marquee pavilion with timber acoustic shell, glowing cinema screen, and ticket booth.",
      category: "building",
      scaleClass: "large",
      palette: {
        stonePlaza: "#dad2c4",
        checkerDark: "#5b626b",
        tealPaint: "#3a9c93",
        cream: "#fbf4e6",
        crimson: "#d1444e",
        brass: "#dfa93b",
        timber: "#9c683d",
        screenSky: "#6df0e4",
        marqueeGlow: "#ffe694",
        velvet: "#b53543",
      },
      ops: [
        // Open-air stone plaza apron with inlaid darker stripe
        { op: "roundedBox", x0: -15, y0: 0, z0: -12, x1: 15, y1: 2, z1: 12, radius: 1.5, color: "stonePlaza" },
        { op: "box", x0: -13, y0: 1.4, z0: -1, x1: 13, y1: 2, z1: 1, color: "checkerDark" },
        // Acoustic Marquee & Stage House on -Z half
        { op: "roundedBox", x0: -13, y0: 2, z0: -11, x1: 13, y1: 16, z1: -3, radius: 0.9, color: "tealPaint" },
        { op: "pillars", x0: -13, y0: 2, z0: -11, x1: 13, y1: 16, z1: -3, color: "cream" },
        // Glowing retro cinema screen recessed slightly on +Z face
        { op: "box", x0: -10, y0: 4, z0: -4, x1: 10, y1: 14, z1: -3, color: "brass" },
        { op: "box", x0: -9, y0: 5, z0: -3, x1: 9, y1: 13, z1: -2, color: "screenSky", emit: 1.05 },
        // Stepped cream-and-crimson marquee crown
        { op: "box", x0: -14, y0: 16, z0: -11, x1: 14, y1: 18, z1: -1, color: "cream" },
        { op: "box", x0: -11, y0: 18, z0: -9, x1: 11, y1: 20, z1: -2, color: "crimson" },
        { op: "box", x0: -8, y0: 17, z0: -2, x1: 8, y1: 19, z1: -1, color: "marqueeGlow", emit: 1.3 },
        // Cozy ticket & popcorn booth on +X/-Z flank + benches on lawn (+Z)
        { op: "box", x0: 9, y0: 2, z0: 4, x1: 13, y1: 8, z1: 9, color: "crimson" },
        { op: "box", x0: 8, y0: 8, z0: 3, x1: 14, y1: 9, z1: 10, color: "cream" },
        { op: "box", x0: 9, y0: 5, z0: 6, x1: 10, y1: 7, z1: 8, color: "marqueeGlow", emit: 0.9 },
        // Three rows of velvet/timber outdoor viewing benches facing the screen
        { op: "box", x0: -9, y0: 2, z0: 2, x1: 5, y1: 3, z1: 4, color: "timber" },
        { op: "box", x0: -9, y0: 3, z0: 3, x1: 5, y1: 4, z1: 4, color: "velvet" },
        { op: "box", x0: -9, y0: 2, z0: 6, x1: 5, y1: 3, z1: 8, color: "timber" },
        { op: "box", x0: -9, y0: 3, z0: 7, x1: 5, y1: 4, z1: 8, color: "velvet" },
      ],
      parts: [
        {
          name: "cinema-marquee-star",
          kind: "spinY",
          speed: 1.1,
          pivot: [0, 22.8, -5.5],
          ops: [
            { op: "box", x0: -1.6, y0: -0.8, z0: -0.8, x1: 1.6, y1: 0.8, z1: 0.8, color: "marqueeGlow", emit: 1.4 },
            { op: "box", x0: -0.8, y0: -1.6, z0: -0.8, x1: 0.8, y1: 1.6, z1: 0.8, color: "brass" },
          ],
        },
      ],
    },
    "Divit Starlight Cinema & Bandstand",
  );
}

function buildSportsClubhousePavilionBlueprint(): VoxelBlueprint {
  return normalizeAndGroundBlueprint(
    {
      name: "Sunbeam Tennis & Sports Pavilion",
      description:
        "Sunlit cedar sports clubhouse with an adjoining emerald racket court, chalk baselines, lowered net, and shaded terrace.",
      category: "building",
      scaleClass: "large",
      palette: {
        stoneApron: "#d9d1c2",
        courtGreen: "#3b8f54",
        courtClay: "#c76846",
        chalkLine: "#fcfaf5",
        clubWall: "#f6efe0",
        tealTrim: "#327a6e",
        terracotta: "#c66544",
        timber: "#a87143",
        warmGlass: "#ffe59e",
        steel: "#7a8794",
      },
      ops: [
        // Whole compound apron
        { op: "roundedBox", x0: -17, y0: 0, z0: -12, x1: 17, y1: 2, z1: 12, radius: 1.4, color: "stoneApron" },
        // West half (-X): Craftsman Sports Clubhouse Lodge
        { op: "roundedBox", x0: -16, y0: 2, z0: -10, x1: -2, y1: 11, z1: 10, radius: 0.9, color: "clubWall" },
        { op: "pillars", x0: -16, y0: 2, z0: -10, x1: -2, y1: 11, z1: 10, color: "tealTrim" },
        { op: "roofGable", x0: -17, yBase: 11, z0: -11, x1: -1, z1: 11, rise: 5, axis: "z", color: "terracotta", trim: "clubWall" },
        { op: "arch", cx: -9, y0: 2, cz: 10, halfSpan: 3, height: 6, depth: 2, axis: "z", color: "timber" },
        { op: "box", x0: -14, y0: 5, z0: 9, x1: -12, y1: 8, z1: 10, color: "warmGlass", emit: 0.65 },
        { op: "box", x0: -6, y0: 5, z0: 9, x1: -4, y1: 8, z1: 10, color: "warmGlass", emit: 0.65 },
        // East half (+X): Open-air Emerald & Clay Tennis Court
        { op: "box", x0: 0, y0: 1.5, z0: -10, x1: 16, y1: 2, z1: 10, color: "courtClay" },
        { op: "box", x0: 2, y0: 1.7, z0: -8, x1: 14, y1: 2.2, z1: 8, color: "courtGreen" },
        // Crisp chalk court markings + central court net
        { op: "box", x0: 2, y0: 2.2, z0: -8, x1: 14, y1: 2.3, z1: -7.5, color: "chalkLine" },
        { op: "box", x0: 2, y0: 2.2, z0: 7.5, x1: 14, y1: 2.3, z1: 8, color: "chalkLine" },
        { op: "box", x0: 2, y0: 2.2, z0: -8, x1: 2.5, y1: 2.3, z1: 8, color: "chalkLine" },
        { op: "box", x0: 13.5, y0: 2.2, z0: -8, x1: 14, y1: 2.3, z1: 8, color: "chalkLine" },
        { op: "box", x0: 1.5, y0: 2, z0: -0.3, x1: 14.5, y1: 4.2, z1: 0.3, color: "steel" },
        { op: "box", x0: 1.5, y0: 4.0, z0: -0.4, x1: 14.5, y1: 4.5, z1: 0.4, color: "chalkLine" },
      ],
      parts: [],
    },
    "Sunbeam Tennis & Sports Pavilion",
  );
}

function buildGlassConservatoryLodgeBlueprint(): VoxelBlueprint {
  return normalizeAndGroundBlueprint(
    {
      name: "Divit Glass Conservatory & Picnic Lodge",
      description:
        "Vaulted Victorian glasshouse and community picnic lodge surrounded by citrus planters, timber trellises, and wildflower beds.",
      category: "building",
      scaleClass: "large",
      palette: {
        limestone: "#e6dec9",
        brickBase: "#b55d45",
        ironWhite: "#f7f9fa",
        glassAqua: "#bfeefa",
        timber: "#a87444",
        leafRich: "#499c4d",
        leafBright: "#72c462",
        citrus: "#ffaa2e",
        blossom: "#f28cb0",
        copper: "#408c7b",
      },
      ops: [
        // Brick & limestone base terrace
        { op: "roundedBox", x0: -15, y0: 0, z0: -11, x1: 15, y1: 3, z1: 11, radius: 1.4, color: "limestone" },
        { op: "box", x0: -14, y0: 2, z0: -10, x1: 14, y1: 4, z1: 10, color: "brickBase" },
        // Timber Picnic Lodge Wing (-X)
        { op: "roundedBox", x0: -13, y0: 4, z0: -8, x1: -1, y1: 11, z1: 8, radius: 0.8, color: "timber" },
        { op: "roofGable", x0: -14, yBase: 11, z0: -9, x1: 0, z1: 9, rise: 5, axis: "z", color: "copper", trim: "limestone" },
        { op: "arch", cx: -7, y0: 4, cz: 8, halfSpan: 3, height: 6, depth: 2, axis: "z", color: "limestone" },
        // Vaulted Glass Conservatory Wing (+X)
        { op: "pillars", x0: 0, y0: 4, z0: -8, x1: 13, y1: 11, z1: 8, color: "ironWhite" },
        { op: "box", x0: 1, y0: 4, z0: -7, x1: 12, y1: 11, z1: 7, color: "glassAqua", emit: 0.25 },
        { op: "cylinder", axis: "x", x0: 0, x1: 13, cy: 11, cz: 0, radius: 6.8, color: "glassAqua", emit: 0.25 },
        { op: "ring", axis: "x", x0: 6, x1: 7, cy: 11, cz: 0, outerR: 7.2, innerR: 6.4, color: "ironWhite" },
        // Lush potted orange trees & blooms flanking the front veranda
        { op: "sphere", cx: 5, cy: 5.5, cz: 9.5, rx: 1.8, ry: 2.0, rz: 1.8, color: "leafBright" },
        { op: "box", x0: 4, y0: 5, z0: 9, x1: 6, y1: 7, z1: 11, color: "leafRich" },
        { op: "box", x0: 5, y0: 6, z0: 10, x1: 6, y1: 7, z1: 11, color: "citrus" },
        { op: "box", x0: -13, y0: 4, z0: 9, x1: -11, y1: 6, z1: 11, color: "blossom" },
        { op: "box", x0: 11, y0: 4, z0: 9, x1: 13, y1: 6, z1: 11, color: "blossom" },
      ],
      parts: [
        {
          name: "conservatory-copper-vane",
          kind: "spinY",
          speed: 0.75,
          pivot: [-7, 18.2, 0],
          ops: [
            { op: "cylinder", axis: "y", cx: 0, y0: -1.5, y1: 1.5, cz: 0, radius: 0.4, color: "ironWhite" },
            { op: "box", x0: -2.4, y0: 0.2, z0: -0.3, x1: 2.4, y1: 1.2, z1: 0.3, color: "citrus" },
          ],
        },
      ],
    },
    "Divit Glass Conservatory & Picnic Lodge",
  );
}

function buildBoardwalkArcadeHallBlueprint(): VoxelBlueprint {
  return normalizeAndGroundBlueprint(
    {
      name: "Crescent Cove Boardwalk Arcade & Pier Hall",
      description:
        "Festive striped seaside arcade hall and carousel pavilion overlooking the southwest bay.",
      category: "building",
      scaleClass: "large",
      palette: {
        pierWood: "#b57e4d",
        pierDark: "#7d512c",
        coralPink: "#ed6b7d",
        cream: "#fdf5e6",
        mint: "#5ec9b1",
        gold: "#f5c244",
        neonAqua: "#5cf2eb",
        neonPink: "#ff72b6",
        awningRed: "#d64545",
      },
      ops: [
        // Raised boardwalk pier deck
        { op: "box", x0: -14, y0: 0, z0: -11, x1: 14, y1: 2, z1: 11, color: "pierDark" },
        { op: "box", x0: -13, y0: 2, z0: -10, x1: 13, y1: 3, z1: 10, color: "pierWood" },
        // Candy-colored Pier Arcade Hall
        { op: "roundedBox", x0: -11, y0: 3, z0: -8, x1: 11, y1: 13, z1: 6, radius: 1.0, color: "cream" },
        { op: "box", x0: -11, y0: 4, z0: -8, x1: -7, y1: 12, z1: 6, color: "coralPink", mirrorX: true },
        { op: "roofGable", x0: -12, yBase: 13, z0: -9, x1: 12, z1: 7, rise: 5, axis: "x", color: "mint", trim: "gold" },
        // Glowing arcade marquee signboard & arched doorway
        { op: "arch", cx: 0, y0: 3, cz: 6, halfSpan: 3, height: 6, depth: 2, axis: "z", color: "gold" },
        { op: "box", x0: -6, y0: 10, z0: 6, x1: 6, y1: 12, z1: 7, color: "neonAqua", emit: 1.15 },
        { op: "box", x0: -10, y0: 6, z0: 6, x1: -7, y1: 9, z1: 7, color: "neonPink", emit: 0.95, mirrorX: true },
        // Striped seaside gelato awning on front pier deck
        { op: "box", x0: -10, y0: 7, z0: 7, x1: -6, y1: 8, z1: 10, color: "awningRed", mirrorX: true },
        { op: "stairs", x0: -3, y0: 0, z0: 10, steps: 3, width: 6, dir: "-z", color: "pierWood" },
      ],
      parts: [
        {
          name: "arcade-carousel-parasol",
          kind: "spinY",
          speed: 1.0,
          pivot: [0, 20.5, -1],
          ops: [
            { op: "cylinder", axis: "y", cx: 0, y0: -2.0, y1: 1.0, cz: 0, radius: 0.5, color: "gold" },
            { op: "cone", cx: 0, y0: 0, y1: 2.5, cz: 0, rBottom: 3.4, rTop: 0.5, color: "coralPink" },
            { op: "box", x0: -2.8, y0: -0.5, z0: -0.4, x1: 2.8, y1: 0.2, z1: 0.4, color: "neonAqua", emit: 1.1 },
          ],
        },
      ],
    },
    "Crescent Cove Boardwalk Arcade & Pier Hall",
  );
}

interface DivitAmenitySpec {
  id: string;
  x: number;
  z: number;
  yaw: number;
  spurKind: "cobblestone" | "boardwalk" | "cottage_road";
  spurPoints: [number, number][];
  creatorPrompt: string;
  activity: string;
  statusLine: string;
  buildBlueprint: () => VoxelBlueprint;
}

export const DIVIT_AMENITY_SPECS: DivitAmenitySpec[] = [
  {
    id: "c-divit-spa-bathhouse",
    x: 82.0,
    z: -36.0,
    yaw: 0.7854, // facing SE toward road-quarry-haul-s2
    spurKind: "cobblestone",
    spurPoints: [
      [86.1, -32.4],
      [90.2, -29.3],
    ],
    creatorPrompt: "A cedarwood hot springs thermal bathhouse and courtyard soaking spa pavilion",
    activity: "soaking in mineral hot springs beneath glowing cedar lanterns",
    statusLine: "Cedar hot springs bathhouse & thermal spa pavilion in east town",
    buildBlueprint: buildCedarHotSpringsBathhouseBlueprint,
  },
  {
    id: "c-divit-ferry-lighthouse",
    x: 144.0,
    z: -2.0,
    yaw: -1.5708, // facing West inland toward town & spur
    spurKind: "boardwalk",
    spurPoints: [
      [138.2, -2.0],
      [126.0, -10.5],
      [119.0, -23.4],
    ],
    creatorPrompt: "A crimson-and-white coastal lighthouse with an adjoining stone harbor ferry house",
    activity: "tending the coastal lighthouse beacon and welcoming east harbor ferries",
    statusLine: "Divit Point Lighthouse beacon & coastal ferry house on the east cape",
    buildBlueprint: buildCoastalLighthouseFerryBlueprint,
  },
  {
    id: "c-divit-outdoor-cinema",
    x: 4.0,
    z: 94.0,
    yaw: 0.35, // facing N/NE toward promenade boardwalk & bicycle shop hub
    spurKind: "cobblestone",
    spurPoints: [
      [4.6, 88.9],
      [11.4, 74.0],
      [7.0, 68.7],
    ],
    creatorPrompt: "A retro teal-and-cream starlight outdoor movie cinema marquee and acoustic bandstand",
    activity: "screening starlight island cinema reels beside the southern shore",
    statusLine: "Open-air cinema marquee & bandstand near the south shore boardwalk",
    buildBlueprint: buildOutdoorCinemaPavilionBlueprint,
  },
  {
    id: "c-divit-pickleball-clubhouse",
    x: -116.0,
    z: 64.0,
    yaw: 1.5708, // facing East toward boardwalk-e514760f
    spurKind: "cobblestone",
    spurPoints: [
      [-109.2, 64.0],
      [-101.6, 64.0],
    ],
    creatorPrompt: "A sunlit cedar tennis and pickleball sports pavilion with an outdoor court",
    activity: "hosting friendly racket matches and afternoon lemonade on the veranda",
    statusLine: "Sunbeam Tennis & Sports Pavilion overlooking the southwest meadow",
    buildBlueprint: buildSportsClubhousePavilionBlueprint,
  },
  {
    id: "c-divit-community-greenhouse",
    x: -130.0,
    z: -70.0,
    yaw: 0.7854, // facing SE toward NW coastal boardwalk
    spurKind: "cottage_road",
    spurPoints: [
      [-126.5, -73.0],
      [-98.6, -97.1],
    ],
    creatorPrompt: "A vaulted glass botanical conservatory and timber picnic lodge",
    activity: "tending citrus saplings and hosting lakeside meadow picnics",
    statusLine: "Glass Conservatory & Picnic Lodge in the northwest meadow",
    buildBlueprint: buildGlassConservatoryLodgeBlueprint,
  },
  {
    id: "c-divit-boardwalk-carnival",
    x: -112.0,
    z: 138.0,
    yaw: 1.5708, // facing East toward boardwalk
    spurKind: "boardwalk",
    spurPoints: [
      [-105.8, 138.0],
      [-98.6, 138.0],
    ],
    creatorPrompt: "A striped seaside arcade hall and carousel pier pavilion",
    activity: "playing boardwalk arcade games beneath the spinning coastal parasol",
    statusLine: "Crescent Cove Boardwalk Arcade & Pier Hall on the southwest cape",
    buildBlueprint: buildBoardwalkArcadeHallBlueprint,
  },
];

const DIVIT_AMENITY_PROPS: WorldProp[] = [
  // Emerald & Southwest Meadow Pond + Parkland Oasis
  { id: "prop-divit-sw-pond", kind: "pond", x: -132.0, z: 86.0, yaw: 0.4, radius: 6.2, label: "Lotus Meadow Pond" },
  { id: "prop-divit-sw-bench-1", kind: "bench", x: -124.2, z: 82.0, yaw: -2.2, label: "Lotus Pond Bench" },
  { id: "prop-divit-sw-lamp-1", kind: "lamp_post", x: -124.8, z: 88.8, yaw: 0 },
  { id: "prop-divit-sw-flower-1", kind: "flower_patch", x: -138.2, z: 79.5, yaw: 0.5 },
  { id: "prop-divit-sw-flower-2", kind: "flower_patch", x: -126.8, z: 92.4, yaw: 1.2 },

  // Northeast Sunlit Lily Pond Parklet
  { id: "prop-divit-ne-pond", kind: "pond", x: 38.0, z: -122.0, yaw: 0.8, radius: 5.8, label: "Northbrook Lily Pond" },
  { id: "prop-divit-ne-bench-1", kind: "bench", x: 31.0, z: -120.5, yaw: 1.4, label: "Northbrook Pond Bench" },
  { id: "prop-divit-ne-lamp-1", kind: "lamp_post", x: 44.8, z: -123.5, yaw: 0 },
  { id: "prop-divit-ne-sign-1", kind: "signpost", x: 32.0, z: -115.2, yaw: 0.7, label: "Northbrook Pond Trail" },

  // Amenity Street Furniture (Benches, Lamps, Signposts, Flowers)
  { id: "prop-divit-spa-bench", kind: "bench", x: 75.5, z: -31.0, yaw: 0.8, label: "Hot Springs Terrace" },
  { id: "prop-divit-spa-lamp", kind: "lamp_post", x: 77.0, z: -27.4, yaw: 0 },
  { id: "prop-divit-lighthouse-sign", kind: "signpost", x: 135.2, z: 4.5, yaw: -1.5, label: "Divit Point Lighthouse" },
  { id: "prop-divit-lighthouse-bench", kind: "bench", x: 137.0, z: -9.5, yaw: -1.1, label: "Harbor Overlook Bench" },
  { id: "prop-divit-cinema-lamp", kind: "lamp_post", x: 11.7, z: 86.8, yaw: 0 },
  { id: "prop-divit-cinema-bench", kind: "bench", x: 12.0, z: 99.5, yaw: 2.3, label: "Cinema Promenade Bench" },
  { id: "prop-divit-sports-sign", kind: "signpost", x: -106.0, z: 58.2, yaw: 1.5, label: "Sunbeam Sports Pavilion" },
  { id: "prop-divit-arcade-lamp", kind: "lamp_post", x: -102.0, z: 133.5, yaw: 0 },
  { id: "prop-divit-conservatory-flower", kind: "flower_patch", x: -122.0, z: -64.0, yaw: 0.9 },
];

const DIVIT_AMENITY_VILLAGERS: WorldVillager[] = [
  {
    id: "villager-marina-divit",
    name: "Marina",
    role: "explorer",
    hatColor: "#cf413a",
    shirtColor: "#3a8fc9",
    homeX: 136.0,
    homeZ: -2.0,
    stops: [
      [136.0, -2.0],
      [119.0, -23.4],
      [92.1, -27.6],
    ],
    usesTransit: true,
  },
  {
    id: "villager-oliver-divit",
    name: "Oliver",
    role: "artist",
    hatColor: "#dfa93b",
    shirtColor: "#3a9c93",
    homeX: 14.4,
    homeZ: 93.4,
    stops: [
      [14.4, 93.4],
      [7.1, 68.2],
      [-13.8, 74.2],
    ],
    usesTransit: true,
  },
  {
    id: "villager-sunny-divit",
    name: "Sunny",
    role: "commuter",
    hatColor: "#f6f8f6",
    shirtColor: "#44a65e",
    homeX: -101.6,
    homeZ: 64.0,
    stops: [
      [-101.6, 64.0],
      [-124.2, 82.0],
      [-93.9, 138.0],
    ],
    usesTransit: false,
  },
];

export function ensureDivitIslandAmenities(state: {
  creations: WorldCreation[];
  paths: WorldPath[];
  props: WorldProp[];
  villagers: WorldVillager[];
}): boolean {
  let changed = false;

  for (let i = 0; i < DIVIT_AMENITY_SPECS.length; i++) {
    const spec = DIVIT_AMENITY_SPECS[i];
    if (!state.creations.some((c) => c.id === spec.id)) {
      const bp = spec.buildBlueprint();
      state.creations.push({
        id: spec.id,
        name: bp.name,
        description: bp.description,
        creatorPrompt: spec.creatorPrompt,
        category: "building",
        scaleClass: bp.scaleClass,
        x: spec.x,
        z: spec.z,
        yaw: spec.yaw,
        blueprint: bp,
        behavior: {
          type: "landmark",
          facingYaw: spec.yaw,
          activity: spec.activity,
          statusLine: spec.statusLine,
        },
        integratedLevel: 2,
        createdAt: 1794436000000 + i * 1000,
        isSeed: false,
      });
      changed = true;
    }

    const spurId = `spur-${spec.id}`;
    if (!state.paths.some((p) => p.id === spurId)) {
      state.paths.push({
        id: spurId,
        kind: spec.spurKind,
        points: spec.spurPoints.map(([px, pz]) => [px, pz]),
      });
      changed = true;
    }
  }

  for (const prop of DIVIT_AMENITY_PROPS) {
    if (!state.props.some((p) => p.id === prop.id)) {
      state.props.push({ ...prop });
      changed = true;
    }
  }

  for (const v of DIVIT_AMENITY_VILLAGERS) {
    if (!state.villagers.some((existing) => existing.id === v.id)) {
      state.villagers.push({
        ...v,
        stops: v.stops.map(([sx, sz]) => [sx, sz]),
      });
      changed = true;
    }
  }

  return changed;
}
