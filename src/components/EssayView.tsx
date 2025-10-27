import { Dialog, DialogContent, DialogHeader, DialogTitle } from "./ui/dialog";
import { Badge } from "./ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { ScrollArea } from "./ui/scroll-area";
import { FileText, Calendar, Star, MessageSquare, Clock, CheckCircle, Loader2 } from "lucide-react";

interface Essay {
  id: string;
  title: string;
  content: string;
  uploadDate: Date;
  status: 'pending' | 'evaluating' | 'completed';
  score?: number;
  feedback?: string;
}

interface EssayViewProps {
  essay: Essay;
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
}

export function EssayView({ essay, isOpen, onOpenChange }: EssayViewProps) {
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
        return 'Pending Evaluation';
      case 'evaluating':
        return 'Currently Being Evaluated';
      case 'completed':
        return 'Evaluation Complete';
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
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const wordCount = essay.content.trim().split(/\s+/).length;

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-hidden">
        <DialogHeader>
          <DialogTitle className="flex items-center space-x-2">
            <FileText className="h-5 w-5" />
            <span>{essay.title}</span>
          </DialogTitle>
        </DialogHeader>
        
        <div className="flex gap-6 h-full overflow-hidden">
          {/* Essay Content */}
          <div className="flex-1 min-w-0">
            <Card className="h-full">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                    <div className="flex items-center space-x-1">
                      <Calendar className="h-4 w-4" />
                      <span>{formatDate(essay.uploadDate)}</span>
                    </div>
                    <span>•</span>
                    <span>{wordCount} words</span>
                  </div>
                  <Badge 
                    variant="secondary" 
                    className="flex items-center space-x-1"
                    style={{ backgroundColor: getStatusColor(essay.status) + '20', color: getStatusColor(essay.status) }}
                  >
                    {getStatusIcon(essay.status)}
                    <span>{getStatusText(essay.status)}</span>
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="pt-0 h-full">
                <ScrollArea className="h-96">
                  <div className="prose prose-sm max-w-none">
                    {essay.content.split('\n').map((paragraph, index) => (
                      <p key={index} className="mb-4 leading-relaxed">
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </ScrollArea>
              </CardContent>
            </Card>
          </div>

          {/* Evaluation Panel */}
          <div className="w-80">
            <Card className="h-full">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <MessageSquare className="h-5 w-5" />
                  <span>Evaluation</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                {essay.status === 'completed' ? (
                  <div className="space-y-4">
                    <div className="text-center">
                      <div className="flex items-center justify-center space-x-2 mb-2">
                        <Star className="h-5 w-5 text-yellow-500" />
                        <span className="text-2xl font-bold">{essay.score}/100</span>
                      </div>
                      <Badge 
                        variant="secondary" 
                        className="text-sm"
                        style={{ backgroundColor: '#B6D9E0', color: '#335765' }}
                      >
                        {essay.score! >= 90 ? 'Excellent' : essay.score! >= 80 ? 'Good' : essay.score! >= 70 ? 'Satisfactory' : 'Needs Improvement'}
                      </Badge>
                    </div>
                    
                    <div className="space-y-3">
                      <h4 className="font-medium">Feedback</h4>
                      <ScrollArea className="h-48">
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {essay.feedback}
                        </p>
                      </ScrollArea>
                    </div>
                  </div>
                ) : essay.status === 'evaluating' ? (
                  <div className="text-center py-8">
                    <Loader2 className="h-8 w-8 mx-auto text-blue-500 animate-spin mb-4" />
                    <h4 className="font-medium mb-2">Evaluation in Progress</h4>
                    <p className="text-sm text-muted-foreground">
                      Our AI is analyzing your essay. This usually takes 2-5 minutes.
                    </p>
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <Clock className="h-8 w-8 mx-auto text-yellow-500 mb-4" />
                    <h4 className="font-medium mb-2">Evaluation Pending</h4>
                    <p className="text-sm text-muted-foreground">
                      Your essay is queued for evaluation. We'll notify you when it's ready.
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}