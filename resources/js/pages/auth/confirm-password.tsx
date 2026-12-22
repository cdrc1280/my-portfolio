import { Form, Head } from '@inertiajs/react';
import InputError from '@/components/custom/input-error';
import PasswordInput from '@/components/custom/password-input';
import { RequiredMark } from '@/components/custom/required-mark';
import { Button } from '@/components/custom/ui/button';
import { Label } from '@/components/custom/ui/label';
import { Spinner } from '@/components/custom/ui/spinner';
import { store } from '@/routes/password/confirm';

export default function ConfirmPassword() {
    return (
        <>
            <Head title="Confirm password" />

            <Form {...store.form()} resetOnSuccess={['password']} noValidate>
                {({ processing, errors }) => (
                    <div className="space-y-6">
                        <div className="grid gap-2">
                            <Label htmlFor="password">
                                Password
                                <RequiredMark />
                            </Label>
                            <PasswordInput
                                id="password"
                                required
                                name="password"
                                placeholder="Password"
                                autoComplete="current-password"
                                autoFocus
                            />

                            <InputError message={errors.password} />
                        </div>

                        <div className="flex items-center">
                            <Button className="w-full" disabled={processing} data-test="confirm-password-button">
                                {processing && <Spinner />}
                                Confirm password
                            </Button>
                        </div>
                    </div>
                )}
            </Form>
        </>
    );
}

ConfirmPassword.layout = {
    title: 'Confirm password',
    description: 'This is a secure area of the application. Please confirm your password before continuing.',
};
