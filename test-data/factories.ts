import { faker } from '@faker-js/faker';

export type CheckoutDetails = {
  firstName: string;
  lastName: string;
  postalCode: string;
};

export const buildCheckoutDetails = (overrides: Partial<CheckoutDetails> = {}): CheckoutDetails => ({
  firstName: faker.person.firstName(),
  lastName: faker.person.lastName(),
  postalCode: faker.location.zipCode(),
  ...overrides,
});