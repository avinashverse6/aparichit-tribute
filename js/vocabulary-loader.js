/**
 * vocabulary-loader.js
 * Lazy, on-demand JSON vocabulary loader with in-memory caching.
 * Avoids loading dictionaries during initial homepage paint.
 */

const DOMAIN_FILES = {
  hindi: './data/hindi/core.json',
  slang: './data/slang/hindi-slang.json',
  hinglish: './data/hinglish/core.json',
  english: './data/english/core.json',
  idioms: './data/idioms/multilingual-idioms.json',
  legal: './data/legal/legal-terms.json',
  mythology: './data/mythology/garuda-puranam.json',
  regional: './data/regional/regional-colloquial.json',
  roles: './data/social/roles.json'
};

class VocabularyLoader {
  constructor() {
    this.cache = new Map();
    this.inFlight = new Map();
    this.inventory = null;
  }

  async loadDomain(domain) {
    if (this.cache.has(domain)) return this.cache.get(domain);
    if (this.inFlight.has(domain)) return this.inFlight.get(domain);

    const url = DOMAIN_FILES[domain];
    if (!url) return null;

    const promise = fetch(url)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status} loading ${url}`);
        return res.json();
      })
      .then((data) => {
        this.cache.set(domain, data);
        this.inFlight.delete(domain);
        return data;
      })
      .catch((err) => {
        this.inFlight.delete(domain);
        console.warn(`[VocabularyLoader] Failed to load ${domain}:`, err);
        return null;
      });

    this.inFlight.set(domain, promise);
    return promise;
  }

  /**
   * Load only the relevant language/domain bundles based on detected script,
   * while always including shared idioms, legal, regional, and roles.
   */
  async loadForInput(detectedLang) {
    const needed = new Set(['roles', 'idioms', 'legal', 'regional']);
    if (detectedLang === 'hi') {
      needed.add('hindi');
      needed.add('slang');
      needed.add('mythology');
    } else if (detectedLang === 'hinglish') {
      needed.add('hinglish');
      needed.add('english');
      needed.add('slang');
    } else if (detectedLang === 'en') {
      needed.add('english');
      needed.add('hinglish');
    } else {
      // Mixed script: load all core packs
      Object.keys(DOMAIN_FILES).forEach((d) => needed.add(d));
    }

    const results = await Promise.all([...needed].map((d) => this.loadDomain(d)));
    const entries = [];
    let roles = [];

    for (const pack of results) {
      if (!pack) continue;
      if (Array.isArray(pack.entries)) {
        entries.push(...pack.entries);
      }
      if (Array.isArray(pack.roles)) {
        roles = pack.roles;
      }
    }

    return { entries, roles, loadedCount: this.getLoadedFormCount() };
  }

  getLoadedFormCount() {
    let total = 0;
    for (const pack of this.cache.values()) {
      if (pack && typeof pack.totalForms === 'number') total += pack.totalForms;
      if (pack && typeof pack.totalTriggers === 'number') total += pack.totalTriggers;
    }
    return total;
  }

  async getInventory() {
    if (this.inventory) return this.inventory;
    try {
      const res = await fetch('./data/inventory.json');
      if (res.ok) {
        this.inventory = await res.json();
        return this.inventory;
      }
    } catch {
      // Ignore
    }
    return null;
  }
}

export const vocabularyLoader = new VocabularyLoader();
