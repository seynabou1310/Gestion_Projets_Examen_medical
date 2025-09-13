<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Payment;

class PaymentController extends Controller
{
    // Liste tous les paiements
    public function index()
    {
        return Payment::all();
    }

    // Créer un paiement (simulé)
    public function store(Request $request)
    {
        return Payment::create($request->all());
    }

    // Afficher un paiement
    public function show($id)
    {
        return Payment::findOrFail($id);
    }

    // Mettre à jour le statut du paiement
    public function update(Request $request, $id)
    {
        $payment = Payment::findOrFail($id);
        $payment->update($request->all());
        return $payment;
    }

    // Supprimer un paiement
    public function destroy($id)
    {
        $payment = Payment::findOrFail($id);
        $payment->delete();
        return response()->json(['message' => 'Paiement supprimé']);
    }
}
