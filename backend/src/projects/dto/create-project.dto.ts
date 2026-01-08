import { IsNotEmpty, IsOptional, IsString, IsUrl, MaxLength } from 'class-validator';

export class CreateProjectDto {
    @IsString()
    @IsNotEmpty()
    @MaxLength(120)
    title: string;

    @IsString()
    @IsNotEmpty()
    @MaxLength(2000)
    description: string;

    @IsString()
    @IsNotEmpty()
    @MaxLength(300)
    techStack: string;

    @IsOptional()
    @IsUrl()
    repoUrl?: string;

    @IsOptional()
    @IsUrl()
    liveUrl?: string;
}
