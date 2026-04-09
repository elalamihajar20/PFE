<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\CommandeController;
use Illuminate\Http\Request;

Route::post('/commandes', [CommandeController::class, 'store']);