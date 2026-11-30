import { Link } from '@inertiajs/react';
import AdminLayout from '../../../Layouts/AdminLayout';
import { formatDisplayDate } from '../../../utils/formatDate';

export default function Index({ entries, filters }: any) {
    return (
        <AdminLayout title="Entries">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <form className="grid w-full grid-cols-1 gap-2 sm:flex sm:w-auto">
                    <input name="q" defaultValue={filters.q} placeholder="Search entries" className="field min-w-0 sm:w-72" />
                    <select name="archived" defaultValue={filters.archived || '0'} className="field min-w-0 sm:w-auto">
                        <option value="0">Active entries</option>
                        <option value="1">Archived entries</option>
                    </select>
                    <button className="btn btn-outline btn-small">Search</button>
                </form>
                <Link href="/admin/entries/create" className="btn btn-primary btn-small w-full sm:w-auto">+ Add entry</Link>
            </div>

            {/* Compact cards are easier to scan on phones and prevent long titles from being clipped. */}
            <div className="mt-5 grid min-w-0 gap-3 lg:hidden">
                {entries.data.map((entry: any) => (
                    <article key={entry.id} className="min-w-0 rounded-2xl border border-mist-200 bg-white p-4 shadow-sm">
                        <div className="flex flex-wrap items-center gap-2">
                            <span className="rounded-full bg-mist-100 px-2.5 py-1 text-xs font-bold text-pine-800">{String(entry.entry_type).replace('_', ' ')}</span>
                            <span className={`rounded-full px-2.5 py-1 text-xs font-bold ${entry.is_archived ? 'bg-slate-100 text-slate-700' : entry.is_published ? 'bg-emerald-50 text-emerald-800' : 'bg-amber-50 text-amber-800'}`}>
                                {entry.is_archived ? 'Archived' : entry.is_published ? 'Published' : 'Draft'}
                            </span>
                        </div>
                        <h2 className="mt-3 break-words text-base font-extrabold leading-snug text-pine-950 [overflow-wrap:anywhere]">{entry.title}</h2>
                        <p className="mt-1 break-words text-sm leading-relaxed text-ink-3 [overflow-wrap:anywhere]">{entry.provider_name}</p>
                        <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-mist-100 pt-3 text-xs text-ink-3">
                            <span>Verified: {formatDisplayDate(entry.last_verified_at) || 'Not yet'}</span>
                            <Link href={`/admin/entries/${entry.id}/edit`} className="font-extrabold text-pine-700">Edit entry →</Link>
                        </div>
                    </article>
                ))}
                {entries.data.length === 0 && <p className="rounded-2xl border border-mist-200 bg-white p-6 text-center text-sm text-ink-3">No entries found.</p>}
            </div>

            <div className="mt-5 hidden min-w-0 overflow-hidden rounded-2xl border border-mist-200 bg-white lg:block">
                <table className="entries-table w-full table-fixed text-left text-sm" style={{ width: '100%', tableLayout: 'fixed' }}>
                    <colgroup>
                        <col style={{ width: '43%' }} />
                        <col style={{ width: '13%' }} />
                        <col style={{ width: '14%' }} />
                        <col style={{ width: '14%' }} />
                        <col style={{ width: '16%' }} />
                    </colgroup>
                    <thead className="bg-mist-100"><tr>{['Title / Provider', 'Type', 'Verified', 'Status', 'Action'].map((label) => <th className={`px-3 py-3 font-bold align-middle ${label === 'Action' ? 'text-right' : ''}`} key={label}>{label}</th>)}</tr></thead>
                    <tbody>
                        {entries.data.map((entry: any) => (
                            <tr key={entry.id} className="border-t border-mist-100 align-top">
                                <td className="min-w-0 px-3 py-4"><p className="break-words font-extrabold leading-snug text-pine-950 [overflow-wrap:anywhere]">{entry.title}</p><p className="mt-1 break-words text-xs leading-relaxed text-ink-3 [overflow-wrap:anywhere]">{entry.provider_name}</p></td>
                                <td className="break-words px-3 py-4 text-xs [overflow-wrap:anywhere]">{String(entry.entry_type).replace('_', ' ')}</td>
                                <td className="break-words px-3 py-4 text-xs [overflow-wrap:anywhere]">{formatDisplayDate(entry.last_verified_at) || 'Not yet'}</td>
                                <td className="px-3 py-4"><span className={`inline-block rounded-full px-2.5 py-1 text-xs font-bold ${entry.is_archived ? 'bg-slate-100 text-slate-700' : entry.is_published ? 'bg-emerald-50 text-emerald-800' : 'bg-amber-50 text-amber-800'}`}>{entry.is_archived ? 'Archived' : entry.is_published ? 'Published' : 'Draft'}</span></td>
                                <td className="px-4 py-4 text-right"><Link href={`/admin/entries/${entry.id}/edit`} className="inline-flex whitespace-nowrap font-bold text-pine-700">Edit →</Link></td>
                            </tr>
                        ))}
                        {entries.data.length === 0 && <tr><td colSpan={5} className="p-8 text-center text-ink-3">No entries found.</td></tr>}
                    </tbody>
                </table>
            </div>

            <div className="mt-5 flex flex-wrap gap-2">{entries.links.map((link: any, index: number) => <Link key={index} href={link.url || '#'} className={`rounded-lg px-3 py-2 text-sm ${link.active ? 'bg-pine-800 font-bold text-white' : 'bg-white text-pine-800'}`} dangerouslySetInnerHTML={{ __html: link.label }} />)}</div>
        </AdminLayout>
    );
}
