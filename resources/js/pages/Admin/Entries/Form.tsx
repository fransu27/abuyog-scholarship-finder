import { useForm, Link } from '@inertiajs/react';
import { imageUrl } from '../../../utils/imageUrl';
import { FormEvent, useEffect, useMemo } from 'react';
import AdminLayout from '../../../Layouts/AdminLayout';

type SourceLink = { label: string; platform: string; url: string };

function PendingPreviews({ files, onRemove }: { files: File[]; onRemove: (index: number) => void }) {
    const urls = useMemo(() => files.map((file) => URL.createObjectURL(file)), [files]);
    useEffect(() => () => urls.forEach((url) => URL.revokeObjectURL(url)), [urls]);
    return <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">{files.map((file, index) => <div key={`${file.name}-${index}`} className="relative min-w-0 rounded-xl border border-dashed border-pine-700 bg-mist-50 p-2"><a href={urls[index]} target="_blank" rel="noopener noreferrer"><img src={urls[index]} alt={`Preview of ${file.name}`} className="h-28 w-full rounded-lg object-cover" /></a><p className="mt-1 break-all text-xs">{file.name} <span className="text-ink-3">({(file.size / 1024 / 1024).toFixed(2)} MB)</span></p><p className="text-xs font-semibold text-pine-700">New - not saved yet</p><button type="button" onClick={() => onRemove(index)} className="mt-1 text-xs font-bold text-red-700">Remove</button></div>)}</div>;
}

