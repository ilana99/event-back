import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { DeleteResult, Repository } from 'typeorm';
import { Event } from './entities/event.entity';
import { UpdateEventDto } from './dto/update-event.dto';
import { CreateEventDto } from './dto/create-event.dto';
import { ArtistService } from 'src/artist/artist.service';

@Injectable()
export class EventService {
  constructor(
    @InjectRepository(Event)
    private eventsRepository: Repository<Event>,
    private readonly artistService: ArtistService,
  ) {}

  async save(createEventDto: CreateEventDto): Promise<Event> {
    const artist = await this.artistService.findById(createEventDto.artistId);
    if (!artist) {
      // eslint-disable-next-line prettier/prettier
      throw new HttpException(`Artist with ID ${createEventDto.artistId} not found`, HttpStatus.BAD_REQUEST);
    }
    return this.eventsRepository.save({ ...createEventDto, artist });
  }

  findAll(): Promise<Event[]> {
    return this.eventsRepository.find({ relations: ['artist'] });
  }

  findById(id: number): Promise<Event | Error> {
    return this.eventsRepository.findOneOrFail({
      where: { id },
    });
  }

  findAllEventsByArtistId(id: number): Promise<Event[] | null> {
    return this.eventsRepository.find({
      where: { artist: { id } },
    });
  }

  // eslint-disable-next-line prettier/prettier
  async update(id: number, updatedEvent: UpdateEventDto,): Promise<Event> {
    const updatePayload: Partial<Event> = {};

    if (updatedEvent.artistId) {
      const artist = await this.artistService.findById(updatedEvent.artistId);
      if (!artist) {
        throw new Error(`Artist not found`);
      }
      updatePayload.artist = artist;
    }

    updatePayload.date = updatedEvent.date;
    updatePayload.description = updatedEvent.description;

    await this.eventsRepository.update(id, updatePayload);

    return this.eventsRepository.findOneOrFail({ where: { id } });
  }

  delete(id: number): Promise<DeleteResult> {
    return this.eventsRepository.delete(id);
  }
}
