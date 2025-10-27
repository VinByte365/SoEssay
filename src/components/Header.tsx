import { useState } from "react";
import { Button } from "./ui/button";
import { Avatar, AvatarFallback } from "./ui/avatar";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger, DropdownMenuSeparator } from "./ui/dropdown-menu";
import { EditProfileDialog } from "./EditProfileDialog";
import { PenTool, Home, FileText, LogOut, Settings } from "lucide-react";

interface User {
  name: string;
  email: string;
  avatar?: string;
  location?: string;
  bio?: string;
}

interface HeaderProps {
  activeTab: 'feed' | 'essays';
  onTabChange: (tab: 'feed' | 'essays') => void;
  user: User;
  onLogout: () => void;
  onUpdateProfile: (user: User) => void;
}

export function Header({ activeTab, onTabChange, user, onLogout, onUpdateProfile }: HeaderProps) {
  const [isEditProfileOpen, setIsEditProfileOpen] = useState(false);

  const generateAvatarColor = (name: string) => {
    const colors = ['#335765', '#74A8A4', '#B6D9E0', '#7F543D'];
    const index = name.charCodeAt(0) % colors.length;
    return colors[index];
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <div className="flex items-center space-x-2">
          <PenTool className="h-6 w-6" style={{ color: '#335765' }} />
          <span className="font-bold text-xl" style={{ color: '#335765' }}>EssayShare</span>
        </div>

        <nav className="flex items-center space-x-1">
          <Button
            variant={activeTab === 'feed' ? 'default' : 'ghost'}
            onClick={() => onTabChange('feed')}
            className="flex items-center space-x-2"
            style={activeTab === 'feed' ? { backgroundColor: '#335765', color: 'white' } : {}}
          >
            <Home className="h-4 w-4" />
            <span>Feed</span>
          </Button>
          <Button
            variant={activeTab === 'essays' ? 'default' : 'ghost'}
            onClick={() => onTabChange('essays')}
            className="flex items-center space-x-2"
            style={activeTab === 'essays' ? { backgroundColor: '#335765', color: 'white' } : {}}
          >
            <FileText className="h-4 w-4" />
            <span>Essays</span>
          </Button>
        </nav>

        <div className="flex items-center space-x-4">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="relative h-10 w-10 rounded-full">
                <Avatar className="h-10 w-10">
                  <AvatarFallback 
                    className="text-white"
                    style={{ backgroundColor: generateAvatarColor(user.name) }}
                  >
                    {user.name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()}
                  </AvatarFallback>
                </Avatar>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56" align="end" forceMount>
              <div className="flex items-center justify-start gap-2 p-2">
                <Avatar className="h-8 w-8">
                  <AvatarFallback 
                    className="text-white text-xs"
                    style={{ backgroundColor: generateAvatarColor(user.name) }}
                  >
                    {user.name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()}
                  </AvatarFallback>
                </Avatar>
                <div className="flex flex-col space-y-1 leading-none">
                  <p className="font-medium">{user.name}</p>
                  <p className="text-sm text-muted-foreground">{user.email}</p>
                </div>
              </div>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={() => setIsEditProfileOpen(true)}>
                <Settings className="mr-2 h-4 w-4" />
                <span>Edit Profile</span>
              </DropdownMenuItem>
              <DropdownMenuItem onClick={onLogout}>
                <LogOut className="mr-2 h-4 w-4" />
                <span>Log out</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      <EditProfileDialog
        isOpen={isEditProfileOpen}
        onOpenChange={setIsEditProfileOpen}
        user={user}
        onUpdateProfile={onUpdateProfile}
      />
    </header>
  );
}