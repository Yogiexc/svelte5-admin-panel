<script lang="ts">
    import { appState } from "$lib/state.svelte"; // Global state import
    import { X } from "lucide-svelte";

    // No props! State is driven by the global signal.
</script>

{#if appState.isModalOpen}
    <div class="fixed inset-0 z-50 flex items-center justify-center p-4">
        <!-- Backdrop -->
        <div
            class="absolute inset-0 bg-gray-900/40 backdrop-blur-sm transition-opacity"
            onclick={() => appState.closeModal()}
            onkeydown={(e) => e.key === "Escape" && appState.closeModal()}
            role="button"
            tabindex="0"
        ></div>

        <!-- Content -->
        <div
            class="relative bg-white rounded-2xl shadow-2xl p-6 w-full max-w-md z-10 animate-in fade-in zoom-in-95 slide-in-from-bottom-2 duration-200"
        >
            <div class="flex items-center justify-between mb-4">
                <div class="flex items-center gap-3">
                    <div
                        class="size-10 rounded-full bg-indigo-100 flex items-center justify-center"
                    >
                        <span class="text-xl">✨</span>
                    </div>
                    <h2 class="text-xl font-bold text-gray-900">
                        Signal Modal
                    </h2>
                </div>
                <button
                    onclick={() => appState.closeModal()}
                    class="p-2 hover:bg-gray-100 rounded-full transition-colors"
                >
                    <X class="size-5 text-gray-500" />
                </button>
            </div>

            <p class="text-gray-600 mb-6 leading-relaxed">
                Modal ini dikontrol sepenuhnya oleh <strong
                    >Global State (Runes)</strong
                >. Tidak ada prop-drilling. Component sedalam apapun bisa
                memanggil
                <code class="bg-gray-100 px-1 rounded text-sm font-mono"
                    >appState.openModal()</code
                >.
            </p>

            <div class="flex justify-end gap-3 pt-2">
                <button
                    class="px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50 rounded-lg border border-gray-200 shadow-sm transition-all hover:shadow-md"
                    onclick={() => appState.closeModal()}
                >
                    Tutup
                </button>
                <button
                    class="px-4 py-2 text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-500 rounded-lg shadow-md transition-all hover:shadow-lg hover:-translate-y-0.5"
                    onclick={() => appState.closeModal()}
                >
                    Mengerti
                </button>
            </div>
        </div>
    </div>
{/if}
