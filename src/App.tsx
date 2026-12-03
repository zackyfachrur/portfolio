import { Route, Routes } from "react-router-dom";

import CustomCursor from "./components/CustomCursor";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";
import Preloader from "./components/Preloader";
import RouteTransition from "./components/RouteTransition";
import HomePage from "./pages/HomePage";
import ProjectPreviewPage from "./pages/ProjectPreviewPage";

function App() {
    return (
        <>
            <CustomCursor />
            <Navbar />

            <main className="relative flex-1">
                <Routes>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/project/:slug" element={<ProjectPreviewPage />} />
                    <Route path="*" element={<HomePage />} />
                </Routes>
            </main>

            <Footer />
            <ScrollToTop />
            <RouteTransition />
            <Preloader />
        </>
    );
}

export default App;