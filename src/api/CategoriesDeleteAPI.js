import { CATEGORIES_URL } from "./config";

export async function CategoriesDeleteAPI(id) {
    const res = await fetch(`${CATEGORIES_URL}${id}`, {
        method: "DELETE",
        headers: {Accept: "application/json"}
    })
    if (!res.ok) {
        throw res.status
    }
}