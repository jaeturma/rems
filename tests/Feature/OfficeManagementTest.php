<?php

use App\Models\Office;
use App\Models\User;

test('administrators can view and create offices', function () {
    $administrator = User::factory()->administrator()->create();

    $this->actingAs($administrator)->get(route('offices.index'))->assertOk();

    $response = $this->actingAs($administrator)->post(route('offices.store'), [
        'name' => 'Office of the Schools Division Superintendent',
        'acronym' => 'OSDS',
        'parent_id' => null,
        'is_active' => true,
    ]);

    $response->assertRedirect(route('offices.index'));
    expect(Office::where('acronym', 'OSDS')->first())
        ->not->toBeNull()
        ->is_active->toBeTrue();
});

test('regular users are denied office management', function () {
    $user = User::factory()->create();

    $this->actingAs($user)->get(route('offices.index'))->assertForbidden();
    $this->actingAs($user)->post(route('offices.store'), [])->assertForbidden();
});

test('office validation requires unique valid details', function () {
    $administrator = User::factory()->administrator()->create();
    Office::factory()->create(['acronym' => 'CID']);

    $response = $this->actingAs($administrator)->post(route('offices.store'), [
        'name' => '',
        'acronym' => 'CID',
        'parent_id' => 999999,
        'is_active' => 'invalid',
    ]);

    $response->assertSessionHasErrors(['name', 'acronym', 'parent_id', 'is_active']);
});
