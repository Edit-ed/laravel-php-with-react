import { createBrowserRouter } from "react-router";
import App from "../App";
import Notes from "../pages/Notes";
import NotesItem from "../components/NotesItem";

const routes = createBrowserRouter([
    {
        element: <App />,
        children: [
            {path: "/", index: true, element: <Notes />},
            {path: "notes/:id/", element:<NotesItem />}
        ]
    }
])

export default routes