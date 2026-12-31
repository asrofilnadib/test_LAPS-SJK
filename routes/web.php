<?php

use App\Http\Controllers\LegalCaseController;
use Illuminate\Support\Facades\Route;

Route::get('/', [LegalCaseController::class, 'index'])->name('cases.index');
Route::patch('/legal-cases/{legalCase}', [LegalCaseController::class, 'update'])->name('cases.update');
