<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Message;

class MessageController extends Controller
{
    /
    public function index()
    {
        return Message::all();
    }

  
    public function store(Request $request)
    {
        return Message::create($request->all());
    }

 
    public function show($id)
    {
        return Message::findOrFail($id);
    }

    
    public function destroy($id)
    {
        $message = Message::findOrFail($id);
        $message->delete();
        return response()->json(['message' => 'Message supprimé']);
    }
}
