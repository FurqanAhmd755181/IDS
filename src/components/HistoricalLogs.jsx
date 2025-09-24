
import { useState } from 'react';
import { Calendar, Download, Filter, Search, Database } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Progress } from '@/components/ui/progress';

const HistoricalLogs = () => {
  const [dateRange, setDateRange] = useState('last-7-days');

  const logEntries = [
    { id: 1, timestamp: '2024-06-22 14:30:25', source: 'IDS Engine', level: 'INFO', message: 'Model prediction completed - Normal traffic detected', category: 'Detection' },
    { id: 2, timestamp: '2024-06-22 14:29:45', source: 'Network Monitor', level: 'WARN', message: 'High bandwidth usage detected from 192.168.1.100', category: 'Network' },
    { id: 3, timestamp: '2024-06-22 14:28:12', source: 'ML Engine', level: 'ERROR', message: 'Model confidence below threshold (75%)', category: 'ML Model' },
    { id: 4, timestamp: '2024-06-22 14:25:45', source: 'Alert System', level: 'CRITICAL', message: 'DDoS attack detected and blocked from 198.51.100.5', category: 'Security' },
    { id: 5, timestamp: '2024-06-22 14:20:33', source: 'Database', level: 'INFO', message: 'Flow data archived successfully - 10,000 records', category: 'System' },
  ];

  const getLevelColor = (level) => {
    switch (level) {
      case 'CRITICAL': return 'bg-destructive text-destructive-foreground';
      case 'ERROR': return 'bg-orange-500 text-white';
      case 'WARN': return 'bg-yellow-500 text-white';
      case 'INFO': return 'bg-blue-500 text-white';
      case 'DEBUG': return 'bg-muted text-muted-foreground';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  const logStats = {
    total: logEntries.length,
    critical: logEntries.filter(log => log.level === 'CRITICAL').length,
    errors: logEntries.filter(log => log.level === 'ERROR').length,
    warnings: logEntries.filter(log => log.level === 'WARN').length,
    info: logEntries.filter(log => log.level === 'INFO').length,
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Historical Logs</h1>
          <p className="text-muted-foreground">System activity and audit trail</p>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline" className="flex items-center space-x-2">
            <Calendar className="w-4 h-4" />
            <span>Date Range</span>
          </Button>
          <Button className="flex items-center space-x-2">
            <Download className="w-4 h-4" />
            <span>Export</span>
          </Button>
        </div>
      </div>

      {/* Log Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Logs</CardTitle>
            <Database className="h-4 w-4 text-secondary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{logStats.total}</div>
            <p className="text-xs text-muted-foreground">Last 24 hours</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Critical</CardTitle>
            <div className="w-3 h-3 bg-destructive rounded-full"></div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{logStats.critical}</div>
            <p className="text-xs text-muted-foreground">Urgent attention</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Errors</CardTitle>
            <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{logStats.errors}</div>
            <p className="text-xs text-muted-foreground">System errors</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Warnings</CardTitle>
            <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{logStats.warnings}</div>
            <p className="text-xs text-muted-foreground">Potential issues</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Info</CardTitle>
            <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{logStats.info}</div>
            <p className="text-xs text-muted-foreground">Normal operations</p>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filter */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Filter className="w-5 h-5" />
            <span>Search & Filter</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Input placeholder="Search logs..." />
            <select className="px-3 py-2 border border-input rounded-md">
              <option>All Levels</option>
              <option>CRITICAL</option>
              <option>ERROR</option>
              <option>WARN</option>
              <option>INFO</option>
              <option>DEBUG</option>
            </select>
            <select className="px-3 py-2 border border-input rounded-md">
              <option>All Sources</option>
              <option>IDS Engine</option>
              <option>ML Engine</option>
              <option>Network Monitor</option>
              <option>Alert System</option>
              <option>Database</option>
            </select>
            <select className="px-3 py-2 border border-input rounded-md">
              <option>All Categories</option>
              <option>Detection</option>
              <option>Security</option>
              <option>Network</option>
              <option>ML Model</option>
              <option>System</option>
            </select>
          </div>
        </CardContent>
      </Card>

      {/* Storage Usage */}
      <Card>
        <CardHeader>
          <CardTitle>Log Storage Usage</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span>Storage Used</span>
                <span>2.4 GB / 10 GB</span>
              </div>
              <Progress value={24} className="h-2" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Retention Period:</span>
                <span>90 days</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Auto Archive:</span>
                <span className="text-success">Enabled</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Compression:</span>
                <span>GZIP</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Logs Table */}
      <Card>
        <CardHeader>
          <CardTitle>System Logs</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b">
                  <th className="text-left p-3">Timestamp</th>
                  <th className="text-left p-3">Level</th>
                  <th className="text-left p-3">Source</th>
                  <th className="text-left p-3">Category</th>
                  <th className="text-left p-3">Message</th>
                </tr>
              </thead>
              <tbody>
                {logEntries.map((log) => (
                  <tr key={log.id} className="border-b hover:bg-muted">
                    <td className="p-3 font-mono text-xs">{log.timestamp}</td>
                    <td className="p-3">
                      <span className={`px-2 py-1 rounded text-xs font-medium ${getLevelColor(log.level)}`}>
                        {log.level}
                      </span>
                    </td>
                    <td className="p-3 font-medium">{log.source}</td>
                    <td className="p-3">
                      <span className="px-2 py-1 bg-muted rounded text-xs">
                        {log.category}
                      </span>
                    </td>
                    <td className="p-3 text-muted-foreground">{log.message}</td>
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

export default HistoricalLogs;
