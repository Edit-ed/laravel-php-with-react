import { CATEGORIES_URL } from "./config";

export async function CategoriesPatchAPI(id, note) {
    const res = await fetch(`${CATEGORIES_URL}${id}`, {
        method: "PATCH",
        headers: {"Content-Type": "application/json", Accept: "application/json"},
        body: JSON.stringify(note)
    })

    const data = await res.json()
    if (!res.ok) {
        throw res.status
    }
    return data
}