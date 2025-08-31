import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseInterceptors,
  ClassSerializerInterceptor,
  ParseIntPipe,
  Query,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import { ArtistService } from './artist.service';
import { CreateArtistDto } from './dto/create-artist.dto';
import { UpdateArtistDto } from './dto/update-artist.dto';
import { Artist } from './entities/artist.entity';

@Controller('artist')
export class ArtistController {
  constructor(private readonly artistService: ArtistService) {}

  @UseInterceptors(ClassSerializerInterceptor)
  @Post()
  save(@Body() createArtistDto: CreateArtistDto): Promise<Artist> {
    return this.artistService.save(createArtistDto);
  }

  @Get()
  async findAll(): Promise<Artist[]> {
    return await this.artistService.findAll();
  }

  @Get('byName')
  async findByName(@Query('name') name: string): Promise<Artist | null> {
    try {
      return await this.artistService.findByName(name);
    } catch (error) {
      throw new HttpException(
        `Artist with name ${name} not found`,
        HttpStatus.NOT_FOUND,
      );
    }
  }

  @Get(':id')
  async findById(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<Artist | null> {
    try {
      return await this.artistService.findById(id);
    } catch (error) {
      throw new HttpException(
        `Artist with ID ${id} not found`,
        HttpStatus.NOT_FOUND,
      );
    }
  }

  // @Patch(':id')
  // update(@Param('id') id: string, @Body() updateArtistDto: UpdateArtistDto) {
  //   return this.artistService.update(+id, updateArtistDto);
  // }

  // @Delete(':id')
  // remove(@Param('id') id: string) {
  //   return this.artistService.remove(+id);
  // }
}
