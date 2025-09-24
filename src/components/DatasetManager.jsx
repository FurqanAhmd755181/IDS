
import { useState } from 'react';
import { Upload, Download, BarChart2, PieChart, Shuffle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Slider } from '@/components/ui/slider';
import { PieChart as RechartsPieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';

const DatasetManager = () => {
  const [samplingPercentage, setSamplingPercentage] = useState([100]);

  const classDistribution = [
    { name: 'Normal', value: 78.5, count: 1570000, color: '#5CB85C' },
    { name: 'DDoS', value: 12.3, count: 246000, color: '#D9534F' },
    { name: 'Port Scan', value: 5.8, count: 116000, color: '#F0AD4E' },
    { name: 'Brute Force', value: 2.1, count: 42000, color: '#5E81AC' },
    { name: 'Malware', value: 1.3, count: 26000, color: '#6C757D' }
  ];

  const classDistributionAfterSMOTE = [
    { name: 'Normal', value: 50.0, count: 1000000, color: '#5CB85C' },
    { name: 'DDoS', value: 12.5, count: 250000, color: '#D9534F' },
    { name: 'Port Scan', value: 12.5, count: 250000, color: '#F0AD4E' },
    { name: 'Brute Force', value: 12.5, count: 250000, color: '#5E81AC' },
    { name: 'Malware', value: 12.5, count: 250000, color: '#6C757D' }
  ];

  const featureStats = [
    { feature: 'Duration', importance: 0.15, min: 0, max: 3600, mean: 45.2 },
    { feature: 'Src Bytes', importance: 0.23, min: 0, max: 1048576, mean: 2048.5 },
    { feature: 'Dst Bytes', importance: 0.19, min: 0, max: 1048576, mean: 1536.8 },
    { feature: 'Src Packets', importance: 0.12, min: 1, max: 1000, mean: 12.3 },
    { feature: 'Dst Packets', importance: 0.11, min: 1, max: 1000, mean: 9.7 },
    { feature: 'Protocol', importance: 0.08, min: 1, max: 255, mean: 6.2 },
    { feature: 'Service', importance: 0.07, min: 1, max: 70, mean: 15.4 },
    { feature: 'Flag', importance: 0.05, min: 0, max: 31, mean: 4.1 }
  ];

  const preprocessingSteps = [
    { step: 'Data Loading', status: 'completed', time: '2.3s', details: '2M records loaded' },
    { step: 'Null Value Removal', status: 'completed', time: '0.8s', details: '145 rows removed' },
    { step: 'Duplicate Removal', status: 'completed', time: '1.2s', details: '2,847 duplicates removed' },
    { step: 'Feature Engineering', status: 'completed', time: '5.1s', details: '12 new features created' },
    { step: 'Normalization', status: 'completed', time: '3.4s', details: 'Min-Max scaling applied' },
    { step: 'SMOTE Resampling', status: 'completed', time: '12.7s', details: 'Class balance achieved' }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Dataset Manager</h1>
          <p className="text-muted-foreground">Upload, preprocess, and manage training datasets</p>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline" className="flex items-center space-x-2">
            <Upload className="w-4 h-4" />
            <span>Upload Dataset</span>
          </Button>
          <Button className="flex items-center space-x-2">
            <Download className="w-4 h-4" />
            <span>Export Processed</span>
          </Button>
        </div>
      </div>

      {/* Dataset Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Records</CardTitle>
            <BarChart2 className="h-4 w-4 text-secondary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">2,000,000</div>
            <p className="text-xs text-muted-foreground">Network flow samples</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Features</CardTitle>
            <PieChart className="h-4 w-4 text-accent" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">41</div>
            <p className="text-xs text-muted-foreground">Feature columns</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">File Size</CardTitle>
            <Upload className="h-4 w-4 text-success" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1.2 GB</div>
            <p className="text-xs text-muted-foreground">Parquet format</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Processing Status</CardTitle>
            <Shuffle className="h-4 w-4 text-success" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-success">Complete</div>
            <p className="text-xs text-muted-foreground">Ready for training</p>
          </CardContent>
        </Card>
      </div>

      {/* Preprocessing Overview */}
      <Card>
        <CardHeader>
          <CardTitle>Preprocessing Pipeline</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {preprocessingSteps.map((step, index) => (
              <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className={`w-3 h-3 rounded-full ${
                    step.status === 'completed' ? 'bg-success' : 'bg-muted'
                  }`}></div>
                  <div>
                    <div className="font-medium">{step.step}</div>
                    <div className="text-sm text-muted-foreground">{step.details}</div>
                  </div>
                </div>
                <div className="text-sm text-muted-foreground">
                  {step.time}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Class Distribution */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Original Class Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <RechartsPieChart>
                <Pie
                  data={classDistribution}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name}: ${value}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {classDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </RechartsPieChart>
            </ResponsiveContainer>
            <div className="mt-4 text-center">
              <p className="text-sm text-destructive">⚠️ Highly imbalanced dataset</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>After SMOTE Balancing</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <RechartsPieChart>
                <Pie
                  data={classDistributionAfterSMOTE}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name}: ${value}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {classDistributionAfterSMOTE.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </RechartsPieChart>
            </ResponsiveContainer>
            <div className="mt-4 text-center">
              <p className="text-sm text-success">✓ Balanced for training</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Feature Importance */}
      <Card>
        <CardHeader>
          <CardTitle>Feature Importance Analysis</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={featureStats}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="feature" stroke="hsl(var(--muted-foreground))" />
              <YAxis stroke="hsl(var(--muted-foreground))" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'hsl(var(--card))', 
                  border: '1px solid hsl(var(--border))',
                  borderRadius: '8px'
                }} 
              />
              <Bar dataKey="importance" fill="hsl(var(--secondary))" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Sampling Control */}
      <Card>
        <CardHeader>
          <CardTitle>Data Sampling Control</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            <div>
              <div className="flex justify-between items-center mb-4">
                <label className="text-sm font-medium">Sample Size</label>
                <span className="text-sm text-muted-foreground">
                  {samplingPercentage[0]}% ({Math.floor(2000000 * samplingPercentage[0] / 100).toLocaleString()} records)
                </span>
              </div>
              <Slider
                value={samplingPercentage}
                onValueChange={setSamplingPercentage}
                min={10}
                max={100}
                step={5}
                className="w-full"
              />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="text-center p-4 border rounded-lg">
                <div className="text-2xl font-bold">{Math.floor(2000000 * samplingPercentage[0] / 100).toLocaleString()}</div>
                <div className="text-sm text-muted-foreground">Training Records</div>
              </div>
              <div className="text-center p-4 border rounded-lg">
                <div className="text-2xl font-bold">{Math.floor(samplingPercentage[0] * 1.2 / 100).toFixed(1)} GB</div>
                <div className="text-sm text-muted-foreground">Memory Usage</div>
              </div>
              <div className="text-center p-4 border rounded-lg">
                <div className="text-2xl font-bold">{Math.floor(samplingPercentage[0] * 0.8 / 10)} min</div>
                <div className="text-sm text-muted-foreground">Est. Training Time</div>
              </div>
            </div>
            <div className="flex space-x-2">
              <Button className="flex-1">Apply Sampling</Button>
              <Button variant="outline">Reset to Full Dataset</Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default DatasetManager;
