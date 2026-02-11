import { useState } from "react";
import { Switch, Route, useLocation } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Button } from "@/components/ui/button";
import NotFound from "@/pages/not-found";
import Home from "@/pages/Home";
import MachineDetail from "@/pages/MachineDetail";
import RouteManifest from "@/pages/RouteManifest";
import UserProfile from "@/pages/UserProfile";
import ThemeToggle from "@/components/ThemeToggle";
import SettingsDialog from "@/components/SettingsDialog";
import { DataProvider, useData } from "@/contexts/DataContext";
import MachineSelector from "@/components/MachineSelector";
import { Package2, Settings } from "lucide-react";
import { useParams } from "wouter";
import { SidebarProvider, SidebarTrigger, SidebarInset } from "@/components/ui/sidebar";
import { SimpleSidebar } from "@/components/SimpleSidebar";
import PageTransition from "@/components/PageTransition";

function MachineDetailWrapper() {
  const { id } = useParams();
  return <MachineDetail />;
}

function Router() {
  const [location] = useLocation();
  
  return (
    <PageTransition pathname={location}>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/profile" component={UserProfile} />
        <Route path="/route/:id" component={RouteManifest} />
        <Route path="/refill-service/:id" component={MachineDetailWrapper} />
        <Route component={NotFound} />
      </Switch>
    </PageTransition>
  );
}

function AppContent() {
  const [settingsOpen, setSettingsOpen] = useState(false);
  const { routes, machines, updateRoute, updateMachine } = useData();

  return (
    <SidebarProvider>
      <SimpleSidebar />
      <SidebarInset>
        <header className="glass-header sticky top-0 z-50 flex h-16 shrink-0 items-center gap-2 border-b px-4">
          <SidebarTrigger className="-ml-1" />
          <div className="flex flex-1 items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <Package2 className="w-5 h-5 text-primary transition-transform duration-200 hover:scale-110" />
              <span className="font-semibold text-sm hidden sm:inline">FM Vending</span>
            </div>
            
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setSettingsOpen(true)}
                data-testid="button-settings"
              >
                <Settings className="w-4 h-4" />
              </Button>
              <ThemeToggle />
            </div>
          </div>
        </header>
        
        <div className="flex flex-1 flex-col gap-4 p-4">
          <Router />
        </div>

        <SettingsDialog
          open={settingsOpen}
          onClose={() => setSettingsOpen(false)}
          routes={routes}
          machines={machines}
          onUpdateRoute={updateRoute}
          onUpdateMachine={updateMachine}
        />
      </SidebarInset>
    </SidebarProvider>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <DataProvider>
          <AppContent />
          <Toaster />
        </DataProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
