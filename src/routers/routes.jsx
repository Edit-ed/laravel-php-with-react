import { createBrowserRouter } from "react-router";
import App from "../App";
import Notes from "../pages/Notes";
import Categories from "../pages/Categories";

const routes = createBrowserRouter([
    {
        element: <App />,
        children: [
            {path: "/", index: true, element: <Notes />},
            {path: "notes/:id/", element:<Notes />},
            {path: "/categories/", element: <Categories />}
        ]
    }
])

export default routes