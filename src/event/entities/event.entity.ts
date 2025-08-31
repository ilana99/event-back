import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { Artist } from '../../artist/entities/artist.entity';

@Entity()
export class Event {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Artist, (artist) => artist.events)
  artist: Artist;

  @Column('date')
  date: Date;

  @Column()
  description: string;
}
