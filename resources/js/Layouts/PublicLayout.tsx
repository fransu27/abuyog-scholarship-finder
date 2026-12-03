import { Head, Link, usePage } from '@inertiajs/react';
import { ReactNode, useEffect, useState } from 'react';
import { ArrowRight, ExternalLink, Menu, X } from 'lucide-react';
import FeedbackBand from '../components/FeedbackBand';

type PublicLayoutProps = {
    children: ReactNode;
    title?: string;
};

const navigation = [
    { label: 'Browse', href: '/browse' },
    { label: 'TES Updates', href: '/tes' },
    { label: 'Deadlines', href: '/deadlines' },
    { label: 'About', href: '/about' },
];

export default function PublicLayout({ children, title = 'Abuyog Scholarship Finder' }: PublicLayoutProps) {
    const page = usePage<any>();
    const flash = page.props.flash || {};
    const feedbackUrl: string = page.props.feedbackUrl || '#';
    const currentPath = String(page.url || '/').split('?')[0];
    const isActive = (href: string) => currentPath === href || currentPath.startsWith(`${href}/`);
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
        <>
            <Head title={title}>
                <meta name="theme-color" content="#0a3a29" />
                <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
                <link rel="icon" type="image/webp" href="/images/abuyog-scholarship-finder-icon.webp" />
            </Head>
            <div className="public-site">
                <header className="site-header">
                    <div className="site-header-inner">
                        <Link href="/" className="site-brand" aria-label="Abuyog Scholarship Finder home" onClick={() => setMenuOpen(false)}>
                            <img className="site-brand-logo" src="/images/abuyog-scholarship-finder-logo-header.webp" alt="Abuyog Scholarship Finder" width="1722" height="412" />
                        </Link>

                        <nav className="desktop-navigation" aria-label="Main navigation">
                            {navigation.map((item) => (
                                <Link key={item.href} href={item.href} className={isActive(item.href) ? 'is-active' : undefined} aria-current={isActive(item.href) ? 'page' : undefined}>{item.label}</Link>
                            ))}
                        </nav>

                        <div className="header-actions">
                            <Link href="/suggest" className="btn btn-lime btn-small suggest-button">Suggest an opportunity <ArrowRight size={15} aria-hidden="true" /></Link>
                            <button
                                type="button"
                                className="mobile-menu-toggle"
                                aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                                aria-expanded={menuOpen}
                                aria-controls="mobile-navigation"
                                onClick={() => setMenuOpen((open) => !open)}
                            >
                                {menuOpen ? <X size={22} /> : <Menu size={22} />}
                            </button>
                        </div>
                    </div>

                    {menuOpen && (
                        <>
                            <button className="mobile-navigation-backdrop" aria-label="Close navigation menu" onClick={() => setMenuOpen(false)} />
                            <nav id="mobile-navigation" className="mobile-navigation" aria-label="Mobile navigation">
                                {navigation.map((item) => (
                                    <Link key={item.href} href={item.href} className={isActive(item.href) ? 'is-active' : undefined} aria-current={isActive(item.href) ? 'page' : undefined} onClick={() => setMenuOpen(false)}>{item.label}</Link>
                                ))}
                                <Link className="mobile-nav-cta" href="/suggest" onClick={() => setMenuOpen(false)}>Suggest an opportunity <ArrowRight size={16} aria-hidden="true" /></Link>
                                <a className="mobile-feedback-link" href={feedbackUrl} target="_blank" rel="noopener noreferrer" onClick={() => setMenuOpen(false)}>Share feedback <ExternalLink size={15} aria-hidden="true" /></a>
                            </nav>
                        </>
                    )}
                </header>

                <main className="public-main">
                    {flash.success && (
                        <div className="section-inner flash-wrap">
                            <p role="status" className="flash-message">{flash.success}</p>
                        </div>
                    )}
                    {children}
                </main>

                {currentPath !== '/about' && <FeedbackBand url={feedbackUrl} />}

                <footer className="site-footer">
                    <div className="section-inner">
                        <div className="footer-main">
                            <div className="footer-about">
                                <div className="footer-brand-lockup"><span className="footer-brand-icon"><img src="/images/abuyog-scholarship-finder-icon.webp" alt="" /></span><strong>Abuyog Scholarship Finder™</strong></div>
                                <p>A free, student-built guide to scholarships, TES announcements, and other financial assistance for Abuyog students.</p>
                            </div>
                            <nav className="footer-links" aria-label="Footer navigation">
                                <Link href="/about">How it works</Link>
                                <Link href="/privacy">Privacy</Link>
                                <Link href="/disclaimer">Disclaimer</Link>
                                <Link href="/suggest">Suggest an opportunity</Link>
                                <a href={feedbackUrl} target="_blank" rel="noopener noreferrer">Share feedback</a>
                            </nav>
                        </div>
                        <p className="footer-disclaimer">This site only shares information. We are not affiliated with these programs and we do not process applications. Always confirm details on the official page.</p>
                        <div className="footer-legal"><span>© 2026 Abuyog Scholarship Finder™. All rights reserved.</span><span>Student-led information directory · Abuyog, Leyte</span></div>
                    </div>
                </footer>
            </div>
        </>
    );
}
