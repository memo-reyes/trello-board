<template>
    <div class="board">
        <div class="flex flex-row items-start">
            <div v-for="column in board.columns" :key="column.name" class="column">
                <div class="flex items-center mb-2 font-bold">{{ column.name }}</div>
                <div class="list-reset">
                    <div class="task" v-for="task in column.tasks" :key="task.id">
                        <span class="w-full flex-no-shrink font-bold">{{ task.name }}</span>
                        <p v-if="task.description" class="w-full flex-no-shrink text-sm mb-0">{{ task.description }}</p>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { storeToRefs } from 'pinia'
import { useBoardStore } from '@/store'

const store = useBoardStore()

const { board } = storeToRefs(store)

</script>

<style scoped>
@reference "tailwindcss";

.task {
    @apply flex items-center flex-wrap shadow mb-2 py-2 px-2 rounded bg-white no-underline;
}

.column {
    @apply bg-gray-300 p-2 mr-4 text-left shadow rounded;
    min-width: 350px;
}

.board {
    @apply p-4 bg-indigo-800 h-full overflow-auto;
}

.task-bg {
    @apply absolute;
    background: rgba(0,0,0,0.5);
}
</style>