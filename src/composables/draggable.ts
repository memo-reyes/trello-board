import { storeToRefs } from 'pinia'
import { useBoardStore } from '@/store'
import type { Task } from '@/interfaces/task.interface'

export function useDraggable() {
    const store = useBoardStore()
    const { board } = storeToRefs(store)

    const pickupTask = (e: DragEvent, taskIndex: number, fromColumnIndex: number) => {
        e.dataTransfer!.effectAllowed! = 'move'
        e.dataTransfer!.dropEffect! = 'move'

        e.dataTransfer!.setData('from-task-index', `${taskIndex}`)
        e.dataTransfer!.setData('from-column-index', `${fromColumnIndex}`)
        e.dataTransfer!.setData('type', 'task')
    }

    const pickupColumn = (e: DragEvent, columnIndex: number) => {
        e.dataTransfer!.effectAllowed! = 'move'
        e.dataTransfer!.dropEffect! = 'move'

        e.dataTransfer!.setData('from-column-index', `${columnIndex}`)
        e.dataTransfer!.setData('type', 'column')
    }

    const moveTaskOrColumn = (e: DragEvent, toTasks: Array<Task>, toColumnIndex: number, toTaskIndex?: number) => {
        const type: string = e.dataTransfer!.getData('type')

        if(type === 'task') {
            moveTask(e, toTasks, toTaskIndex !== undefined ? toTaskIndex : toTasks.length)
        } else {
            moveColumn(e, toColumnIndex)
        }
    }

    const moveTask = (e: DragEvent, toTasks: Array<Task>, toTaskIndex: number) => {
        const fromColumnIndex: number = +e.dataTransfer!.getData('from-column-index')
        const fromTasks: Array<Task> = board.value.columns[fromColumnIndex]!.tasks
        const fromTaskIndex: number = +e.dataTransfer!.getData('from-task-index')

        store.moveTask(fromTasks, toTasks, fromTaskIndex, toTaskIndex)
    }

    const moveColumn = (e: DragEvent, toColumnIndex: number) => {
        const fromColumnIndex: number = +e.dataTransfer!.getData('from-column-index')
        store.moveColumn(fromColumnIndex, toColumnIndex)
    }

    return { pickupTask, pickupColumn, moveTaskOrColumn }
}