import { useState } from "react";
import { EssayUpload } from "./EssayUpload";
import { EssayList } from "./EssayList";

interface Essay {
  id: string;
  title: string;
  content: string;
  uploadDate: Date;  // ← Changed from string
  status: 'pending' | 'evaluating' | 'completed';  // ← Changed from "draft" | "shared"
  score?: number;
  feedback?: string;  // ← Added
}

interface EssaysProps {
  essays: Essay[];
  onUploadEssay: (title: string, content: string) => void;
  onShareEssay: (essayId: string, caption: string, visibility: "public" | "friends") => void;
}

export function Essays({ essays, onUploadEssay, onShareEssay }: EssaysProps) {
  const handleUploadSuccess = (results: any) => {
    console.log("Evaluation complete:", results);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <EssayUpload onUploadSuccess={handleUploadSuccess} />
      <EssayList essays={essays} onShareEssay={onShareEssay} />
    </div>
  );
}
