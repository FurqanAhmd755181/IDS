
import { useState, useEffect } from 'react';
import { 
  Shield, 
  Activity, 
  Target, 
  AlertTriangle,
  TrendingUp,
  Database,
  Cpu,
  HardDrive
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const Dashboard = () => {
  const [isMonitoring, setIsMonitoring] = useState(true);
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Sample data for charts
  const trafficData = [
    { time: '00:00', packets: 1200, threats: 2 },
    { time: '04:00', packets: 1800, threats: 1 },
    { time: '08:00', packets: 3200, threats: 5 },
    { time: '12:00', packets: 2800, threats: 3 },
    { time: '16:00', packets: 3500, threats: 7 },
    { time: '20:00', packets: 2400, threats: 4 }
  ];

  const attackData = [
    { name: 'DDoS', value: 35, color: '#D9534F' },
    { name: 'Port Scan', value: 25, color: '#F0AD4E' },
    { name: 'Brute Force', value: 20, color: '#5E81AC' },
    { name: 'Malware', value: 15, color: '#5CB85C' },
    { name: 'Other', value: 5, color: '#6C757D' }
  ];

  const KPICard = ({ title, value, icon: Icon, trend, color, subtitle }) => (
    <Card className="relative overflow-hidden">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">{title}</CardTitle>
        <Icon className={`h-5 w-5 ${color}`} />
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold text-foreground">{value}</div>
        {subtitle && <p className="text-xs text-muted-foreground mt-1">{subtitle}</p>}
        {trend && (
          <div className="flex items-center space-x-1 mt-2">
            <TrendingUp className="h-3 w-3 text-success" />
            <span className="text-xs text-success">{trend}</span>
          </div>
        )}
      </CardContent>
    </Card>
  );

  const SystemMonitor = ({ label, usage, color }) => (
    <div className="space-y-2">
      <div className="flex justify-between text-sm">
        <span className="text-muted-foreground">{label}</span>
        <span className="text-foreground font-medium">{usage}%</span>
      </div>
      <Progress value={usage} className="h-2" />
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
          <p className="text-muted-foreground">
            {currentTime.toLocaleDateString()} • {currentTime.toLocaleTimeString()}
          </p>
        </div>
        <div className="flex items-center space-x-4">
          <Button
            variant={isMonitoring ? "destructive" : "default"}
            onClick={() => setIsMonitoring(!isMonitoring)}
            className="flex items-center space-x-2"
          >
            <Activity className="w-4 h-4" />
            <span>{isMonitoring ? 'Stop Monitoring' : 'Start Monitoring'}</span>
          </Button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <KPICard
          title="Active Threats"
          value="12"
          icon={Shield}
          color="text-destructive"
          subtitle="4 critical, 8 medium"
          trend="+23% from yesterday"
        />
        <KPICard
          title="Network Load"
          value="2.3GB/s"
          icon={Activity}
          color="text-secondary"
          subtitle="Peak: 3.1GB/s"
          trend="+15% from last hour"
        />
        <KPICard
          title="Model Accuracy"
          value="96.7%"
          icon={Target}
          color="text-success"
          subtitle="Random Forest model"
          trend="+0.3% improvement"
        />
        <KPICard
          title="Alerts Today"
          value="847"
          icon={AlertTriangle}
          color="text-accent"
          subtitle="152 resolved"
          trend="+12% from yesterday"
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Traffic Chart */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Activity className="w-5 h-5 text-secondary" />
              <span>Live Network Traffic</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={trafficData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="time" stroke="hsl(var(--muted-foreground))" />
                <YAxis stroke="hsl(var(--muted-foreground))" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'hsl(var(--card))', 
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '8px'
                  }} 
                />
                <Line 
                  type="monotone" 
                  dataKey="packets" 
                  stroke="hsl(var(--secondary))" 
                  strokeWidth={2}
                  dot={{ fill: 'hsl(var(--secondary))', strokeWidth: 2, r: 4 }}
                />
                <Line 
                  type="monotone" 
                  dataKey="threats" 
                  stroke="hsl(var(--destructive))" 
                  strokeWidth={2}
                  dot={{ fill: 'hsl(var(--destructive))', strokeWidth: 2, r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Attack Distribution */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Shield className="w-5 h-5 text-destructive" />
              <span>Attack Distribution</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={attackData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {attackData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* System Status Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Detection Status */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span className="flex items-center space-x-2">
                <Target className="w-5 h-5 text-success" />
                <span>Detection Modules</span>
              </span>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-success rounded-full animate-pulse"></div>
                <span className="text-sm text-success font-medium">Online</span>
              </div>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-between items-center p-3 bg-muted rounded-lg">
              <span className="font-medium">Random Forest Model</span>
              <span className="text-success text-sm">Active</span>
            </div>
            <div className="flex justify-between items-center p-3 bg-muted rounded-lg">
              <span className="font-medium">XGBoost Classifier</span>
              <span className="text-success text-sm">Active</span>
            </div>
            <div className="flex justify-between items-center p-3 bg-muted rounded-lg">
              <span className="font-medium">Voting Ensemble</span>
              <span className="text-secondary text-sm">Standby</span>
            </div>
            <div className="flex justify-between items-center p-3 bg-muted rounded-lg">
              <span className="font-medium">Online Learning</span>
              <span className="text-success text-sm">Enabled</span>
            </div>
          </CardContent>
        </Card>

        {/* System Resources */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Cpu className="w-5 h-5 text-accent" />
              <span>System Resources</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <SystemMonitor label="CPU Usage" usage={67} />
            <SystemMonitor label="Memory Usage" usage={42} />
            <SystemMonitor label="Disk Usage" usage={78} />
            <SystemMonitor label="Network I/O" usage={89} />
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;
