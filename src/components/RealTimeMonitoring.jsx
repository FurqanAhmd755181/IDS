
import { useState, useEffect } from 'react';
import { Play, Pause, Filter, Search, AlertTriangle, Shield, Activity, RefreshCw } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';

const RealTimeMonitoring = () => {
  const [isCapturing, setIsCapturing] = useState(false);
  const [packets, setPackets] = useState([]);
  const [alerts, setAlerts] = useState([]);
  const [isRefreshing, setIsRefreshing] = useState(false);

  // Sample data
  const samplePackets = [
    { id: 1, timestamp: '14:30:25', sourceIP: '192.168.1.100', destIP: '10.0.0.1', protocol: 'TCP', port: '443', flag: 'SYN' },
    { id: 2, timestamp: '14:30:26', sourceIP: '172.16.0.5', destIP: '8.8.8.8', protocol: 'UDP', port: '53', flag: 'ACK' },
    { id: 3, timestamp: '14:30:27', sourceIP: '192.168.1.200', destIP: '172.16.0.1', protocol: 'ICMP', port: '-', flag: 'PING' },
  ];

  const sampleAlerts = [
    { id: 1, type: 'Port Scan', severity: 'High', confidence: 95, sourceIP: '203.0.113.1', timestamp: '14:29:45' },
    { id: 2, type: 'DDoS Attack', severity: 'Critical', confidence: 98, sourceIP: '198.51.100.5', timestamp: '14:28:12' },
    { id: 3, type: 'Brute Force', severity: 'Medium', confidence: 85, sourceIP: '192.0.2.10', timestamp: '14:27:33' },
  ];

  useEffect(() => {
    if (isCapturing) {
      setPackets(samplePackets);
      setAlerts(sampleAlerts);
    }
  }, [isCapturing]);

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setPackets(samplePackets);
      setAlerts(sampleAlerts);
      setIsRefreshing(false);
    }, 1000);
  };

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'Critical': return 'bg-destructive text-destructive-foreground';
      case 'High': return 'bg-orange-500 text-white';
      case 'Medium': return 'bg-yellow-500 text-white';
      case 'Low': return 'bg-blue-500 text-white';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  return (
    <div className="space-y-4 md:space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-foreground">Real-Time Monitoring</h1>
          <p className="text-sm md:text-base text-muted-foreground">Live network traffic capture and analysis</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
          <Button
            onClick={handleRefresh}
            variant="outline"
            size="sm"
            className="flex items-center space-x-2"
            disabled={isRefreshing}
          >
            <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : ''}`} />
            <span>Refresh</span>
          </Button>
          <Button
            onClick={() => setIsCapturing(!isCapturing)}
            variant={isCapturing ? "destructive" : "default"}
            size="sm"
            className="flex items-center space-x-2"
          >
            {isCapturing ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            <span>{isCapturing ? 'Stop' : 'Start'}</span>
          </Button>
        </div>
      </div>

      {/* Status Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Capture Status</CardTitle>
            <Activity className="h-4 w-4 text-secondary" />
          </CardHeader>
          <CardContent>
            <div className="text-xl md:text-2xl font-bold">{isCapturing ? 'Active' : 'Stopped'}</div>
            <div className="flex items-center space-x-2 mt-2">
              <div className={`w-2 h-2 rounded-full ${isCapturing ? 'bg-success animate-pulse' : 'bg-muted'}`}></div>
              <span className="text-xs text-muted-foreground">
                {isCapturing ? 'Monitoring traffic' : 'Ready to start'}
              </span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Packets Captured</CardTitle>
            <Shield className="h-4 w-4 text-accent" />
          </CardHeader>
          <CardContent>
            <div className="text-xl md:text-2xl font-bold">{packets.length}</div>
            <p className="text-xs text-muted-foreground">Last minute</p>
          </CardContent>
        </Card>

        <Card className="sm:col-span-2 lg:col-span-1">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Alerts</CardTitle>
            <AlertTriangle className="h-4 w-4 text-destructive" />
          </CardHeader>
          <CardContent>
            <div className="text-xl md:text-2xl font-bold">{alerts.length}</div>
            <p className="text-xs text-muted-foreground">Requiring attention</p>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2 text-base md:text-lg">
            <Filter className="w-4 h-4 md:w-5 md:h-5" />
            <span>Filters & Search</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <Input placeholder="Source IP" className="text-sm" />
            <Input placeholder="Destination IP" className="text-sm" />
            <Input placeholder="Protocol" className="text-sm" />
            <Input placeholder="Port" className="text-sm" />
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 md:gap-6">
        {/* Live Packet Log */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base md:text-lg">Live Packet Log</CardTitle>
          </CardHeader>
          <CardContent className="p-2 md:p-6">
            <div className="overflow-x-auto">
              <table className="w-full text-xs md:text-sm">
                <thead>
                  <tr className="border-b">
                    <th className="text-left p-1 md:p-2 font-medium">Time</th>
                    <th className="text-left p-1 md:p-2 font-medium">Source</th>
                    <th className="text-left p-1 md:p-2 font-medium">Dest</th>
                    <th className="text-left p-1 md:p-2 font-medium">Protocol</th>
                    <th className="text-left p-1 md:p-2 font-medium">Port</th>
                  </tr>
                </thead>
                <tbody>
                  {packets.map((packet) => (
                    <tr key={packet.id} className="border-b hover:bg-muted">
                      <td className="p-1 md:p-2">{packet.timestamp}</td>
                      <td className="p-1 md:p-2 truncate max-w-24 md:max-w-none">{packet.sourceIP}</td>
                      <td className="p-1 md:p-2 truncate max-w-24 md:max-w-none">{packet.destIP}</td>
                      <td className="p-1 md:p-2">{packet.protocol}</td>
                      <td className="p-1 md:p-2">{packet.port}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* Live Alerts */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base md:text-lg">Live Intrusion Alerts</CardTitle>
          </CardHeader>
          <CardContent className="p-2 md:p-6">
            <div className="space-y-3">
              {alerts.map((alert) => (
                <div key={alert.id} className="p-3 border rounded-lg">
                  <div className="flex flex-col sm:flex-row justify-between items-start gap-2">
                    <div className="w-full">
                      <div className="flex flex-wrap items-center gap-2 mb-2">
                        <Badge className={`${getSeverityColor(alert.severity)} text-xs`}>
                          {alert.severity}
                        </Badge>
                        <span className="font-medium text-sm">{alert.type}</span>
                      </div>
                      <p className="text-xs md:text-sm text-muted-foreground mb-1">
                        Source: <span className="font-mono">{alert.sourceIP}</span>
                      </p>
                      <div className="flex flex-wrap gap-3 text-xs text-muted-foreground">
                        <span>{alert.timestamp}</span>
                        <span>Confidence: {alert.confidence}%</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default RealTimeMonitoring;
