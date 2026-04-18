/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { 
  Sprout, 
  Plus, 
  Search, 
  Filter, 
  Calendar, 
  MapPin, 
  Activity,
  ChevronRight,
  MoreVertical
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { useFirebase } from '@/src/contexts/FirebaseContext';
import { db, handleFirestoreError, OperationType } from '@/src/firebase';
import { addDoc, collection } from 'firebase/firestore';
import { CropStatus } from '@/src/types';
import { cn } from '@/lib/utils';

const STATUS_COLORS: Record<CropStatus, string> = {
  'Seedling': 'bg-blue-100 text-blue-700 border-blue-200',
  'Vegetative': 'bg-green-100 text-green-700 border-green-200',
  'Flowering': 'bg-yellow-100 text-yellow-700 border-yellow-200',
  'Maturity': 'bg-orange-100 text-orange-700 border-orange-200',
  'Harvested': 'bg-gray-100 text-gray-700 border-gray-200',
  'Failed': 'bg-red-100 text-red-700 border-red-200',
};

export function Crops() {
  const { crops } = useFirebase();
  const [searchQuery, setSearchQuery] = React.useState('');

  const filteredCrops = crops.filter(crop => 
    crop.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    crop.variety.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleAddCrop = async () => {
    // This is a placeholder for a real form
    const path = 'crops';
    try {
      await addDoc(collection(db, path), {
        name: 'New Crop',
        variety: 'Standard',
        plantedDate: new Date().toISOString().split('T')[0],
        status: 'Seedling',
        health: 100,
        area: 'Unassigned',
        photos: ['https://picsum.photos/seed/newcrop/400/300']
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, path);
    }
  };

  return (
    <div className="space-y-8">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-serif font-bold">Crop Monitoring</h2>
          <p className="text-muted-foreground">Track the lifecycle and health of your crops.</p>
        </div>
        <Button onClick={handleAddCrop} className="rounded-2xl gap-2 h-12 px-6">
          <Plus size={20} />
          Add New Crop
        </Button>
      </header>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
          <Input 
            placeholder="Search crops or varieties..." 
            className="pl-10 rounded-xl bg-card border-none shadow-sm h-12"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <Button variant="outline" className="rounded-xl h-12 gap-2 border-none shadow-sm bg-card">
          <Filter size={18} />
          Filter
        </Button>
      </div>

      {/* Crops Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredCrops.map((crop) => (
          <motion.div
            key={crop.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ y: -4 }}
            transition={{ duration: 0.2 }}
          >
            <Card className="border-none shadow-sm overflow-hidden group cursor-pointer h-full flex flex-col">
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={crop.photos[0]} 
                  alt={crop.name} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 left-4">
                  <Badge className={STATUS_COLORS[crop.status]}>
                    {crop.status}
                  </Badge>
                </div>
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-4">
                  <h3 className="text-white font-serif text-xl font-bold">{crop.name}</h3>
                  <p className="text-white/80 text-sm">{crop.variety}</p>
                </div>
              </div>
              
              <CardContent className="p-6 space-y-6 flex-1 flex flex-col">
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Calendar size={16} />
                    <span>Planted: {crop.plantedDate}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <MapPin size={16} />
                    <span>{crop.area}</span>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between text-sm font-medium">
                    <span>Crop Health</span>
                    <span className={cn(
                      crop.health > 80 ? "text-green-600" : crop.health > 50 ? "text-yellow-600" : "text-red-600"
                    )}>{crop.health}%</span>
                  </div>
                  <Progress value={crop.health} className="h-2" />
                </div>

                <div className="pt-4 border-t border-border mt-auto flex items-center justify-between">
                  <div className="flex flex-col">
                    <span className="text-[10px] uppercase tracking-widest text-muted-foreground font-mono">Expected Harvest</span>
                    <span className="text-sm font-semibold">{crop.expectedHarvestDate}</span>
                  </div>
                  <Button variant="ghost" size="icon" className="rounded-full">
                    <ChevronRight size={20} />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
        {filteredCrops.length === 0 && (
          <div className="col-span-full py-20 text-center space-y-4">
            <div className="w-16 h-16 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto">
              <Sprout size={32} />
            </div>
            <p className="text-muted-foreground">No crops found. Start by adding your first crop.</p>
          </div>
        )}
      </div>
    </div>
  );
}
