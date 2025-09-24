
import { useState } from 'react';
import { Download, Filter, Search, AlertTriangle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';

const IntrusionAlerts = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const alerts = [
    { id: 1, timestamp: '2024-06-22 14:30:25', type: 'Port Scan', sourceIP: '203.0.113.1', destIP: '192.168.1.10', severity: 'High', action: 'Blocked', description: 'Sequential port scanning detected' },
    { id: 2, timestamp: '2024-06-22 14:28:12', type: 'DDoS Attack', sourceIP: '198.51.100.5', destIP: '192.168.1.1', severity: 'Critical', action: 'Blocked', description: 'High volume traffic from single source' },
    { id: 3, timestamp: '2024-06-22 14:25:45', type: 'Brute Force', sourceIP: '192.0.2.10', destIP: '192.168.1.20', severity: 'Medium', action: 'Monitored', description: 'Multiple failed login attempts' },
    { id: 4, timestamp: '2024-06-22 14:20:33', type: 'Malware', sourceIP: '172.16.0.50', destIP: '10.0.0.5', severity: 'High', action: 'Quarantined', description: 'Suspicious payload detected' },
    { id: 5, timestamp: '2024-06-22 14:15:18', type: 'Data Exfiltration', sourceIP: '192.168.1.100', destIP: '8.8.8.8', severity: 'Critical', action: 'Blocked', description: 'Large data transfer to external IP' },
  ];

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'Critical': return 'bg-destructive text-destructive-foreground';
      case 'High': return 'bg-orange-500 text-white';
      case 'Medium': return 'bg-yellow-500 text-white';
      case 'Low': return 'bg-blue-500 text-white';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  const getActionColor = (action) => {
    switch (action) {
      case 'Blocked': return 'bg-destructive text-destructive-foreground';
      case 'Quarantined': return 'bg-orange-500 text-white';
      case 'Monitored': return 'bg-blue-500 text-white';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  const exportToCSV = () => {
    const headers = ['Timestamp', 'Type', 'Source IP', 'Dest IP', 'Severity', 'Action', 'Description'];
    const csvContent = [
      headers.join(','),
      ...alerts.map(alert => [
        alert.timestamp,
        alert.type,
        alert.sourceIP,
        alert.destIP,
        alert.severity,
        alert.action,
        `"${alert.description}"`
      ].join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.setAttribute('hidden', '');
    a.setAttribute('href', url);
    a.setAttribute('download', 'intrusion_alerts.csv');
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Intrusion Alerts</h1>
          <p className="text-muted-foreground">Security incidents and threat notifications</p>
        </div>
        <Button onClick={exportToCSV} className="flex items-center space-x-2">
          <Download className="w-4 h-4" />
          <span>Export CSV</span>
        </Button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Alerts</CardTitle>
            <AlertTriangle className="h-4 w-4 text-secondary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{alerts.length}</div>
            <p className="text-xs text-muted-foreground">Last 24 hours</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Critical</CardTitle>
            <div className="w-3 h-3 bg-destructive rounded-full"></div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {alerts.filter(a => a.severity === 'Critical').length}
            </div>
            <p className="text-xs text-muted-foreground">Requires immediate attention</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">High</CardTitle>
            <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {alerts.filter(a => a.severity === 'High').length}
            </div>
            <p className="text-xs text-muted-foreground">High priority incidents</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Blocked</CardTitle>
            <div className="w-3 h-3 bg-success rounded-full"></div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {alerts.filter(a => a.action === 'Blocked').length}
            </div>
            <p className="text-xs text-muted-foreground">Threats neutralized</p>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filter */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Search className="w-5 h-5" />
            <span>Search & Filter</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Input 
              placeholder="Search by IP, type, or description..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <Input placeholder="Filter by severity" />
            <Input placeholder="Date range" />
          </div>
        </CardContent>
      </Card>

      {/* Alerts Table */}
      <Card>
        <CardHeader>
          <CardTitle>Alert Log</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b">
                  <th className="text-left p-3">Timestamp</th>
                  <th className="text-left p-3">Type</th>
                  <th className="text-left p-3">Source IP</th>
                  <th className="text-left p-3">Dest IP</th>
                  <th className="text-left p-3">Severity</th>
                  <th className="text-left p-3">Action</th>
                  <th className="text-left p-3">Description</th>
                </tr>
              </thead>
              <tbody>
                {alerts.map((alert) => (
                  <tr key={alert.id} className="border-b hover:bg-muted">
                    <td className="p-3">{alert.timestamp}</td>
                    <td className="p-3 font-medium">{alert.type}</td>
                    <td className="p-3 font-mono text-xs">{alert.sourceIP}</td>
                    <td className="p-3 font-mono text-xs">{alert.destIP}</td>
                    <td className="p-3">
                      <Badge className={getSeverityColor(alert.severity)}>
                        {alert.severity}
                      </Badge>
                    </td>
                    <td className="p-3">
                      <Badge className={getActionColor(alert.action)}>
                        {alert.action}
                      </Badge>
                    </td>
                    <td className="p-3 text-muted-foreground">{alert.description}</td>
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

export default IntrusionAlerts;
