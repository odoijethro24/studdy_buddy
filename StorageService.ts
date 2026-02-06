
/**
 * LEARNING NOTE: Storage Service Abstraction
 * In the final Android app:
 * 1. This service will wrap '@react-native-async-storage/async-storage'.
 * 2. It ensures all data remains strictly local to the device sandbox.
 * 3. Future-proofing: By using this abstraction, we can easily swap AsyncStorage
 *    for a high-performance database like SQLite or Realm without changing UI code.
 */

export const StorageService = {
  async save(key: string, data: any) {
    try {
      const jsonValue = JSON.stringify(data);
      localStorage.setItem(key, jsonValue); // Web proxy
      console.debug(`[Storage] Saved ${key}`);
    } catch (e) {
      console.error(`[Storage] Error saving ${key}`, e);
    }
  },

  async load(key: string) {
    try {
      const jsonValue = localStorage.getItem(key);
      return jsonValue != null ? JSON.parse(jsonValue) : null;
    } catch (e) {
      console.error(`[Storage] Error loading ${key}`, e);
      return null;
    }
  },

  async exportData() {
    // Generate a local JSON for backup purposes
    const keys = Object.keys(localStorage);
    const data: Record<string, any> = {};
    keys.forEach(k => {
        data[k] = localStorage.getItem(k);
    });
    return JSON.stringify(data);
  }
};
