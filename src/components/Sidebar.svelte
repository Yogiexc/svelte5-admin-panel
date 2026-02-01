<script lang="ts">
    import { appState } from "$lib/state.svelte";
    import {
        LayoutDashboard,
        Users,
        FileText,
        Settings,
        Menu,
        X,
        Rocket,
        Database,
    } from "lucide-svelte";
    import { cn } from "$lib/utils";
</script>

<aside
    class={cn(
        "fixed inset-y-0 left-0 z-30 bg-white border-r border-gray-200 transition-all duration-300 ease-[cubic-bezier(0.25,0.1,0.25,1.0)] flex flex-col shadow-sm",
        appState.sidebarOpen ? "w-72" : "w-20",
    )}
>
    <!-- Header -->
    <div
        class="h-16 flex items-center justify-between px-4 border-b border-gray-100/50"
    >
        {#if appState.sidebarOpen}
            <div class="flex items-center gap-2 overflow-hidden">
                <div
                    class="size-8 bg-indigo-600 rounded-lg flex items-center justify-center shrink-0"
                >
                    <span class="text-white font-bold text-lg">S5</span>
                </div>
                <span
                    class="text-xl font-bold text-gray-900 truncate tracking-tight"
                >
                    Svelte<span class="text-indigo-600">Runes</span>
                </span>
            </div>
        {/if}
        <button
            onclick={() => appState.toggleSidebar()}
            class={cn(
                "p-2 hover:bg-gray-100 rounded-lg text-gray-500 transition-colors",
                !appState.sidebarOpen && "mx-auto",
            )}
            title="Toggle Sidebar"
        >
            {#if appState.sidebarOpen}
                <X class="size-5" />
            {:else}
                <Menu class="size-5" />
            {/if}
        </button>
    </div>

    <!-- Nav Items -->
    <div class="flex-1 overflow-y-auto py-6 px-3">
        <nav class="space-y-1">
            {#each [{ icon: LayoutDashboard, label: "Dashboard", active: true }, { icon: Database, label: "Data Management" }, { icon: Users, label: "Team Members" }, { icon: Rocket, label: "Integrations" }, { icon: Settings, label: "Settings" }] as item}
                <a
                    href="#"
                    class={cn(
                        "flex items-center gap-3 px-3 py-3 rounded-xl transition-all duration-200 group relative overflow-hidden",
                        item.active
                            ? "bg-indigo-50 text-indigo-700 font-medium"
                            : "text-gray-600 hover:bg-gray-50 hover:text-gray-900",
                    )}
                >
                    <item.icon
                        class={cn(
                            "size-5 shrink-0 transition-transform group-hover:scale-110",
                            !appState.sidebarOpen && "mx-auto",
                            item.active && "text-indigo-600",
                        )}
                    />
                    {#if appState.sidebarOpen}
                        <span class="animate-in fade-in duration-200"
                            >{item.label}</span
                        >
                    {/if}

                    {#if item.active}
                        <div
                            class="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-indigo-600 rounded-r-full"
                        ></div>
                    {/if}
                </a>
            {/each}
        </nav>
    </div>

    <!-- User Profile Footer -->
    <div class="p-4 border-t border-gray-100">
        <div
            class={cn(
                "rounded-xl transition-all duration-200 flex items-center gap-3",
                appState.sidebarOpen ? "bg-gray-50 p-3" : "justify-center",
            )}
        >
            <div
                class="size-10 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center text-white font-bold shrink-0 shadow-md"
            >
                {appState.currentUser.name.charAt(0)}
            </div>

            {#if appState.sidebarOpen}
                <div class="overflow-hidden">
                    <p class="text-sm font-semibold text-gray-900 truncate">
                        {appState.currentUser.name}
                    </p>
                    <p class="text-xs text-gray-500 truncate">
                        {appState.currentUser.role}
                    </p>
                </div>
            {/if}
        </div>
    </div>
</aside>
