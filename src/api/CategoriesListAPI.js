import { CATEGORIES_URL } from "./config";

export async function CategoriesListAPI() {
    const res = await fetch(CATEGORIES_URL, {
        method: "GET",
        headers: {Accept: "application/json"},
    })
    const data = await res.json()
    if (!res.ok) {
        throw res.status
    }
    return data
}