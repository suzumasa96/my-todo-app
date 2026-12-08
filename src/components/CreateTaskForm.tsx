import { Plus } from "lucide-react";
import { useRef, type FormEvent } from "react";

interface CreateTaskFormProps {
    onSubmit: (title: string) => void;
}

export function CreateTaskForm({ onSubmit }: CreateTaskFormProps) {
    const inputRef = useRef<HTMLInputElement>(null);

    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (!inputRef.current) {
            return;
        }

        // input の値を取得
        const inputValue = inputRef.current.value.trim();
        if (!inputValue) {
            inputRef.current.focus();
            return;
        }

        // タスクを作成
        onSubmit(inputValue);

        // 入力値をリセット
        inputRef.current.value = "";
        inputRef.current.focus();
    };

    return (
        <form className="flex gap-0.5" onSubmit={handleSubmit}>
            <input
                ref={inputRef}
                type="text"
                placeholder="新しいタスクを入力してください"
                className="grow rounded-s border border-gray-300 p-2 bg-white"
            />
            <button
                type="submit"
                className="rounded-e bg-blue-600 p-2 transition-colors hover:bg-blue-800 disabled:cursor-not-allowed disabled:bg-gray-400"
                aria-label="タスクを作成する"
            >
                <Plus className="text-white" />
            </button>
        </form>
    );
}
