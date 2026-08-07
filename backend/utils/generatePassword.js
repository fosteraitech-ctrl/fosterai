import bcrypt from 'bcryptjs';

export const generatePasswordCredentials = async () => {
    const plainPassword = Math.random().toString(36).slice(-8);
    const saltround = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(plainPassword, saltround);

    return {
        plainPassword,
        hashedPassword,
    };
};

export const generatePassword = async () => {
    const { hashedPassword } = await generatePasswordCredentials();
    return hashedPassword;
};
