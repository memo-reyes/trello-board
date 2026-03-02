import { type Task } from "./task.interface";

export interface Column {
    name: string;
    tasks: Array<Task>
}