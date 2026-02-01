<script lang="ts" generics="T">
    import { type Snippet } from "svelte";
    import { ChevronUp, ChevronDown, Search, ArrowUpDown } from "lucide-svelte";
    import { cn } from "$lib/utils";

    // Definition of Props using the new $props rune generic syntax
    // Snippets replace Slots for flexible custom rendering
    interface Column {
        key: string;
        label: string;
        sortable?: boolean;
        class?: string;
    }

    interface Props {
        data: T[];
        columns: Column[];
        // 'cell' snippet receives the row and the column key
        cell?: Snippet<[T, string]>;
    }

    let { data, columns, cell } = $props<Props>();

    // Local state for table UI (sorting, filtering)
    let searchQuery = $state("");
    let sortColumn = $state<string | null>(null);
    let sortDirection = $state<"asc" | "desc">("asc");

    // $derived: Fine-Grained Reactivity.
    // This only re-calculates when dependencies (searchQuery, sortColumn, sortDirection, data) change.
    // Svelte 5 tracks this automatically - no dependency array needed!
    let processedData = $derived.by(() => {
        let result = [...data];

        // Filtering
        if (searchQuery) {
            const q = searchQuery.toLowerCase();
            result = result.filter((row) =>
                Object.values(row as object).some((val) =>
                    String(val).toLowerCase().includes(q),
                ),
            );
        }

        // Sorting
        if (sortColumn) {
            result.sort((a, b) => {
                const valA = (a as any)[sortColumn!];
                const valB = (b as any)[sortColumn!];

                if (valA < valB) return sortDirection === "asc" ? -1 : 1;
                if (valA > valB) return sortDirection === "asc" ? 1 : -1;
                return 0;
            });
        }

        return result;
    });

    function handleSort(key: string) {
        if (sortColumn === key) {
            sortDirection = sortDirection === "asc" ? "desc" : "asc";
        } else {
            sortColumn = key;
            sortDirection = "asc";
        }
    }
</script>

<div class="space-y-4">
    <!-- Search Bar -->
    <div class="relative max-w-sm">
        <div
            class="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-gray-400"
        >
            <Search class="size-4" />
        </div>
        <input
            type="text"
            bind:value={searchQuery}
            placeholder="Search data..."
            class="pl-10 block w-full rounded-md border-0 py-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
        />
    </div>

    <!-- Table -->
    <div
        class="overflow-hidden shadow ring-1 ring-black ring-opacity-5 rounded-lg"
    >
        <table class="min-w-full divide-y divide-gray-300">
            <thead class="bg-gray-50">
                <tr>
                    {#each columns as col}
                        <th
                            scope="col"
                            class={cn(
                                "px-3 py-3.5 text-left text-sm font-semibold text-gray-900",
                                col.sortable &&
                                    "cursor-pointer hover:bg-gray-100 select-none",
                                col.class,
                            )}
                            onclick={() => col.sortable && handleSort(col.key)}
                        >
                            <div class="flex items-center gap-2 group">
                                {col.label}
                                {#if col.sortable}
                                    <div class="flex flex-col text-gray-400">
                                        {#if sortColumn === col.key}
                                            {#if sortDirection === "asc"}
                                                <ChevronUp
                                                    class="size-3 text-indigo-600"
                                                />
                                            {:else}
                                                <ChevronDown
                                                    class="size-3 text-indigo-600"
                                                />
                                            {/if}
                                        {:else}
                                            <ArrowUpDown
                                                class="size-3 opacity-0 group-hover:opacity-50 transition-opacity"
                                            />
                                        {/if}
                                    </div>
                                {/if}
                            </div>
                        </th>
                    {/each}
                </tr>
            </thead>
            <tbody class="divide-y divide-gray-200 bg-white">
                {#each processedData as row (row["id"] || Math.random())}
                    <tr class="hover:bg-gray-50 transition-colors duration-150">
                        {#each columns as col}
                            <td
                                class="whitespace-nowrap px-3 py-4 text-sm text-gray-500"
                            >
                                {#if cell}
                                    {@render cell(row, col.key)}
                                {:else}
                                    {(row as any)[col.key]}
                                {/if}
                            </td>
                        {/each}
                    </tr>
                {/each}

                {#if processedData.length === 0}
                    <tr>
                        <td
                            colspan={columns.length}
                            class="px-3 py-8 text-center text-gray-500 text-sm"
                        >
                            No data found for "{searchQuery}"
                        </td>
                    </tr>
                {/if}
            </tbody>
        </table>
    </div>
    <div class="text-xs text-gray-400 mt-2">
        Showing {processedData.length} records. (Fine-grained updates: only altered
        rows re-render)
    </div>
</div>
