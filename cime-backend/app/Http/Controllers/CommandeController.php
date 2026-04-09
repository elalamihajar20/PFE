<?php

namespace App\Http\Controllers;
use App\Models\Commande; 

use Illuminate\Http\Request;

class CommandeController extends Controller
{
    public function store(Request $request)
    {
        $request->validate([
            'nom' => 'required|string|max:255',
            'prenom' => 'required|string|max:255',
            'email' => 'required|email|max:255',
            'telephone' => 'required|string|max:20',
            'text' => 'required|string|max:255',
            'couleur' => 'required|string|max:50',
            'message' => 'required|string'
        ]);

        $commande = Commande::create([
            'nom' => $request->nom,
            'prenom' => $request->prenom,
            'email' => $request->email,
            'telephone' => $request->telephone,
            'text' => $request->text,
            'couleur' => $request->couleur,
            'message' => $request->message
        ]);

        return response()->json([
            'message' => 'Commande enregistrée avec succès',
            'data' => $commande
        ]);
    }

}
