/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type UserRole = 'Admin' | 'Owner' | 'Farmer' | 'Worker';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
}

export type CropStatus = 'Seedling' | 'Vegetative' | 'Flowering' | 'Maturity' | 'Harvested' | 'Failed';

export interface Crop {
  id: string;
  name: string;
  variety: string;
  plantedDate: string;
  expectedHarvestDate: string;
  status: CropStatus;
  health: number; // 0-100
  area: string; // e.g., "Plot A"
  notes?: string;
  photos: string[];
}

export interface Harvest {
  id: string;
  cropId: string;
  cropName: string;
  date: string;
  quantity: number; // in kg or units
  unit: string;
  quality: 'Grade A' | 'Grade B' | 'Grade C';
  revenue: number;
  buyer?: string;
  notes?: string;
}

export interface Activity {
  id: string;
  cropId?: string;
  type: 'Watering' | 'Fertilizing' | 'Spraying' | 'Weeding' | 'Harvesting' | 'Other';
  date: string;
  description: string;
  cost: number;
  workerId: string;
  workerName: string;
}

export interface FarmStats {
  totalRevenue: number;
  totalCost: number;
  activeCrops: number;
  totalHarvestWeight: number;
}
