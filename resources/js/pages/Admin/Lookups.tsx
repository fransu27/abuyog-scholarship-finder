import { useForm } from '@inertiajs/react';
import AdminLayout from '../../Layouts/AdminLayout';

export default function Lookups({ lookups }: any) {
    const form = useForm({
        education_levels: lookups.education_levels,
        support_types: lookups.support_types,
        provider_types: lookups.provider_types,
        fields_of_study: lookups.fields_of_study,
    });

    const fields: [keyof typeof form.data, string, string][] = [
        ['education_levels', 'Education levels', 'Examples: Senior High, College, TVET/Vocational'],
        ['support_types', 'Types of support', 'Examples: Tuition, Allowance, Books, Transportation'],
        ['provider_types', 'Provider types', 'Examples: National Government, Local Government, School'],
        ['fields_of_study', 'Fields of study', 'Examples: Any course, Information Technology, Engineering'],
    ];

    return (
        <AdminLayout title="Lookup lists">
            <div className="lookup-page-intro">
                <p>Manage the choices shown in opportunity forms and filters. Enter one option per line.</p>
            </div>

            <form
                onSubmit={(event) => {
                    event.preventDefault();
                    form.put('/admin/lookups');
                }}
                className="lookup-form"
            >
                <div className="lookup-grid">
                    {fields.map(([key, label, hint]) => (
                        <label key={key} className="lookup-field-card">
                            <span className="lookup-field-title">{label}</span>
                            <span className="lookup-field-hint">{hint}</span>
                            <textarea
                                className="lookup-textarea"
                                rows={7}
                                spellCheck={false}
                                aria-label={`${label}, one option per line`}
                                value={(form.data[key] as string[]).join('\n')}
                                onChange={(event) => form.setData(
                                    key,
                                    event.target.value.split('\n').map((value) => value.trim()).filter(Boolean),
                                )}
                            />
                            <span className="lookup-count">
                                {(form.data[key] as string[]).length} {(form.data[key] as string[]).length === 1 ? 'option' : 'options'}
                            </span>
                        </label>
                    ))}
                </div>

                {form.errors && Object.keys(form.errors).length > 0 && (
                    <p role="alert" className="lookup-error">Please review the lookup list values and try again.</p>
                )}

                <div className="lookup-form-actions">
                    <button className="btn btn-primary" type="submit" disabled={form.processing}>
                        {form.processing ? 'Saving…' : 'Save lookup lists'}
                    </button>
                    <span>Changes apply to the available choices across the website.</span>
                </div>
            </form>
        </AdminLayout>
    );
}
