
import { useState } from 'react';
import { Database, Download, Search, BarChart2, TrendingUp } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ScatterChart, Scatter } from 'recharts';

const NetworkFlowDB = () => {
  const [queryText, setQueryText] = useState('');

  const trafficTrends = [
    { time: '00:00', flows: 1200, bytes: 450000 },
    { time: '04:00', flows: 800, bytes: 320000 },
    { time: '08:00', flows: 2100, bytes: 890000 },
    { time: '12:00', flows: 1850, bytes: 720000 },
    { time: '16:00', flows: 2300, bytes: 950000 },
    { time: '20:00', flows: 1600, bytes: 640000 }
  ];

  const protocolData = [
    { protocol: 'TCP', flows: 1200, bytes: 2400000 },
    { protocol: 'UDP', flows: 800, bytes: 800000 },
    { protocol: 'ICMP', flows: 150, bytes: 45000 },
    { protocol: 'HTTP', flows: 950, bytes: 1900000 },
    { protocol: 'HTTPS', flows: 1100, bytes: 2200000 }
  ];

  const flowRecords = [
    { id: 1, timestamp: '2024-06-22 14:30:25', srcIP: '192.168.1.100', dstIP: '10.0.0.1', srcPort: 45123, dstPort: 443, protocol: 'TCP', bytes: 2048, packets: 12 },
    { id: 2, timestamp: '2024-06-22 14:30:24', srcIP: '172.16.0.5', dstIP: '8.8.8.8', srcPort: 53241, dstPort: 53, protocol: 'UDP', bytes: 128, packets: 2 },
    { id: 3, timestamp: '2024-06-22 14:30:23', srcIP: '192.168.1.200', dstIP: '172.16.0.1', srcPort: 0, dstPort: 0, protocol: 'ICMP', bytes: 64, packets: 1 },
    { id: 4, timestamp: '2024-06-22 14:30:22', srcIP: '10.0.0.50', dstIP: '203.0.113.1', srcPort: 32145, dstPort: 80, protocol: 'TCP', bytes: 1536, packets: 8 },
    { id: 5, timestamp: '2024-06-22 14:30:21', srcIP: '192.168.1.150', dstIP: '198.51.100.5', srcPort: 41234, dstPort: 25, protocol: 'TCP', bytes: 512, packets: 4 }
  ];

  const dbStats = {
    totalFlows: 2847293,
    totalSize: '45.2 GB',
    averageFlowSize: '15.8 KB',
    retentionDays: 90,
    compressionRatio: '3.2:1'
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Network Flow Database</h1>
          <p className="text-muted-foreground">Query and analyze network flow data</p>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline" className="flex items-center space-x-2">
            <Search className="w-4 h-4" />
            <span>Advanced Query</span>
          </Button>
          <Button className="flex items-center space-x-2">
            <Download className="w-4 h-4" />
            <span>Export Data</span>
          </Button>
        </div>
      </div>

      {/* Database Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Flows</CardTitle>
            <Database className="h-4 w-4 text-secondary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{dbStats.totalFlows.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">Network flow records</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Database Size</CardTitle>
            <BarChart2 className="h-4 w-4 text-accent" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{dbStats.totalSize}</div>
            <p className="text-xs text-muted-foreground">Total storage used</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg Flow Size</CardTitle>
            <TrendingUp className="h-4 w-4 text-success" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{dbStats.averageFlowSize}</div>
            <p className="text-xs text-muted-foreground">Per flow record</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Retention</CardTitle>
            <Database className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{dbStats.retentionDays}</div>
            <p className="text-xs text-muted-foreground">Days stored</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Compression</CardTitle>
            <BarChart2 className="h-4 w-4 text-secondary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{dbStats.compressionRatio}</div>
            <p className="text-xs text-muted-foreground">Compression ratio</p>
          </CardContent>
        </Card>
      </div>

      {/* Query Interface */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Search className="w-5 h-5" />
            <span>Flow Query Interface</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input placeholder="Source IP (e.g., 192.168.1.0/24)" />
              <Input placeholder="Destination IP" />
              <Input placeholder="Source Port" />
              <Input placeholder="Destination Port" />
              <select className="px-3 py-2 border border-input rounded-md">
                <option>All Protocols</option>
                <option>TCP</option>
                <option>UDP</option>
                <option>ICMP</option>
                <option>HTTP</option>
                <option>HTTPS</option>
              </select>
              <Input placeholder="Time Range (hours)" />
            </div>
            <div className="flex space-x-2">
              <Button className="flex-1">Execute Query</Button>
              <Button variant="outline">Save Query</Button>
              <Button variant="outline">Load Preset</Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Traffic Trends */}
        <Card>
          <CardHeader>
            <CardTitle>Traffic Trends (24h)</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={trafficTrends}>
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
                  dataKey="flows" 
                  stroke="hsl(var(--secondary))" 
                  strokeWidth={2}
                  dot={{ fill: 'hsl(var(--secondary))', strokeWidth: 2, r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Protocol Distribution */}
        <Card>
          <CardHeader>
            <CardTitle>Protocol Usage Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <ScatterChart data={protocolData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="flows" stroke="hsl(var(--muted-foreground))" />
                <YAxis dataKey="bytes" stroke="hsl(var(--muted-foreground))" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'hsl(var(--card))', 
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '8px'
                  }} 
                />
                <Scatter dataKey="bytes" fill="hsl(var(--accent))" />
              </ScatterChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Flow Records Table */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Flow Records</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b">
                  <th className="text-left p-3">Timestamp</th>
                  <th className="text-left p-3">Source IP</th>
                  <th className="text-left p-3">Dest IP</th>
                  <th className="text-left p-3">Src Port</th>
                  <th className="text-left p-3">Dst Port</th>
                  <th className="text-left p-3">Protocol</th>
                  <th className="text-left p-3">Bytes</th>
                  <th className="text-left p-3">Packets</th>
                </tr>
              </thead>
              <tbody>
                {flowRecords.map((flow) => (
                  <tr key={flow.id} className="border-b hover:bg-muted">
                    <td className="p-3 font-mono text-xs">{flow.timestamp}</td>
                    <td className="p-3 font-mono text-xs">{flow.srcIP}</td>
                    <td className="p-3 font-mono text-xs">{flow.dstIP}</td>
                    <td className="p-3">{flow.srcPort}</td>
                    <td className="p-3">{flow.dstPort}</td>
                    <td className="p-3">
                      <span className="px-2 py-1 bg-muted rounded text-xs font-medium">
                        {flow.protocol}
                      </span>
                    </td>
                    <td className="p-3">{flow.bytes.toLocaleString()}</td>
                    <td className="p-3">{flow.packets}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default NetworkFlowDB;
