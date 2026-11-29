<?php
namespace Database\Seeders;use App\Models\User;use Illuminate\Database\Seeder;
class AdminSeeder extends Seeder{public function run():void{foreach(config('scholarfinder.admins',[]) as $admin){$name=$admin['name']??null;$email=$admin['email']??null;$password=$admin['password']??null;if($name&&$email&&$password)User::updateOrCreate(['email'=>$email],['name'=>$name,'password'=>$password,'role'=>'admin']);}}}
