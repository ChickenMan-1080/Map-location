import { useEffect } from "react";


export default function useLocalStorage(key, initialValue) {
    const [value, setValue] = useSate(() => {
        const storageValue = localStorage.getItem(key);
        return storageValue ? JSON.parse(storageValue) : initialValue;
    });
    useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));

    }, [key, value]);

    return [value, setValue];
}