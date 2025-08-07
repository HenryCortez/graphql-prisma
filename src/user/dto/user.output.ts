import { Field, Int, ObjectType } from '@nestjs/graphql'
import { IsEmail, IsInt, IsString, MinLength } from 'class-validator'

@ObjectType()
export class UserOutput {
  @Field(() => Int)
  @IsInt()
  id: number

  @Field(() => String)
  @IsString()
  @MinLength(3)
  name: string

  @Field(() => String)
  @IsEmail()
  email: string
}
