import { v4 as uuid } from 'uuid';
import { readJson } from '../utils/storage.js';

export const TIER_DISPLAY_ORDER = [
  'Private Suites',
  'Penthouse Collection',
  'Deluxe Residences',
  '3 Bedroom Residences',
  '2 Bedroom Residences',
  'Standard Residences',
];

const DEFAULT_ADDONS = [
  'Daily housekeeping',
  'High-speed Wi-Fi',
];

let apartmentCache = null;

function slugify(value) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)+/g, '');
}

function computeTier(raw) {
  if (raw.tier) {
    return raw.tier;
  }
  const name = raw.name.toLowerCase();
  if (name.includes('penthouse')) {
    return 'Penthouse Collection';
  }
  if (name.includes('suite')) {
    return 'Private Suites';
  }
  if (name.includes('deluxe')) {
    return 'Deluxe Residences';
  }
  return raw.category ?? 'Residences';
}

function addonPreset(tier) {
  const normalized = tier.toLowerCase();
  if (tier === 'Private Suites') {
    return [
      'Dedicated experience curator',
      'Private in-suite breakfast',
      'Evening turn-down with signature amenities',
    ];
  }
  if (normalized.includes('penthouse')) {
    return [
      'Rooftop jacuzzi & cabana',
      'Complimentary sunset cocktail hour',
      'VIP airport transfer',
    ];
  }
  if (normalized.includes('deluxe')) {
    return [
      'Late check-out upon availability',
      'Welcome fruit platter & sparkling refreshment',
    ];
  }
  return DEFAULT_ADDONS;
}

function computePrivateFee(tier, price, rawFee) {
  if (typeof rawFee === 'number') {
    return rawFee;
  }
  const normalized = tier.toLowerCase();
  if (tier === 'Private Suites') {
    return Math.max(2000, Math.round(price * 0.18));
  }
  if (normalized.includes('penthouse')) {
    return Math.max(2500, Math.round(price * 0.15));
  }
  if (normalized.includes('deluxe')) {
    return Math.max(1500, Math.round(price * 0.1));
  }
  return 0;
}

function processInventory(items) {
  return items.map((raw) => {
    const tier = computeTier(raw);
    const basePrice = raw.price;
    const privateFee = computePrivateFee(tier, basePrice, raw.private_fee);
    const addons = raw.addons ?? addonPreset(tier);
    const finalPrice = basePrice + privateFee;
    const upsellCopy = raw.upsell_copy
      ?? (privateFee && tier === 'Private Suites'
        ? 'Private suite premium applied nightly for bespoke services.'
        : privateFee
          ? 'Premium hospitality enhancements included.'
          : '');
    return {
      id: raw.id ?? slugify(raw.name),
      ...raw,
      tier,
      is_private: tier === 'Private Suites',
      private_fee: privateFee,
      base_price: basePrice,
      final_price: finalPrice,
      addons,
      upsell_copy: upsellCopy,
    };
  });
}

async function loadInventory() {
  if (!apartmentCache) {
    const items = await readJson('apartments.json', []);
    apartmentCache = processInventory(items).map((item) => ({
      ...item,
      sku: item.sku ?? uuid(),
    }));
  }
  return apartmentCache;
}

export async function listAllApartments() {
  return loadInventory();
}

export async function listGroupedApartments() {
  const apartments = await loadInventory();
  const groupedMap = new Map();
  TIER_DISPLAY_ORDER.forEach((tier) => groupedMap.set(tier, []));

  apartments.forEach((apartment) => {
    const tier = apartment.tier ?? 'Residences';
    if (!groupedMap.has(tier)) {
      groupedMap.set(tier, []);
    }
    groupedMap.get(tier).push(apartment);
  });

  return Array.from(groupedMap.entries())
    .filter(([, items]) => items.length > 0)
    .map(([tier, items]) => ({ tier, items }));
}

export async function findApartmentById(idOrSlug) {
  const apartments = await loadInventory();
  return apartments.find((item) => item.id === idOrSlug || item.sku === idOrSlug) ?? null;
}
