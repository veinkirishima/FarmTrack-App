/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { 
  TrendingUp, 
  TrendingDown, 
  IndianRupee, 
  Weight, 
  Sprout, 
  Calendar,
  ArrowUpRight,
  ArrowDownRight
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  AreaChart, 
  Area,
  LineChart,
  Line
} from 'recharts';
import { useFirebase } from '@/src/contexts/FirebaseContext';
import { cn } from '@/lib/utils';

const REVENUE_DATA = [
  { month: 'Jan', revenue: 45000, cost: 32000 },
  { month: 'Feb', revenue: 52000, cost: 35000 },
  { month: 'Mar', revenue: 48000, cost: 38000 },
  { month: 'Apr', revenue: 61000, cost: 40000 },
  { month: 'May', revenue: 55000, cost: 36000 },
  { month: 'Jun', revenue: 67000, cost: 42000 },
];

export function Dashboard() {
  const { crops, harvests, activities } = useFirebase();
  
  const totalRevenue = harvests.reduce((acc, h) => acc + h.revenue, 0);
  const totalCost = activities.reduce((acc, a) => acc + a.cost, 0);
  const activeCrops = crops.filter(c => c.status !== 'Harvested' && c.status !== 'Failed').length;
  const totalHarvestWeight = harvests.reduce((acc, h) => acc + h.quantity, 0);

  const harvestVolumeData = crops.map(c => ({
    crop: c.name,
    volume: harvests.filter(h => h.cropId === c.id).reduce((acc, h) => acc + h.quantity, 0)
  })).filter(d => d.volume > 0);

  return (
    <div className="space-y-8">
      <header>
        <h2 className="text-3xl font-serif font-bold">Farm Overview</h2>
        <p className="text-muted-foreground">Real-time performance and analytics for your farm.</p>
      </header>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard 
          title="Total Revenue" 
          value={`₱${totalRevenue.toLocaleString()}`} 
          trend="+12.5%" 
          trendUp={true}
          icon={IndianRupee}
        />
        <StatCard 
          title="Total Costs" 
          value={`₱${totalCost.toLocaleString()}`} 
          trend="+4.2%" 
          trendUp={false}
          icon={TrendingDown}
        />
        <StatCard 
          title="Active Crops" 
          value={activeCrops.toString()} 
          trend="Stable" 
          trendUp={null}
          icon={Sprout}
        />
        <StatCard 
          title="Harvest Volume" 
          value={`${totalHarvestWeight.toLocaleString()} kg`} 
          trend="+18%" 
          trendUp={true}
          icon={Weight}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue vs Cost Chart */}
        <Card className="border-none shadow-sm bg-card/50 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="font-serif">Financial Performance</CardTitle>
            <CardDescription>Monthly revenue vs operational costs</CardDescription>
          </CardHeader>
          <CardContent className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={REVENUE_DATA}>
                <defs>
                  <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#5A5A40" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#5A5A40" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#dcdcdc" />
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fontSize: 12}} />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                />
                <Area type="monotone" dataKey="revenue" stroke="#5A5A40" fillOpacity={1} fill="url(#colorRev)" strokeWidth={2} />
                <Area type="monotone" dataKey="cost" stroke="#8e928a" fillOpacity={0} strokeWidth={2} strokeDasharray="5 5" />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Harvest Volume by Crop */}
        <Card className="border-none shadow-sm bg-card/50 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="font-serif">Harvest Distribution</CardTitle>
            <CardDescription>Volume breakdown by crop type (kg)</CardDescription>
          </CardHeader>
          <CardContent className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={harvestVolumeData.length > 0 ? harvestVolumeData : [{crop: 'No Data', volume: 0}]}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#dcdcdc" />
                <XAxis dataKey="crop" axisLine={false} tickLine={false} tick={{fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fontSize: 12}} />
                <Tooltip 
                  cursor={{fill: 'rgba(90, 90, 64, 0.05)'}}
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                />
                <Bar dataKey="volume" fill="#5A5A40" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activities */}
      <Card className="border-none shadow-sm">
        <CardHeader>
          <CardTitle className="font-serif">Recent Farm Activities</CardTitle>
          <CardDescription>Latest tasks performed by the team</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {activities.slice(0, 5).map((activity) => (
              <div key={activity.id} className="flex items-center justify-between p-4 rounded-xl bg-secondary/30 border border-border/50">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                    <Calendar size={20} />
                  </div>
                  <div>
                    <h4 className="font-medium">{activity.type}</h4>
                    <p className="text-sm text-muted-foreground">{activity.description}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-mono text-sm">₱{activity.cost.toLocaleString()}</p>
                  <p className="text-xs text-muted-foreground">{activity.date}</p>
                </div>
              </div>
            ))}
            {activities.length === 0 && (
              <p className="text-center text-muted-foreground py-8">No recent activities logged.</p>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function StatCard({ title, value, trend, trendUp, icon: Icon }: any) {
  return (
    <Card className="border-none shadow-sm overflow-hidden group">
      <CardContent className="p-6">
        <div className="flex justify-between items-start">
          <div className="space-y-2">
            <p className="text-xs font-mono uppercase tracking-widest text-muted-foreground">{title}</p>
            <h3 className="text-2xl font-bold tracking-tight">{value}</h3>
            {trend && (
              <div className="flex items-center gap-1">
                {trendUp === true ? (
                  <ArrowUpRight size={14} className="text-green-600" />
                ) : trendUp === false ? (
                  <ArrowDownRight size={14} className="text-red-600" />
                ) : null}
                <span className={cn(
                  "text-xs font-medium",
                  trendUp === true ? "text-green-600" : trendUp === false ? "text-red-600" : "text-muted-foreground"
                )}>
                  {trend}
                </span>
              </div>
            )}
          </div>
          <div className="p-3 rounded-2xl bg-primary/5 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
            <Icon size={24} />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
