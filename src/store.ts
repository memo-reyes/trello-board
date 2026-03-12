import { ref, type Ref } from 'vue';
import { defineStore } from 'pinia'
import defaultBoard from './default-board'
import { type Board } from './interfaces/board.interface';
import { uuid } from './utils';
import type { Task } from './interfaces/task.interface';
import type { Column } from './interfaces/column.interface';

const initialBoard: Board = localStorage.getItem('board') ? JSON.parse(localStorage.getItem('board')!) : defaultBoard

export const useBoardStore = defineStore('board', () => {
    const board: Ref<Board> = ref(initialBoard)

    const getTask = (id: string) => {
        for (const column of board.value.columns) {
            for (const task of column.tasks) {
                if(task.id === id) {
                    return task
                }
            }
        }
    }

    function createTask(tasks: Array<Task>, name: string)  {
        tasks.push({
            id: uuid(),
            name: name,
            description: '',
            userAssigned: null
        })
    }

    function deleteTask(columnIndex: number, taskIndex: number) {
        const tasks = board.value.columns[columnIndex]!.tasks;
        tasks.splice(taskIndex, 1);
    }

    function updateTask(task: Task, key: 'name' | 'description', value: string) {
        task[key] = value;
    }

    function moveTask(fromTasks: Array<Task>, toTasks: Array<Task>, fromTaskIndex: number, toTaskIndex: number) {
        const taskToMove = fromTasks.splice(fromTaskIndex, 1)[0];
        if(taskToMove) {
            toTasks.splice(toTaskIndex, 0, taskToMove);
        }
    }

    function moveColumn(fromColumnIndex: number, toColumnIndex: number) {
        const columnList = board.value.columns
        const columnToMove: Column = columnList.splice(fromColumnIndex, 1)[0]!
        columnList.splice(toColumnIndex, 0, columnToMove)
    }

    function createColumn(name: string) {
        board.value.columns.push({
            name: name,
            tasks: []
        })
    }

    function deleteColumn(columnIndex: number) {
        const columnList = board.value.columns
        columnList.splice(columnIndex, 1)
    }

    return { board, getTask, createTask, updateTask, moveTask, deleteTask, moveColumn, createColumn, deleteColumn }
})

