import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Loader2, Send, User, Database } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function ApiDemo() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [lastCreatedUser, setLastCreatedUser] = useState<string | null>(null);
  const { toast } = useToast();

  const handleCreateUser = async () => {
    if (!username.trim() || !password.trim()) {
      toast({
        title: "Validation Error",
        description: "Please enter both username and password",
        variant: "destructive"
      });
      return;
    }

    setIsLoading(true);
    console.log('Creating user:', { username, password: '[HIDDEN]' });

    // Simulate API call - in real app this would call the backend
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      setLastCreatedUser(username);
      setUsername("");
      setPassword("");
      toast({
        title: "User Created",
        description: `Successfully created user: ${username}`,
      });
      console.log('User created successfully');
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to create user",
        variant: "destructive"
      });
      console.error('Failed to create user:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-foreground mb-2" data-testid="text-api-title">
          Backend Integration Demo
        </h2>
        <p className="text-muted-foreground" data-testid="text-api-description">
          Test the connection between your React frontend and Express backend
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        <Card data-testid="card-create-user">
          <CardHeader>
            <div className="flex items-center gap-2">
              <User className="w-5 h-5 text-primary" />
              <CardTitle>Create User</CardTitle>
            </div>
            <CardDescription>
              Test the user creation API endpoint
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="username">Username</Label>
              <Input
                id="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter username"
                data-testid="input-username"
                disabled={isLoading}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                data-testid="input-password"
                disabled={isLoading}
              />
            </div>
            <Button 
              onClick={handleCreateUser} 
              disabled={isLoading}
              className="w-full"
              data-testid="button-create-user"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Creating...
                </>
              ) : (
                <>
                  <Send className="w-4 h-4 mr-2" />
                  Create User
                </>
              )}
            </Button>
          </CardContent>
        </Card>

        <Card data-testid="card-api-status">
          <CardHeader>
            <div className="flex items-center gap-2">
              <Database className="w-5 h-5 text-primary" />
              <CardTitle>API Status</CardTitle>
            </div>
            <CardDescription>
              Current backend connection status
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Backend Status:</span>
              <Badge variant="outline" data-testid="badge-backend-status">
                Ready
              </Badge>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Storage Type:</span>
              <Badge variant="secondary" data-testid="badge-storage-type">
                In-Memory
              </Badge>
            </div>
            {lastCreatedUser && (
              <div className="p-3 bg-muted rounded-md">
                <p className="text-sm text-muted-foreground">Last created user:</p>
                <p className="font-medium" data-testid="text-last-user">
                  {lastCreatedUser}
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}