export interface Recipe {
  uid: string;
  name: string;
  description: string;
  ingredients: string[];
  instructions: string[];
  prepTimeMinutes: number;
  servings: number;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  sodium: number;
  fiber: number;
  imageUrl?: string;
  suitableForConditions: string[];
  dietTags: string[];
  mealType: string[];
  createdAt: Date;
  updatedAt: Date;
  stars?: number;
}

export const MEDICAL_CONDITIONS = [
  "Cukrzyca typu II",
  "Nadciśnienie tętnicze",
  "Celiakia",
  "Choroba wrzodowa",
  "Hashimoto",
  "Insulinooporność",
  "Refluks (GERD)",
  "Hipercholesterolemia",
];

export const DIET_TAGS = [
  "Wegańska",
  "Wegetariańska",
  "Bezglutenowa",
  "Bezlaktozowa",
  "Niski IG",
  "Wysokobiałkowa",
  "DASH",
];

export const MEAL_TYPES = ["Śniadanie", "Obiad", "Podwieczorek", "Kolacja", "Przekąska"];

export const RECIPE_IMAGE_ASSETS = [
  "gnocchi-kurczak-szpinak.webp",
  "jajecznica-pomidory.webp",
  "jajko-na-twardo-z-ogorkiem.webp",
  "jogurt-chia-maliny.webp",
  "jogurt-kokos-maliny.webp",
  "kanapka-fasola.webp",
  "kanapki-hummus-ogorek.webp",
  "kanapki-pasta-jajeczna.webp",
  "kasza-feta-burak.webp",
  "kasza-gryczana-pieczarki.webp",
  "kasza-z-cieciorka-i-warzywami.webp",
  "koktajl-antyoksydanty.webp",
  "koktajl-truskawkowy.webp",
  "kurczak-grecki-ryz.webp",
  "makaron-kurczak-warzywa.webp",
  "makaron-pesto-pomidorki.webp",
  "makaron-ryzowy-z-indykiem.webp",
  "nachosy-tortilla.webp",
  "omlet-losos-szpinak.webp",
  "omlet-warzywa-ser.webp",
  "orzechy-czekolada.webp",
  "owsianka-nektarynka.webp",
  "owsianka-truskawki.webp",
  "owsianka-z-jablkiem-i-cynamonem.webp",
  "salatka-feta-oliwki.webp",
  "salatka-kasza-awokado.webp",
  "salatka-tunczyk.webp",
  "salatka-z-rukola-i-winogronem.webp",
  "serek-pomarancza.webp",
  "serek-wiejski-z-pomidorem.webp",
  "szakszuka.webp",
  "tarta-cukinia-ser.webp",
  "tortilla-szynka-warzywa.webp",
  "tosty-jajko-guacamole.webp",
  "tosty-z-serem-i-szynka.webp",
  "twarozek-papryka-slonecznik.webp",
  "wafle-banan-maslo.webp",
  "wafle-z-hummusem-i-rzodkiewka.webp",
  "zupa-krem-z-brokulow.webp",
];

export const FALLBACK_RECIPE_IMAGE = "assets/recipes/fallback-plate.webp";

function normalizeLocalRecipeExtension(path: string): string {
  return path.startsWith("assets/recipes/") ? path.replace(/\.png$/i, ".webp") : path;
}

export function resolveRecipeImageUrl(imageUrl?: string): string {
  if (!imageUrl || !imageUrl.trim()) {
    return FALLBACK_RECIPE_IMAGE;
  }
  const trimmed = imageUrl.trim();
  if (
    trimmed.startsWith("http://") ||
    trimmed.startsWith("https://") ||
    trimmed.startsWith("data:")
  ) {
    return trimmed;
  }
  if (trimmed.startsWith("assets/")) {
    return normalizeLocalRecipeExtension(trimmed);
  }
  if (trimmed.startsWith("/assets/")) {
    return normalizeLocalRecipeExtension(trimmed.slice(1));
  }
  if (trimmed.includes("assets/recipes/")) {
    return normalizeLocalRecipeExtension(
      "assets/recipes/" + trimmed.split("assets/recipes/").pop(),
    );
  }
  return normalizeLocalRecipeExtension(`assets/recipes/${trimmed}`);
}

export const formatDatePL = (date: Date): string => {
  const options: Intl.DateTimeFormatOptions = {
    year: "numeric",
    month: "long",
    day: "numeric",
  };
  return date.toLocaleDateString("pl-PL", options);
};

export class RecipeModel {
  static toRecipe(data: Record<string, any> | undefined, id: string): Recipe {
    const safe = data ?? {};
    const createdDate =
      safe["createdAt"]?.toDate?.() ??
      (safe["createdAt"] ? new Date(safe["createdAt"]) : new Date());
    const updatedDate =
      safe["updatedAt"]?.toDate?.() ??
      (safe["updatedAt"] ? new Date(safe["updatedAt"]) : new Date());

    return {
      uid: id,
      name: safe["name"] ?? "",
      description: safe["description"] ?? "",
      ingredients: Array.isArray(safe["ingredients"]) ? safe["ingredients"] : [],
      instructions: Array.isArray(safe["instructions"]) ? safe["instructions"] : [],
      prepTimeMinutes: Number(safe["prepTimeMinutes"] ?? 0),
      servings: Number(safe["servings"] ?? 1) || 1,
      calories: Number(safe["calories"] ?? 0),
      protein: Number(safe["protein"] ?? 0),
      carbs: Number(safe["carbs"] ?? 0),
      fat: Number(safe["fat"] ?? 0),
      sodium: Number(safe["sodium"] ?? 0),
      fiber: Number(safe["fiber"] ?? 0),
      imageUrl: resolveRecipeImageUrl(safe["imageUrl"]),
      suitableForConditions: Array.isArray(safe["suitableForConditions"])
        ? safe["suitableForConditions"]
        : [],
      dietTags: Array.isArray(safe["dietTags"]) ? safe["dietTags"] : [],
      createdAt: createdDate,
      updatedAt: updatedDate,
      stars: Number(safe["stars"] ?? 4.5),
      mealType: Array.isArray(safe["mealType"])
        ? safe["mealType"]
        : safe["mealType"]
          ? [safe["mealType"]]
          : [],
    };
  }
}
