<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreOfficeRequest;
use App\Http\Requests\UpdateOfficeRequest;
use App\Models\Office;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Gate;
use Inertia\Inertia;
use Inertia\Response;

class OfficeController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(): Response
    {
        Gate::authorize('viewAny', Office::class);

        return Inertia::render('offices/index', [
            'offices' => Office::query()
                ->select(['id', 'name', 'acronym', 'parent_id', 'is_active'])
                ->with('parent:id,name')
                ->orderBy('name')
                ->get(),
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create(): Response
    {
        Gate::authorize('create', Office::class);

        return Inertia::render('offices/create', [
            'parentOffices' => $this->officeOptions(),
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(StoreOfficeRequest $request): RedirectResponse
    {
        Office::create($request->validated());

        return to_route('offices.index')->with('success', 'Office created.');
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Office $office): Response
    {
        Gate::authorize('update', $office);

        return Inertia::render('offices/edit', [
            'office' => $office->only(['id', 'name', 'acronym', 'parent_id', 'is_active']),
            'parentOffices' => $this->officeOptions($office),
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(UpdateOfficeRequest $request, Office $office): RedirectResponse
    {
        $office->update($request->validated());

        return to_route('offices.index')->with('success', 'Office updated.');
    }

    /**
     * Remove the specified resource from storage.
     */
    private function officeOptions(?Office $excludedOffice = null): array
    {
        return Office::query()
            ->select(['id', 'name', 'acronym'])
            ->where('is_active', true)
            ->when($excludedOffice, fn ($query) => $query->whereKeyNot($excludedOffice->id))
            ->orderBy('name')
            ->get()
            ->toArray();
    }
}
