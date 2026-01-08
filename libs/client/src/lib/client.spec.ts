import {
  BookingV1DtoSchema,
  ParcV1DtoSchema,
  UserV1DtoSchema,
} from '@eurocamp/models';
import { Client } from './client';

const endpoint =
  process.env['CLIENT_ENDPOINT']?.trim() || 'http://localhost:3001';

describe('client', () => {
  const client = new Client(endpoint, {
    tries: 25,
    baseDelayMs: 1,
    maxDelayMs: 100,
  });

  describe.each([
    {
      name: 'users v1',
      api: client.users.v1,
      createContract: {
        email: 'test@test.com',
        name: 'tester',
      },
      dtoKeys: Object.values(UserV1DtoSchema.keyof().enum),
    },
    {
      name: 'parcs v1',
      api: client.parcs.v1,
      createContract: {
        description: 'test parc',
        name: 'Why hello there',
      },
      dtoKeys: Object.values(ParcV1DtoSchema.keyof().enum),
    },
    {
      name: 'bookings v1',
      api: client.bookings.v1,
      createContract: {
        bookingdate: '2025-01-08T00:00:00.000Z',
        parc: '1',
        user: '2',
        comments: 'looking forward to it',
      },
      dtoKeys: Object.values(BookingV1DtoSchema.keyof().enum),
    },
  ])('$name', ({ api, createContract, dtoKeys }) => {
    it('can perform read operations', async () => {
      const all = await api.getAll();

      expect(all.length).toBeGreaterThan(0);

      expect(all[0].id).toBeDefined();
      const single = await api.get(all[0].id as string);
      expect(Object.keys(single).sort()).toEqual(dtoKeys.sort());
    });

    it('can perform mutations', async () => {
      // @ts-expect-error pushing responsibility of adhering to the contract to the setup
      const created = await api.create(createContract);

      expect(created.id).toBeDefined();

      await api.delete(created.id as string);

      await expect(api.get(created.id as string)).rejects.toThrow();
    });
  });
});
