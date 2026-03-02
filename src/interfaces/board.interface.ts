import { type Column } from "./column.interface";

export interface Board {
    name: string;
    columns: Array<Column>;
}