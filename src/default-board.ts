import { uuid } from "./utils";
import { type Board } from "./interfaces/board.interface";

const board: Board = {
    name: 'workshop',
    columns: [
        {
            name: 'todo',
            tasks: [
                {
                    description: 'This is a dummy description',
                    name: 'first task',
                    id: uuid(),
                    userAssigned: null
                },
                {
                    description: '',
                    name: 'second task',
                    id: uuid(),
                    userAssigned: null
                },
                {
                    description: '',
                    name: 'and thrid',
                    id: uuid(),
                    userAssigned: null
                }
            ]
        },
        {
            name: 'in-progress',
            tasks: [
                {
                    description: '',
                    name: 'first task',
                    id: uuid(),
                    userAssigned: null
                }
            ]
        },
        {
            name: 'done',
            tasks: [
                {
                    description: '',
                    name: 'first task',
                    id: uuid(),
                    userAssigned: null
                }
            ]
        }
    ]
};

export default board;