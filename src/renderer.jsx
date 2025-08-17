import { createRoot } from 'react-dom/client';
import Hello from './components/Hello';
import {createBrowserRouter, Outlet, RouterProvider, useNavigate} from 'react-router-dom'
const App = () =>{
    const navigate = useNavigate()
    return (
        <>
        <button type="button" onClick={()=> navigate('/hello')}> click to hello</button>
       <main>
        <Outlet/>
       </main>
        </>
    )
};

const router = createBrowserRouter([
    {
        path: "/",
        element: <App/>,
        children: [
            {
                path: '/hello',
                element: <Hello/>
            }
        ]
    }
])


const container = document.getElementById("root");
const root = createRoot(container);
root.render(<RouterProvider router={router}/>);
