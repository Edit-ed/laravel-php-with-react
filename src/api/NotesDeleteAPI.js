import { BASE_URL } from "./config";

export async function NotesDeleteAPI(id) {
    const res = await fetch(`${BASE_URL}${id}`, {
        method: "DELETE",
        headers: {Accept: "application/json"}
    })
    if (!res.ok) {
        throw res.status
    }
}