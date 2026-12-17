export const plants = [
  { id: 'monstera', name: 'Monstera', species: 'Monstera deliciosa', light: 'semisombra', watering: 'medio', price: 18.5 },
  { id: 'lavanda', name: 'Lavanda', species: 'Lavandula angustifolia', light: 'sol', watering: 'bajo', price: 6.9 },
  { id: 'helecho', name: 'Helecho', species: 'Nephrolepis exaltata', light: 'sombra', watering: 'alto', price: 9.75 },
  { id: 'aloe', name: 'Aloe vera', species: 'Aloe barbadensis', light: 'sol', watering: 'bajo', price: 7.2 },
  { id: 'calatea', name: 'Calatea', species: 'Goeppertia orbifolia', light: 'sombra', watering: 'alto', price: 14 },
  { id: 'romero', name: 'Romero', species: 'Salvia rosmarinus', light: 'sol', watering: 'bajo', price: 4.5 },
];

export const findPlant = (id) => plants.find((plant) => plant.id === id) ?? null;
