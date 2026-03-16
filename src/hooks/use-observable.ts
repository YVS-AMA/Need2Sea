import { useState, useEffect } from 'react';
import { Observable } from 'rxjs';

export function useObservable<T>(observable: Observable<T>): T | null {
    const [value, setValue] = useState<T | null>(null);

    useEffect(() => {
        const subscription = observable.subscribe((nextValue) => {
            setValue(nextValue);
        });
        return () => subscription.unsubscribe();
    }, [observable]);

    return value;
}