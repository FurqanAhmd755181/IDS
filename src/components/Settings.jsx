
import { useState } from 'react';
import { Save, User, Bell, Database, Shield, Key, Moon, Sun } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';

const Settings = () => {
  const [darkMode, setDarkMode] = useState(true);
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [smsAlerts, setSmsAlerts] = useState(false);
  const [webhookAlerts, setWebhookAlerts] = useState(true);
  const [logLevel, setLogLevel] = useState('info');

  const [userSettings, setUserSettings] = useState({
    email: 'admin@netsentinel.com',
    role: 'Administrator',
    timezone: 'UTC',
    language: 'English'
  });

  const [apiKeys] = useState([
    { id: 1, name: 'Production API', key: 'ns_prod_abc123...', created: '2024-06-01', status: 'active' },
    { id: 2, name: 'Development API', key: 'ns_dev_xyz789...', created: '2024-06-15', status: 'active' },
    { id: 3, name: 'Monitoring API', key: 'ns_mon_def456...', created: '2024-06-20', status: 'inactive' }
  ]);

  const handleSaveSettings = () => {
    console.log('Settings saved');
    // Implementation for saving settings
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Settings</h1>
          <p className="text-muted-foreground">Configure system preferences and security</p>
        </div>
        <Button onClick={handleSaveSettings} className="flex items-center space-x-2">
          <Save className="w-4 h-4" />
          <span>Save Changes</span>
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* User Profile */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <User className="w-5 h-5" />
              <span>User Profile</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email Address</Label>
              <Input
                id="email"
                value={userSettings.email}
                onChange={(e) => setUserSettings({...userSettings, email: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="role">User Role</Label>
              <select 
                id="role"
                className="w-full px-3 py-2 border border-input rounded-md"
                value={userSettings.role}
                onChange={(e) => setUserSettings({...userSettings, role: e.target.value})}
              >
                <option>Administrator</option>
                <option>Security Analyst</option>
                <option>Viewer</option>
              </select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="timezone">Timezone</Label>
              <select 
                id="timezone"
                className="w-full px-3 py-2 border border-input rounded-md"
                value={userSettings.timezone}
                onChange={(e) => setUserSettings({...userSettings, timezone: e.target.value})}
              >
                <option>UTC</option>
                <option>America/New_York</option>
                <option>Europe/London</option>
                <option>Asia/Tokyo</option>
              </select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="language">Language</Label>
              <select 
                id="language"
                className="w-full px-3 py-2 border border-input rounded-md"
                value={userSettings.language}
                onChange={(e) => setUserSettings({...userSettings, language: e.target.value})}
              >
                <option>English</option>
                <option>Spanish</option>
                <option>French</option>
                <option>German</option>
              </select>
            </div>
          </CardContent>
        </Card>

        {/* System Preferences */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Shield className="w-5 h-5" />
              <span>System Preferences</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Dark Mode</Label>
                <p className="text-sm text-muted-foreground">Enable dark theme</p>
              </div>
              <div className="flex items-center space-x-2">
                <Sun className="w-4 h-4" />
                <Switch
                  checked={darkMode}
                  onCheckedChange={setDarkMode}
                />
                <Moon className="w-4 h-4" />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="logLevel">Logging Level</Label>
              <select 
                id="logLevel"
                className="w-full px-3 py-2 border border-input rounded-md"
                value={logLevel}
                onChange={(e) => setLogLevel(e.target.value)}
              >
                <option value="debug">DEBUG</option>
                <option value="info">INFO</option>
                <option value="warn">WARN</option>
                <option value="error">ERROR</option>
              </select>
            </div>

            <div className="space-y-2">
              <Label>Data Retention</Label>
              <Input placeholder="90 days" />
            </div>

            <div className="space-y-2">
              <Label>Backup Frequency</Label>
              <select className="w-full px-3 py-2 border border-input rounded-md">
                <option>Daily</option>
                <option>Weekly</option>
                <option>Monthly</option>
              </select>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Alert Channels */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Bell className="w-5 h-5" />
            <span>Alert Channels</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <Label>Email Notifications</Label>
                  <p className="text-sm text-muted-foreground">Receive alerts via email</p>
                </div>
                <Switch
                  checked={emailAlerts}
                  onCheckedChange={setEmailAlerts}
                />
              </div>
              {emailAlerts && (
                <Input placeholder="alert@company.com" />
              )}
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <Label>SMS Notifications</Label>
                  <p className="text-sm text-muted-foreground">Receive critical alerts via SMS</p>
                </div>
                <Switch
                  checked={smsAlerts}
                  onCheckedChange={setSmsAlerts}
                />
              </div>
              {smsAlerts && (
                <Input placeholder="+1 (555) 123-4567" />
              )}
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <Label>Webhook Integration</Label>
                  <p className="text-sm text-muted-foreground">Send alerts to external systems</p>
                </div>
                <Switch
                  checked={webhookAlerts}
                  onCheckedChange={setWebhookAlerts}
                />
              </div>
              {webhookAlerts && (
                <Input placeholder="https://hooks.slack.com/..." />
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* API Key Management */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Key className="w-5 h-5" />
            <span>API Key Management</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <p className="text-sm text-muted-foreground">
                Manage API keys for external integrations and automation
              </p>
              <Button variant="outline">Generate New Key</Button>
            </div>
            
            <div className="space-y-3">
              {apiKeys.map((key) => (
                <div key={key.id} className="flex items-center justify-between p-3 border rounded-lg">
                  <div>
                    <div className="font-medium">{key.name}</div>
                    <div className="text-sm text-muted-foreground font-mono">{key.key}</div>
                    <div className="text-xs text-muted-foreground">Created: {key.created}</div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className={`px-2 py-1 rounded text-xs font-medium ${
                      key.status === 'active' 
                        ? 'bg-success text-success-foreground' 
                        : 'bg-muted text-muted-foreground'
                    }`}>
                      {key.status}
                    </span>
                    <Button variant="outline" size="sm">Revoke</Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Database Settings */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Database className="w-5 h-5" />
            <span>Database Configuration</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="space-y-2">
                <Label>Connection Pool Size</Label>
                <Input placeholder="10" />
              </div>
              <div className="space-y-2">
                <Label>Query Timeout (seconds)</Label>
                <Input placeholder="30" />
              </div>
              <div className="space-y-2">
                <Label>Max Connections</Label>
                <Input placeholder="100" />
              </div>
            </div>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label>Backup Location</Label>
                <Input placeholder="/backup/netsentinel/" />
              </div>
              <div className="space-y-2">
                <Label>Compression Level</Label>
                <select className="w-full px-3 py-2 border border-input rounded-md">
                  <option>Low</option>
                  <option>Medium</option>
                  <option>High</option>
                </select>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <Label>Enable Auto-Vacuum</Label>
                  <p className="text-sm text-muted-foreground">Automatic database maintenance</p>
                </div>
                <Switch defaultChecked />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Settings;
