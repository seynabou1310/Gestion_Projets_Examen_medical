<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Doctor;

class DoctorController extends Controller
{
    
    public function index()
    {
        return Doctor::all();
    }


    public function store(Request $request)
    {
        return Doctor::create($request->all());
    }

   
    public function show($id)
    {
        return Doctor::findOrFail($id);
    }

    
    public function update(Request $request, $id)
    {
        $doctor = Doctor::findOrFail($id);
        $doctor->update($request->all());
        return $doctor;
    }

    
    public function destroy($id)
    {
        $doctor = Doctor::findOrFail($id);
        $doctor->delete();
        return response()->json(['message' => 'Médecin supprimé']);
    }

   
    public function getBySpecialty($id)
    {
        return Doctor::where('specialty_id', $id)->get();
    }
}
