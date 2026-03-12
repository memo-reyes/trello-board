import { uuid } from "./utils";
import { type Board } from "./interfaces/board.interface";

const board: Board = {
    name: 'workshop',
    columns: [
        {
            name: 'todo',
            tasks: [
                {
                    id: uuid(),
                    name: 'First Task',
                    description: 'This is the first task, start adding your own...',
                    userAssigned: null
                }
            ]
        }
    ]
};

export default board;