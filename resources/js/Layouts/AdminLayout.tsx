import { Link, usePage, router } from '@inertiajs/react';
import { ReactNode, useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

const adminLinks = [
    ['Dashboard', '/admin'],
    ['Entries', '/admin/entries'],
    ['Suggestions', '/admin/suggestions'],
    ['Link reports', '/admin/reports'],
    ['Lookup lists', '/admin/lookups'],
    ['Settings', '/admin/settings'],
];

export default function AdminLayout({ children, title }: { children: ReactNode; title: string }) {
    const page = usePage<any>();
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        if (!menuOpen) return;
        const closeOnEscape = (event: KeyboardEvent) => {
            if (event.key === 'Escape') setMenuOpen(false);
        };
        window.addEventListener('keydown', closeOnEscape);
        document.body.style.overflow = 'hidden';
        return () => {
            window.removeEventListener('keydown', closeOnEscape);
            document.body.style.overflow = '';
        };
    }, [menuOpen]);

    return (
        <div className="admin-shell">
            <aside className={`admin-sidebar ${menuOpen ? 'is-open' : ''}`} aria-label="Administration sidebar">
                <Link href="/admin" className="admin-brand" onClick={() => setMenuOpen(false)}>
                    <img src="/images/abuyog-scholarship-finder-icon.webp" alt="" />
                    <span><strong>Abuyog Scholarship Finder</strong><small>Administration</small></span>
                </Link>
                <nav className="admin-navigation" aria-label="Admin navigation">
                    {adminLinks.map(([label, href]) => (
                        <Link
                            key={href}
                            href={href}
                            onClick={() => setMenuOpen(false)}
                            className={page.url === href || (href !== '/admin' && page.url.startsWith(`${href}/`)) ? 'is-active' : ''}
                        >{label}</Link>
                    ))}
                </nav>
                <button onClick={() => router.post('/logout')} className="admin-logout">Log out</button>
            </aside>

            {menuOpen && <button className="admin-backdrop" aria-label="Close admin menu" onClick={() => setMenuOpen(false)} />}

            <div className="admin-content">
                <header className="admin-topbar">
                    <button className="admin-menu-toggle" type="button" aria-label={menuOpen ? 'Close admin menu' : 'Open admin menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}>
                        {menuOpen ? <X size={21} /> : <Menu size={21} />}
                    </button>
                    <div className="admin-heading">
                        <p>Administration</p>
                        <h1>{title}</h1>
                    </div>
                    <span className="admin-user">{page.props.auth?.user?.name ?? 'Admin'}</span>
                </header>
                <main className="admin-main">
                    {page.props.flash?.success && <p role="status" className="flash-message admin-flash">{page.props.flash.success}</p>}
                    {children}
                </main>
            </div>
        </div>
    );
}
