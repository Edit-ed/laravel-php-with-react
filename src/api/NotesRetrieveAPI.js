import { BASE_URL } from "./config";

export async function NotesRetrieveAPI(id) {
    const res = await fetch(`${BASE_URL}${id}`, {
        method: "GET",
        headers: {Accept: "application/json"},
    })
    const data = await res.json()
    if (!res.ok) {
        throw res.status
    }
    return data
}