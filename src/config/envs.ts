import 'dotenv/config';
import * as joi from 'joi';

interface EnvVars {
    NATS_SERVER: string;
    JWT_SECRET: string;
}

const envsSchema = joi.object({
    NATS_SERVER: joi.string().required(),
    JWT_SECRET: joi.string().required(),
})
.unknown();

const { error, value: value1 } = envsSchema.validate(process.env);

if (error) {
    throw new Error(`Config validation error: ${error.message}`);
}

const envVars: EnvVars = value1;

export const envs = {
    natsServer: envVars.NATS_SERVER,
    jwtSecret: envVars.JWT_SECRET,
}