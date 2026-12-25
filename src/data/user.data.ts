export interface RegistrationUser {
  title: 'Mr' | 'Mrs';
  name: string;
  email: string;
  password: string;
  birthDay: string;
  /** Numeric value of the month: 1 (January) .. 12 (December). */
  birthMonth: string;
  birthYear: string;
  newsletter: boolean;
  specialOffers: boolean;
  firstName: string;
  lastName: string;
  company: string;
  address: string;
  address2: string;
  country: string;
  state: string;
  city: string;
  zipcode: string;
  mobileNumber: string;
}

/**
 * Builds a unique user for registration tests.
 * A unique email is required because automationexercise.com rejects already registered emails.
 */
export function createRegistrationUser(overrides: Partial<RegistrationUser> = {}): RegistrationUser {
  const uniqueSuffix = `${Date.now()}_${Math.floor(Math.random() * 10_000)}`;

  return {
    title: 'Mr',
    name: 'Alex Tester',
    email: `qa.automation.${uniqueSuffix}@example.com`,
    password: 'P@ssw0rd!2026',
    birthDay: '10',
    birthMonth: '5', // May
    birthYear: '1990',
    newsletter: true,
    specialOffers: true,
    firstName: 'Alex',
    lastName: 'Tester',
    company: 'QA Train',
    address: '221B Baker Street',
    address2: 'Flat 2',
    country: 'United States',
    state: 'New York',
    city: 'New York',
    zipcode: '10001',
    mobileNumber: '+1 212 555 0100',
    ...overrides,
  };
}
