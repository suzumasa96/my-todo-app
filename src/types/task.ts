export type TaskStatus = "notStarted" | "inProgress" | "completed" | "trashed";

export interface Task {
    id: number;
    title: string;
    status: TaskStatus;
}
