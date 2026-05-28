import { useMemo, useState } from "react";
import { Item } from "../src/types/item";

export type Priority = "baja" | "media" | "alta";

export function useItemForm(initial?: Partial<Item>) {
    const [title, setTitle] = useState(initial?.title || "");
    const [description, setDescription] = useState(initial?.description || "");
    const [priority, setPriority] = useState<Priority>(initial?.priority || "media");
    const [errors, setErrors] = useState<{ title?: string; description?: string }>({});
    const [submitted, setSubmitted] = useState(false);
    const [submitting, setSubmitting] = useState(false);

    //   Validaciones derivadas
    const titleError =
        title.trim().length === 0 && title.trim().length < 3
            ? "El título es obligatorio y debe tener al menos 3 caracteres."
            : "";

    const descriptionError =
        description.trim().length === 0 && description.trim().length < 8
            ? "La descripción es obligatoria y debe tener al menos 8 caracteres."
            : "";

    const isValid = useMemo(() => !titleError && !descriptionError, [titleError, descriptionError]);
    // Reset
    const reset = () => {
        setTitle("");
        setDescription("");
        setPriority("media");
        setSubmitting(false);
    };
    return {
        title,
        description,
        priority,
        submitted,
        submitting,
        setTitle,
        setDescription,
        setPriority,
        setSubmitted,
        setSubmitting,
    }
};