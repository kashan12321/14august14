import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navigation from "./components/Navigation";
import Home from "./pages/Home";
import History from "./pages/History";
import Symbols from "./pages/Symbols";
import QuaidSports from "./pages/QuaidSports";
import Celebration from "./pages/Celebration";
import Heroes from "./pages/Heroes";
import Nuclear from "./pages/Nuclear";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Navigation />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/history" element={<History />} />
          <Route path="/symbols" element={<Symbols />} />
          <Route path="/quaid-sports" element={<QuaidSports />} />
          <Route path="/celebration" element={<Celebration />} />
          <Route path="/heroes" element={<Heroes />} />
          <Route path="/nuclear" element={<Nuclear />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
