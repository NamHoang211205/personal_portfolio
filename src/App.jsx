import { BrowserRouter, Outlet, Route, Routes } from "react-router";
import { Navbar } from "@/layout/Navbar";
import { Footer } from "@/layout/Footer";
import { ScrollManager } from "@/components/ScrollManager";
import { Home } from "@/pages/Home";
import { CategoryPage } from "@/pages/CategoryPage";
import { ExperiencePage } from "@/pages/ExperiencePage";
import { ProjectsPage } from "@/pages/ProjectsPage";
import { NotFound } from "@/pages/NotFound";
import { categories } from "@/data/categories";

const Layout = () => (
  <div className="min-h-screen overflow-x-hidden">
    <ScrollManager />
    <Navbar />
    <main>
      <Outlet />
    </main>
    <Footer />
  </div>
);

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          {categories.map((c) => (
            <Route key={c.id} path={c.path} element={<CategoryPage key={c.id} categoryId={c.id} />} />
          ))}
          <Route path="/experience" element={<ExperiencePage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
