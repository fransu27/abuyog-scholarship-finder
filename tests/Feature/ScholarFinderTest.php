<?php
namespace Tests\Feature;
use App\Models\Entry;use App\Models\User;use Illuminate\Foundation\Testing\RefreshDatabase;use Tests\TestCase;
class ScholarFinderTest extends TestCase{use RefreshDatabase;
 private function admin():User{return User::create(['name'=>'Admin','email'=>'admin@example.test','password'=>'secret-password','role'=>'admin']);}
 private function entry(array $extra=[]):Entry{return Entry::create(array_merge(['entry_type'=>'scholarship','title'=>'Sample Scholarship','slug'=>'sample-scholarship','provider_name'=>'Verified Provider','provider_type'=>'National Government','education_levels'=>['College'],'support_types'=>['Tuition'],'fields_of_study'=>[],'summary'=>'A test-only entry.','requirements'=>[],'official_url'=>'https://example.gov.ph/scholarship','is_published'=>false,'is_archived'=>false],$extra));}
 public function test_public_home_and_browse_are_available():void{$this->get('/')->assertOk();$this->get('/browse')->assertOk();}
 public function test_entry_cannot_be_published_until_verified():void{$admin=$this->admin();$entry=$this->entry();$this->actingAs($admin)->post('/admin/entries/'.$entry->id.'/publish')->assertStatus(422);$entry->update(['last_verified_at'=>now(),'verified_by'=>$admin->id]);$this->actingAs($admin)->post('/admin/entries/'.$entry->id.'/publish')->assertRedirect();$this->assertTrue($entry->fresh()->is_published);}
 public function test_public_entry_view_and_official_redirect_are_tracked():void{$entry=$this->entry(['is_published'=>true,'last_verified_at'=>now()]);$this->get('/entries/'.$entry->slug)->assertOk();$this->assertSame(1,$entry->fresh()->view_count);$this->get('/go/'.$entry->slug)->assertRedirect('https://example.gov.ph/scholarship');$this->assertSame(1,$entry->fresh()->click_count);}
 public function test_non_admin_cannot_access_admin_routes():void{$user=User::create(['name'=>'Regular','email'=>'user@example.test','password'=>'secret-password','role'=>'user']);$this->actingAs($user)->get('/admin')->assertForbidden();}
}
