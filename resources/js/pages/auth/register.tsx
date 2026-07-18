import { Head } from '@inertiajs/react';
import TextLink from '@/components/text-link';
import { login } from '@/routes';

export default function Register() {
    return (
        <>
            <Head title="Registration unavailable" />
            <div className="flex flex-col gap-4 text-center">
                <p className="text-sm text-muted-foreground">
                    Accounts are created and assigned by an administrator.
                </p>
                <TextLink href={login()}>Return to login</TextLink>
            </div>
        </>
    );
}

Register.layout = {
    title: 'Registration unavailable',
    description: 'Contact an administrator if you need an account.',
};
