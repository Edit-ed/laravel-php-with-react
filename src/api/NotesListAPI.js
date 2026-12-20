import { BASE_URL } from "./config";

export async function NotesListAPI(categoryId) {
    const url = categoryId ? `${BASE_URL}?category=${categoryId}` : BASE_URL
    const res = await fetch(url, {
        method: "GET",
        headers: {Accept: "application/json"},
    })
    const data = await res.json()
    if (!res.ok) {
        throw res.status
    }
    return data
}