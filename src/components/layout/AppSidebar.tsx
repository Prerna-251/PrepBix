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
import { LayoutDashboard, Shapes, TestTube, Target, Bookmark, Bot, Settings, LifeBuoy, MessageSquare, Shield, Swords, Lock, MessageCircle } from 'lucide-react';
import { useIsAdmin } from '@/hooks/use-is-admin';
import { useUser } from '@/firebase';

const menuItems = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/categories', label: 'Categories', icon: Shapes },
  { href: '/mock-tests', label: 'Mock Tests', icon: Target, locked: true },
  { href: '/arena', label: 'Arena', icon: Swords },
  { href: '/mistake-book', label: 'Mistake Book', icon: Bot, locked: true },
  { href: '/bookmarks', label: 'Bookmarks', icon: Bookmark, locked: true },
  { href: '/feedback', label: 'Feedback', icon: MessageSquare, locked: true },
];


export function AppSidebar() {
  const pathname = usePathname();
  const { user } = useUser();
  const isActive = (href: string) => pathname === href || (href !== '/dashboard' && pathname.startsWith(href));
  const { isAdmin, isLoading } = useIsAdmin();
  const isAnonymous = user?.isAnonymous;

  return (
    <Sidebar>
      <SidebarHeader>
        <Logo />
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {menuItems.map((item) => {
            const isDisabled = item.locked && isAnonymous;
            return (
                <SidebarMenuItem key={item.label}>
                <Link href={isDisabled ? '#' : item.href} aria-disabled={isDisabled} tabIndex={isDisabled ? -1 : undefined}>
                    <SidebarMenuButton
                    isActive={!isDisabled && isActive(item.href)}
                    tooltip={{ children: isDisabled ? 'Register to use this feature' : item.label }}
                    disabled={isDisabled}
                    className="relative"
                    >
                    <item.icon />
                    <span>{item.label}</span>
                    {isDisabled && <Lock className="absolute right-2 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />}
                    </SidebarMenuButton>
                </Link>
                </SidebarMenuItem>
            )
          })}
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
                    <SidebarMenuItem>
                        <Link href="/admin/feedback">
                            <SidebarMenuButton isActive={isActive('/admin/feedback')} tooltip={{ children: 'Feedback' }}>
                                <MessageCircle />
                                <span>Feedback</span>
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
