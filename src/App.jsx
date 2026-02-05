import { BrowserRouter, Route, Router, Routes } from "react-router-dom";
import Home from "./homeSection/Home";
import ScrollToTop from "./component/ScrollToTop ";
import RecentWorkSection from "./recentWorkSection/RecentWorkSection";
import PortfolioWebsiteDetails from "./recentWorkSection/PortfolioWebsiteDetails";

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/recentWork" element={<RecentWorkSection />} />
        <Route path="/websiteDetails" element={<PortfolioWebsiteDetails />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
