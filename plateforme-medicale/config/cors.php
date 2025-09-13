<?php

return [

    /*
    |--------------------------------------------------------------------------
    | Cross-Origin Resource Sharing (CORS) Configuration
    |--------------------------------------------------------------------------
    |
    | Ici on configure les règles CORS pour autoriser Angular (http://localhost:4200)
    | à communiquer avec Laravel API.
    |
    */

    // Autoriser uniquement l'API et CSRF cookie
    'paths' => ['api/*', 'sanctum/csrf-cookie'],

    // Autoriser toutes les méthodes (GET, POST, PUT, DELETE, etc.)
    'allowed_methods' => ['*'],

    // ⚠️ Important : ton frontend Angular
    'allowed_origins' => ['http://localhost:4200'],

    'allowed_origins_patterns' => [],

    // Autoriser tous les headers (Authorization, Content-Type…)
    'allowed_headers' => ['*'],

    'exposed_headers' => [],

    'max_age' => 0,

    // Supporte les cookies et tokens (Bearer)
    'supports_credentials' => true,

];
