import { Form, Link } from '@inertiajs/react';
import type { ReactNode } from 'react';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { index } from '@/routes/users';

type Option = { value: string; label: string };
type OfficeOption = { id: number; name: string; acronym: string };

export type ManagedUser = {
    id: number;
    office_id: number | null;
    name: string;
    email: string;
    role: string | null;
    position_title: string | null;
    contact_number: string | null;
    is_active: boolean;
};

export function UserForm({
    action,
    managedUser,
    offices,
    roles,
}: {
    action: { action: string; method: 'post' | 'put' | 'patch' };
    managedUser?: ManagedUser;
    offices: OfficeOption[];
    roles: Option[];
}) {
    return (
        <Form {...action} className="grid max-w-2xl gap-6">
            {({ processing, errors }) => (
                <>
                    <Field label="Full name" error={errors.name}>
                        <Input
                            name="name"
                            defaultValue={managedUser?.name}
                            required
                            autoComplete="name"
                        />
                    </Field>
                    <Field label="Email address" error={errors.email}>
                        <Input
                            name="email"
                            type="email"
                            defaultValue={managedUser?.email}
                            required
                            autoComplete="username"
                        />
                    </Field>
                    <Field label="Office" error={errors.office_id}>
                        <select
                            name="office_id"
                            defaultValue={managedUser?.office_id ?? ''}
                            required
                            className="h-9 w-full rounded-md border border-input bg-background px-3 text-sm shadow-xs outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50"
                        >
                            <option value="" disabled>
                                Select an office
                            </option>
                            {offices.map((office) => (
                                <option key={office.id} value={office.id}>
                                    {office.name} ({office.acronym})
                                </option>
                            ))}
                        </select>
                    </Field>
                    <Field label="Primary role" error={errors.role}>
                        <select
                            name="role"
                            defaultValue={managedUser?.role ?? ''}
                            required
                            className="h-9 w-full rounded-md border border-input bg-background px-3 text-sm shadow-xs outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50"
                        >
                            <option value="" disabled>
                                Select a role
                            </option>
                            {roles.map((role) => (
                                <option key={role.value} value={role.value}>
                                    {role.label}
                                </option>
                            ))}
                        </select>
                    </Field>
                    <Field
                        label="Position title (optional)"
                        error={errors.position_title}
                    >
                        <Input
                            name="position_title"
                            defaultValue={managedUser?.position_title ?? ''}
                        />
                    </Field>
                    <Field
                        label="Contact number (optional)"
                        error={errors.contact_number}
                    >
                        <Input
                            name="contact_number"
                            defaultValue={managedUser?.contact_number ?? ''}
                        />
                    </Field>
                    <Field
                        label={
                            managedUser
                                ? 'New password (leave blank to keep current)'
                                : 'Password'
                        }
                        error={errors.password}
                    >
                        <Input
                            name="password"
                            type="password"
                            required={!managedUser}
                            autoComplete="new-password"
                        />
                    </Field>
                    <Field
                        label="Confirm password"
                        error={errors.password_confirmation}
                    >
                        <Input
                            name="password_confirmation"
                            type="password"
                            required={!managedUser}
                            autoComplete="new-password"
                        />
                    </Field>
                    <div className="grid gap-2">
                        <Label className="flex items-center gap-2">
                            <input type="hidden" name="is_active" value="0" />
                            <Checkbox
                                name="is_active"
                                value="1"
                                defaultChecked={managedUser?.is_active ?? true}
                            />
                            Active user
                        </Label>
                        <InputError message={errors.is_active} />
                    </div>
                    <div className="flex gap-3">
                        <Button disabled={processing}>
                            {managedUser ? 'Save changes' : 'Create user'}
                        </Button>
                        <Button variant="outline" asChild>
                            <Link href={index()}>Cancel</Link>
                        </Button>
                    </div>
                </>
            )}
        </Form>
    );
}

function Field({
    label,
    error,
    children,
}: {
    label: string;
    error?: string;
    children: ReactNode;
}) {
    return (
        <div className="grid gap-2">
            <Label>{label}</Label>
            {children}
            <InputError message={error} />
        </div>
    );
}
