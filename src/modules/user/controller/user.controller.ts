import {
  Body,
  Controller,
  Get,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
  UsePipes,
} from '@nestjs/common';
import { UserService } from '@user/service/user.service';
import { ApiResponseDto } from '@core/models/api.response.dto';
import { ZodValidationPipe } from 'nestjs-zod';
import {
  EditHealthProfileApiBody,
  editHealthProfileRequestDtoSchema,
  type EditHealthProfileRequestDtoType,
} from '@user/dto/requests/edit-health-profile.request.dto';
import { EditHealthProfileResponseDtoType } from '@user/dto/responses/edit-health-profile.response.dto';
import { GetUserResponseDtoType } from '@user/dto/responses/get-user.response.dto';
import { ApiBody } from '@nestjs/swagger';
import { type EditUserRequestDtoType } from '@user/dto/requests/edit-user.request.dto';

@Controller('api/user')
export class UserController {
  constructor(private userService: UserService) {}

  @Post('update-health-profile/:id')
  @UsePipes(new ZodValidationPipe(editHealthProfileRequestDtoSchema))
  @ApiBody({
    type: EditHealthProfileApiBody,
    description: 'Edit health profile input body',
    required: true,
  })
  async updateHealthProfile(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() editHealthProfileDto: EditHealthProfileRequestDtoType,
  ): Promise<ApiResponseDto<EditHealthProfileResponseDtoType | null>> {
    const data = await this.userService.editHealthProfile(
      id,
      editHealthProfileDto,
    );
    return {
      statusCode: 200,
      message: 'User updated successfully',
      data,
    };
  }

  @Patch(':id')
  @UsePipes(new ZodValidationPipe(editHealthProfileRequestDtoSchema))
  async edit(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() editUserDto: EditUserRequestDtoType,
  ): Promise<ApiResponseDto<GetUserResponseDtoType | null>> {
    const data = await this.userService.editUser(id, editUserDto);
    return {
      statusCode: 200,
      message: 'User updated successfully',
      data,
    };
  }

  @Get(':id')
  async getUser(
    @Param('id', ParseUUIDPipe) id: string,
  ): Promise<ApiResponseDto<GetUserResponseDtoType | null>> {
    const data = await this.userService.getUser(id);
    return {
      statusCode: 200,
      message: 'User found successfully',
      data,
    };
  }
}
