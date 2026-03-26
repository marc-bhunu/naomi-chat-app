import { ErrorResponseType } from "@/types";
export function mapApiErrorsToFormErrors(apiError: ErrorResponseType): Record<string, string> {
    if (!apiError?.errors) return {};
    return apiError.errors.reduce((acc, curr) => {
        acc[curr.field] = curr.message;
        return acc;
    }, {} as Record<string, string>);
}
