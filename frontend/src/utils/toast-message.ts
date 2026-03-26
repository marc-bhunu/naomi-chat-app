import { addToast } from "@heroui/react";

type ToastType = {
    heading: string;
    description: string;
    variant: "default" | "foreground" | "primary" | "secondary" | "success" | "warning" | "danger" | undefined
}
export function toastMessage({ heading, description, variant }: ToastType) {
    return addToast(
        {
            title: heading,
            description: description,
            color: variant
        }
    )
}