import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { MainLayout } from "./components/layout/MainLayout";
import Home from "./pages/Home";
import CopilotChat from "./pages/CopilotChat";
import RouteExplorer from "./pages/RouteExplorer";
import Strategies from "./pages/Strategies";
import ScenarioLab from "./pages/ScenarioLab";
import Taxism from "./pages/Taxism";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route element={<MainLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/chat" element={<CopilotChat />} />
            <Route path="/map" element={<RouteExplorer />} />
            <Route path="/strategies" element={<Strategies />} />
            <Route path="/scenarios" element={<ScenarioLab />} />
            <Route path="/taxism" element={<Taxism />} />
          </Route>
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
