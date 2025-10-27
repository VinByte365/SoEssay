import { useState } from "react";
import { Card, CardContent, CardHeader } from "./ui/card";
import { Button } from "./ui/button";
import { Avatar, AvatarFallback } from "./ui/avatar";
import { Badge } from "./ui/badge";
import { Heart, MessageCircle, Share2, Globe, Users } from "lucide-react";

interface Post {
  id: string;
  authorName: string;
  authorEmail: string;
  essayTitle: string;
  caption: string;
  sharedAt: Date;
  visibility: 'public' | 'friends';
  essayScore: number;
  likes: number;
  comments: number;
  shares: number;
}

interface PostCardProps {
  post: Post;
}

export function PostCard({ post }: PostCardProps) {
  const [isLiked, setIsLiked] = useState(false);
  const [likes, setLikes] = useState(post.likes);

  const handleLike = () => {
    setIsLiked(!isLiked);
    setLikes(prev => isLiked ? prev - 1 : prev + 1);
  };

  const generateAvatarColor = (name: string) => {
    const colors = ['#335765', '#74A8A4', '#B6D9E0', '#7F543D'];
    const index = name.charCodeAt(0) % colors.length;
    return colors[index];
  };

  const formatTimeAgo = (date: Date) => {
    const now = new Date();
    const diffInMinutes = Math.floor((now.getTime() - date.getTime()) / (1000 * 60));
    
    if (diffInMinutes < 1) return 'just now';
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
    
    const diffInHours = Math.floor(diffInMinutes / 60);
    if (diffInHours < 24) return `${diffInHours}h ago`;
    
    const diffInDays = Math.floor(diffInHours / 24);
    return `${diffInDays}d ago`;
  };

  return (
    <Card className="border-b border-l-0 border-r-0 border-t-0 rounded-none">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Avatar className="h-10 w-10">
              <AvatarFallback 
                className="text-white"
                style={{ backgroundColor: generateAvatarColor(post.authorName) }}
              >
                {post.authorName.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <div>
              <p className="font-medium">{post.authorName}</p>
              <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                <span>{formatTimeAgo(post.sharedAt)}</span>
                <span>•</span>
                <div className="flex items-center space-x-1">
                  {post.visibility === 'public' ? <Globe className="h-3 w-3" /> : <Users className="h-3 w-3" />}
                  <span className="capitalize">{post.visibility}</span>
                </div>
              </div>
            </div>
          </div>
          <Badge 
            variant="secondary" 
            className="text-xs"
            style={{ backgroundColor: '#B6D9E0', color: '#335765' }}
          >
            Score: {post.essayScore}
          </Badge>
        </div>
      </CardHeader>
      
      <CardContent className="pt-0">
        <div className="space-y-3">
          <div>
            <h3 className="font-semibold text-lg mb-2">{post.essayTitle}</h3>
            <p className="text-muted-foreground">{post.caption}</p>
          </div>
          
          <div className="flex items-center justify-between pt-4 border-t">
            <div className="flex items-center space-x-6">
              <Button
                variant="ghost"
                size="sm"
                onClick={handleLike}
                className={`flex items-center space-x-2 ${isLiked ? 'text-red-500' : 'text-muted-foreground'}`}
              >
                <Heart className={`h-4 w-4 ${isLiked ? 'fill-current' : ''}`} />
                <span>{likes}</span>
              </Button>
              
              <Button variant="ghost" size="sm" className="flex items-center space-x-2 text-muted-foreground">
                <MessageCircle className="h-4 w-4" />
                <span>{post.comments}</span>
              </Button>
              
              <Button variant="ghost" size="sm" className="flex items-center space-x-2 text-muted-foreground">
                <Share2 className="h-4 w-4" />
                <span>{post.shares}</span>
              </Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}