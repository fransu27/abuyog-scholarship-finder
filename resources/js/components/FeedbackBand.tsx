import { ExternalLink, MessageSquare } from 'lucide-react';

type FeedbackBandProps = {
    url: string;
};

/**
 * Site-wide "Share feedback" call-to-action shown above the footer on public pages.
 * The link comes from app/Support/Feedback.php (or Admin > Settings) via the shared
 * `feedbackUrl` Inertia prop - do not hard-code the Google Form link here.
 */
export default function FeedbackBand({ url }: FeedbackBandProps) {
    return (
        <section className="section-inner feedback-band" aria-labelledby="feedback-band-title">
            <span className="feedback-band-icon" aria-hidden="true"><MessageSquare size={22} /></span>
            <div className="feedback-band-copy">
                <h2 id="feedback-band-title">Help us make this better</h2>
                <p>Found something useful, confusing, or missing? Tell us in a 2-minute anonymous form.</p>
            </div>
            <a href={url} target="_blank" rel="noopener noreferrer" className="btn btn-primary feedback-band-button">
                Share feedback <ExternalLink size={16} aria-hidden="true" />
            </a>
        </section>
    );
}
