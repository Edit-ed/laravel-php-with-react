<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use App\Models\Category;

class Note extends Model
{
    //
    protected $fillable = ['title', 'content'];
    
    public function categories() {
    return $this->belongsToMany(Category::class, 'note_categories');   
    }
}