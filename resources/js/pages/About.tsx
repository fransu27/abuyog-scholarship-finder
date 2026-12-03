import { Link } from '@inertiajs/react';
import { ArrowRight, BadgeCheck, BookOpen, ExternalLink, HeartHandshake, MapPin, ShieldCheck, Users } from 'lucide-react';
import PublicLayout from '../Layouts/PublicLayout';

export default function About({ surveyUrl }: any) {
    const principles = [
        { icon: <ShieldCheck size={22} />, title: 'Verified sources', copy: 'We prioritize official announcements and provider pages, with verification details shown where available.' },
        { icon: <BookOpen size={22} />, title: 'Easy to understand', copy: 'Important information is organized in plain language so students can quickly understand what to check next.' },
        { icon: <HeartHandshake size={22} />, title: 'Free to explore', copy: 'The directory helps students discover opportunities without charging a fee or handling applications.' },
    ];
    const team = [
        { name: 'Francis Ver D. Gaviola', role: 'Team Leader' },
        { name: 'Christian Dave Ceda', role: 'Co-Leader' },
        { name: 'Althea Mae I. Almedilla', role: 'Co-Leader' },
    ];

    return (
        <PublicLayout title="About Abuyog Scholarship Finder">
            <div className="about-page">
                <section className="about-hero">
                    <div className="section-inner about-hero-inner">
                        <div className="about-hero-copy">
                            <span className="about-eyebrow"><MapPin size={15} /> Made with students in mind</span>
                            <h1>Good opportunities should be <span>easier to find.</span></h1>
                            <p>Abuyog Scholarship Finder brings scholarship information, TES updates, and other student financial assistance into one clear, accessible directory.</p>
                            <div className="about-hero-actions"><Link href="/browse" className="btn btn-lime">Explore opportunities <ArrowRight size={17} /></Link>{surveyUrl && <a href={surveyUrl} target="_blank" rel="noopener noreferrer" className="about-text-link">Share feedback <ExternalLink size={15} /></a>}</div>
                        </div>
                        <div className="about-brand-panel"><img src="/images/abuyog-scholarship-finder-about.webp" alt="Abuyog Scholarship Finder — Find support for your next chapter" /><span>Find support for your next chapter.</span></div>
                    </div>
                </section>

                <section className="section-inner about-section about-mission">
                    <div className="about-section-heading"><span>Our purpose</span><h2>Information that helps open doors.</h2></div>
                    <p className="about-mission-copy">Abuyog Scholarship Finder is a free, link-based guide to scholarships, TES grantee announcements, and other financial assistance relevant to students in Abuyog, Leyte. It brings useful information together, explains it in plain language, and directs students to the official provider source so they can make informed next steps.</p>
                    <div className="about-principles">{principles.map((item) => <article className="about-principle-card" key={item.title}><span className="about-principle-icon">{item.icon}</span><h3>{item.title}</h3><p>{item.copy}</p></article>)}</div>
                </section>

                <section className="about-process-section"><div className="section-inner about-section">
                    <div className="about-section-heading"><span>How it works</span><h2>From discovery to the official source.</h2><p>Use the directory as a starting point, then confirm requirements and application steps with the organization offering the support.</p></div>
                    <div className="about-process-grid">
                        <article><b>01</b><h3>Discover</h3><p>Browse opportunities by type, education level, provider, field, and availability.</p></article>
                        <article><b>02</b><h3>Review</h3><p>Read the summary, important dates, eligibility details, and latest verification information.</p></article>
                        <article><b>03</b><h3>Confirm</h3><p>Follow the official source link and verify current requirements directly with the provider.</p></article>
                    </div>
                </div></section>

                <section className="section-inner about-section about-verification">
                    <div className="about-verification-icon"><BadgeCheck size={26} /></div>
                    <div><span className="about-section-label">Accuracy and transparency</span><h2>How information is verified</h2><p>The student team checks the official provider page or announcement and records the date it was last verified when available. Program details can change without notice, so always confirm deadlines, eligibility, requirements, and application instructions with the provider before taking action.</p></div>
                </section>

                <section className="about-team-section"><div className="section-inner about-section">
                    <div className="about-section-heading"><span><Users size={15} /> The people behind the project</span><h2>Built as a student-led initiative.</h2><p>Developed by third-year BSIT students of Abuyog Community College.</p></div>
                    <div className="about-team-grid">{team.map((member, index) => <article className="about-team-card" key={member.name}><span className="about-team-number">0{index + 1}</span><div><h3>{member.name}</h3><p>{member.role}</p></div><span className="about-team-course">BSIT · Abuyog Community College</span></article>)}</div>
                </div></section>

                <section className="section-inner about-cta"><div><span>Have information to share?</span><h2>Help another student find their next step.</h2><p>Suggest an opportunity or share feedback to help keep the directory useful.</p></div><div className="about-cta-actions"><Link href="/suggest" className="btn btn-lime">Suggest an opportunity <ArrowRight size={17} /></Link>{surveyUrl && <a href={surveyUrl} target="_blank" rel="noopener noreferrer" className="about-cta-feedback">Give feedback <ExternalLink size={14} /></a>}</div></section>
            </div>
        </PublicLayout>
    );
}
