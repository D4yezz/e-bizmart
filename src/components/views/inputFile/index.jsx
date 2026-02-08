import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { useEffect, useId, useRef } from "react";
import { Upload, Trash2, Loader2, ImageIcon } from "lucide-react";

const InputFile = ({
  isDropable = false,
  onUpload,
  onDelete,
  isUploading,
  isDeleting,
  preview,
  className,
}) => {
  const dropRef = useRef(null);
  const dropzoneId = useId();

  const handleDragOver = (e) => {
    if (!isDropable) return;
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = (e) => {
    if (!isDropable) return;
    e.preventDefault();

    const files = e.dataTransfer.files;
    if (files && onUpload) {
      onUpload(files);
    }
  };

  useEffect(() => {
    const el = dropRef.current;
    if (!el) return;

    el.addEventListener("dragover", handleDragOver);
    el.addEventListener("drop", handleDrop);

    return () => {
      el.removeEventListener("dragover", handleDragOver);
      el.removeEventListener("drop", handleDrop);
    };
  }, []);

  const handleChange = (e) => {
    const files = e.target.files;
    if (files && onUpload) {
      onUpload(files);
    }
  };

  return (
    <label
      ref={dropRef}
      htmlFor={`file-${dropzoneId}`}
      className={cn(
        "flex min-h-28 w-full cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed border-muted bg-muted/30 text-muted-foreground transition hover:bg-muted",
        className,
      )}
    >
      {preview && (
        <div className="relative flex w-full flex-col items-center p-4">
          <div className="relative aspect-square w-1/2">
            <Image
              src={preview}
              alt="preview"
              fill
              className="rounded-md object-cover"
            />
          </div>

          <Button
            type="button"
            size="icon"
            variant="destructive"
            disabled={isDeleting}
            onClick={(e) => {
              e.preventDefault();
              onDelete?.();
            }}
            className="absolute right-2 top-2"
          >
            {isDeleting ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Trash2 className="h-4 w-4" />
            )}
          </Button>
        </div>
      )}

      {!preview && !isUploading && (
        <div className="flex flex-col items-center gap-2 p-4 text-center">
          <Upload className="h-10 w-10 opacity-60" />
          <p className="text-sm font-medium">
            {isDropable
              ? "Drag & drop atau klik untuk upload"
              : "Klik untuk upload file"}
          </p>
        </div>
      )}

      {isUploading && (
        <div className="flex flex-col items-center gap-2 p-4">
          <Loader2 className="h-6 w-6 animate-spin" />
          <p className="text-sm">Uploading...</p>
        </div>
      )}

      <input
        id={`file-${dropzoneId}`}
        type="file"
        accept="image/*"
        className="hidden"
        disabled={!!preview}
        onChange={handleChange}
        onClick={(e) => {
          e.target.value = "";
        }}
      />
    </label>
  );
};

export default InputFile;
