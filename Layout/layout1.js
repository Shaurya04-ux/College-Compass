
import React from "react";
import { Link, useLocation } from "react-router-dom";
import { createPageUrl } from "@/utils";
import {
  Home,
  ShoppingCart,
  Users,
  MessageSquare,
  Search,
  GraduationCap,
  Bell,
  User
} from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  SidebarFooter,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

const navigationItems = [
  {
    title: "Dashboard",
    url: createPageUrl("Dashboard"),
    icon: Home,
  },
  {
    title: "Marketplace",
    url: createPageUrl("Marketplace"),
    icon: ShoppingCart,
  },
  {
    title: "Mentorship",
    url: createPageUrl("Mentorship"),
    icon: Users,
  },
  {
    title: "Forum",
    url: createPageUrl("Forum"),
    icon: MessageSquare,
  },
];

export default function Layout({ children, currentPageName }) {
  const location = useLocation();

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 relative overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full opacity-10 animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gradient-to-r from-pink-400 to-red-500 rounded-full opacity-10 animate-pulse delay-1000"></div>
          <div className="absolute top-1/2 right-1/3 w-32 h-32 bg-gradient-to-r from-green-400 to-blue-500 rounded-full opacity-10 animate-pulse delay-2000"></div>
        </div>

        <Sidebar className="border-r border-white/30 bg-white/20 backdrop-blur-2xl shadow-2xl">
          <SidebarHeader className="border-b border-white/20 p-6">
            <motion.div
              className="flex items-center gap-3"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <motion.div
                className="w-12 h-12 bg-gradient-to-br from-indigo-500 via-purple-600 to-pink-600 rounded-2xl flex items-center justify-center shadow-2xl"
                whileHover={{ scale: 1.1, rotate: 5 }}
                transition={{ type: "spring", stiffness: 400, damping: 10 }}
              >
                <GraduationCap className="w-7 h-7 text-white" />
              </motion.div>
              <div>
                <h2 className="font-bold text-gray-900 text-xl bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                  College Compass
                </h2>
                <p className="text-sm text-indigo-600 font-semibold">Your Campus Hub ✨</p>
              </div>
            </motion.div>
          </SidebarHeader>

          <SidebarContent className="p-4">
            <SidebarGroup>
              <SidebarGroupLabel className="text-xs font-bold text-gray-500 uppercase tracking-wider px-2 py-2">
                🚀 Navigation
              </SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu className="space-y-2">
                  {navigationItems.map((item, index) => (
                    <motion.div
                      key={item.title}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.6, delay: index * 0.1 }}
                    >
                      <SidebarMenuItem>
                        <SidebarMenuButton
                          asChild
                          className={`group relative overflow-hidden transition-all duration-300 rounded-2xl px-4 py-3 ${
                            location.pathname === item.url
                              ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-xl shadow-indigo-500/30'
                              : 'text-gray-700 hover:bg-white/50 hover:text-indigo-700 hover:shadow-lg'
                          }`}
                        >
                          <Link to={item.url} className="flex items-center gap-3">
                            <motion.div
                              whileHover={{ scale: 1.2, rotate: 5 }}
                              transition={{ type: "spring", stiffness: 400, damping: 10 }}
                            >
                              <item.icon className="w-5 h-5" />
                            </motion.div>
                            <span className="font-semibold">{item.title}</span>
                            {location.pathname === item.url && (
                              <motion.div
                                className="absolute inset-0 bg-gradient-to-r from-indigo-400 to-purple-500 opacity-20 rounded-2xl"
                                layoutId="activeTab"
                                transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                              />
                            )}
                          </Link>
                        </SidebarMenuButton>
                      </SidebarMenuItem>
                    </motion.div>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>

            <SidebarGroup className="mt-8">
              <SidebarGroupLabel className="text-xs font-bold text-gray-500 uppercase tracking-wider px-2 py-2">
                ⚡ Quick Actions
              </SidebarGroupLabel>
              <SidebarGroupContent>
                <div className="px-2 space-y-3">
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Button
                      size="sm"
                      className="w-full bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 font-semibold"
                    >
                      <Search className="w-4 h-4 mr-2" />
                      Smart Search ✨
                    </Button>
                  </motion.div>

                  <div className="p-4 bg-gradient-to-br from-orange-50 to-yellow-50 border border-orange-200 rounded-2xl backdrop-blur-sm">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-bold text-orange-800">🎓 Campus Status</span>
                      <motion.div
                        animate={{ scale: [1, 1.1, 1] }}
                        transition={{ repeat: Infinity, duration: 2 }}
                      >
                        <Badge className="bg-gradient-to-r from-green-500 to-emerald-600 text-white text-xs border-0">
                          ✅ Verified
                        </Badge>
                      </motion.div>
                    </div>
                    <p className="text-xs text-orange-700">Email verified with campus ID</p>
                  </div>
                </div>
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarContent>

          <SidebarFooter className="border-t border-white/20 p-4">
            <motion.div
              className="flex items-center gap-3 p-4 bg-gradient-to-r from-gray-50/80 to-indigo-50/80 rounded-2xl border border-indigo-100 backdrop-blur-sm"
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 400, damping: 10 }}
            >
              <motion.div
                className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg"
                whileHover={{ rotate: 10 }}
              >
                <User className="w-6 h-6 text-white" />
              </motion.div>
              <div className="flex-1 min-w-0">
                <p className="font-bold text-gray-900 text-sm truncate">Student User 👋</p>
                <p className="text-xs text-indigo-600 truncate font-medium">CS Junior • Verified ✨</p>
              </div>
              <motion.div
                whileHover={{ scale: 1.2, rotate: 15 }}
                whileTap={{ scale: 0.9 }}
              >
                <Button variant="ghost" size="icon" className="text-gray-500 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl">
                  <Bell className="w-5 h-5" />
                </Button>
              </motion.div>
            </motion.div>
          </SidebarFooter>
        </Sidebar>

        <main className="flex-1 flex flex-col">
          {/* Mobile Header */}
          <header className="bg-white/80 backdrop-blur-sm border-b border-indigo-100 px-6 py-4 md:hidden">
            <div className="flex items-center gap-4">
              <SidebarTrigger className="hover:bg-indigo-50 p-2 rounded-lg transition-colors duration-200" />
              <div className="flex items-center gap-2">
                <GraduationCap className="w-6 h-6 text-indigo-600" />
                <h1 className="text-lg font-bold text-gray-900">College Compass</h1>
              </div>
            </div>
          </header>

          {/* Main Content */}
          <div className="flex-1 overflow-auto">
            {children}
          </div>
        </main>
      </div>
    </SidebarProvider>
  );
}
