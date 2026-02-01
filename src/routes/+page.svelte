<script lang="ts">
    import { appState } from "$lib/state.svelte";
    import { generateData, type Transaction } from "$lib/data";
    import Sidebar from "../components/Sidebar.svelte";
    import DataTable from "../components/DataTable.svelte";
    import Modal from "../components/Modal.svelte";
    import { cn, formatCurrency } from "$lib/utils";
    import { RefreshCw, Wallet, Download, Activity } from "lucide-svelte";

    // ==========================================
    // 1. Data Generation (Reactive Source)
    // ==========================================
    let data = $state(generateData(100));

    const columns = [
        {
            key: "id",
            label: "Transaction ID",
            sortable: true,
            class: "font-mono text-gray-500",
        },
        { key: "user", label: "Customer", sortable: true },
        { key: "date", label: "Date", sortable: true },
        {
            key: "revenue",
            label: "Revenue",
            sortable: true,
            class: "text-right",
        },
        { key: "status", label: "Status" },
        { key: "actions", label: "", class: "w-20" },
    ];

    // ==========================================
    // 2. Fine-Grained Update Logic
    // ==========================================
    function randomizeRow(row: Transaction) {
        // Mutate the specific object.
        // Svelte 5 proxied state will trigger fine-grained update
        // specifically for the DOM nodes displaying this row/cell.
        // The table wrapper won't re-render entirely.
        row.revenue = Math.floor(Math.random() * 9000) + 1000;
        const statuses: any[] = ["Paid", "Pending", "Failed"];
        row.status = statuses[Math.floor(Math.random() * statuses.length)];
    }

    function refreshData() {
        data = generateData(100);
    }
</script>

<svelte:head>
    <title>Svelte 5 Runes Dashboard</title>
</svelte:head>

<div class="min-h-screen bg-gray-50/50 flex font-sans text-gray-900">
    <!-- 3. Store-less Sidebar Integration -->
    <Sidebar />

    <!-- Main Layout -->
    <main
        class={cn(
            "flex-1 transition-all duration-300 ease-[cubic-bezier(0.25,0.1,0.25,1.0)] min-w-0 flex flex-col",
            appState.sidebarOpen ? "ml-72" : "ml-20",
        )}
    >
        <!-- Header -->
        <header
            class="bg-white border-b border-gray-200 sticky top-0 z-20 px-8 py-5 flex items-center justify-between shadow-sm/50 backdrop-blur-xl bg-white/90"
        >
            <div>
                <h1 class="text-2xl font-bold text-gray-900 tracking-tight">
                    Financial Overview
                </h1>
                <p class="text-sm text-gray-500 mt-0.5">
                    Real-time data management with Svelte 5
                </p>
            </div>
            <div class="flex items-center gap-3">
                <button
                    onclick={refreshData}
                    class="flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 active:scale-95 transition-all"
                >
                    <RefreshCw class="size-4" />
                    Refresh Data
                </button>
                <button
                    onclick={() => appState.openModal()}
                    class="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-lg hover:bg-indigo-500 shadow-sm shadow-indigo-200 active:scale-95 transition-all"
                >
                    <Download class="size-4" />
                    Export Report
                </button>
            </div>
        </header>

        <div class="p-8 space-y-8 max-w-7xl mx-auto w-full">
            <!-- Stats -->
            <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div
                    class="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-start justify-between group hover:shadow-md transition-all"
                >
                    <div>
                        <p class="text-sm font-medium text-gray-500">
                            Total Revenue
                        </p>
                        <h3
                            class="text-3xl font-bold text-gray-900 mt-2 tracking-tight"
                        >
                            $84,232.00
                        </h3>
                        <div
                            class="flex items-center gap-1 mt-2 text-emerald-600 text-sm font-medium"
                        >
                            <Activity class="size-4" />
                            <span>+12.5%</span>
                            <span class="text-gray-400 font-normal"
                                >from last month</span
                            >
                        </div>
                    </div>
                    <div
                        class="p-3 bg-indigo-50 rounded-xl text-indigo-600 group-hover:scale-110 transition-transform"
                    >
                        <Wallet class="size-6" />
                    </div>
                </div>
                <div
                    class="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-start justify-between group hover:shadow-md transition-all"
                >
                    <div>
                        <p class="text-sm font-medium text-gray-500">
                            Active Users
                        </p>
                        <h3
                            class="text-3xl font-bold text-gray-900 mt-2 tracking-tight"
                        >
                            1,234
                        </h3>
                        <div
                            class="flex items-center gap-1 mt-2 text-emerald-600 text-sm font-medium"
                        >
                            <span>+5.2%</span>
                            <span class="text-gray-400 font-normal"
                                >new signups</span
                            >
                        </div>
                    </div>
                    <div
                        class="p-3 bg-orange-50 rounded-xl text-orange-600 group-hover:scale-110 transition-transform"
                    >
                        <Activity class="size-6" />
                    </div>
                </div>
            </div>

            <!-- Table Section -->
            <div
                class="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden"
            >
                <div
                    class="px-6 py-5 border-b border-gray-100 bg-gray-50/50 flex items-center justify-between"
                >
                    <h3 class="text-lg font-semibold text-gray-900">
                        Recent Transactions
                    </h3>
                    <div
                        class="text-xs text-gray-500 bg-blue-50 text-blue-700 px-3 py-1 rounded-full border border-blue-100"
                    >
                        ⚡ Powered by Svelte 5 Snippets
                    </div>
                </div>

                <div class="p-6">
                    <DataTable {data} {columns}>
                        {#snippet cell(row, key)}
                            {#if key === "status"}
                                <span
                                    class={cn(
                                        "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium capitalize",
                                        row.status === "Paid" &&
                                            "bg-emerald-100 text-emerald-800",
                                        row.status === "Pending" &&
                                            "bg-amber-100 text-amber-800",
                                        row.status === "Failed" &&
                                            "bg-rose-100 text-rose-800",
                                    )}
                                >
                                    {row.status}
                                </span>
                            {:else if key === "revenue"}
                                <span class="font-medium text-gray-900"
                                    >{formatCurrency(row.revenue)}</span
                                >
                            {:else if key === "actions"}
                                <div class="flex justify-end">
                                    <button
                                        onclick={() => randomizeRow(row)}
                                        class="text-indigo-600 hover:text-indigo-900 text-sm font-medium hover:underline decoration-indigo-200 underline-offset-4"
                                    >
                                        Update
                                    </button>
                                </div>
                            {:else}
                                {row[key as keyof Transaction]}
                            {/if}
                        {/snippet}
                    </DataTable>
                </div>
            </div>
        </div>
    </main>

    <!-- Global Signal Modal -->
    <Modal />
</div>
