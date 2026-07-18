<?php

namespace App\Http\Controllers;

use App\Enums\UserRole;
use App\Http\Requests\StoreUserRequest;
use App\Http\Requests\UpdateUserRequest;
use App\Models\Office;
use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Arr;
use Illuminate\Support\Facades\Gate;
use Inertia\Inertia;
use Inertia\Response;

class UserController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(): Response
    {
        Gate::authorize('viewAny', User::class);

        return Inertia::render('users/index', [
            'users' => User::query()
                ->select(['id', 'office_id', 'name', 'email', 'role', 'position_title', 'contact_number', 'is_active'])
                ->with('office:id,name,acronym')
                ->orderBy('name')
                ->get(),
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create(): Response
    {
        Gate::authorize('create', User::class);

        return Inertia::render('users/create', $this->formOptions());
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(StoreUserRequest $request): RedirectResponse
    {
        User::create($request->validated());

        return to_route('users.index')->with('success', 'User created.');
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(User $user): Response
    {
        Gate::authorize('update', $user);

        return Inertia::render('users/edit', [
            ...$this->formOptions($user),
            'managedUser' => $user->only([
                'id', 'office_id', 'name', 'email', 'role', 'position_title', 'contact_number', 'is_active',
            ]),
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(UpdateUserRequest $request, User $user): RedirectResponse
    {
        $attributes = $request->validated();

        if (blank($attributes['password'] ?? null)) {
            $attributes = Arr::except($attributes, ['password']);
        }

        $user->update($attributes);

        return to_route('users.index')->with('success', 'User updated.');
    }

    /**
     * Remove the specified resource from storage.
     */
    private function formOptions(?User $user = null): array
    {
        return [
            'offices' => Office::query()
                ->select(['id', 'name', 'acronym'])
                ->where(fn ($query) => $query->where('is_active', true)
                    ->when($user?->office_id, fn ($query, $officeId) => $query->orWhereKey($officeId)))
                ->orderBy('name')
                ->get(),
            'roles' => collect(UserRole::cases())
                ->map(fn (UserRole $role) => ['value' => $role->value, 'label' => $role->label()]),
        ];
    }
}
