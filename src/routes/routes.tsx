import { createBrowserRouter } from "react-router-dom";
import { App } from "@/App";
import { Home } from "@/pages/home";

export const router = createBrowserRouter([
	{
		path: "/",
		element: <App />, // O App "abraça" as outras rotas
		children: [
			{
				path: "/",
				element: <Home />, // Quando o usuário entrar em "/", o Outlet vira a Home
			},
		],
	},
]);
