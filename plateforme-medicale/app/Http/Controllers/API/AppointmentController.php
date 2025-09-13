<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Appointment;

class AppointmentController extends Controller
{
    // Liste tous les rendez-vous
    public function index()
    {
        return Appointment::all();
    }

    // Créer un rendez-vous
    public function store(Request $request)
    {
        return Appointment::create($request->all());
    }

    // Afficher un rendez-vous
    public function show($id)
    {
        return Appointment::findOrFail($id);
    }

    // Mettre à jour un rendez-vous
    public function update(Request $request, $id)
    {
        $appointment = Appointment::findOrFail($id);
        $appointment->update($request->all());
        return $appointment;
    }

    // Supprimer un rendez-vous
    public function destroy($id)
    {
        $appointment = Appointment::findOrFail($id);
        $appointment->delete();
        return response()->json(['message' => 'Rendez-vous supprimé']);
    }

    // Valider un rendez-vous
    public function validateAppointment($id)
    {
        $appointment = Appointment::findOrFail($id);
        $appointment->status = 'confirmé';
        $appointment->save();
        return $appointment;
    }

    // Refuser un rendez-vous
    public function refuseAppointment($id)
    {
        $appointment = Appointment::findOrFail($id);
        $appointment->status = 'refusé';
        $appointment->save();
        return $appointment;
    }
}
