import { Routes } from "@angular/router";
import { adminGuard } from "./guards/admin.guard";

export const routes: Routes = [
  {
    path: "",
    title: "DietEtycznie — Spersonalizowane diety i przepisy dla zdrowia",
    loadComponent: () => import("./pages/home/home.component").then((m) => m.HomeComponent),
  },
  {
    path: "logowanie",
    title: "Logowanie — DietEtycznie",
    loadComponent: () => import("./pages/auth/login/login.component").then((m) => m.LoginComponent),
  },
  {
    path: "rejestracja",
    title: "Rejestracja — DietEtycznie",
    loadComponent: () =>
      import("./pages/auth/register/register.component").then((m) => m.RegisterComponent),
  },
  {
    path: "przepisy",
    title: "Katalog przepisów z pełnym makro — DietEtycznie",
    loadComponent: () =>
      import("./pages/recipes/recipes.component").then((m) => m.RecipesComponent),
  },
  {
    path: "przepisy/:uid",
    title: "Przepis — DietEtycznie",
    loadComponent: () =>
      import("./pages/recipe-details/recipe-details.component").then(
        (m) => m.RecipeDetailsComponent,
      ),
  },
  {
    path: "jadlospisy",
    title: "Jadłospisy tygodniowe — DietEtycznie",
    loadComponent: () =>
      import("./pages/diet-plans/diet-plans.component").then((m) => m.DietPlansComponent),
  },
  {
    path: "choroby",
    title: "Choroby dietozależne i zalecenia NCEŻ — DietEtycznie",
    loadComponent: () =>
      import("./pages/conditions/conditions.component").then((m) => m.ConditionsComponent),
  },
  {
    path: "choroby/:id",
    title: "Zalecenia dietetyczne — DietEtycznie",
    loadComponent: () =>
      import("./pages/conditions/conditions.component").then((m) => m.ConditionsComponent),
  },
  {
    path: "admin",
    title: "Panel dietetyka — DietEtycznie",
    loadComponent: () => import("./pages/admin/admin.component").then((m) => m.AdminComponent),
    canActivate: [adminGuard],
  },
  // Legacy English URL redirects for backward compatibility
  { path: "login", redirectTo: "logowanie", pathMatch: "full" },
  { path: "register", redirectTo: "rejestracja", pathMatch: "full" },
  { path: "recipes", redirectTo: "przepisy", pathMatch: "full" },
  { path: "recipes/:uid", redirectTo: "przepisy/:uid", pathMatch: "full" },
  { path: "diet-plans", redirectTo: "jadlospisy", pathMatch: "full" },
  { path: "conditions", redirectTo: "choroby", pathMatch: "full" },
  { path: "conditions/:id", redirectTo: "choroby/:id", pathMatch: "full" },
  {
    path: "**",
    redirectTo: "",
  },
];
