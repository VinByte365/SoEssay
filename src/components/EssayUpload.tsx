import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { Upload, FileText, File, AlertCircle, CheckCircle } from "lucide-react";

interface EssayUploadProps {
  onUploadSuccess?: (results: EvaluationResult) => void;
}

interface EvaluationResult {
  score: number;
  total_grammar_errors: number;
  error_feedback: Array<{
    message: string;
    context: string;
    replacements: string[];
  }>;
  num_sentences: number;
  num_tokens: number;
  num_entities: number;
  avg_sentence_length: number;
  ai_detection_label: string;
  ai_detection_score: number;
}

export function EssayUpload({ onUploadSuccess }: EssayUploadProps) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [fileName, setFileName] = useState("");
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState("");
  const [results, setResults] = useState<EvaluationResult | null>(null);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (!selectedFile) return;

    const validTypes = [".txt", ".docx"];
    const fileExtension = selectedFile.name.substring(selectedFile.name.lastIndexOf("."));

    if (!validTypes.includes(fileExtension)) {
      setError("Only .txt and .docx files are supported");
      return;
    }

    setError("");
    setFile(selectedFile);
    setFileName(selectedFile.name);

    // Auto-fill title from filename
    if (!title) {
      const nameWithoutExt = selectedFile.name.substring(0, selectedFile.name.lastIndexOf("."));
      setTitle(nameWithoutExt);
    }

    // For .txt files, extract and show content
    if (fileExtension === ".txt") {
      try {
        const text = await selectedFile.text();
        setContent(text);
      } catch (err) {
        console.error("Error reading file:", err);
        setError("Failed to read file content");
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();

  // Check if we have either a file or manual content
  if (!file && !content.trim()) {
    setError("Please upload a file or enter essay content");
    return;
  }

  if (!title.trim()) {
    setError("Please enter an essay title");
    return;
  }

  setIsUploading(true);
  setError("");
  setResults(null);

  try {
    const formData = new FormData();

    if (file) {
      // Upload file to backend
      formData.append("file", file);
    } else {
      // Send text content as plain text blob
      const blob = new Blob([content], { type: "text/plain" });
      formData.append("file", blob, `${title}.txt`);
    }

    const response = await fetch("http://localhost:5000/api/upload-essay", {
      method: "POST",
      body: formData,
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.error || "Upload failed");
    }

    const data: EvaluationResult = await response.json();
    setResults(data);

    // Call parent callback if provided
    if (onUploadSuccess) {
      onUploadSuccess(data);
    }

    // Reset form
    setTitle("");
    setContent("");
    setFile(null);
    setFileName("");
  } catch (err) {
    setError(err instanceof Error ? err.message : "An error occurred during upload");
  } finally {
    setIsUploading(false);
  }
};


  const wordCount = content.trim() ? content.trim().split(/\s+/).length : 0;

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Upload className="h-5 w-5" />
            <span>Upload New Essay</span>
          </CardTitle>
          <CardDescription>
            Upload your essay to get AI-powered evaluation and feedback
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* File Upload Option */}
            <div className="space-y-2">
              <Label htmlFor="essay-file">Upload File (Optional)</Label>
              <input
                id="essay-file"
                type="file"
                accept=".txt,.docx"
                onChange={handleFileUpload}
                className="block w-full text-sm text-muted-foreground
                  file:mr-4 file:py-2 file:px-4
                  file:rounded-md file:border-0
                  file:text-sm file:font-semibold
                  file:bg-primary file:text-primary-foreground
                  hover:file:bg-primary/90 cursor-pointer"
              />
              {fileName && (
                <p className="text-sm text-muted-foreground flex items-center gap-2">
                  <File className="h-4 w-4" />
                  {fileName}
                </p>
              )}
            </div>

            {/* Title Input */}
            <div className="space-y-2">
              <Label htmlFor="essay-title">Essay Title</Label>
              <Input
                id="essay-title"
                placeholder="Enter your essay title..."
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />
            </div>

            {/* Content Textarea */}
            <div className="space-y-2">
              <Label htmlFor="essay-content">Essay Content (Optional if file uploaded)</Label>
              <Textarea
                id="essay-content"
                placeholder="Paste or type your essay content here..."
                value={content}
                onChange={(e) => setContent(e.target.value)}
                className="min-h-[300px]"
              />
              <div className="flex justify-between text-sm text-muted-foreground">
                <span>{wordCount} words</span>
                <span>Recommended: 500-2000 words</span>
              </div>
            </div>

            {/* Error Display */}
            {error && (
              <div className="flex items-center gap-2 p-3 bg-destructive/10 text-destructive rounded-md">
                <AlertCircle className="h-4 w-4" />
                <span className="text-sm">{error}</span>
              </div>
            )}

            {/* Submit Button */}
            <Button
              type="submit"
              disabled={isUploading || (!file && !content.trim()) || !title.trim()}
              className="w-full"
              style={{ backgroundColor: "#335765", color: "white" }}
            >
              {isUploading ? (
                <>
                  <FileText className="mr-2 h-4 w-4 animate-pulse" />
                  Analyzing Essay...
                </>
              ) : (
                <>
                  <Upload className="mr-2 h-4 w-4" />
                  Upload Essay for Evaluation
                </>
              )}
            </Button>
          </form>
        </CardContent>
      </Card>

      {/* Results Display */}
      {results && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <CheckCircle className="h-5 w-5 text-green-600" />
              <span>Evaluation Results</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Overall Score */}
            <div className="p-4 bg-primary/10 rounded-lg">
              <p className="text-sm text-muted-foreground">Overall Score</p>
              <p className="text-3xl font-bold" style={{ color: "#335765" }}>
                {results.score}/100
              </p>
            </div>

            {/* Grammar Errors */}
            <div>
              <h3 className="font-semibold mb-2">Grammar Analysis</h3>
              <p className="text-sm text-muted-foreground mb-2">
                Total Errors: <span className="font-semibold text-foreground">{results.total_grammar_errors}</span>
              </p>
              {results.error_feedback.length > 0 && (
                <div className="space-y-2">
                  {results.error_feedback.map((error, idx) => (
                    <div key={idx} className="p-3 bg-secondary/50 rounded-lg">
                      <p className="font-semibold text-sm">{error.message}</p>
                      <p className="text-xs text-muted-foreground mt-1">{error.context}</p>
                      {error.replacements.length > 0 && (
                        <p className="text-xs mt-1">
                          <span className="font-semibold">Suggestions:</span> {error.replacements.join(", ")}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Linguistic Stats */}
            <div>
              <h3 className="font-semibold mb-2">Linguistic Statistics</h3>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-muted-foreground">Sentences</p>
                  <p className="font-semibold">{results.num_sentences}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Words</p>
                  <p className="font-semibold">{results.num_tokens}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Named Entities</p>
                  <p className="font-semibold">{results.num_entities}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Avg. Sentence Length</p>
                  <p className="font-semibold">{results.avg_sentence_length.toFixed(1)} words</p>
                </div>
              </div>
            </div>

            {/* AI Detection */}
            <div>
              <h3 className="font-semibold mb-2">AI-Generated Text Detection</h3>
              <div className="p-3 bg-secondary/50 rounded-lg">
                <p className="text-sm">
                  Result: <span className="font-semibold">{results.ai_detection_label}</span>
                </p>
                <p className="text-sm text-muted-foreground">
                  Confidence: {(results.ai_detection_score * 100).toFixed(1)}%
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
