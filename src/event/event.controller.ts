import {
  Body,
  ClassSerializerInterceptor,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  UseInterceptors,
} from '@nestjs/common';
import { EventService } from './event.service';
import { Event } from './entities/event.entity';
import { CreateEventDto } from './dto/create-event.dto';
import { UpdateEventDto } from './dto/update-event.dto';

@Controller('events')
export class EventController {
  constructor(private readonly eventService: EventService) {}

  @UseInterceptors(ClassSerializerInterceptor)
  @Get()
  findAll(): Promise<Event[]> {
    return this.eventService.findAll();
  }

  @Get(':id')
  // eslint-disable-next-line prettier/prettier
  findOneEventById(@Param('id', ParseIntPipe) id: number): Promise<Event | Error> {
    return this.eventService.findById(id);
  }

  @Get('allEventsByArtistId/:artistId')
  // eslint-disable-next-line prettier/prettier
  findAllEventsByArtistId(@Param('artistId', ParseIntPipe) artistId: number): Promise<Event[] | null> {
    return this.eventService.findAllEventsByArtistId(artistId);
  }

  @Post()
  save(@Body() createEventDto: CreateEventDto): Promise<Event> {
    return this.eventService.save(createEventDto);
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateEventDto: UpdateEventDto,
  ): Promise<Event> {
    return this.eventService.update(id, updateEventDto);
  }
}
