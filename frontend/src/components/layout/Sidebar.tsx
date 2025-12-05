import { Link, useLocation } from 'react-router-dom';
import {
    LayoutDashboard,
    FileText,
    Briefcase,
    Send,
    PenTool,
    MessageSquare,
    Settings,
    LogOut
} from 'lucide-react';
import { cn } from '@/lib/utils';

const Sidebar = () => {
    const location = useLocation();
    const pathname = location.pathname;

    const navItems = [
        { name: 'Overview', href: '/dashboard', icon: LayoutDashboard },
        { name: 'Resume AI', href: '/dashboard/resume', icon: FileText },
        { name: 'Job Matcher', href: '/dashboard/jobs', icon: Briefcase },
        { name: 'Applications', href: '/dashboard/applications', icon: Send },
        { name: 'Cover Letter', href: '/dashboard/cover-letter', icon: PenTool },
        { name: 'Interview Prep', href: '/dashboard/interview', icon: MessageSquare },
    ];

    return (
        <aside className="w-64 bg-card border-r border-border hidden md:flex flex-col">
            <div className="p-6 flex items-center gap-2 border-b border-border">
                <Briefcase className="w-8 h-8 text-primary" />
                <span className="text-xl font-bold tracking-tight">CareerCraft AI</span>
            </div>

            <nav className="flex-1 p-4 space-y-1">
                {navItems.map((item) => {
                    const isActive = pathname === item.href;
                    return (
                        <Link
                            key={item.href}
                            to={item.href}
                            className={cn(
                                "flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors",
                                isActive
                                    ? "bg-primary text-primary-foreground"
                                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                            )}
                        >
                            <item.icon className="w-4 h-4" />
                            {item.name}
                        </Link>
                    );
                })}
            </nav>

            <div className="p-4 border-t border-border">
                <Link
                    to="/settings"
                    className="flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium text-muted-foreground hover:bg-muted hover:text-foreground mb-1"
                >
                    <Settings className="w-4 h-4" />
                    Settings
                </Link>
                <button className="w-full flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium text-destructive hover:bg-red-50 dark:hover:bg-red-900/10">
                    <LogOut className="w-4 h-4" />
                    Logout
                </button>
            </div>
        </aside>
    );
};

export default Sidebar;
