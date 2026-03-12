import { useBoardStore } from '@/store'
import type { Task } from '@/interfaces/task.interface'

export function useBoard() {
    const store = useBoardStore()

    const createTask = (e: Event, tasks: Array<Task>) => {
        const inputElement = e.target as HTMLInputElement
        const value = inputElement.value
        store.createTask(tasks, value)
        inputElement.value = ''
    }

    return { createTask }
}