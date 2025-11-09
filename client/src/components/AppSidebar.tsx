import { Link, useLocation } from 'wouter';
import {
  LayoutDashboard,
  Users,
  Clock,
  Calendar,
  Wallet,
  BarChart3,
  Settings,
  HelpCircle,
  UserCircle
} from 'lucide-react';
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem
} from '@/components/ui/sidebar';
import { useAuth } from '@/contexts/AuthContext';

export function AppSidebar() {
  const [location] = useLocation();
  const { currentUser } = useAuth();

  if (!currentUser) return null;

  const allMenuItems = [
    { title: 'Dashboard', url: '/dashboard', icon: LayoutDashboard, roles: ['admin', 'hr', 'payroll', 'employee'] },
    { title: 'Attendance', url: '/attendance', icon: Clock, roles: ['admin', 'hr', 'payroll', 'employee'] },
    { title: 'Leave', url: '/leave', icon: Calendar, roles: ['admin', 'hr', 'payroll', 'employee'] },
    { title: 'Employees', url: '/employees', icon: Users, roles: ['admin', 'hr', 'employee'] },
    { title: 'My Payroll', url: '/my-payroll', icon: Wallet, roles: ['employee'] },
    { title: 'Payroll', url: '/payroll', icon: Wallet, roles: ['admin', 'payroll'] },
    { title: 'Reports', url: '/reports', icon: BarChart3, roles: ['admin', 'payroll'] },
    { title: 'Profile', url: '/profile', icon: UserCircle, roles: ['admin', 'hr', 'payroll', 'employee'] },
    { title: 'Settings', url: '/settings', icon: Settings, roles: ['admin', 'payroll'] },
    { title: 'Help', url: '/help', icon: HelpCircle, roles: ['admin', 'hr', 'payroll', 'employee'] }
  ];

  const menuItems = allMenuItems.filter(item =>
    item.roles.includes(currentUser.role)
  );

  return (
    <Sidebar>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel className="text-base font-semibold mb-2">Navigation</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu className="space-y-2">
              {menuItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton
                    asChild
                    isActive={location === item.url}
                    data-testid={`link-${item.title.toLowerCase()}`}
                    size="lg"
                    className={`text-base font-medium border-2 rounded-md ${
                      location === item.url 
                        ? 'border-primary bg-primary/10' 
                        : 'border-border'
                    }`}
                  >
                    <Link href={item.url}>
                      <item.icon className="w-5 h-5" />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
