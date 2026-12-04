import { config as dotenvConfig } from "dotenv";
dotenvConfig();
import { NestFactory } from "@nestjs/core";
import { ValidationPipe } from "@nestjs/common";
import { AppModule } from "./app.module";

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalPipes(new ValidationPipe({ whitelist: true }));
  app.enableCors();
  await app.listen(process.env.PORT || 4000);
  console.log("AINCRAD backend running on http://localhost:4000");
}
void bootstrap();
