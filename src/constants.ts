/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Crop, Harvest, Activity, User } from './types';

export const MOCK_USERS: User[] = [
  { id: '1', name: 'Juan Dela Cruz', email: 'juan@farmtrack.com', role: 'Owner', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Juan' },
  { id: '2', name: 'Maria Santos', email: 'maria@farmtrack.com', role: 'Farmer', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Maria' },
  { id: '3', name: 'Pedro Penduko', email: 'pedro@farmtrack.com', role: 'Worker', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Pedro' },
];

export const MOCK_CROPS: Crop[] = [
  {
    id: 'c1',
    name: 'Rice',
    variety: 'RC 222',
    plantedDate: '2024-01-15',
    expectedHarvestDate: '2024-05-15',
    status: 'Vegetative',
    health: 85,
    area: 'Field 1',
    photos: ['https://picsum.photos/seed/rice1/400/300'],
  },
  {
    id: 'c2',
    name: 'Corn',
    variety: 'Sweet Corn',
    plantedDate: '2024-02-10',
    expectedHarvestDate: '2024-05-20',
    status: 'Flowering',
    health: 92,
    area: 'Field 2',
    photos: ['https://picsum.photos/seed/corn1/400/300'],
  },
  {
    id: 'c3',
    name: 'Tomato',
    variety: 'Roma',
    plantedDate: '2024-03-01',
    expectedHarvestDate: '2024-06-01',
    status: 'Seedling',
    health: 78,
    area: 'Greenhouse A',
    photos: ['https://picsum.photos/seed/tomato1/400/300'],
  },
];

export const MOCK_HARVESTS: Harvest[] = [
  {
    id: 'h1',
    cropId: 'c1',
    cropName: 'Rice',
    date: '2023-11-20',
    quantity: 5000,
    unit: 'kg',
    quality: 'Grade A',
    revenue: 125000,
    buyer: 'Local Miller',
  },
  {
    id: 'h2',
    cropId: 'c2',
    cropName: 'Corn',
    date: '2023-12-15',
    quantity: 2000,
    unit: 'kg',
    quality: 'Grade B',
    revenue: 45000,
    buyer: 'Public Market',
  },
];

export const MOCK_ACTIVITIES: Activity[] = [
  {
    id: 'a1',
    cropId: 'c1',
    type: 'Watering',
    date: '2024-04-10',
    description: 'Irrigation of Field 1',
    cost: 500,
    workerId: '3',
    workerName: 'Pedro Penduko',
  },
  {
    id: 'a2',
    cropId: 'c2',
    type: 'Fertilizing',
    date: '2024-04-12',
    description: 'Applied organic fertilizer',
    cost: 1200,
    workerId: '2',
    workerName: 'Maria Santos',
  },
];
