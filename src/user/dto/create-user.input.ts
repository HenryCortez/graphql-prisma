import { InputType, Field } from '@nestjs/graphql'
import { IsEmail, IsNotEmpty, IsString, MinLength } from 'class-validator'

@InputType()
export class CreateUserInput {
  @Field(() => String)
  @IsString()
  @MinLength(3)
  @IsNotEmpty()
  name: string

  @Field(() => String)
  @IsEmail()
  @IsNotEmpty()
  email: string
}
