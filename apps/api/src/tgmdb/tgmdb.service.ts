import { Injectable, NotFoundException } from '@nestjs/common';

export interface TgmdbTitleSeed {
  id: string;
  slug: string;
  title: string;
  year: number;
  originCountry: string;
  runtimeMinutes: number;
  genres: string[];
  rating: number;
}

export interface TgmdbPersonSeed {
  id: string;
  slug: string;
  fullName: string;
  nationality: string;
  primaryDepartments: string[];
  creditsCount: number;
}

@Injectable()
export class TgmdbService {
  private readonly titles: TgmdbTitleSeed[] = [
    {
      id: 't1',
      slug: 'the-gold-coast-heir',
      title: 'The Gold Coast Heir',
      year: 2026,
      originCountry: 'GH',
      runtimeMinutes: 134,
      genres: ['Drama', 'Thriller'],
      rating: 8.9,
    },
    {
      id: 't2',
      slug: 'accra-nights',
      title: 'Accra Nights',
      year: 2025,
      originCountry: 'GH',
      runtimeMinutes: 112,
      genres: ['Crime', 'Noir'],
      rating: 8.4,
    },
    {
      id: 't3',
      slug: 'lagos-express',
      title: 'Lagos Express',
      year: 2025,
      originCountry: 'NG',
      runtimeMinutes: 121,
      genres: ['Action', 'Thriller'],
      rating: 8.6,
    },
  ];

  private readonly people: TgmdbPersonSeed[] = [
    {
      id: 'per-1',
      slug: 'kofi-mensah',
      fullName: 'Kofi Mensah',
      nationality: 'GH',
      primaryDepartments: ['acting', 'directing', 'production'],
      creditsCount: 42,
    },
    {
      id: 'per-2',
      slug: 'abena-osei',
      fullName: 'Abena Osei',
      nationality: 'GH',
      primaryDepartments: ['acting', 'writing'],
      creditsCount: 29,
    },
    {
      id: 'per-3',
      slug: 'chidi-okafor',
      fullName: 'Chidi Okafor',
      nationality: 'NG',
      primaryDepartments: ['acting', 'production'],
      creditsCount: 54,
    },
  ];

  listTitles(country?: string) {
    if (!country) return this.titles;
    return this.titles.filter(
      (t) => t.originCountry.toUpperCase() === country.toUpperCase(),
    );
  }

  getTitleBySlug(slug: string) {
    const title = this.titles.find((t) => t.slug === slug);
    if (!title) throw new NotFoundException(`TGMDB title not found: ${slug}`);
    return title;
  }

  listPeople(country?: string) {
    if (!country) return this.people;
    return this.people.filter(
      (p) => p.nationality.toUpperCase() === country.toUpperCase(),
    );
  }

  getPersonBySlug(slug: string) {
    const person = this.people.find((p) => p.slug === slug);
    if (!person) throw new NotFoundException(`TGMDB person not found: ${slug}`);
    return person;
  }

  search(query: string) {
    const q = query.trim().toLowerCase();
    return {
      query,
      titles: this.titles.filter(
        (t) =>
          t.title.toLowerCase().includes(q) ||
          t.genres.some((g) => g.toLowerCase().includes(q)),
      ),
      people: this.people.filter(
        (p) =>
          p.fullName.toLowerCase().includes(q) ||
          p.primaryDepartments.some((d) => d.includes(q)),
      ),
    };
  }
}
