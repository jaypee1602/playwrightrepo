export interface Partner {
  id: string;
  name: string;
  ustId: string,
  strasse: string;
  hausnummer: string;
  plz: string;
  ort: string;
  telefonnummer: string;
  email: string;
  website: string;
  kontaktperson: string;
}

export function generateMockPartners() {
  return [
    {
      id: 70001,
      name: 'partner',
      companyName: null,
      vatId: null,
      taxId: null,
      address: null,
      isCreditor: null
    },
    {
      id: 80001,
      name: 'partner2',
      companyName: null,
      vatId: null,
      taxId: null,
      address: null,
      isCreditor: null
    }
  ];
}

export function generateMockPartner() {
  return {
    id: 70001,
    name: 'partner',
    companyName: null,
    vatId: null,
    taxId: null,
    address: null,
    isCreditor: null
  };
}
