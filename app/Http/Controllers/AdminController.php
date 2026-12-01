<?php
namespace App\Http\Controllers;
use App\Models\Entry; use App\Models\EntryImage; use Illuminate\Http\Request; use Illuminate\Support\Str; use Illuminate\Support\Facades\DB; use Illuminate\Support\Facades\Storage; use Illuminate\Validation\Rule; use Inertia\Inertia;
class AdminController extends Controller {
 public function dashboard(){return Inertia::render('Admin/Dashboard',['stats'=>['published'=>Entry::where('is_published',true)->where('is_archived',false)->count(),'archived'=>Entry::where('is_archived',true)->count(),'suggestions'=>DB::table('suggestions')->where('status','pending')->count(),'reports'=>DB::table('link_reports')->where('resolved',false)->count(),'views'=>Entry::sum('view_count'),'clicks'=>Entry::sum('click_count')],'checking'=>Entry::where('is_published',true)->where(fn($q)=>$q->whereNull('last_verified_at')->orWhere('last_verified_at','<',now()->subDays(30))->orWhere(fn($d)=>$d->whereNotNull('deadline_date')->whereDate('deadline_date','<',today())))->latest()->take(8)->get()]);}
 public function entries(Request $r){$q=Entry::query()->when($r->q,fn($x)=>$x->where('title','like','%'.$r->q.'%'))->when($r->archived==='1',fn($x)=>$x->where('is_archived',true),fn($x)=>$x->where('is_archived',false));return Inertia::render('Admin/Entries/Index',['entries'=>$q->latest()->paginate(12)->withQueryString(),'filters'=>$r->only('q','archived')]);}
 public function create(){return Inertia::render('Admin/Entries/Form',['entry'=>null,'lookups'=>Entry::lookups()]);}
 public function edit(Entry $entry){return Inertia::render('Admin/Entries/Form',['entry'=>$entry,'lookups'=>Entry::lookups()]);}
 private function data(Request $r,?Entry $entry=null){
  $v=$r->validate([
   'entry_type'=>['required',Rule::in(['scholarship','tes_update','financial_aid','other'])],
   'title'=>'required|string|max:180','provider_name'=>'required|string|max:180',
   'provider_type'=>['required',Rule::in(Entry::lookups()['provider_types'])],
   'education_levels'=>'array','education_levels.*'=>'string|max:80',
   'support_types'=>'array','support_types.*'=>'string|max:80',
   'fields_of_study'=>'array','fields_of_study.*'=>'string|max:100',
   'summary'=>'required|string|max:5000','eligibility'=>'nullable|string|max:5000',
   'requirements'=>'array','requirements.*'=>'string|max:500','how_to_apply'=>'nullable|string|max:5000',
   'official_url'=>['required','url','max:2048',function($a,$value,$fail){if(!in_array(parse_url($value,PHP_URL_SCHEME),['http','https']))$fail('The official URL must use http or https.');}],
   'source_links'=>'nullable|array|max:10','source_links.*.label'=>'required_with:source_links|string|max:120',
   'source_links.*.platform'=>'nullable|string|max:80',
   'source_links.*.url'=>['required_with:source_links','url','max:2048',function($a,$value,$fail){if($value && !in_array(parse_url($value,PHP_URL_SCHEME),['http','https']))$fail('Source links must use http or https.');}],
   'source_images'=>'nullable|array|max:6','source_images.*'=>'image|mimes:jpg,jpeg,png,webp|max:5120',
   'existing_source_images'=>'nullable|array|max:6','existing_source_images.*'=>'string|max:255',
   'posted_date'=>'nullable|date','deadline_date'=>'nullable|date','is_rolling'=>'boolean','is_featured'=>'boolean'
  ]);
  if(count($v['existing_source_images']??[])+count($v['source_images']??[])>6)throw \Illuminate\Validation\ValidationException::withMessages(['source_images'=>'You can attach up to 6 source images per entry.']);
  $v['source_links']=array_values(array_filter($v['source_links']??[],fn($source)=>!empty($source['label'])&&!empty($source['url'])));
  unset($v['source_images'],$v['existing_source_images']);
  $v['slug']=Str::slug($v['title']).'-'.Str::lower(Str::random(5));if($entry)$v['slug']=$entry->slug;return $v;
 }
 private function saveSourceImages(Request $r,?Entry $entry=null):array{
  EntryImage::ensureTable();
  $old=$entry?($entry->source_images??[]):[];
  $requested=$r->input('existing_source_images',[]);
  $keep=array_values(array_intersect($old,is_array($requested)?$requested:[]));
  foreach(array_diff($old,$keep) as $removed){Storage::disk('public')->delete($removed);EntryImage::where('path',$removed)->delete();}
  // Store in the database (not on disk) so images survive Wasmer redeploys/restarts.
  foreach($r->file('source_images',[]) as $image){
   $path='entries/sources/'.Str::lower(Str::random(40)).'.'.($image->guessExtension()?:'jpg');
   EntryImage::create(['path'=>$path,'mime'=>$image->getMimeType()?:'image/jpeg','data'=>base64_encode(file_get_contents($image->getRealPath()))]);
   $keep[]=$path;
  }
  return array_values(array_unique($keep));
 }
 public function store(Request $r){$data=$this->data($r);$data['source_images']=$this->saveSourceImages($r);$e=Entry::create($data);return redirect()->route('admin.entries.edit',$e)->with('success','Entry saved as draft.');}
 public function update(Request $r,Entry $entry){$data=$this->data($r,$entry);$data['source_images']=$this->saveSourceImages($r,$entry);$entry->update($data);return back()->with('success','Entry updated.');}
 public function verify(Entry $entry){$entry->update(['last_verified_at'=>now(),'verified_by'=>auth()->id()]);return back()->with('success','Verification date updated.');}
 public function publish(Entry $entry){if(!$entry->official_url)return back()->withErrors(['publish'=>'Add an official URL before publishing.']);if(!$entry->last_verified_at)return back()->withErrors(['publish'=>'Verify this entry against its source before publishing.']);$entry->update(['is_published'=>true]);return back()->with('success','Entry published.');}
 public function unpublish(Entry $entry){$entry->update(['is_published'=>false]);return back()->with('success','Entry unpublished.');}
 public function archive(Entry $entry){$entry->update(['is_archived'=>true,'is_published'=>false]);return back()->with('success','Entry archived.');}
 public function restore(Entry $entry){$entry->update(['is_archived'=>false]);return back()->with('success','Entry restored as draft.');}
 public function suggestions(){return Inertia::render('Admin/Suggestions',['items'=>DB::table('suggestions')->latest()->paginate(15)]);}
 public function suggestion(Request $r,int $id){$r->validate(['action'=>'required|in:approve,reject']);$s=DB::table('suggestions')->where('id',$id)->first();abort_unless($s,404);if($r->action==='approve'){ $e=Entry::create(['entry_type'=>'other','title'=>$s->title,'slug'=>Str::slug($s->title).'-'.Str::lower(Str::random(5)),'provider_name'=>'To be confirmed','provider_type'=>'Private','education_levels'=>[],'support_types'=>[],'fields_of_study'=>[],'summary'=>$s->note??'Draft created from a public suggestion. Verify and complete this entry before publishing.','requirements'=>[],'official_url'=>$s->official_url,'is_published'=>false]); } DB::table('suggestions')->where('id',$id)->update(['status'=>$r->action==='approve'?'approved':'rejected','updated_at'=>now()]);return back()->with('success','Suggestion '.$r->action.'d.');}
 public function reports(){return Inertia::render('Admin/Reports',['items'=>DB::table('link_reports')->join('entries','entries.id','=','link_reports.entry_id')->select('link_reports.*','entries.title')->latest('link_reports.created_at')->paginate(15)]);}
 public function resolveReport(int $id){DB::table('link_reports')->where('id',$id)->update(['resolved'=>true,'updated_at'=>now()]);return back()->with('success','Report marked resolved.');}
 public function settings(){return Inertia::render('Admin/Settings',['settings'=>DB::table('settings')->pluck('value','key')]);}
 public function saveSettings(Request $r){$urlRule=['nullable','url','max:2048',function($a,$v,$fail){if($v && !in_array(parse_url($v,PHP_URL_SCHEME),['http','https']))$fail('The URL must use http or https.');}];$v=$r->validate(['survey_url'=>$urlRule,'tes_official_url'=>$urlRule]);foreach($v as $k=>$value)DB::table('settings')->updateOrInsert(['key'=>$k],['value'=>$value,'updated_at'=>now(),'created_at'=>now()]);return back()->with('success','Settings saved.');}
 public function lookups(){return Inertia::render('Admin/Lookups',['lookups'=>Entry::lookups()]);}
 public function saveLookups(Request $r){$v=$r->validate(['education_levels'=>'array','education_levels.*'=>'string|max:100','support_types'=>'array','support_types.*'=>'string|max:100','provider_types'=>'array','provider_types.*'=>'string|max:100','fields_of_study'=>'array','fields_of_study.*'=>'string|max:100']);foreach(['education_levels','support_types','provider_types','fields_of_study'] as $key)DB::table('settings')->updateOrInsert(['key'=>'lookup_'.$key],['value'=>json_encode(array_values($v[$key]??[])),'updated_at'=>now(),'created_at'=>now()]);return back()->with('success','Lookup lists saved.');}
}
