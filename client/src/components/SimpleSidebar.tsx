import { useState } from "react"
import {
  Home,
  Map,
  Package2,
  Settings,
  User,
  LogOut,
  Bell,
  CreditCard,
  ChevronRight,
  BadgeCheck,
  ChevronDown,
} from "lucide-react"
import { useLocation } from "wouter"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
} from "@/components/ui/sidebar"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"

const menuItems = [
  {
    title: "Home",
    url: "/",
    icon: Home,
  },
  {
    title: "Routes",
    url: "#",
    icon: Map,
    items: [
      { title: "All Routes", url: "/routes" },
      { title: "Create Route", url: "/routes/new" },
    ],
  },
  {
    title: "Refill",
    url: "/refill",
    icon: Package2,
  },
]

export function SimpleSidebar() {
  const [location] = useLocation()
  const [showMenu, setShowMenu] = useState(false)

  return (
    <Sidebar className="fixed left-0 top-0 h-screen flex flex-col">
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" asChild>
              <a href="/">
                <div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                  <Package2 className="size-4" />
                </div>
                <div className="grid flex-1 text-left text-sm leading-tight">
                  <span className="truncate font-semibold">FM Vending</span>
                  <span className="truncate text-xs">Refill Manager</span>
                </div>
              </a>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      <SidebarContent className="flex-1 overflow-y-auto">
        <SidebarGroup>
          <SidebarGroupLabel>Navigation</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {menuItems.map((item) => (
                <Collapsible
                  key={item.title}
                  asChild
                  defaultOpen={false}
                  className="group/collapsible"
                >
                  <SidebarMenuItem>
                    {item.items ? (
                      <>
                        <CollapsibleTrigger asChild>
                          <SidebarMenuButton>
                            <item.icon />
                            <span>{item.title}</span>
                            <ChevronRight className="ml-auto transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90" />
                          </SidebarMenuButton>
                        </CollapsibleTrigger>
                        <CollapsibleContent>
                          <SidebarMenuSub>
                            {item.items.map((subItem) => (
                              <SidebarMenuSubItem key={subItem.title}>
                                <SidebarMenuSubButton asChild>
                                  <a href={subItem.url}>
                                    <span>{subItem.title}</span>
                                  </a>
                                </SidebarMenuSubButton>
                              </SidebarMenuSubItem>
                            ))}
                          </SidebarMenuSub>
                        </CollapsibleContent>
                      </>
                    ) : (
                      <SidebarMenuButton asChild>
                        <a href={item.url}>
                          <item.icon />
                          <span>{item.title}</span>
                        </a>
                      </SidebarMenuButton>
                    )}
                  </SidebarMenuItem>
                </Collapsible>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="relative">
        <SidebarMenu>
          <SidebarMenuItem>
            <Button
              variant="ghost"
              size="lg"
              className="w-full justify-start px-2"
              onClick={() => setShowMenu(!showMenu)}
            >
              <Avatar className="h-8 w-8 rounded-lg">
                <AvatarImage
                  src="https://api.dicebear.com/7.x/avataaars/svg?seed=Ahmad"
                  alt="Ahmad Faiz"
                />
                <AvatarFallback className="rounded-lg">AF</AvatarFallback>
              </Avatar>
              <div className="grid flex-1 text-left text-sm leading-tight ml-2">
                <span className="truncate font-semibold">Ahmad Faiz</span>
                <span className="truncate text-xs">faiz@fmvending.com</span>
              </div>
              <ChevronDown className={`ml-auto size-4 transition-transform ${showMenu ? 'rotate-180' : ''}`} />
            </Button>

            {showMenu && (
              <div className="absolute bottom-full left-0 right-0 mb-2 bg-popover border rounded-lg shadow-lg p-1 z-50 animate-in fade-in-0 slide-in-from-bottom-2 duration-200">
                <div className="px-2 py-1.5 text-sm font-semibold">My Account</div>
                <div className="h-px bg-border my-1" />
                <a
                  href="/profile"
                  className="flex items-center gap-2 px-2 py-1.5 text-sm rounded-sm hover:bg-accent cursor-pointer transition-colors"
                  onClick={() => setShowMenu(false)}
                >
                  <BadgeCheck className="h-4 w-4" />
                  <span>Profile</span>
                </a>
                <button
                  className="w-full flex items-center gap-2 px-2 py-1.5 text-sm rounded-sm hover:bg-accent cursor-pointer transition-colors"
                  onClick={() => setShowMenu(false)}
                >
                  <CreditCard className="h-4 w-4" />
                  <span>Billing</span>
                </button>
                <button
                  className="w-full flex items-center gap-2 px-2 py-1.5 text-sm rounded-sm hover:bg-accent cursor-pointer transition-colors"
                  onClick={() => setShowMenu(false)}
                >
                  <Bell className="h-4 w-4" />
                  <span>Notifications</span>
                </button>
                <button
                  className="w-full flex items-center gap-2 px-2 py-1.5 text-sm rounded-sm hover:bg-accent cursor-pointer transition-colors"
                  onClick={() => setShowMenu(false)}
                >
                  <Settings className="h-4 w-4" />
                  <span>Settings</span>
                </button>
                <div className="h-px bg-border my-1" />
                <button
                  className="w-full flex items-center gap-2 px-2 py-1.5 text-sm rounded-sm hover:bg-accent cursor-pointer text-destructive transition-colors"
                  onClick={() => setShowMenu(false)}
                >
                  <LogOut className="h-4 w-4" />
                  <span>Log out</span>
                </button>
              </div>
            )}
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  )
}
