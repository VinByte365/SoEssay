import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { EssayView } from "./EssayView";
import { ShareEssayDialog } from "./ShareEssayDialog";
import { FileText, Clock, CheckCircle, Share, Eye, Loader2 } from "lucide-react";

interface Essay {
  id: string;
  title: string;
  content: string;
  uploadDate: Date;
  status: 'pending' | 'evaluating' | 'completed';
  score?: number;
  feedback?: string;
}

interface EssayListProps {
  essays: Essay[];
  onShareEssay: (essayId: string, caption: string, visibility: 'public' | 'friends') => void;
}

export function EssayList({ essays, onShareEssay }: EssayListProps) {
  const [selectedEssay, setSelectedEssay] = useState<Essay | null>(null);
  const [shareEssay, setShareEssay] = useState<Essay | null>(null);

  const getStatusIcon = (status: Essay['status']) => {
    switch (status) {
      case 'pending':
        return <Clock className="h-4 w-4 text-yellow-500" />;
      case 'evaluating':
        return <Loader2 className="h-4 w-4 text-blue-500 animate-spin" />;
      case 'completed':
        return <CheckCircle className="h-4 w-4 text-green-500" />;
      default:
        return null;
    }
  };

  const getStatusText = (status: Essay['status']) => {
    switch (status) {
      case 'pending':
        return 'Pending';
      case 'evaluating':
        return 'Evaluating';
      case 'completed':
        return 'Completed';
      default:
        return '';
    }
  };

  const getStatusColor = (status: Essay['status']) => {
    switch (status) {
      case 'pending':
        return '#7F543D';
      case 'evaluating':
        return '#74A8A4';
      case 'completed':
        return '#335765';
      default:
        return '#335765';
    }
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (essays.length === 0) {
    return (
      <Card>
        <CardContent className="text-center py-16">
          <div className="flex justify-center mb-4">
            <div className="bg-muted p-4 rounded-full">
              <FileText className="h-8 w-8 text-muted-foreground" />
            </div>
          </div>
          <h3 className="text-lg font-medium mb-2">No essays uploaded yet</h3>
          <p className="text-muted-foreground mb-4">
            Upload your first essay to get started with AI-powered evaluation
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <>
      <div className="space-y-4">
        <h2 className="text-2xl font-bold">Your Essays</h2>
        <div className="grid gap-4">
          {essays.map((essay) => (
            <Card key={essay.id} className="hover:shadow-md transition-shadow">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="space-y-1">
                    <CardTitle className="text-lg">{essay.title}</CardTitle>
                    <CardDescription>
                      Uploaded on {formatDate(essay.uploadDate)}
                    </CardDescription>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Badge 
                      variant="secondary" 
                      className="flex items-center space-x-1"
                      style={{ backgroundColor: getStatusColor(essay.status) + '20', color: getStatusColor(essay.status) }}
                    >
                      {getStatusIcon(essay.status)}
                      <span>{getStatusText(essay.status)}</span>
                    </Badge>
                    {essay.score && (
                      <Badge 
                        variant="secondary"
                        style={{ backgroundColor: '#B6D9E0', color: '#335765' }}
                      >
                        Score: {essay.score}
                      </Badge>
                    )}
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4 line-clamp-2">
                  {essay.content.substring(0, 150)}...
                </p>
                <div className="flex items-center space-x-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setSelectedEssay(essay)}
                    className="flex items-center space-x-2"
                  >
                    <Eye className="h-4 w-4" />
                    <span>View Details</span>
                  </Button>
                  {essay.status === 'completed' && (
                    <Button
                      variant="default"
                      size="sm"
                      onClick={() => setShareEssay(essay)}
                      className="flex items-center space-x-2"
                      style={{ backgroundColor: '#335765', color: 'white' }}
                    >
                      <Share className="h-4 w-4" />
                      <span>Share to Feed</span>
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {selectedEssay && (
        <EssayView
          essay={selectedEssay}
          isOpen={!!selectedEssay}
          onOpenChange={() => setSelectedEssay(null)}
        />
      )}

      {shareEssay && (
        <ShareEssayDialog
          essay={shareEssay}
          isOpen={!!shareEssay}
          onOpenChange={() => setShareEssay(null)}
          onShare={onShareEssay}
        />
      )}
    </>
  );
}