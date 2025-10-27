import { useState } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "./ui/card";
import { Button } from "./ui/button";
import { Avatar, AvatarFallback } from "./ui/avatar";
import { UserPlus, X, Users } from "lucide-react";

interface FriendSuggestion {
  id: string;
  name: string;
  email: string;
  location: string;
  mutualFriends: number;
  recentEssays: number;
}

export function FriendSuggestions() {
  const [suggestions, setSuggestions] = useState<FriendSuggestion[]>([
    {
      id: '1',
      name: 'Alex Johnson',
      email: 'alex.johnson@email.com',
      location: 'New York, NY',
      mutualFriends: 3,
      recentEssays: 5
    },
    {
      id: '2',
      name: 'Maria Garcia',
      email: 'maria.garcia@email.com',
      location: 'Los Angeles, CA',
      mutualFriends: 1,
      recentEssays: 8
    },
    {
      id: '3',
      name: 'David Kim',
      email: 'david.kim@email.com',
      location: 'Seattle, WA',
      mutualFriends: 2,
      recentEssays: 3
    },
    {
      id: '4',
      name: 'Emma Thompson',
      email: 'emma.thompson@email.com',
      location: 'Chicago, IL',
      mutualFriends: 0,
      recentEssays: 12
    }
  ]);

  const [addedFriends, setAddedFriends] = useState(new Set<string>());

  const handleAddFriend = (friendId: string) => {
    setAddedFriends(prev => new Set([...prev, friendId]));
    // Remove from suggestions after a delay to show the added state
    setTimeout(() => {
      setSuggestions(prev => prev.filter(s => s.id !== friendId));
      setAddedFriends(prev => {
        const newSet = new Set(prev);
        newSet.delete(friendId);
        return newSet;
      });
    }, 1500);
  };

  const handleDismiss = (friendId: string) => {
    setSuggestions(prev => prev.filter(s => s.id !== friendId));
  };

  const generateAvatarColor = (name: string) => {
    const colors = ['#335765', '#74A8A4', '#B6D9E0', '#7F543D'];
    const index = name.charCodeAt(0) % colors.length;
    return colors[index];
  };

  if (suggestions.length === 0) {
    return (
      <Card className="w-80">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2 text-base">
            <Users className="h-5 w-5" />
            <span>Friend Suggestions</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-4">
            <Users className="h-8 w-8 mx-auto text-muted-foreground mb-2" />
            <p className="text-sm text-muted-foreground">No new suggestions</p>
            <p className="text-xs text-muted-foreground mt-1">Check back later for new people to connect with!</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="w-80">
      <CardHeader>
        <CardTitle className="flex items-center space-x-2 text-base">
          <Users className="h-5 w-5" />
          <span>Friend Suggestions</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {suggestions.slice(0, 4).map((suggestion) => (
          <div key={suggestion.id} className="flex items-start space-x-3 p-2 rounded-lg hover:bg-muted/50 transition-colors">
            <Avatar className="h-10 w-10">
              <AvatarFallback 
                className="text-white text-sm"
                style={{ backgroundColor: generateAvatarColor(suggestion.name) }}
              >
                {suggestion.name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()}
              </AvatarFallback>
            </Avatar>
            
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between">
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-sm truncate">{suggestion.name}</p>
                  {suggestion.location && (
                    <p className="text-xs text-muted-foreground truncate">{suggestion.location}</p>
                  )}
                  <div className="flex items-center space-x-3 mt-1">
                    {suggestion.mutualFriends > 0 && (
                      <span className="text-xs text-muted-foreground">
                        {suggestion.mutualFriends} mutual friend{suggestion.mutualFriends > 1 ? 's' : ''}
                      </span>
                    )}
                    <span className="text-xs text-muted-foreground">
                      {suggestion.recentEssays} essays
                    </span>
                  </div>
                </div>
                
                <div className="flex items-center space-x-1 ml-2">
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => handleDismiss(suggestion.id)}
                    className="h-6 w-6 p-0 text-muted-foreground hover:text-foreground"
                  >
                    <X className="h-3 w-3" />
                  </Button>
                  <Button
                    size="sm"
                    onClick={() => handleAddFriend(suggestion.id)}
                    disabled={addedFriends.has(suggestion.id)}
                    className="h-6 px-2 text-xs"
                  >
                    {addedFriends.has(suggestion.id) ? (
                      <>Added!</>
                    ) : (
                      <>
                        <UserPlus className="h-3 w-3 mr-1" />
                        Add
                      </>
                    )}
                  </Button>
                </div>
              </div>
            </div>
          </div>
        ))}
        
        {suggestions.length > 4 && (
          <Button variant="ghost" className="w-full text-sm text-muted-foreground">
            Show more suggestions
          </Button>
        )}
      </CardContent>
    </Card>
  );
}