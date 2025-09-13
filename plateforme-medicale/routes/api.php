<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\API\UserController;
use App\Http\Controllers\API\DoctorController;
use App\Http\Controllers\API\AppointmentController;
use App\Http\Controllers\API\PaymentController;
use App\Http\Controllers\API\MessageController;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
| Ici tu définis toutes les routes exposées par ton API Laravel.
| Elles sont accessibles depuis ton frontend Angular.
|--------------------------------------------------------------------------
*/


Route::post('/register', [UserController::class, 'register']); 
Route::post('/login', [UserController::class, 'login']);      
Route::middleware('auth:sanctum')->post('/logout', [UserController::class, 'logout']); 
Route::middleware('auth:sanctum')->get('/user', [UserController::class, 'user']);     
Route::middleware('auth:sanctum')->apiResource('users', UserController::class);
Route::middleware('auth:sanctum')->apiResource('doctors', DoctorController::class);
Route::middleware('auth:sanctum')->get('doctors/specialty/{id}', [DoctorController::class, 'getBySpecialty']);
Route::middleware('auth:sanctum')->apiResource('appointments', AppointmentController::class);
Route::middleware('auth:sanctum')->patch('appointments/{id}/validate', [AppointmentController::class, 'validateAppointment']);
Route::middleware('auth:sanctum')->patch('appointments/{id}/refuse', [AppointmentController::class, 'refuseAppointment']);
Route::middleware('auth:sanctum')->apiResource('payments', PaymentController::class);
Route::middleware('auth:sanctum')->apiResource('messages', MessageController::class);
