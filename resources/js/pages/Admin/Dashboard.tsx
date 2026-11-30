import { Link } from '@inertiajs/react';
import AdminLayout from '../../Layouts/AdminLayout';

type DashboardProps = {
    stats: {
        published: number;
        archived: number;
        suggestions: number;
        reports: number;
        views: number;
        clicks: number;
    };
    checking: Array<{ id: number; title: string }>;
};

const statLabels: Array<[string, keyof DashboardProps['stats']]> = [
    ['Published entries', 'published'],
    ['Archived entries', 'archived'],
    ['Pending suggestions', 'suggestions'],
    ['Open link reports', 'reports'],
    ['Total views', 'views'],
    ['Outbound clicks', 'clicks'],
];

export default function Dashboard({ stats, checking }: DashboardProps) {
    return (
        <AdminLayout title="Dashboard">
            <div className="admin-stats-grid">
                {statLabels.map(([label, key]) => (
                    <article className="admin-stat-card" key={key}>
                        <p>{label}</p>
                        <strong>{stats[key]}</strong>
                    </article>
                ))}
            </div>

            <section className="admin-checking-card">
                <div className="admin-checking-heading">
                    <h2>Needs checking</h2>
                    <Link href="/admin/entries">All entries <span aria-hidden="true">→</span></Link>
                </div>
                {checking.length > 0 ? (
                    <ul>
                        {checking.map((entry) => (
                            <li key={entry.id}>
                                <Link href={`/admin/entries/${entry.id}/edit`}>
                                    <span>{entry.title}</span>
                                    <span className="admin-review-link">Review entry <span aria-hidden="true">→</span></span>
                                </Link>
                            </li>
                        ))}
                    </ul>
                ) : (
                    <p className="admin-checking-empty">Nothing currently needs checking.</p>
                )}
            </section>
        </AdminLayout>
    );
}
