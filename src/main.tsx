import React from "react";
import ReactDOM from "react-dom/client";
import { RouterProvider } from "react-router-dom";
import { router } from "./routes/routes";

const rootElement = document.getElementById("root");

// Verificação de segurança que o Biome exige
if (!rootElement) {
	throw new Error(
		"Falha ao encontrar o elemento root. Verifique seu index.html",
	);
}

// Agora o TypeScript sabe que rootElement NÃO é nulo
const root = ReactDOM.createRoot(rootElement);

root.render(
	<React.StrictMode>
		<RouterProvider router={router} />
	</React.StrictMode>,
);
