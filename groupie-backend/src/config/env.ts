import dotenv from "dotenv";

dotenv.config();

const config: { MONGO_URI: string; PORT: number; HASH_SALT: number } = {
  MONGO_URI: String(process.env.MONGO_URI),
  PORT: Number(process.env.PORT),
  HASH_SALT: 10,
};

export default config;
