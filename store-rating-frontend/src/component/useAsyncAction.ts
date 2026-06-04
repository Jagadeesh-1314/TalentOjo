import { useState } from "react";

export function useAsyncAction() {
    const [loading, setLoading] = useState(false);

    const run = async (_id: number, action: () => Promise<void>) => {
        if (loading) return;

        setLoading(true);
        try {
            await action();
        } finally {
            setLoading(false);
        }
    };

    return { loading, run };
}