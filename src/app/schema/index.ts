// Barrel for the schema layer — the single source of truth for shared types,
// interfaces, and endpoint paths used across all feature modules.
//
//   import { type Course, type Enrollment, ENDPOINTS } from "@/app/schema";
//
// Transport (lib/api) imports FROM here. Schema never imports from lib/api or React.

export * from "./common";
export * from "./endpoints";
export * from "./auth";
export * from "./course";
export * from "./quiz";
export * from "./dashboard";
