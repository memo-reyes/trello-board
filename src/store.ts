import { ref, type Ref } from 'vue';
import { defineStore } from 'pinia'
import defaultBoard from './default-board'
import { type Board } from './interfaces/board.interface';

const initialBoard: Board = localStorage.getItem('board') ? JSON.parse(localStorage.getItem('board')!) : defaultBoard

export const useBoardStore = defineStore('board', () => {
    const board: Ref<Board> = ref(initialBoard);
    const getTask = (id: string) => {
        for (const column of board.value.columns) {
            for (const task of column.tasks) {
                if(task.id === id) {
                    return task
                }
            }
        }
    }

    return { board, getTask };
});

