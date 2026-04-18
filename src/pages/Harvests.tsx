/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { 
  Grape, 
  Plus, 
  Search, 
  Filter, 
  Download, 
  Calendar, 
  Weight, 
  IndianRupee,
  ChevronRight,
  MoreVertical,
  ArrowUpRight,
  ArrowDownRight
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { useFirebase } from '@/src/contexts/FirebaseContext';
import { db, handleFirestoreError, OperationType } from '@/src/firebase';
import { addDoc, collection } from 'firebase/firestore';
import { cn } from '@/lib/utils';

export function Harvests() {
  const { harvests } = useFirebase();
  const [searchQuery, setSearchQuery] = React.useState('');

  const filteredHarvests = harvests.filter(harvest => 
    harvest.cropName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    harvest.buyer?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const totalRevenue = harvests.reduce((acc, h) => acc + h.revenue, 0);
  const totalWeight = harvests.reduce((acc, h) => acc + h.quantity, 0);

  const handleAddHarvest = async () => {
    const path = 'harvests';
    try {
      await addDoc(collection(db, path), {
        cropId: 'unknown',
        cropName: 'Sample Crop',
        date: new Date().toISOString().split('T')[0],
        quantity: 100,
        unit: 'kg',
        quality: 'Grade A',
        revenue: 2500,
        buyer: 'Sample Buyer'
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, path);
    }
  };

  return (
    <div className="space-y-8">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-serif font-bold">Harvest Records</h2>
          <p className="text-muted-foreground">Log and track your harvest volume and revenue.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="rounded-2xl gap-2 h-12 px-6">
            <Download size={20} />
            Export CSV
          </Button>
          <Button onClick={handleAddHarvest} className="rounded-2xl gap-2 h-12 px-6">
            <Plus size={20} />
            Log Harvest
          </Button>
        </div>
      </header>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="border-none shadow-sm bg-primary text-primary-foreground">
          <CardContent className="p-6">
            <div className="flex justify-between items-start">
              <div className="space-y-1">
                <p className="text-xs font-mono uppercase tracking-widest opacity-70">Total Harvest Weight</p>
                <h3 className="text-3xl font-bold">{totalWeight.toLocaleString()} kg</h3>
              </div>
              <div className="p-2 rounded-xl bg-white/10">
                <Weight size={24} />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="border-none shadow-sm bg-card">
          <CardContent className="p-6">
            <div className="flex justify-between items-start">
              <div className="space-y-1">
                <p className="text-xs font-mono uppercase tracking-widest text-muted-foreground">Total Revenue</p>
                <h3 className="text-3xl font-bold">₱{totalRevenue.toLocaleString()}</h3>
              </div>
              <div className="p-2 rounded-xl bg-primary/10 text-primary">
                <IndianRupee size={24} />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="border-none shadow-sm bg-card">
          <CardContent className="p-6">
            <div className="flex justify-between items-start">
              <div className="space-y-1">
                <p className="text-xs font-mono uppercase tracking-widest text-muted-foreground">Avg. Quality</p>
                <h3 className="text-3xl font-bold">Grade A</h3>
              </div>
              <div className="p-2 rounded-xl bg-primary/10 text-primary">
                <ArrowUpRight size={24} />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Harvest Table */}
      <Card className="border-none shadow-sm overflow-hidden">
        <CardHeader className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <CardTitle className="font-serif">Harvest History</CardTitle>
            <CardDescription>Detailed log of all past harvests</CardDescription>
          </div>
          <div className="relative w-full sm:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={16} />
            <Input 
              placeholder="Search harvests..." 
              className="pl-10 rounded-xl bg-secondary/50 border-none h-10"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader className="bg-secondary/30">
                <TableRow className="border-none">
                  <TableHead className="col-header pl-6">Crop</TableHead>
                  <TableHead className="col-header">Date</TableHead>
                  <TableHead className="col-header">Quantity</TableHead>
                  <TableHead className="col-header">Quality</TableHead>
                  <TableHead className="col-header">Revenue</TableHead>
                  <TableHead className="col-header">Buyer</TableHead>
                  <TableHead className="col-header pr-6 text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredHarvests.map((harvest) => (
                  <TableRow key={harvest.id} className="data-row">
                    <TableCell className="pl-6 font-medium font-serif text-lg">{harvest.cropName}</TableCell>
                    <TableCell className="data-value text-xs">{harvest.date}</TableCell>
                    <TableCell className="font-medium">{harvest.quantity} {harvest.unit}</TableCell>
                    <TableCell>
                      <Badge variant="outline" className={cn(
                        "rounded-full border-none px-3",
                        harvest.quality === 'Grade A' ? "bg-green-100 text-green-700" : 
                        harvest.quality === 'Grade B' ? "bg-yellow-100 text-yellow-700" : "bg-orange-100 text-orange-700"
                      )}>
                        {harvest.quality}
                      </Badge>
                    </TableCell>
                    <TableCell className="font-mono font-semibold">₱{harvest.revenue.toLocaleString()}</TableCell>
                    <TableCell className="text-muted-foreground text-sm">{harvest.buyer || 'N/A'}</TableCell>
                    <TableCell className="pr-6 text-right">
                      <Button variant="ghost" size="icon" className="rounded-full hover:bg-white/20">
                        <MoreVertical size={16} />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            {filteredHarvests.length === 0 && (
              <div className="py-20 text-center text-muted-foreground">
                No harvest records found.
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