export default function Form({ entry, lookups }: any) {
    const form = useForm<any>({
        entry_type: entry?.entry_type || 'scholarship', title: entry?.title || '', provider_name: entry?.provider_name || '',
        provider_type: entry?.provider_type || 'National Government', education_levels: entry?.education_levels || [],
        support_types: entry?.support_types || [], fields_of_study: entry?.fields_of_study || [], summary: entry?.summary || '',
        eligibility: entry?.eligibility || '', requirements: entry?.requirements || [], how_to_apply: entry?.how_to_apply || '',
        official_url: entry?.official_url || '', source_links: (entry?.source_links || []) as SourceLink[],
        existing_source_images: entry?.source_images || [], source_images: [] as File[],
        posted_date: String(entry?.posted_date || '').slice(0, 10), deadline_date: String(entry?.deadline_date || '').slice(0, 10),
        is_rolling: entry?.is_rolling || false, is_featured: entry?.is_featured || false,
    });

    const toggle = (key: string, value: string) => {
        const current = form.data[key] || [];
        form.setData(key, current.includes(value) ? current.filter((item: string) => item !== value) : [...current, value]);
    };
    const save = (event: FormEvent) => {
        event.preventDefault();
        if (entry) {
            form.transform((data: any) => ({ ...data, _method: 'put', source_links: data.source_links.filter((source: SourceLink) => source.label.trim() && source.url.trim()) }));
            form.post(`/admin/entries/${entry.id}`, { forceFormData: true, onFinish: () => form.transform((data: any) => data) });
        } else {
            form.transform((data: any) => ({ ...data, source_links: data.source_links.filter((source: SourceLink) => source.label.trim() && source.url.trim()) }));
            form.post('/admin/entries', { forceFormData: true, onFinish: () => form.transform((data: any) => data) });
        }
    };
    const field = (key: string, label: string, required = false) => (
        <label className="grid min-w-0 gap-1 text-sm font-semibold">{label}
            <input type={key.endsWith('_date') ? 'date' : 'text'} className="field min-w-0 w-full" required={required} value={key.endsWith('_date') ? String(form.data[key] || '').slice(0, 10) : (form.data[key] || '')} onChange={(event) => form.setData(key, event.target.value)} />
            {form.errors[key] && <small className="text-red-700">{form.errors[key]}</small>}
        </label>
    );

    return <AdminLayout title={entry ? 'Edit entry' : 'Add entry'}>
        <form onSubmit={save} encType="multipart/form-data" className="grid min-w-0 max-w-5xl gap-6 rounded-2xl border border-mist-200 bg-white p-4 shadow-sm sm:p-6">
            <section className="grid min-w-0 gap-4 md:grid-cols-2">
                <label className="grid min-w-0 gap-1 text-sm font-semibold">Entry type<select className="field" value={form.data.entry_type} onChange={(event) => form.setData('entry_type', event.target.value)}>{[['scholarship', 'Scholarship'], ['tes_update', 'TES update'], ['financial_aid', 'Financial aid'], ['other', 'Other']].map((item) => <option value={item[0]} key={item[0]}>{item[1]}</option>)}</select></label>
                {field('title', 'Title', true)}{field('provider_name', 'Provider name', true)}
                <label className="grid min-w-0 gap-1 text-sm font-semibold">Provider type<select className="field" value={form.data.provider_type} onChange={(event) => form.setData('provider_type', event.target.value)}>{lookups.provider_types.map((item: string) => <option key={item}>{item}</option>)}</select></label>
                {field('official_url', 'Official URL (http/https)', true)}{field('posted_date', 'Posted date (optional)')}{field('deadline_date', 'Deadline date (optional)')}
            </section>

            {[['education_levels', 'Education levels', lookups.education_levels], ['support_types', 'Type of support', lookups.support_types], ['fields_of_study', 'Fields of study', lookups.fields_of_study]].map(([key, label, options]: any) => <fieldset key={key} className="min-w-0"><legend className="mb-2 text-sm font-bold">{label}</legend><div className="flex flex-wrap gap-3">{options.map((item: string) => <label key={item} className="flex items-center gap-2 text-sm"><input type="checkbox" checked={(form.data[key] || []).includes(item)} onChange={() => toggle(key, item)} />{item}</label>)}</div></fieldset>)}

            <label className="grid gap-1 text-sm font-semibold">Summary<textarea className="field min-h-28" required value={form.data.summary} onChange={(event) => form.setData('summary', event.target.value)} />{form.errors.summary && <small className="text-red-700">{form.errors.summary}</small>}</label>
            <label className="grid gap-1 text-sm font-semibold">Eligibility<textarea className="field min-h-24" value={form.data.eligibility} onChange={(event) => form.setData('eligibility', event.target.value)} /></label>
            <label className="grid gap-1 text-sm font-semibold">Requirements (one per line)<textarea className="field min-h-24" value={form.data.requirements.join('\n')} onChange={(event) => form.setData('requirements', event.target.value.split('\n').filter(Boolean))} /></label>
            <label className="grid gap-1 text-sm font-semibold">How to apply<textarea className="field min-h-24" value={form.data.how_to_apply} onChange={(event) => form.setData('how_to_apply', event.target.value)} /></label>

            <section className="grid gap-3 rounded-2xl border border-mist-200 bg-mist-50 p-4 sm:p-5">
                <div><h2 className="text-lg font-extrabold">Source credits & references</h2><p className="mt-1 text-sm text-ink-3">Credit where the information came from, such as an official announcement, Facebook post, school page, or news article. These links appear on the public entry page.</p></div>
                {form.data.source_links.map((source: SourceLink, index: number) => <div key={index} className="grid min-w-0 gap-2 rounded-xl border border-mist-200 bg-white p-3 sm:grid-cols-2">
                    <label className="grid gap-1 text-xs font-bold">Source label<input className="field" placeholder="e.g. UniFAST Facebook announcement" value={source.label} onChange={(event) => form.setData('source_links', form.data.source_links.map((item: SourceLink, i: number) => i === index ? { ...item, label: event.target.value } : item))} /></label>
                    <label className="grid gap-1 text-xs font-bold">Platform / publisher<input className="field" placeholder="e.g. Facebook, UniFAST" value={source.platform || ''} onChange={(event) => form.setData('source_links', form.data.source_links.map((item: SourceLink, i: number) => i === index ? { ...item, platform: event.target.value } : item))} /></label>
                    <label className="grid gap-1 text-xs font-bold sm:col-span-2">Source URL<input type="url" className="field min-w-0" placeholder="https://..." value={source.url} onChange={(event) => form.setData('source_links', form.data.source_links.map((item: SourceLink, i: number) => i === index ? { ...item, url: event.target.value } : item))} /></label>
                    <button type="button" onClick={() => form.setData('source_links', form.data.source_links.filter((_: SourceLink, i: number) => i !== index))} className="justify-self-start text-xs font-bold text-red-700">Remove source</button>
                    {(form.errors as any)[`source_links.${index}.url`] && <small className="text-red-700">{(form.errors as any)[`source_links.${index}.url`]}</small>}
                </div>)}
                <button type="button" disabled={form.data.source_links.length >= 10} onClick={() => form.setData('source_links', [...form.data.source_links, { label: '', platform: '', url: '' }])} className="btn btn-outline btn-small w-fit">+ Add source link</button>
                <p className="text-xs text-ink-3">You can add up to 10 source links. Use the direct post URL when citing a Facebook announcement.</p>
            </section>

            <section className="grid gap-3 rounded-2xl border border-mist-200 bg-white p-4 sm:p-5">
                <div><h2 className="text-lg font-extrabold">Source images / screenshots</h2><p className="mt-1 text-sm text-ink-3">Attach supporting images, announcement screenshots, or source documents as images. JPG, PNG, and WebP; up to 5 MB each.</p></div>
                {form.data.existing_source_images.length > 0 && <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">{form.data.existing_source_images.map((path: string) => <div key={path} className="relative min-w-0 rounded-xl border border-mist-200 p-2"><a href={`${imageUrl(path)}`} target="_blank" rel="noopener noreferrer"><img src={`${imageUrl(path)}`} alt="Saved source attachment" className="h-28 w-full rounded-lg object-cover" /></a><button type="button" onClick={() => form.setData('existing_source_images', form.data.existing_source_images.filter((item: string) => item !== path))} className="mt-2 text-xs font-bold text-red-700">Remove image</button></div>)}</div>}
                <label className="grid gap-1 text-sm font-semibold">Upload source images<input type="file" accept="image/jpeg,image/png,image/webp" multiple className="field h-auto py-2" onChange={(event) => { const selected = Array.from(event.target.files || []); form.setData('source_images', [...form.data.source_images, ...selected].slice(0, 6 - form.data.existing_source_images.length)); event.target.value = ''; }} /></label>
                {form.data.source_images.length > 0 && <PendingPreviews files={form.data.source_images} onRemove={(index) => form.setData('source_images', form.data.source_images.filter((_: File, i: number) => i !== index))} />}
                <p className="text-xs text-ink-3">{form.data.existing_source_images.length + form.data.source_images.length} / 6 images selected.</p>
                {(form.errors as any).source_images && <small className="text-red-700">{(form.errors as any).source_images}</small>}
            </section>

            <div className="flex flex-wrap gap-5 text-sm"><label className="flex items-center gap-2"><input type="checkbox" checked={form.data.is_rolling} onChange={(event) => form.setData('is_rolling', event.target.checked)} />Rolling / no fixed deadline</label><label className="flex items-center gap-2"><input type="checkbox" checked={form.data.is_featured} onChange={(event) => form.setData('is_featured', event.target.checked)} />Featured</label></div>
            <div className="flex flex-wrap items-center gap-3 border-t border-mist-100 pt-4"><button disabled={form.processing} className="btn btn-primary w-full sm:w-fit">{form.processing ? 'Saving…' : 'Save draft'}</button>{form.errors.publish && <p className="text-sm text-red-700">{form.errors.publish}</p>}</div>
        </form>

        {entry && <div className="mt-5 flex flex-wrap gap-2"> <button onClick={() => form.post(`/admin/entries/${entry.id}/verify`)} className="btn btn-outline btn-small">Mark as verified today</button>{entry.is_published ? <button onClick={() => form.post(`/admin/entries/${entry.id}/unpublish`)} className="btn btn-outline btn-small">Unpublish</button> : <button onClick={() => form.post(`/admin/entries/${entry.id}/publish`)} className="btn btn-lime btn-small">Publish</button>}{entry.is_archived ? <button onClick={() => form.post(`/admin/entries/${entry.id}/restore`)} className="btn btn-outline btn-small">Restore</button> : <button onClick={() => form.post(`/admin/entries/${entry.id}/archive`)} className="btn btn-outline btn-small">Archive</button>}</div>}
        <Link href="/admin/entries" className="mt-4 inline-block text-sm font-bold text-pine-700">← Back to entries</Link>
    </AdminLayout>;
}
