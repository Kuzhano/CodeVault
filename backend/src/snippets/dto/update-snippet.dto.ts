import { IsOptional, IsString, MaxLength } from 'class-validator';

export class UpdateSnippetDto {
  @IsOptional()
  @IsString()
  @MaxLength(120)
  judul?: string;

  @IsOptional()
  @IsString()
  @MaxLength(50)
  bahasa?: string;

  @IsOptional()
  @IsString()
  kode?: string;

  @IsOptional()
  @IsString()
  catatan?: string;
}
