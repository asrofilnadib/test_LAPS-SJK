<?php

use App\Http\Controllers\Api\LegalCaseController;
use Illuminate\Support\Facades\Route;

Route::prefix('legal-cases')->group(function (): void {
    Route::post('/', [LegalCaseController::class, 'store'])->name('cases.store');
    Route::patch('/{legalCase}', [LegalCaseController::class, 'update'])->name('cases.update');
    Route::put('/{legalCase}/details', [LegalCaseController::class, 'updateDetails'])->name('cases.update-details');
    Route::delete('/{legalCase}', [LegalCaseController::class, 'destroy'])->name('cases.destroy');
});
