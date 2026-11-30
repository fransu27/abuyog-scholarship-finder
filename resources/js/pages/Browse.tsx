import { Link, router } from '@inertiajs/react';
import { useMemo, useState } from 'react';
import type { FormEvent } from 'react';
import { Search, SlidersHorizontal, X, RotateCcw, ArrowUpDown, BookOpenCheck, Sparkles } from 'lucide-react';
import PublicLayout from '../Layouts/PublicLayout';
import EntryCard from '../components/EntryCard';

type Option = [string, string];
type BrowseProps = { entries: any; filters?: Record<string, string>; lookups?: Record<string, string[]> };

export default function Browse({ entries, filters = {}, lookups = {} }: BrowseProps) {
    const [f, setF] = useState<Record<string, string>>({ ...filters });
    const [filtersOpen, setFiltersOpen] = useState(false);
    const update = (key: string, value: string) => setF((current) => ({ ...current, [key]: value }));
    const filterOptions: { key: string; label: string; options: Option[] }[] = [
        { key: 'entry_type', label: 'Opportunity type', options: [['scholarship', 'Scholarship'], ['tes_update', 'TES update'], ['financial_aid', 'Financial aid'], ['other', 'Other support']] },
        { key: 'education_level', label: 'Education level', options: (lookups.education_levels ?? []).map((x) => [x, x]) },
        { key: 'support_type', label: 'Type of support', options: (lookups.support_types ?? []).map((x) => [x, x]) },
        { key: 'provider_type', label: 'Provider', options: (lookups.provider_types ?? []).map((x) => [x, x]) },
        { key: 'field', label: 'Course or field', options: (lookups.fields_of_study ?? []).map((x) => [x, x]) },
        { key: 'status', label: 'Availability', options: ['Open', 'Closing soon', 'Closed', 'Ongoing', 'Notice'].map((x) => [x, x]) },
        { key: 'sort', label: 'Sort results', options: [['deadline', 'Nearest deadline'], ['verified', 'Recently verified'], ['newest', 'Newest added']] },
    ];
    const activeCount = useMemo(() => Object.entries(f).filter(([key, value]) => key !== 'q' && Boolean(value)).length, [f]);
    const submit = (event: FormEvent) => {
        event.preventDefault();
        router.get('/browse', Object.fromEntries(Object.entries(f).filter(([, value]) => value)), { preserveState: true, preserveScroll: true });
    };
    const clear = () => { setF({}); router.get('/browse', {}, { preserveState: true, preserveScroll: true }); };
    const total = entries?.total ?? entries?.data?.length ?? 0;

    return (
        <PublicLayout title="Browse scholarships and student support">
            <div className="browse-page">
                <section className="browse-hero">
                    <div className="section-inner browse-hero-inner">
                        <div className="browse-hero-copy">
                            <span className="browse-eyebrow"><BookOpenCheck size={15} /> Opportunity directory</span>
                            <h1>Find the support that <span>moves you forward.</span></h1>
                            <p>Explore scholarships, TES announcements, and financial assistance gathered for students in Abuyog and nearby communities.</p>
                        </div>
                        <div className="browse-hero-note"><Sparkles size={19} /><span>Clear information. Official links. More confident next steps.</span></div>
                    </div>
                </section>

                <section className="section-inner browse-content" aria-label="Search opportunities">
                    <form onSubmit={submit} className="browse-filter-panel">
                        <div className="browse-search-row">
                            <label className="browse-search-box">
                                <Search size={20} aria-hidden="true" />
                                <span className="sr-only">Search by keyword or provider</span>
                                <input type="search" value={f.q ?? ''} onChange={(e) => update('q', e.target.value)} placeholder="Search scholarships, providers, or keywords" />
                                {f.q && <button type="button" className="browse-clear-search" onClick={() => update('q', '')} aria-label="Clear search"><X size={17} /></button>}
                            </label>
                            <button className="btn btn-primary browse-search-submit" type="submit"><Search size={17} /> Search</button>
                            <button type="button" className="browse-filter-toggle" onClick={() => setFiltersOpen((open) => !open)} aria-expanded={filtersOpen}>
                                <SlidersHorizontal size={17} /> Filters {activeCount > 0 && <span>{activeCount}</span>}
                            </button>
                        </div>

                        <div className={`browse-filter-fields ${filtersOpen ? 'is-open' : ''}`}>
                            <div className="browse-filter-heading"><div><strong>Refine your results</strong><span>Choose what matters to you. You can combine filters.</span></div>{activeCount > 0 && <button type="button" className="browse-reset" onClick={clear}><RotateCcw size={14} /> Reset filters</button>}</div>
                            <div className="browse-filter-grid">
                                {filterOptions.map(({ key, label, options }) => (
                                    <label className="browse-filter-control" key={key}>
                                        <span>{label}</span>
                                        <select className="field" value={f[key] ?? ''} onChange={(e) => update(key, e.target.value)}>
                                            <option value="">All {label.toLowerCase()}</option>
                                            {options.map(([value, text]) => <option key={value} value={value}>{text}</option>)}
                                        </select>
                                    </label>
                                ))}
                            </div>
                            <div className="browse-filter-actions"><button type="submit" className="btn btn-primary btn-small">Show matching opportunities</button><button type="button" className="browse-reset browse-reset-bottom" onClick={clear}>Clear all</button></div>
                        </div>
                    </form>

                    <div className="browse-results-heading">
                        <div><span className="browse-results-kicker">Your search results</span><h2>{total.toLocaleString()} <span>{total === 1 ? 'opportunity' : 'opportunities'}</span></h2></div>
                        <div className="browse-results-sort"><ArrowUpDown size={15} /><span>{f.sort ? filterOptions.find((item) => item.key === 'sort')?.options.find(([value]) => value === f.sort)?.[1] : 'Relevant opportunities'}</span></div>
                    </div>

                    {entries?.data?.length ? (
                        <div className="browse-results-grid">{entries.data.map((entry: any) => <EntryCard key={entry.id} entry={entry} />)}</div>
                    ) : (
                        <div className="browse-empty-state"><span className="browse-empty-icon"><Search size={25} /></span><h2>No opportunities found</h2><p>Try a different keyword or remove one or more filters. New verified listings may also be added later.</p><button type="button" className="btn btn-outline btn-small" onClick={clear}>Clear search and filters</button></div>
                    )}

                    {entries?.links?.length > 3 && <nav className="browse-pagination" aria-label="Opportunity pages">{entries.links.map((link: any, index: number) => link.url ? <Link key={`${link.label}-${index}`} href={link.url} preserveScroll className={`browse-page-link ${link.active ? 'is-active' : ''}`} dangerouslySetInnerHTML={{ __html: link.label }} /> : <span key={`${link.label}-${index}`} className="browse-page-link is-disabled" dangerouslySetInnerHTML={{ __html: link.label }} />)}</nav>}
                </section>
            </div>
        </PublicLayout>
    );
}
