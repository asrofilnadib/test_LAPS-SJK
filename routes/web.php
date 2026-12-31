<?php

use App\Http\Controllers\LegalCaseController;
use Illuminate\Support\Facades\Route;

Route::get('/', [LegalCaseController::class, 'index'])->name('cases.index');
Route::post('/legal-cases', [LegalCaseController::class, 'store'])->name('cases.store');
Route::patch('/legal-cases/{legalCase}', [LegalCaseController::class, 'update'])->name('cases.update');
Route::put('/legal-cases/{legalCase}/details', [LegalCaseController::class, 'updateDetails'])->name('cases.update-details');
Route::delete('/legal-cases/{legalCase}', [LegalCaseController::class, 'destroy'])->name('cases.destroy');
