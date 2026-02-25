import { IsString, IsOptional, IsEnum, IsNumber, IsArray, IsObject } from 'class-validator';

export class CreateAssetDto {
  @IsString() name: string;
  @IsOptional() @IsString() type?: string;
  @IsOptional() @IsString() description?: string;
  @IsString() organizationId: string;
  @IsOptional() @IsString() owner?: string;
  @IsOptional() @IsString() department?: string;
  @IsOptional() @IsString() environment?: string;
  @IsOptional() @IsString() classification?: string;
  @IsOptional() @IsObject() metadata?: Record<string, any>;
  @IsOptional() @IsString() cloudProvider?: string;
  @IsOptional() @IsString() region?: string;
  @IsOptional() @IsArray() tags?: string[];
}

export class UpdateAssetDto {
  @IsOptional() @IsString() name?: string;
  @IsOptional() @IsString() type?: string;
  @IsOptional() @IsString() description?: string;
  @IsOptional() @IsString() owner?: string;
  @IsOptional() @IsString() status?: string;
  @IsOptional() @IsString() classification?: string;
  @IsOptional() @IsObject() metadata?: Record<string, any>;
  @IsOptional() @IsArray() tags?: string[];
}

export class AssetFilterDto {
  @IsOptional() @IsString() type?: string;
  @IsOptional() @IsString() environment?: string;
  @IsOptional() @IsString() classification?: string;
  @IsOptional() @IsString() cloudProvider?: string;
  @IsOptional() @IsString() status?: string;
  @IsOptional() @IsString() search?: string;
  @IsOptional() @IsNumber() page?: number;
  @IsOptional() @IsNumber() limit?: number;
}

export class ScanAssetsDto {
  @IsString() provider: string; // aws, azure, gcp, on-premise
  @IsOptional() @IsObject() credentials?: Record<string, any>;
  @IsOptional() @IsArray() regions?: string[];
  @IsOptional() @IsArray() resourceTypes?: string[];
}
