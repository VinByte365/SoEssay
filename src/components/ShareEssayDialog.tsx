import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "./ui/dialog";
import { Button } from "./ui/button";
import { Textarea } from "./ui/textarea";
import { Label } from "./ui/label";
import { RadioGroup, RadioGroupItem } from "./ui/radio-group";
import { Badge } from "./ui/badge";
import { Card, CardContent } from "./ui/card";
import { Share, Globe, Users, Star } from "lucide-react";

interface Essay {
  id: string;
  title: string;
  content: string;
  uploadDate: Date;
  status: 'pending' | 'evaluating' | 'completed';
  score?: number;
  feedback?: string;
}

interface ShareEssayDialogProps {
  essay: Essay;
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  onShare: (essayId: string, caption: string, visibility: 'public' | 'friends') => void;
}

export function ShareEssayDialog({ essay, isOpen, onOpenChange, onShare }: ShareEssayDialogProps) {
  const [caption, setCaption] = useState('');
  const [visibility, setVisibility] = useState<'public' | 'friends'>('public');
  const [isSharing, setIsSharing] = useState(false);

  const handleShare = async () => {
    setIsSharing(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    onShare(essay.id, caption, visibility);
    
    // Reset and close
    setCaption('');
    setVisibility('public');
    setIsSharing(false);
    onOpenChange(false);
  };

  const previewPost = {
    essayTitle: essay.title,
    caption: caption || "Check out my latest essay!",
    essayScore: essay.score || 0,
    visibility
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle className="flex items-center space-x-2">
            <Share className="h-5 w-5" />
            <span>Share Essay to Feed</span>
          </DialogTitle>
        </DialogHeader>
        
        <div className="space-y-6">
          {/* Essay Info */}
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-start justify-between">
                <div className="space-y-1">
                  <h3 className="font-medium">{essay.title}</h3>
                  <p className="text-sm text-muted-foreground line-clamp-2">
                    {essay.content.substring(0, 120)}...
                  </p>
                </div>
                <Badge 
                  variant="secondary"
                  className="flex items-center space-x-1 ml-4"
                  style={{ backgroundColor: '#B6D9E0', color: '#335765' }}
                >
                  <Star className="h-3 w-3" />
                  <span>{essay.score}</span>
                </Badge>
              </div>
            </CardContent>
          </Card>

          {/* Caption Input */}
          <div className="space-y-2">
            <Label htmlFor="share-caption">Caption</Label>
            <Textarea
              id="share-caption"
              placeholder="Write a caption for your post..."
              value={caption}
              onChange={(e) => setCaption(e.target.value)}
              className="min-h-[100px]"
              maxLength={280}
            />
            <div className="text-sm text-muted-foreground text-right">
              {caption.length}/280 characters
            </div>
          </div>

          {/* Visibility Settings */}
          <div className="space-y-3">
            <Label>Who can see this post?</Label>
            <RadioGroup value={visibility} onValueChange={(value: 'public' | 'friends') => setVisibility(value)}>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="public" id="public" />
                <Label htmlFor="public" className="flex items-center space-x-2 cursor-pointer">
                  <Globe className="h-4 w-4" />
                  <span>Public - Anyone can see this post</span>
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="friends" id="friends" />
                <Label htmlFor="friends" className="flex items-center space-x-2 cursor-pointer">
                  <Users className="h-4 w-4" />
                  <span>Friends only - Only your friends can see this post</span>
                </Label>
              </div>
            </RadioGroup>
          </div>

          {/* Preview */}
          <div className="space-y-2">
            <Label>Preview</Label>
            <Card className="bg-muted/50">
              <CardContent className="pt-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <div className="h-8 w-8 bg-primary rounded-full flex items-center justify-center text-xs text-white">
                        YU
                      </div>
                      <div>
                        <p className="text-sm font-medium">Your Name</p>
                        <div className="flex items-center space-x-1 text-xs text-muted-foreground">
                          {visibility === 'public' ? <Globe className="h-3 w-3" /> : <Users className="h-3 w-3" />}
                          <span className="capitalize">{visibility}</span>
                        </div>
                      </div>
                    </div>
                    <Badge 
                      variant="secondary" 
                      className="text-xs"
                      style={{ backgroundColor: '#B6D9E0', color: '#335765' }}
                    >
                      Score: {previewPost.essayScore}
                    </Badge>
                  </div>
                  
                  <div>
                    <h4 className="font-medium text-sm mb-1">{previewPost.essayTitle}</h4>
                    <p className="text-sm text-muted-foreground">{previewPost.caption}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button 
            onClick={handleShare} 
            disabled={isSharing}
            style={{ backgroundColor: '#335765', color: 'white' }}
          >
            {isSharing ? 'Sharing...' : 'Share to Feed'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}