'use client';
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarSeparator,
  SidebarGroup,
  SidebarGroupLabel
} from '@/components/ui/sidebar';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Logo } from '@/components/Logo';
import { LayoutDashboard, Shapes, TestTube, Target, Bookmark, Bot, Settings, LifeBuoy, MessageSquare, Shield, Swords } from 'lucide-react';
import { useIsAdmin } from '@/hooks/use-is-admin';

const menuItems = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/categories', label: 'Categories', icon: Shapes },
  { href: '/mock-tests', label: 'Mock Tests', icon: Target },
  { href: '/arena', label: 'Arena', icon: Swords },
  { href: '/mistake-book', label: 'Mistake Book', icon: Bot },
  { href: '/bookmarks', label: 'Bookmarks', icon: Bookmark },
  { href: '/feedback', label: 'Feedback', icon: MessageSquare },
];


export function AppSidebar() {
  const pathname = usePathname();
  const isActive = (href: string) => pathname === href || (href !== '/dashboard' && pathname.startsWith(href));
  const { isAdmin, isLoading } = useIsAdmin();

  return (
    <Sidebar>
      <SidebarHeader>
        <Logo className="h-8 w-auto" />
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {menuItems.map((item) => (
            <SidebarMenuItem key={item.label}>
              <Link href={item.href}>
                <SidebarMenuButton
                  isActive={isActive(item.href)}
                  tooltip={{ children: item.label }}
                >
                  <item.icon />
                  <span>{item.label}</span>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
        { !isLoading && isAdmin && (
          <>
            <SidebarSeparator />
            <SidebarGroup>
                <SidebarGroupLabel>Admin</SidebarGroupLabel>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <Link href="/admin/users">
                            <SidebarMenuButton isActive={isActive('/admin/users')} tooltip={{ children: 'Users' }}>
                                <Shield />
                                <span>Users</span>
                            </SidebarMenuButton>
                        </Link>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarGroup>
          </>
        )}
      </SidebarContent>
      <SidebarFooter>
        <SidebarMenu>
            <SidebarMenuItem>
                <Link href="#">
                    <SidebarMenuButton tooltip={{ children: 'Settings' }}>
                        <Settings />
                        <span>Settings</span>
                    </SidebarMenuButton>
                </Link>
            </SidebarMenuItem>
            <SidebarMenuItem>
                <Link href="#">
                    <SidebarMenuButton tooltip={{ children: 'Support' }}>
                        <LifeBuoy />
                        <span>Support</span>
                    </SidebarMenuButton>
                </Link>
            </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
