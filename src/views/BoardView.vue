<template>
    <div class="board">
        <div class="w-full max-w-full overflow-x-scroll pb-10 px-1">
            <div class="flex flex-row items-start">
                <template v-for="(column, columnIndex) in board.columns">
                    <BoardColumn :column="column" :column-index="columnIndex" />
                </template>

                <div class="column flex">
                    <input class="p-2 mr-2 grow" type="text" placeholder="New column name" v-model="newColumnName" @keyup.enter="createColumn">
                </div>
            </div>
        </div>

        <div v-if="isTaskOpen" class="task-bg" @click.self="router.back()">
            <RouterView />
        </div>
    </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { storeToRefs } from 'pinia'
import { useBoardStore } from '@/store'
import { useRoute, useRouter } from 'vue-router'
import BoardColumn from '@/components/BoardColumn.vue'

const newColumnName = ref('')
const store = useBoardStore()
const route = useRoute()
const router = useRouter()

const isTaskOpen = computed(() => {
    return route.name === 'task'
})

const { board } = storeToRefs(store)

function createColumn() {
    store.createColumn(newColumnName.value)
    newColumnName.value = ''
}

</script>

<style scoped>
@reference "tailwindcss";

.board {
    @apply p-4 bg-indigo-800 h-full;
}

.column {
    @apply bg-gray-300 p-2 mr-4 text-left shadow rounded;
    min-width: 350px;
}

.task-bg {
    @apply absolute top-0 bottom-0 left-0 right-0;
    background: rgba(0,0,0,0.5);
}
</style>