// seeder.ts
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

import { MongooseModule } from '@nestjs/mongoose';
import { UsersService } from './common/users/users.service';

async function bootstrap() {
    const app = await NestFactory.createApplicationContext(AppModule);

    const usersService = app.get(UsersService);

    await usersService.createMany([
        { name: 'vard', email: 'vard@gmail.com', password: '12345' },
        { name: 'yerlao', email: 'yer@gmail.com', password: '12344' },
    ]);




    console.log('✅ Seeding completed');
    await app.close();
}

bootstrap();
