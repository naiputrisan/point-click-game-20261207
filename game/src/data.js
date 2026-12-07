// Story data for "Miso and the Midnight Lighthouse".
// Mira, the lighthouse keeper's apprentice, wakes at midnight: the great
// lamp is dark, a storm is coming, and Miso the lighthouse cat is missing.
// Everything the game says lives here; the engine lives in main.js and the
// painted scenery lives in paint.js.

export const ITEMS = {
  key:    { name: "Brass Key",      hint: "It opens the lighthouse door." },
  opener: { name: "Tin Opener",     hint: "For tins that refuse to open." },
  tin:    { name: "Sardine Tin",    hint: "Sealed tight. Miso's favourite." },
  opentin:{ name: "Open Sardines",  hint: "The smell could wake the harbour." },
  shell:  { name: "Pearl Shell",    hint: "It glints like a tiny moon." },
  oil:    { name: "Flask of Oil",   hint: "Lamp oil, traded fairly." },
  cloth:  { name: "Lens Cloth",     hint: "Soft as a moth's wing." },
  matches:{ name: "Matches",        hint: "One dry box, harbour issue." },
};

export const LINES = {
  intro: "Midnight. The lamp is dark, a storm is rolling in — and Miso is gone. Find the cat, then light the lamp!",
  letter: "Keeper's note: 'Mira — oil in the lamp, lens wiped, flame lit before the storm. And feed Miso. He hides when thunder sulks.'",
  kettle: "The kettle is still warm. Whoever left, left in a hurry.",
  basket: "Miso's basket. Empty, but the cushion is still dented in a cat shape.",
  doorLocked: "Locked. The brass key on the hook by the door should fit.",
  noTinYet: "Sardines! But the tin is sealed — I need something to open it with.",
  bushFirst: "The bush rustles… two green eyes! 'Miso? Come out, love.' He wants a reason. A smelly, fishy reason.",
  bushNoFood: "Miso stares at me from the bush. No sardines, no deal. Cats are strict negotiators.",
  misoJoins: "Miso bursts out, eats three sardines mid-air, and climbs onto my shoulder. One problem solved!",
  bramFirst: "Bram the fisher: 'Lamp's dark, lass. I've lamp oil — but I lost my pearl shell. Find it and we'll trade.'",
  bramTrade: "Bram: 'My shell! Fair trade — take the oil flask, and keep the ships off the rocks tonight.'",
  bramAfter: "Bram: 'Go on, lass. Light her up. We'll all sleep safer.'",
  crate: "A harbour crate. Inside: one dry box of matches. Borrowed — for the greater good.",
  lampDry: "The lamp is bone dry and its lens is filmed with salt. Oil first, then a wipe, then a flame.",
  lampOiled: "Oil glugs into the reservoir. The wick drinks it up.",
  lampClean: "I polish the lens until the harbour doubles in it. Now — a flame.",
  lampNeedOil: "I can't light a dry wick. The lamp needs oil first.",
  lampNeedClean: "If I light it now the salt film will smoke and dim the beam. Wipe the lens first.",
  lampCleanFirst: "Wiping a dry lamp is good practice, but oil comes first — then the wipe, then the flame.",
  ending: "The beam sweeps the black water. Below, Bram waves. On my shoulder, Miso purrs at the storm — and the storm, politely, goes around. THE END",
};

export const SCENE_NAMES = {
  cottage: "Keeper's Cottage",
  garden: "Garden Path",
  dock: "Harbour Dock",
  tower: "Lighthouse Top",
};
