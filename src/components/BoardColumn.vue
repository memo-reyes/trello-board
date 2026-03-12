<template>
    <div :key="columnIndex" class="column" draggable="true" @dragstart.self="pickupColumn($event, columnIndex)" @drop.stop="moveTaskOrColumn($event, column.tasks, columnIndex)" @dragover.prevent @dragenter.prevent>
        <div class="flex items-center justify-between mb-2 font-bold">
            <span>{{ column.name }}</span>
            <TrashIcon @click.prevent="deleteColumn(columnIndex)" class="cursor-pointer" />
        </div>
        <div class="list-reset">
            <template v-for="(task, taskIndex) in column.tasks">
                <ColumnTask :task="task" :column="column" :task-index="taskIndex" :column-index="columnIndex" />
            </template>
            <input type="text" class="block p-2 w-full bg-transparent" placeholder="+ enter new task" @keyup.enter="createTask($event, column.tasks)">
        </div>
    </div>
</template>

<script setup lang="ts">
import { useBoardStore } from '@/store'
import { useBoard } from '@/composables/board'
import ColumnTask from '@/components/ColumnTask.vue'
import { useDraggable } from '@/composables/draggable'
import TrashIcon from '@/components/icons/TrashIcon.vue'
import { type Column } from '@/interfaces/column.interface'

interface Props {
    column: Column;
    columnIndex: number;
}

const store = useBoardStore();
const { column, columnIndex } = defineProps<Props>()
const { createTask } = useBoard()
const { pickupColumn, moveTaskOrColumn } = useDraggable()

function deleteColumn(columnIndex: number) {
    store.deleteColumn(columnIndex)
}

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
</style>