import { createBrowserRouter } from "react-router";
import App from "../App";
import Notes from "../pages/Notes";

const routes = createBrowserRouter([
    {
        element: <App />,
        children: [
            {path: "/", index: true, element: <Notes />},
            {path: "notes/:id/", element:<Notes />}
        ]
    }
])

export default routes