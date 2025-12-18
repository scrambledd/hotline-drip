import { useState, useRef, useEffect } from "react";
import "./ImageUpload.css";
import { Upload, X } from "lucide-react"
import type { ImageUploadProps } from '../types'

export function ImageUpload({ onImageSelected, onRateOutfit, isLoading, selectedImage }: ImageUploadProps) {
  const [preview, setPreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!selectedImage) {
      setPreview(null);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  }, [selectedImage]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string);
      };
      reader.readAsDataURL(file);

      onImageSelected(file);
    }
  };

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <>
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        style={{ display: 'none' }}
        disabled={isLoading}
      />

      {!preview ? (
        <div
          className={`image-upload ${isLoading ? 'disabled' : ''}`}
          onClick={isLoading ? undefined : handleClick}
        >
          <div className="upload-content">
            <span className="upload-label">Upload your outfit photo</span>
            <Upload size={30} />
          </div>
        </div>
      ) : (
        <div className="image-preview">
          <div className="image-container">
            <img src={preview} alt="Outfit preview" />
            <button
              onClick={handleClick}
              className="close-btn"
              disabled={isLoading}
              aria-label="Remove image"
            >
              <X size={20} />
            </button>
          </div>
          <button
            className="rate-outfit-btn"
            onClick={onRateOutfit}
            disabled={isLoading}
          >
            {isLoading ? (
              <span className="loading-text">
                Analyzing outfit<span className="dots"></span>
              </span>
            ) : (
              "Rate Outfit"
            )}

          </button>
        </div>
      )}
    </>
  )
} 