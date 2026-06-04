import Swal from "sweetalert2";

const baseConfig = {
    confirmButtonColor: "#4f46e5", // modern indigo
    cancelButtonColor: "#6b7280",
    buttonsStyling: true,
    customClass: {
        popup: "rounded-2xl",
        title: "text-lg sm:text-xl font-semibold",
        htmlContainer: "text-sm sm:text-base text-gray-600",
        confirmButton:
            "px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-medium",
        cancelButton:
            "px-4 py-2 rounded-lg bg-gray-500 hover:bg-gray-600 text-white font-medium",
    },
};

export const showAlert = (
    type: "success" | "error" | "warning" | "info",
    title: string,
    text?: string
) => {
    return Swal.fire({
        ...baseConfig,
        icon: type,
        title,
        text,
        width: "min(92%, 420px)", // responsive width
    });
};

export const showToast = (
    type: "success" | "error" | "warning" | "info",
    title: string
) => {
    return Swal.fire({
        icon: type,
        title,
        toast: true,
        position: window.innerWidth < 640 ? "top" : "top-end",
        showConfirmButton: false,
        timer: 2500,
        timerProgressBar: true,
        width: "auto",
        customClass: {
            popup:
                "rounded-xl shadow-lg text-sm sm:text-base",
        },
    });
};

export const showConfirm = async (title: string, text: string) => {
    return Swal.fire({
        ...baseConfig,
        title,
        text,
        icon: "warning",
        showCancelButton: true,
        confirmButtonText: "Yes, continue",
        cancelButtonText: "Cancel",
        width: "min(92%, 420px)",
        reverseButtons: true,
    });
};