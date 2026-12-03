import { Link } from '@inertiajs/react';
import {
    Search, GraduationCap, Wallet, CalendarDays, ArrowRight, ShieldCheck,
    BookOpen, Clock, Megaphone, FileText, Send, Lightbulb,
} from 'lucide-react';
import PublicLayout from '../Layouts/PublicLayout';
import EntryCard from '../components/EntryCard';

export default function Home({ closing = [], latest = [], tes = [], counts = {} }: any) {
    const scholarshipCount = counts?.scholarships ?? 0;
    const tesCount = counts?.tes ?? 0;

    return (
        <PublicLayout title="Find student financial assistance">
            <section className="home-hero">
                <div className="section-inner home-hero-inner">
                    <div className="home-hero-copy">
                        <span className="home-hero-kicker">For students in Abuyog, Leyte</span>
                        <h1 className="home-hero-title">
                            <span>Find support for your</span>
                            <span className="home-hero-highlight">next chapter.</span>
                        </h1>
                        <p className="home-hero-description">
                            Find scholarships, TES updates, and financial aid opportunities in one trusted, easy-to-search place.
                        </p>
                        <form action="/browse" method="get" className="home-search">
                            <Search size={21} aria-hidden="true" />
                            <input name="q" type="search" placeholder="Search scholarships, grants, providers..." aria-label="Search scholarships, grants, and providers" />
                            <button type="submit" aria-label="Search"><Search size={20} aria-hidden="true" /></button>
                        </form>
                    </div>

                    <div className="home-hero-side" aria-label="Explore opportunity categories">
                        <Link href="/browse?entry_type=scholarship" className="home-category-card home-category-light">
                            <span className="home-category-icon"><GraduationCap size={28} /></span>
                            <span className="home-category-text"><strong>Scholarships</strong><span>{scholarshipCount} listed</span></span>
                            <ArrowRight className="home-category-arrow" size={18} />
                        </Link>
                        <Link href="/tes" className="home-category-card home-category-gold">
                            <span className="home-category-icon"><Wallet size={28} /></span>
                            <span className="home-category-text"><strong>TES updates</strong><span>{tesCount} listed</span></span>
                            <ArrowRight className="home-category-arrow" size={18} />
                        </Link>
                        <Link href="/browse?entry_type=financial_aid" className="home-category-card home-category-wide">
                            <span className="home-category-icon"><BookOpen size={28} /></span>
                            <span className="home-category-text">
                                <strong>Other financial assistance</strong>
                                <small>Explore local, government, school, and private support</small>
                            </span>
                            <ArrowRight className="home-category-arrow" size={18} />
                        </Link>
                    </div>

                    <div className="home-trust-points">
                        <span><ShieldCheck size={16} /> Free to use</span>
                        <span><GraduationCap size={16} /> Official-source links</span>
                        <span><CalendarDays size={16} /> Deadline tracking</span>
                    </div>
                </div>
            </section>

            <section className="section-inner home-columns" aria-label="Latest updates">
                <div className="home-column">
                    <div className="home-section-heading">
                        <div>
                            <h2><span className="home-heading-icon"><Clock size={24} aria-hidden="true" /></span>Closing soon</h2>
                            <p className="home-eyebrow">Act before the deadline</p>
                        </div>
                        <Link href="/deadlines">All deadlines <ArrowRight size={16} /></Link>
                    </div>
                    {closing.length ? (
                        <div className="home-card-list">
                            {closing.map((entry: any) => <EntryCard key={entry.id} entry={entry} />)}
                        </div>
                    ) : (
                        <p className="home-empty-state">No verified opportunities are currently listed as closing soon.</p>
                    )}
                </div>

                <div className="home-column">
                    <div className="home-section-heading">
                        <div>
                            <h2><span className="home-heading-icon"><Megaphone size={24} aria-hidden="true" /></span>Latest opportunities</h2>
                            <p className="home-eyebrow">Recently verified and added</p>
                        </div>
                        <Link href="/browse">Browse all <ArrowRight size={16} /></Link>
                    </div>
                    {latest.length ? (
                        <div className="home-card-list">
                            {latest.map((entry: any) => <EntryCard key={entry.id} entry={entry} />)}
                        </div>
                    ) : (
                        <p className="home-empty-state">No opportunities have been published yet. Check back for verified updates.</p>
                    )}
                </div>

                <div className="home-column">
                    <div className="home-section-heading">
                        <div>
                            <h2><span className="home-heading-icon"><FileText size={24} aria-hidden="true" /></span>Latest TES posts</h2>
                            <p className="home-eyebrow">Tertiary Education Subsidy</p>
                        </div>
                        <Link href="/tes">All TES updates <ArrowRight size={16} /></Link>
                    </div>
                    {tes.length ? (
                        <div className="home-card-list">
                            {tes.map((entry: any) => <EntryCard key={entry.id} entry={entry} />)}
                        </div>
                    ) : (
                        <p className="home-empty-state">No TES updates have been published yet.</p>
                    )}
                </div>
            </section>

            <section className="home-how-section">
                <div className="section-inner">
                    <div className="home-how-heading">
                        <h2><span className="home-heading-icon"><Lightbulb size={24} aria-hidden="true" /></span>How it works</h2>
                        <p className="home-eyebrow">A simple place to start</p>
                        <p>Go from discovering support to checking the provider's official instructions.</p>
                    </div>
                    <div className="home-steps-grid">
                        {[
                            ['01', 'Find an opportunity', 'Search and filter support that matches your education level and course.', <Search size={26} aria-hidden="true" />],
                            ['02', 'Check the details', 'Review eligibility, requirements, dates, and the last verified date.', <FileText size={26} aria-hidden="true" />],
                            ['03', 'Continue with the provider', 'Open the official page and follow its application instructions.', <Send size={26} aria-hidden="true" />],
                        ].map(([number, heading, description, icon]) => (
                            <article className="home-step-card" key={number as string}>
                                <span className="home-step-icon">{icon}</span>
                                <span className="home-step-number">{number}</span>
                                <h3>{heading}</h3>
                                <p>{description}</p>
                            </article>
                        ))}
                    </div>
                    <p className="home-disclaimer">Abuyog Scholarship Finder only shares information. We do not process applications, collect fees, or guarantee approval.</p>
                </div>
            </section>
        </PublicLayout>
    );
}
