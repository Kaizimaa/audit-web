import axios from 'axios';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import useSWR from 'swr';

export const useAuth = ({ middleware }: { middleware?: string } = {}) => {
    const router = useRouter();
    const [isLoading, setIsLoading] = useState(true);

    const { data: user, error, mutate } = useSWR(
        "/api/users",
        () => axios.get("/api/users")
            .then(res => res.data.data)
            .catch(err => {
                if (err.response.status === 409)
                    throw err;
            })
    );

    const csrf = async () => {
        await axios.get('/sanctum/csrf-cookie');
    };

    const login = async ({ setErrors, ...props }: any) => {
        setErrors([]);
        await csrf();
        try {
            await axios.post('/api/auth/login', props);
            await mutate();
            setIsLoading(false);
            router.push('/home');
        } catch (err: any) {
            if (err.response && err.response.status !== 422) {
                throw err;
            }
            setErrors(Object.values(err.response.data.errors).flat());
        }
    };

    const logout = async () => {
        await axios.post('/api/auth/logout');
        await mutate(null);
        router.push('/auth/login');
    };

    useEffect(() => {
        if (user || error) {
            setIsLoading(false);
        }
        if (middleware === 'guest' && user) {
            router.push('/home');
        }
        if (middleware === 'auth' && !user) {
            router.push('/auth/login');
        }
    }, [user, error, middleware, router]);

    return { user, error, isLoading, login, logout };
};
