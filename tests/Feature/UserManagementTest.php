<?php

use App\Enums\UserRole;
use App\Models\Office;
use App\Models\User;

test('administrators can create users with office and role assignments', function () {
    $administrator = User::factory()->administrator()->create();
    $office = Office::factory()->create();

    $response = $this->actingAs($administrator)->post(route('users.store'), [
        'name' => 'Juan Dela Cruz',
        'email' => 'juan@example.com',
        'office_id' => $office->id,
        'role' => UserRole::Approver->value,
        'position_title' => 'Education Program Supervisor',
        'contact_number' => '09171234567',
        'is_active' => true,
        'password' => 'password',
        'password_confirmation' => 'password',
    ]);

    $response->assertRedirect(route('users.index'));
    $managedUser = User::where('email', 'juan@example.com')->firstOrFail();

    expect($managedUser->office->is($office))->toBeTrue()
        ->and($managedUser->role)->toBe(UserRole::Approver)
        ->and($managedUser->is_active)->toBeTrue();
});

test('administrators can update assignments roles and active status', function () {
    $administrator = User::factory()->administrator()->create();
    $managedUser = User::factory()->create();
    $newOffice = Office::factory()->create();

    $response = $this->actingAs($administrator)->put(route('users.update', $managedUser), [
        'name' => $managedUser->name,
        'email' => $managedUser->email,
        'office_id' => $newOffice->id,
        'role' => UserRole::Dispatcher->value,
        'position_title' => null,
        'contact_number' => null,
        'is_active' => false,
        'password' => null,
        'password_confirmation' => null,
    ]);

    $response->assertRedirect(route('users.index'));
    expect($managedUser->refresh()->office->is($newOffice))->toBeTrue()
        ->and($managedUser->role)->toBe(UserRole::Dispatcher)
        ->and($managedUser->is_active)->toBeFalse();
});

test('regular users are denied user management', function () {
    $user = User::factory()->create();

    $this->actingAs($user)->get(route('users.index'))->assertForbidden();
    $this->actingAs($user)->post(route('users.store'), [])->assertForbidden();
});

test('user validation requires an active office and valid role', function () {
    $administrator = User::factory()->administrator()->create();
    $inactiveOffice = Office::factory()->create(['is_active' => false]);

    $response = $this->actingAs($administrator)->post(route('users.store'), [
        'name' => '',
        'email' => 'not-an-email',
        'office_id' => $inactiveOffice->id,
        'role' => 'invalid-role',
        'is_active' => true,
        'password' => 'short',
        'password_confirmation' => 'different',
    ]);

    $response->assertSessionHasErrors(['name', 'email', 'office_id', 'role', 'password']);
});
