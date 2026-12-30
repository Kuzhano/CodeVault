import { IsNotEmpty, IsString, MaxLength } from 'class-validator';

export class CreateSnippetDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(120)
  judul!: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(50)
  bahasa!: string;

  @IsString()
  @IsNotEmpty()
  kode!: string;

  @IsString()
  catatan = '';
}
