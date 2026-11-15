
import { useState } from 'react';

import {
    Box,
    Button,
    Card,
    CardContent,
    CardHeader,
    Stack,
    TextField
} from '@mui/material';




const SignUp = () => {

    console.log("SignUp component Render");

    const [email, setEmail] = useState<string>('');

    const [password, setPassword] = useState<string>('');

    const handleSignUp = () => {

        console.log('Sign Up with email:', email, 'and password:', password);

    }


    return (<Box
    
        sx={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            minHeight: '100dvh',
            width: '100%',
        }}>

        <Card sx={{
            maxWidth: 400
        }}>

            <CardHeader title="Sign Up" />

            <CardContent
                sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 2
                }}
            >

                <Stack
                    sx={{
                        gap: 2
                    }}
                >
                    <TextField
                        required
                        label="Email"
                        variant="standard"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />

                    <TextField
                        required
                        label="Password"
                        variant="standard"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />

                </Stack>

                <Button variant='contained' onClick={handleSignUp}>Sin Up</Button>

                <Button variant='outlined'>Sign up with Google</Button>

            </CardContent>

        </Card>
    </Box >)
}

export default SignUp;