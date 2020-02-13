export interface Category {
  id: string;
  name?: string;
  children?: Category[];
}

export function generateMockCategories(): Category[] {
  return [
    {
      name: 'Wichtige Dokumente und Information',
      id: 'Dokumente',
      children: [
        {
          name: 'Urkunden',
          id: 'Dokumente/Urkunden'
        },
        {
          name: 'Führerschein',
          id: 'Dokumente/Fuehrerschein'
        },
        {
          name: 'Pass und Reisepass',
          id: 'Dokumente/Pass'
        },
        {
          name: 'Sonstige Dokumente',
          id: 'Dokumente/SonstigeDokumente'
        }
      ]
    },
    {
      name: 'Eingangsrechnung',
      id: 'Eingangsrechnung/Eingangsrechnung',
      children: []
    },
    {
      name: 'Ausgangsrechnung',
      id: 'Ausgangsrechnung/Ausgangsrechnung',
      children: []
    },
    {
      name: 'Lohn und Gehalt (Beruf)',
      id: 'Lohn',
      children: [
        {
          name: 'Gehaltsabrechnung',
          id: 'Lohn/Gehaltsabrechnung'
        },
        {
          name: 'Sozialversicherungsabrechnungen',
          id: 'Lohn/Sozialversicherungsabrechnungen'
        },
        {
          name: 'Urkunden',
          id: 'Lohn/Urkunden'
        },
        {
          name: 'Sonstiges',
          id: 'Lohn/Sonstiges'
        }
      ]
    },
  ];
}
