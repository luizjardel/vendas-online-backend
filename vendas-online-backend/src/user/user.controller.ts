import { Body, Controller, Post } from '@nestjs/common';
import { CreateUser } from './dtos/createUser.dto.js';

@Controller('user')
export class UserController {
    @Post()
    async createUser(@Body() createUser: CreateUserDto) {
        return createUser;
    }
}
