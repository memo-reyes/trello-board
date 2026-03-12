<template>
    <div class="board">
        <div class="w-full max-w-full overflow-x-scroll pb-10 px-1">
            <div class="flex flex-row items-start">
                <div v-for="(column, columnIndex) in board.columns" :key="column.name" class="column" draggable="true" @dragstart.self="pickupColumn($event, columnIndex)" @drop.stop="moveTaskOrColumn($event, column.tasks, columnIndex)" @dragover.prevent @dragenter.prevent>
                    <div class="flex items-center mb-2 font-bold">{{ column.name }}</div>
                    <div class="list-reset">
                        <div class="task" v-for="(task, taskIndex) in column.tasks" :key="task.id" draggable="true" @dragstart.self="pickupTask($event, taskIndex, columnIndex)" @drop.stop="moveTaskOrColumn($event, column.tasks, columnIndex, taskIndex)" @dragover.prevent @dragenter.prevent>
                            <span class="w-full flex-no-shrink font-bold">
                                <router-link :to="{name: 'task', params: {id: task.id}}">{{ task.name }}</router-link>
                            </span>
                            <p v-if="task.description" class="w-full flex-no-shrink text-sm mb-0">{{ task.description }}</p>
                        </div>
                        <input type="text" class="block p-2 w-full bg-transparent" placeholder="+ enter new task" @keyup.enter="createTask($event, column.tasks)">
                    </div>
                </div>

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
import type { Task } from '@/interfaces/task.interface'

const newColumnName = ref('')
const store = useBoardStore()
const route = useRoute()
const router = useRouter()

const isTaskOpen = computed(() => {
    return route.name === 'task'
})

const { board } = storeToRefs(store)
8
function createTask(e: Event, tasks: Array<Task>) {
    const inputElement = e.target as HTMLInputElement
    const value = inputElement.value
    store.createTask(tasks, value)
    inputElement.value = ''
}

function pickupTask(e: DragEvent, taskIndex: number, fromColumnIndex: number) {
    console.log('Pick Up Task');
    e.dataTransfer!.effectAllowed! = 'move'
    e.dataTransfer!.dropEffect! = 'move'

    e.dataTransfer!.setData('from-task-index', `${taskIndex}`)
    e.dataTransfer!.setData('from-column-index', `${fromColumnIndex}`)
    e.dataTransfer!.setData('type', 'task')
}

function moveTaskOrColumn(e: DragEvent, toTasks: Array<Task>, toColumnIndex: number, toTaskIndex?: number) {
    console.log('Move Task or Column');
    const type: string = e.dataTransfer!.getData('type')

    if(type === 'task') {
        moveTask(e, toTasks, toTaskIndex ? toTaskIndex : toTasks.length)
    } else {
        moveColumn(e, toColumnIndex)
    }
}

function moveTask(e: DragEvent, toTasks: Array<Task>, toTaskIndex: number) {
    console.log('Move Task', toTaskIndex);
    const fromColumnIndex: number = +e.dataTransfer!.getData('from-column-index')
    const fromTasks: Array<Task> = board.value.columns[fromColumnIndex]!.tasks
    const fromTaskIndex: number = +e.dataTransfer!.getData('from-task-index')
    
    store.moveTask(fromTasks, toTasks, fromTaskIndex, toTaskIndex)
}

function moveColumn(e: DragEvent, toColumnIndex: number) {
    const fromColumnIndex: number = +e.dataTransfer!.getData('from-column-index')
    store.moveColumn(fromColumnIndex, toColumnIndex)
}

function pickupColumn(e: DragEvent, columnIndex: number) {
    console.log('Pick Up Column');
    e.dataTransfer!.effectAllowed! = 'move'
    e.dataTransfer!.dropEffect! = 'move'

    e.dataTransfer!.setData('from-column-index', `${columnIndex}`)
    e.dataTransfer!.setData('type', 'column')
}

function createColumn() {
    store.createColumn(newColumnName.value)
    newColumnName.value = ''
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

.board {
    @apply p-4 bg-indigo-800 h-full;
}

.task-bg {
    @apply absolute top-0 bottom-0 left-0 right-0;
    background: rgba(0,0,0,0.5);
}
</style>