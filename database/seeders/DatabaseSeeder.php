<?php
namespace Database\Seeders;use Illuminate\Database\Seeder;use Illuminate\Support\Facades\DB;
class DatabaseSeeder extends Seeder{public function run():void{$this->call(AdminSeeder::class);DB::table('settings')->updateOrInsert(['key'=>'survey_url'],['value'=>'','created_at'=>now(),'updated_at'=>now()]);DB::table('settings')->updateOrInsert(['key'=>'tes_official_url'],['value'=>'','created_at'=>now(),'updated_at'=>now()]);}}
