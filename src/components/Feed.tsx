import { PostCard } from "./PostCard";
import { FriendSuggestions } from "./FriendSuggestions";
import { FileText, PenTool } from "lucide-react";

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

interface FeedProps {
  posts: Post[];
}

export function Feed({ posts }: FeedProps) {
  return (
    <div className="flex gap-6 max-w-7xl mx-auto">
      {/* Main Feed */}
      <div className="flex-1 max-w-2xl">      
        <div className="border-b bg-card">
          {posts.length === 0 ? (
            <div className="text-center py-16">
              <div className="flex justify-center mb-4">
                <div className="bg-muted p-4 rounded-full">
                  <FileText className="h-8 w-8 text-muted-foreground" />
                </div>
              </div>
              <h3 className="text-lg font-medium mb-2">No posts yet</h3>
              <p className="text-muted-foreground mb-4">Share your essays to get started!</p>
              <div className="flex items-center justify-center space-x-2 text-sm text-muted-foreground">
                <PenTool className="h-4 w-4" />
                <span>Upload an essay → Get it evaluated → Share to your feed</span>
              </div>
            </div>
          ) : (
            posts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))
          )}
        </div>
      </div>

      {/* Right Sidebar */}
      <div className="hidden lg:block w-80 space-y-6">
        <div className="sticky top-20">
          <FriendSuggestions />
        </div>
      </div>
    </div>
  );
}