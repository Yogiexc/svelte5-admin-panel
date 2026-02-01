/**
 * Global State Manager (The "Store-less" Store)
 * 
 * Mengapa Runes ($state) lebih baik dari Stores?
 * 1. DX (Developer Experience): Tidak perlu `$` prefix untuk membaca value (auto-unwrapping) di dalam .svelte.js file,
 *    dan logic terasa seperti JavaScript biasa.
 * 2. Fine-Grained: Update pada satu property class tidak mentrigger render ulang komponen yang tidak menggunakannya.
 *    Store biasanya mentrigger update pada subscriber meskipun hanya sebagian data yang berubah (kecuali dibuat granular).
 * 3. Memory & Performance: Dependency tracking otomatis. Tidak perlu cleanup subscription manual.
 */

export class AppState {
    // State global untuk layout
    sidebarOpen = $state(true);

    // State global untuk Modal
    isModalOpen = $state(false);

    // Contoh user data global
    currentUser = $state({
        name: 'Admin User',
        role: 'Super Admin'
    });

    constructor() {
        // Initialization logic if needed
    }

    // Actions (methods biasa, tidak perlu reducer)
    toggleSidebar() {
        this.sidebarOpen = !this.sidebarOpen;
    }

    setSidebar(value: boolean) {
        this.sidebarOpen = value;
    }

    // Signal-based interaction: Component A triggers openModal(), Component B (Modal) reacts.
    openModal() {
        this.isModalOpen = true;
    }

    closeModal() {
        this.isModalOpen = false;
    }
}

// Singleton pattern
export const appState = new AppState();
