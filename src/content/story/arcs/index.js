// src/content/story/arcs/index.js
// Arc SSOT: all arcs live here, and are exported as ARCS. Each arc is a single object
// with its opener and chapters nested inside. The opener is a Tale that sets the arc's
// gate flag, and the chapters are Tales that advance the arc. The arc object also has
// Anthology card data (title, icon, price) for the arc itself, which is what you buy.
import { LANDLORD_ARC } from './landlord';
export const ARCS = [LANDLORD_ARC];
