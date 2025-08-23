export const buildQueryFromFilters = (filters) => {
  const params = new URLSearchParams();
  if (filters.form) params.set('form', filters.form);
  if (filters.location) params.set('location', filters.location);

  const equipment = ['refrigerator', 'kitchen', 'bathroom', 'AC', 'TV']
    .filter((key) => filters[key])
    .join(',');
  if (equipment) params.set('equipment', equipment);

  const queryString = params.toString();
  return queryString ? `?${queryString}` : '';
};

export const parseQueryToFilters = (search) => {
  const params = new URLSearchParams(search);
  const equipment = params.get('equipment')?.split(',') || [];

  return {
    form: params.get('form') || '',
    location: params.get('location') || '',
    refrigerator: equipment.includes('refrigerator'),
    kitchen: equipment.includes('kitchen'),
    bathroom: equipment.includes('bathroom'),
    ac: equipment.includes('AC'),
    tv: equipment.includes('TV'),
  };
};
