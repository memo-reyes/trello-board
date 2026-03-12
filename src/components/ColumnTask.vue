<template>
    <div :key="taskIndex" class="task" draggable="true" @dragstart.self="pickupTask($event, taskIndex, columnIndex)" @drop.stop="moveTaskOrColumn($event, column.tasks, columnIndex, taskIndex)" @dragover.prevent @dragenter.prevent>
        <div class="flex w-full items-center justify-between">
            <span class="font-bold">
                <router-link :to="{name: 'task', params: {id: task.id}}">{{ task.name }}</router-link>
            </span>
            <CloseIcon @click.prevent="deleteTask(columnIndex, taskIndex)" class="cursor-pointer" />
        </div>
        <p v-if="task.description" class="w-full flex-no-shrink text-sm mb-0">{{ task.description }}</p>
    </div>
</template>

<script setup lang="ts">
import { useBoardStore } from '@/store'
import { useDraggable } from '@/composables/draggable'
import type { Task } from '@/interfaces/task.interface'
import CloseIcon from '@/components/icons/CloseIcon.vue'
import type { Column } from '@/interfaces/column.interface'

interface Props {
    task: Task;
    column: Column;
    taskIndex: number;
    columnIndex: number;
}

const store = useBoardStore();
const props = defineProps<Props>()
const { pickupTask, moveTaskOrColumn } = useDraggable()

function deleteTask(columnIndex: number, taskIndex: number) {
    store.deleteTask(columnIndex, taskIndex)
}
</script>

<style scoped>
@reference "tailwindcss";

.task {
    @apply flex items-center flex-wrap shadow mb-2 py-2 px-2 rounded bg-white no-underline;
}
</style>