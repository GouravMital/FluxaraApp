import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { MainLayout } from "./components/layout/MainLayout";
import CopilotChat from "./pages/CopilotChat";
import RouteExplorer from "./pages/RouteExplorer";
import Strategies from "./pages/Strategies";
import ScenarioLab from "./pages/ScenarioLab";
import Watchlist from "./pages/Watchlist";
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
            <Route path="/" element={<CopilotChat />} />
            <Route path="/map" element={<RouteExplorer />} />
            <Route path="/strategies" element={<Strategies />} />
            <Route path="/scenarios" element={<ScenarioLab />} />
            <Route path="/watchlist" element={<Watchlist />} />
          </Route>
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
