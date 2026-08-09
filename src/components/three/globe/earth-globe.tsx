"use client";

/**
 * EarthGlobe — backwards-compatible alias.
 * The "Earth" visual is now the wireframe + continent-blob composition in
 * `./wireframe-globe`.  This file is kept so any code that imports
 * `EarthGlobe` from this path still resolves.
 */

export { WireframeGlobe as EarthGlobe } from "./wireframe-globe";
