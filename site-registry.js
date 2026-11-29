/** Shared registry for independently deployable De WilVis subsites. */
export const sites = [
  { id: "recipes", number: "01", name: "Recipes", kicker: "Uit de keuken", description: "Recepten die mogen vlekken, veranderen en doorgegeven worden.", href: "https://recipes.dewilvis.be", status: "Nu geopend", state: "live", accent: "coral", requiresAuth: true, icon: "/ClearBG/DeWilVis-whale-blue.png" },
  { id: "lab", number: "02", name: "Lab", kicker: "Proberen mag", description: "Experimenten, prototypes en ideeën die nog geen vaste vorm nodig hebben.", href: "/lab/", status: "Nu geopend", state: "live", accent: "mint", requiresAuth: false, icon: "/ClearBG/DeWilVis-blue.png" },
  { id: "private", number: "03", name: "Private", kicker: "Voor de clan", description: "Onze recepten, bewaarde ideeën en het beheer van de drankkaart.", href: "/private.html", status: "Voor de clan", state: "live", accent: "butter", requiresAuth: true, icon: "/ClearBG/DeWilVis-whale-blue.png" },
  { id: "instagram", number: "04", name: "Instagram Saver", kicker: "Ideeën die blijven", description: "Je bewaarde Reels, samenvattingen en verslagen. Eén bibliotheek, met dezelfde login als Recipes.", href: "https://saver.dewilvis.be", status: "Nu geopend", state: "live", accent: "mint", requiresAuth: true, icon: "/ClearBG/DeWilVis-whale-blue.png" },
];

// The public and signed-in menus share one ordering across the house.
export const navigationItems = [
  { name: "Home", href: "https://dewilvis.be/" },
  { name: "Drankjes", href: "https://drinks.dewilvis.be/" },
  { name: "Portfolio", href: "https://dewilvis.be/portfolio/" },
  { name: "Recipes", href: "https://recipes.dewilvis.be/" },
  { name: "Lab", href: "https://dewilvis.be/lab/" },
  { name: "Private", href: "https://dewilvis.be/private.html" },
];
export const signedInNavigationItems = [
  navigationItems[0],
  { name: "Grocery list", href: "https://boodschappen.dewilvis.be/" },
  navigationItems[3],
  { name: "Instagram saver", href: "https://saver.dewilvis.be/" },
  navigationItems[1], navigationItems[2], navigationItems[4], navigationItems[5],
];
