import dotenv from "dotenv";

dotenv.config();

const config: { MONGO_URI: string; PORT: number } = {
  MONGO_URI: String(process.env.MONGO_URI),
  PORT: Number(process.env.PORT),
};

export default config;
