import { yupResolver } from '@hookform/resolvers/yup';
import { Box, Container, Grid, IconButton, InputAdornment, Typography } from '@mui/material';
import React from 'react';
import { FormProvider, SubmitHandler, useForm } from 'react-hook-form';
import { HiOutlineEye, HiOutlineEyeSlash } from 'react-icons/hi2';
import { useNavigate } from 'react-router-dom';
import { object, string } from 'yup';

import Banner, { useBanner, withBannerSupport } from '../../controls/Banner';
import MyTextField from '../../controls/FormControls/MyTextField';
import PrimaryButton from '../../controls/FormControls/PrimaryButton';
import LocalStorageUtil from '../../util/useLocalStorage';
import config from '../../util/apiConfig';
import { withNoAuth } from "../../util/auth/useAuthentication";
import {
    EMAIL_ADDRESS,
    EMAIL_INVALID,
    EMAIL_REQUIRED,
    FORGET_PASSWORD,
    LOGIN,
    LOGIN_MESSAGE,
    PASSWORD,
    PASSWORD_REQUIRED
} from "../../util/string";
import { UserLogin } from './Login.model';

const schema = object().shape({
    userName: string()
        .required(EMAIL_REQUIRED)
        .email(EMAIL_INVALID),
    password: string()
        .required(PASSWORD_REQUIRED)
});

const initialValue: UserLogin = { userName: "", password: '' };

const Login: React.FC = () => {
    const [showPassword, setShowPassword] = React.useState(false);
    const [isLoading, setIsLoading] = React.useState(false);
    const handleClickShowPassword = () => setShowPassword((show) => !show);
    const navigate = useNavigate();
    // const { updateUser } = useUser();

    // const queryClient = useQueryClient();
    const banner = useBanner();

    const handleMouseDownPassword = (event: React.MouseEvent<HTMLButtonElement>) => {
        event.preventDefault();
    };

    const methods = useForm<UserLogin>({
        defaultValues: initialValue,
        resolver: yupResolver(schema)
    });

    const onSubmit: SubmitHandler<UserLogin> = async (data: UserLogin) => {
        setIsLoading(true);
        try {
            const response = await fetch(`${config.apiBaseUrl}/login`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                credentials: 'include',
                body: JSON.stringify({
                    identifier: data.userName,
                    password: data.password
                })
            });

            const responseData = await response.json();

            if (!response.ok) {
                throw new Error(responseData.message || 'Login failed');
            }

            LocalStorageUtil.setItem('access_token', responseData?.trainee?._id || data.userName, true);
            LocalStorageUtil.setItem('userInfo', responseData?.trainee || {});
            methods.reset();
            banner.push({ body: responseData.message || 'Login successful', flavor: 'success' });
            navigate('/');
        } catch (error: any) {
            banner.push({
                body: error?.message || 'Login failed',
                flavor: 'error'
            });
        } finally {
            setIsLoading(false);
        }
    }

    return (
        <>
            <div className="auth-page">
            <Container maxWidth='lg' className='flex min-h-screen items-center justify-center py-10'>
                <Grid container className="auth-shell">
                    <Grid item xs={12} md={6} className="auth-visual">
                        <div>
                            <span className="auth-kicker">FosterAI workspace</span>
                            <h1>Technology skills built for real delivery.</h1>
                            <p>Access your learning dashboard, projects, mentorship, and internship progress in one place.</p>
                        </div>
                    </Grid>
                    <Grid item xs={12} md={6} className='auth-form-panel justify-center flex space-y-2' sx={{ flexDirection: 'column' }}>
                        <Banner />
                        <FormProvider {...methods}>
                            <Box component="form" sx={{ px: 4 }} onSubmit={methods.handleSubmit(onSubmit)}>
                                <Grid container spacing={3}>
                                    <Grid item xs={12}>
                                        <Typography variant="h2" sx={{ mb: 2 }}>{LOGIN}</Typography>
                                        <Typography variant="body1" sx={{ mb: 2 }}  >{LOGIN_MESSAGE}</Typography>
                                    </Grid>
                                    <Grid item xs={12}>
                                        <MyTextField label={EMAIL_ADDRESS} name="userName" size='medium' />
                                    </Grid>
                                    <Grid item xs={12}>
                                        <MyTextField
                                            label={PASSWORD}
                                            type={showPassword ? 'text' : 'password'}
                                            size='medium'
                                            name="password"
                                            endAdornment={
                                                <InputAdornment position="end">
                                                    <IconButton
                                                        aria-label="toggle password visibility"
                                                        onClick={handleClickShowPassword}
                                                        onMouseDown={handleMouseDownPassword}
                                                        edge="end"
                                                    >
                                                        {showPassword ? <HiOutlineEyeSlash /> : <HiOutlineEye />}
                                                    </IconButton>
                                                </InputAdornment>
                                            }
                                        />
                                    </Grid>
                                    <Grid item xs={12} className='justify-end flex'>
                                        <Typography
                                            variant="h4"
                                            color="primary"
                                            sx={{ cursor: 'pointer' }}
                                            onClick={() => navigate('/reset-password')}
                                        >{FORGET_PASSWORD}</Typography>
                                    </Grid>
                                    <Grid item xs={12}>
                                        <PrimaryButton label={LOGIN} variant='contained' size='large' style={{ fontSize: 18 }} loading={isLoading} onClick={banner.dismiss} />
                                    </Grid>
                                </Grid>
                            </Box>
                        </FormProvider>
                    </Grid>
                </Grid>
            </Container>
            </div>
        </>
    );
}

export default withNoAuth(withBannerSupport(Login));
