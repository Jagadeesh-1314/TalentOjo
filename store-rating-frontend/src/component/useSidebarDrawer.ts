import { useState } from "react";

export function useSidebarDrawer() {
    const [open, setOpen] = useState(false);

    const openDrawer = () => setOpen(true);
    const closeDrawer = () => setOpen(false);
    const toggleDrawer = () => setOpen((prev) => !prev);

    return {
        open,
        setOpen,
        openDrawer,
        closeDrawer,
        toggleDrawer,
    };
}