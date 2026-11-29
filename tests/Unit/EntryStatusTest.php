<?php
namespace Tests\Unit;
use App\Models\Entry;use PHPUnit\Framework\TestCase;
class EntryStatusTest extends TestCase{public function test_rolling_entry_is_ongoing():void{$entry=new Entry(['entry_type'=>'scholarship','is_rolling'=>true]);$this->assertSame('Ongoing',$entry->status);}public function test_tes_entry_without_deadline_is_notice():void{$entry=new Entry(['entry_type'=>'tes_update','is_rolling'=>false]);$this->assertSame('Notice',$entry->status);}public function test_unverified_entry_is_stale():void{$entry=new Entry();$this->assertTrue($entry->is_stale);}}
