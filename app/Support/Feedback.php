<?php

namespace App\Support;

use Illuminate\Support\Facades\DB;

/**
 * Where the "Share feedback" buttons on the public site point.
 *
 * HOW TO CHANGE THE LINK (pick ONE):
 *   A) No code: sign in at /admin/login > Settings > "Student feedback survey URL" > paste your
 *      Google Form link > Save. A saved value there always wins over the line below.
 *   B) Code: replace DEFAULT_URL below with your Google Form link (e.g. https://forms.gle/xxxxxxxx),
 *      commit, and redeploy. Only works while the admin Settings field is empty.
 */
class Feedback
{
    // >>> Student feedback Google Form (change here if the form link ever changes) <<<
    public const DEFAULT_URL = 'https://forms.gle/KvRfcmfbGsFMAkuJ9';

    public static function url(): string
    {
        try {
            $saved = DB::table('settings')->where('key', 'survey_url')->value('value');
        } catch (\Throwable $e) {
            $saved = null;
        }

        return filled($saved) ? $saved : self::DEFAULT_URL;
    }
}
