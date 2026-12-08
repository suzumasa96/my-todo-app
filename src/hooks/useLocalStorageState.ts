import { useState } from "react";

type SetStateAction<T> = T | ((prevState: T) => T);

export function useLocalStorageState<T>(
    key: string,
    initialValue: T | (() => T),
): [T, (value: SetStateAction<T>) => void] {
    const [state, setState] = useState<T>(() => {
        // ローカルストレージから初期値を取得
        try {
            const storedValue = localStorage.getItem(key);
            return storedValue !== null
                ? (JSON.parse(storedValue) as T)
                : resolveInitialValue(initialValue);
        } catch {
            return resolveInitialValue(initialValue);
        }
    });

    const setLocalStorageState = (value: SetStateAction<T>) => {
        setState((prevState) => {
            // 新しい状態を計算
            const newState = isUpdaterFunction(value) ? value(prevState) : value;

            // ローカルストレージに新しい状態を保存
            try {
                localStorage.setItem(key, JSON.stringify(newState));
            } catch {
                // ストレージ容量超過や書き込み不可環境でも状態更新自体は継続
            }

            // 新しい状態を返して状態を更新
            return newState;
        });
    };

    return [state, setLocalStorageState];
}

function resolveInitialValue<T>(initialValue: T | (() => T)): T {
    return isUpdaterFunction(initialValue) ? initialValue() : initialValue;
}

function isUpdaterFunction<T>(value: T | ((prevState: T) => T)): value is (prevState: T) => T {
    return typeof value === "function";
}
