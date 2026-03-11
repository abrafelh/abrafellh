import { createBrowserRouter } from "react-router";
import { Layout } from "./components/Layout";
import { Home } from "./pages/Home";
import { Model5020 } from "./pages/Model5020";
import Product5020HD from "./pages/Product5020HD";
import { Product5020Res } from "./pages/Product5020Res";
import { BulletOptions } from "./components/BulletOptions";
import { About } from "./pages/About";
import { Contact } from "./pages/Contact";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Home },
      { path: "producto/5020", Component: Model5020 },
      { path: "producto/5020hd", Component: Product5020HD },
      { path: "producto/5020res", Component: Product5020Res },
      { path: "bullet-options", Component: BulletOptions },
      { path: "acerca-de-nosotros", Component: About },
      { path: "contacto", Component: Contact },
    ],
  },
]);