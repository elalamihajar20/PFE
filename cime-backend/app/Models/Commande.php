<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Commande extends Model
{
    use HasFactory;

    protected $table = 'commandes';  // اسم الجدول فالـ MySQL

    // الحقول اللي مسموح نملأوهم من React
    protected $fillable = [
    'nom',
    'prenom',
    'email',
    'telephone',
    'text',
    'couleur',
    'message'
];
}