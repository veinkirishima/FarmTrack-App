/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { 
  ClipboardList, 
  Plus, 
  Search, 
  Filter, 
  Calendar, 
  User, 
  Droplets, 
  Zap, 
  Bug, 
  Scissors,
  MoreVertical,
  Clock
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useFirebase } from '@/src/contexts/FirebaseContext';
import { db, handleFirestoreError, OperationType } from '@/src/firebase';
import { addDoc, collection } from 'firebase/firestore';
import { cn } from '@/lib/utils';

const ACTIVITY_ICONS: Record<string, any> = {
  'Watering': Droplets,
  'Fertilizing': Zap,
  'Spraying': Bug,
  'Weeding': Scissors,
  'Harvesting': ClipboardList,
  'Other': ClipboardList,
};

const ACTIVITY_COLORS: Record<string, string> = {
  'Watering': 'bg-blue-100 text-blue-600',
  'Fertilizing': 'bg-purple-100 text-purple-600',
  'Spraying': 'bg-red-100 text-red-600',
  'Weeding': 'bg-orange-100 text-orange-600',
  'Harvesting': 'bg-green-100 text-green-600',
  'Other': 'bg-gray-100 text-gray-600',
};

export function Activities() {
  const { activities, user } = useFirebase();
  const [searchQuery, setSearchQuery] = React.useState('');

  const filteredActivities = activities.filter(activity => 
    activity.type.toLowerCase().includes(searchQuery.toLowerCase()) ||
    activity.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
    activity.workerName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleAddActivity = async () => {
    const path = 'activities';
    try {
      await addDoc(collection(db, path), {
        type: 'Watering',
        date: new Date().toISOString().split('T')[0],
        description: 'Routine irrigation',
        cost: 200,
        workerId: user?.id || 'unknown',
        workerName: user?.name || 'Unknown Worker'
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, path);
    }
  };

  return (
    <div className="space-y-8">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-serif font-bold">Activity Log</h2>
          <p className="text-muted-foreground">Monitor daily farm operations and labor costs.</p>
        </div>
        <Button onClick={handleAddActivity} className="rounded-2xl gap-2 h-12 px-6">
          <Plus size={20} />
          Log Activity
        </Button>
      </header>

      {/* Search and Filter */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
          <Input 
            placeholder="Search activities, descriptions, or workers..." 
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

      {/* Activities Timeline */}
      <div className="space-y-6">
        {filteredActivities.map((activity, index) => {
          const Icon = ACTIVITY_ICONS[activity.type] || ClipboardList;
          return (
            <motion.div
              key={activity.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="border-none shadow-sm overflow-hidden group">
                <CardContent className="p-0 flex flex-col md:flex-row">
                  {/* Left: Icon and Type */}
                  <div className={cn(
                    "w-full md:w-48 p-6 flex flex-col items-center justify-center gap-2 text-center",
                    ACTIVITY_COLORS[activity.type]
                  )}>
                    <div className="p-3 rounded-2xl bg-white/50 backdrop-blur-sm">
                      <Icon size={32} />
                    </div>
                    <span className="font-serif font-bold text-lg">{activity.type}</span>
                  </div>

                  {/* Right: Details */}
                  <div className="flex-1 p-6 flex flex-col md:flex-row md:items-center gap-6">
                    <div className="flex-1 space-y-2">
                      <div className="flex items-center gap-2 text-xs font-mono text-muted-foreground uppercase tracking-wider">
                        <Calendar size={14} />
                        {activity.date}
                        <span className="mx-2">•</span>
                        <Clock size={14} />
                        08:30 AM
                      </div>
                      <h3 className="text-xl font-semibold">{activity.description}</h3>
                      <div className="flex items-center gap-2">
                        <Avatar className="h-6 w-6">
                          <AvatarFallback>{activity.workerName.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <span className="text-sm text-muted-foreground">Assigned to: <span className="text-foreground font-medium">{activity.workerName}</span></span>
                      </div>
                    </div>

                    <div className="flex flex-row md:flex-col items-center md:items-end justify-between md:justify-center gap-4 border-t md:border-t-0 md:border-l border-border pt-4 md:pt-0 md:pl-6">
                      <div className="text-left md:text-right">
                        <p className="text-[10px] uppercase tracking-widest text-muted-foreground font-mono">Cost Incurred</p>
                        <p className="text-2xl font-bold font-mono">₱{activity.cost.toLocaleString()}</p>
                      </div>
                      <Button variant="ghost" size="icon" className="rounded-full">
                        <MoreVertical size={20} />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
        {filteredActivities.length === 0 && (
          <div className="py-20 text-center text-muted-foreground">
            No activities logged yet.
          </div>
        )}
      </div>
    </div>
  );
}
