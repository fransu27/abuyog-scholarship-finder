<?php
namespace Tests\Feature;
use App\Models\Entry;use App\Models\User;use Illuminate\Foundation\Testing\RefreshDatabase;use Illuminate\Http\UploadedFile;use Illuminate\Support\Facades\Storage;use Tests\TestCase;
class ScholarFinderTest extends TestCase{use RefreshDatabase;
 private function admin():User{return User::create(['name'=>'Admin','email'=>'admin@example.test','password'=>'secret-password','role'=>'admin']);}
 private function entry(array $extra=[]):Entry{return Entry::create(array_merge(['entry_type'=>'scholarship','title'=>'Sample Scholarship','slug'=>'sample-scholarship','provider_name'=>'Verified Provider','provider_type'=>'National Government','education_levels'=>['College'],'support_types'=>['Tuition'],'fields_of_study'=>[],'summary'=>'A test-only entry.','requirements'=>[],'official_url'=>'https://example.gov.ph/scholarship','is_published'=>false,'is_archived'=>false],$extra));}
 public function test_public_home_and_browse_are_available():void{$this->get('/')->assertOk();$this->get('/browse')->assertOk();}
 public function test_entry_cannot_be_published_until_verified():void{$admin=$this->admin();$entry=$this->entry();$this->actingAs($admin)->post('/admin/entries/'.$entry->id.'/publish')->assertRedirect()->assertSessionHasErrors('publish');$entry->update(['last_verified_at'=>now(),'verified_by'=>$admin->id]);$this->actingAs($admin)->post('/admin/entries/'.$entry->id.'/publish')->assertRedirect();$this->assertTrue($entry->fresh()->is_published);}
 public function test_public_entry_view_and_official_redirect_are_tracked():void{$entry=$this->entry(['is_published'=>true,'last_verified_at'=>now()]);$this->get('/entries/'.$entry->slug)->assertOk();$this->assertSame(1,$entry->fresh()->view_count);$this->get('/go/'.$entry->slug)->assertRedirect('https://example.gov.ph/scholarship');$this->assertSame(1,$entry->fresh()->click_count);}
 public function test_non_admin_cannot_access_admin_routes():void{$user=User::create(['name'=>'Regular','email'=>'user@example.test','password'=>'secret-password','role'=>'user']);$this->actingAs($user)->get('/admin')->assertForbidden();}
 public function test_admin_can_save_multiple_source_credits_and_source_images():void{
  Storage::fake('public');$admin=$this->admin();
  $response=$this->actingAs($admin)->post('/admin/entries',[
   'entry_type'=>'scholarship','title'=>'Source Credit Test','provider_name'=>'Test Provider','provider_type'=>'National Government',
   'education_levels'=>['College'],'support_types'=>['Tuition'],'fields_of_study'=>[],'summary'=>'A test entry with references.',
   'requirements'=>[],'official_url'=>'https://example.gov.ph/program','source_links'=>[
    ['label'=>'Official Facebook announcement','platform'=>'Facebook','url'=>'https://www.facebook.com/example/posts/123'],
    ['label'=>'Official website','platform'=>'Website','url'=>'https://example.gov.ph/program'],
   ],'source_images'=>[UploadedFile::fake()->image('announcement.png')]
  ]);
  $response->assertRedirect();$entry=Entry::where('title','Source Credit Test')->firstOrFail();
  $this->assertCount(2,$entry->source_links);$this->assertCount(1,$entry->source_images);
  Storage::disk('public')->assertExists($entry->source_images[0]);
 }

}
