import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'motion/react';
import { Upload, Type, Palette, Save, MessageCircle, RefreshCcw, Layers } from 'lucide-react';
import { WHATSAPP_NUMBER } from '../constants';

export const Customize = () => {
  const [tshirtColor, setTshirtColor] = useState('#ffffff');
  const [customText, setCustomText] = useState('');
  const [textColor, setTextColor] = useState('#000000');
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSharing, setIsSharing] = useState(false);
  const [isCopying, setIsCopying] = useState(false);
  const [imgElement, setImgElement] = useState<HTMLImageElement | null>(null);
  const [isImageLoading, setIsImageLoading] = useState(false);
  
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const colors = [
    { name: 'White', hex: '#ffffff' },
    { name: 'Black', hex: '#000000' },
    { name: 'Red', hex: '#ff2b2b' },
    { name: 'Navy', hex: '#1a2a4a' },
    { name: 'Gray', hex: '#808080' },
  ];

  const textColors = [
    { name: 'Black', hex: '#000000' },
    { name: 'White', hex: '#ffffff' },
    { name: 'Red', hex: '#ff2b2b' },
    { name: 'Gold', hex: '#ffd700' },
  ];

  // Pre-load image element when uploadedImage changes
  useEffect(() => {
    if (uploadedImage) {
      setIsImageLoading(true);
      const img = new Image();
      img.src = uploadedImage;
      img.onload = () => {
        setImgElement(img);
        setIsImageLoading(false);
      };
      img.onerror = () => {
        console.error("Failed to load image");
        setImgElement(null);
        setIsImageLoading(false);
        setUploadedImage(null);
      };
    } else {
      setImgElement(null);
    }
  }, [uploadedImage]);

  useEffect(() => {
    renderPreview();
  }, [tshirtColor, customText, textColor, imgElement]);

  const renderPreview = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw T-shirt base (simplified representation)
    ctx.fillStyle = tshirtColor;
    ctx.beginPath();
    ctx.moveTo(100, 50);
    ctx.lineTo(400, 50);
    ctx.lineTo(450, 150);
    ctx.lineTo(380, 180);
    ctx.lineTo(380, 450);
    ctx.lineTo(120, 450);
    ctx.lineTo(120, 180);
    ctx.lineTo(50, 150);
    ctx.closePath();
    ctx.fill();
    
    // Add some shading for realism
    const gradient = ctx.createLinearGradient(0, 0, 500, 500);
    gradient.addColorStop(0, 'rgba(255,255,255,0.1)');
    gradient.addColorStop(0.5, 'rgba(0,0,0,0.05)');
    gradient.addColorStop(1, 'rgba(0,0,0,0.2)');
    ctx.fillStyle = gradient;
    ctx.fill();

    ctx.strokeStyle = 'rgba(0,0,0,0.15)';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Draw uploaded image if exists and loaded
    if (imgElement) {
      const size = 180;
      // Center the image on the chest area
      ctx.drawImage(imgElement, 250 - size/2, 220 - size/2, size, size);
    }
    
    // Draw text
    drawText(ctx);
  };

  const drawText = (ctx: CanvasRenderingContext2D) => {
    if (customText) {
      ctx.fillStyle = textColor;
      ctx.font = 'bold 24px Outfit';
      ctx.textAlign = 'center';
      // Draw text below the image area
      ctx.fillText(customText, 250, 340);
    }
  };

  const handleReset = () => {
    setTshirtColor('#ffffff');
    setCustomText('');
    setTextColor('#000000');
    setUploadedImage(null);
    setImgElement(null);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Check file size (10MB limit)
      if (file.size > 10 * 1024 * 1024) {
        alert("File is too large. Please upload an image smaller than 10MB.");
        return;
      }

      setIsImageLoading(true);
      try {
        // Use createObjectURL for better performance and reliability
        const objectUrl = URL.createObjectURL(file);
        setUploadedImage(objectUrl);
        
        // Cleanup previous object URL if it exists
        return () => URL.revokeObjectURL(objectUrl);
      } catch (err) {
        console.error("Upload failed:", err);
        alert("Failed to process image. Please try a different file.");
        setIsImageLoading(false);
      }
    }
  };

  const handleDownload = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    try {
      const link = document.createElement('a');
      link.download = `buddy-prints-custom-${Date.now()}.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
    } catch (err) {
      console.error("Download failed:", err);
      alert("Could not download image. Try taking a screenshot or using the Share button.");
    }
  };

  const handleShare = async () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    setIsSharing(true);
    try {
      const blob = await new Promise<Blob | null>(resolve => canvas.toBlob(resolve, 'image/png'));
      if (!blob) throw new Error("Canvas to Blob failed");

      const file = new File([blob], `buddy-prints-design.png`, { type: 'image/png' });

      if (navigator.share && navigator.canShare({ files: [file] })) {
        await navigator.share({
          files: [file],
          title: 'My Custom Design - Buddy Prints',
          text: 'Check out this custom design I created on Buddy Prints!',
        });
      } else {
        // Fallback to download if share is not supported
        handleDownload();
      }
    } catch (err) {
      console.error("Sharing failed:", err);
      handleDownload();
    } finally {
      setIsSharing(false);
    }
  };

  const handleCopyToClipboard = async () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    setIsCopying(true);
    try {
      const blob = await new Promise<Blob | null>(resolve => canvas.toBlob(resolve, 'image/png'));
      if (!blob) throw new Error("Canvas to Blob failed");

      if (navigator.clipboard && navigator.clipboard.write) {
        const item = new ClipboardItem({ 'image/png': blob });
        await navigator.clipboard.write([item]);
        alert("Design copied to clipboard! You can now paste it directly into WhatsApp.");
      } else {
        throw new Error("Clipboard API not supported");
      }
    } catch (err) {
      console.error("Copy failed:", err);
      alert("Copy to clipboard not supported on this browser. Please use Download or Share.");
    } finally {
      setIsCopying(false);
    }
  };

  const handleInquiry = () => {
    setIsProcessing(true);
    
    const colorName = colors.find(c => c.hex === tshirtColor)?.name || tshirtColor;
    const textColorName = textColors.find(c => c.hex === textColor)?.name || textColor;
    
    let message = `Hi Buddy Prints! I've created a custom design using your tool.\n\n`;
    message += `*T-Shirt Color:* ${colorName}\n`;
    if (customText) {
      message += `*Custom Text:* "${customText}" (Color: ${textColorName})\n`;
    }
    if (uploadedImage) {
      message += `*Custom Image:* [User has a design image ready]\n`;
    }
    message += `\nI'm attaching the preview image I just downloaded. I'd like to know more about the pricing and printing process!`;

    const encodedMessage = encodeURIComponent(message);
    
    setTimeout(() => {
      window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`, '_blank');
      setIsProcessing(false);
    }, 800);
  };

  return (
    <div className="pt-32 pb-20 px-6 min-h-screen bg-black">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12 flex justify-between items-end">
          <div>
            <h1 className="text-5xl md:text-7xl font-display uppercase mb-4 tracking-tight">Design <span className="text-primary italic">Tool</span></h1>
            <p className="text-white/50 uppercase tracking-widest text-sm">Create your masterpiece & share it instantly</p>
          </div>
          <button 
            onClick={handleReset}
            className="text-white/30 hover:text-primary transition-colors flex items-center gap-2 uppercase tracking-widest text-[10px] font-bold mb-2"
          >
            <RefreshCcw size={14} /> Reset Design
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Preview Panel */}
          <div className="relative aspect-square glass flex items-center justify-center p-8 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent pointer-events-none" />
            <canvas 
              ref={canvasRef} 
              width={500} 
              height={500} 
              className={cn("max-w-full max-h-full drop-shadow-2xl transition-opacity duration-300", isImageLoading ? "opacity-50" : "opacity-100")}
            />
            {isImageLoading && (
              <div className="absolute inset-0 flex items-center justify-center bg-black/20 backdrop-blur-[2px]">
                <div className="flex flex-col items-center gap-3">
                  <RefreshCcw className="animate-spin text-primary" size={32} />
                  <span className="text-[10px] uppercase tracking-[0.2em] text-white/50">Rendering Design...</span>
                </div>
              </div>
            )}
            <div className="absolute bottom-6 left-6 flex items-center gap-2 text-[10px] uppercase tracking-widest text-white/30">
              <RefreshCcw size={12} /> Real-time Preview
            </div>
          </div>

          {/* Controls Panel */}
          <div className="space-y-8">
            {/* Color Selection */}
            <div className="glass p-8">
              <div className="flex items-center gap-3 mb-6">
                <Palette className="text-primary" size={20} />
                <h3 className="font-bold uppercase tracking-widest text-sm">T-Shirt Color</h3>
              </div>
              <div className="flex flex-wrap gap-4">
                {colors.map((c) => (
                    <button
                      key={c.hex}
                      onClick={() => setTshirtColor(c.hex)}
                      className={cn(
                        "w-10 h-10 rounded-full border-2 transition-all",
                        tshirtColor === c.hex ? "border-primary scale-110" : "border-white/10"
                      )}
                      style={{ backgroundColor: c.hex }}
                      title={c.name}
                      aria-label={`Select ${c.name} color`}
                      aria-pressed={tshirtColor === c.hex}
                    />
                ))}
              </div>
            </div>

            {/* Text Customization */}
            <div className="glass p-8">
              <div className="flex items-center gap-3 mb-6">
                <Type className="text-primary" size={20} />
                <h3 className="font-bold uppercase tracking-widest text-sm">Add Custom Text</h3>
              </div>
              <input 
                type="text" 
                value={customText}
                onChange={(e) => setCustomText(e.target.value)}
                placeholder="Type something..."
                className="w-full bg-white/5 border border-white/10 p-4 text-white focus:border-primary outline-none mb-6"
              />
              <div className="flex flex-wrap gap-3">
                {textColors.map((c) => (
                  <button
                    key={c.hex}
                    onClick={() => setTextColor(c.hex)}
                    className={cn(
                      "w-8 h-8 rounded-full border transition-all",
                      textColor === c.hex ? "border-primary scale-110" : "border-white/10"
                    )}
                    style={{ backgroundColor: c.hex }}
                  />
                ))}
              </div>
            </div>

            {/* Image Upload */}
            <div className="glass p-8">
              <div className="flex items-center gap-3 mb-6">
                <Upload className="text-primary" size={20} />
                <h3 className="font-bold uppercase tracking-widest text-sm">Upload Design</h3>
              </div>
              <div 
                onClick={() => fileInputRef.current?.click()}
                className="block w-full border-2 border-dashed border-white/10 p-8 text-center cursor-pointer hover:border-primary transition-colors relative"
              >
                <input 
                  type="file" 
                  ref={fileInputRef}
                  className="hidden" 
                  onChange={handleImageUpload} 
                  accept="image/*" 
                />
                {isImageLoading ? (
                  <div className="flex flex-col items-center">
                    <RefreshCcw className="animate-spin mb-4 text-primary" size={32} />
                    <p className="text-sm text-white/50">Processing Image...</p>
                  </div>
                ) : (
                  <>
                    <Upload className="mx-auto mb-4 text-white/30" size={32} />
                    <p className="text-sm text-white/50">Click to upload or drag and drop</p>
                    <p className="text-[10px] text-white/30 mt-2 uppercase">PNG, JPG, WebP up to 10MB</p>
                  </>
                )}
              </div>
              {uploadedImage && (
                <button 
                  onClick={() => {
                    setUploadedImage(null);
                    setImgElement(null);
                  }}
                  className="mt-4 text-xs text-primary uppercase font-bold hover:underline"
                >
                  Remove Image
                </button>
              )}
            </div>

            {/* Actions */}
            <div className="flex flex-col gap-4">
              <div className="flex gap-4">
                <button 
                  onClick={handleInquiry}
                  disabled={isProcessing}
                  className="flex-1 bg-primary text-white font-display uppercase tracking-widest py-5 flex items-center justify-center gap-3 hover:bg-white hover:text-black transition-all neon-glow"
                >
                  {isProcessing ? 'Opening WhatsApp...' : (
                    <>
                      <MessageCircle size={20} />
                      WhatsApp
                    </>
                  )}
                </button>
                <a 
                  href="https://www.instagram.com/buddy_printxx._"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 glass text-white font-display uppercase tracking-widest py-5 flex items-center justify-center gap-3 hover:bg-white hover:text-black transition-all"
                >
                  <RefreshCcw size={20} className="rotate-45" />
                  Instagram DM
                </a>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <button 
                  onClick={handleShare}
                  disabled={isSharing}
                  title="Share Design"
                  className="glass flex flex-col items-center justify-center py-4 hover:bg-white/10 transition-colors group"
                >
                  <RefreshCcw size={20} className={cn("group-hover:text-primary transition-colors", isSharing && "animate-spin")} />
                  <span className="text-[8px] uppercase tracking-widest mt-2">Share</span>
                </button>

                <button 
                  onClick={handleCopyToClipboard}
                  disabled={isCopying}
                  title="Copy to Clipboard"
                  className="glass flex flex-col items-center justify-center py-4 hover:bg-white/10 transition-colors group"
                >
                  <Layers size={20} className={cn("group-hover:text-primary transition-colors", isCopying && "animate-pulse")} />
                  <span className="text-[8px] uppercase tracking-widest mt-2">{isCopying ? 'Copying...' : 'Copy'}</span>
                </button>

                <button 
                  onClick={handleDownload}
                  title="Download Design Preview"
                  className="glass flex flex-col items-center justify-center py-4 hover:bg-white/10 transition-colors group"
                >
                  <Save size={20} className="group-hover:text-primary transition-colors" />
                  <span className="text-[8px] uppercase tracking-widest mt-2">Save</span>
                </button>
              </div>
            </div>
            {/* Help Text */}
            <div className="p-4 bg-white/5 border border-white/10 text-[10px] text-white/40 uppercase tracking-widest leading-relaxed">
              <p className="mb-2 text-primary font-bold">Pro Tip:</p>
              <p>Use the <span className="text-white">Share</span> button to send your design directly to WhatsApp on mobile. On PC, use <span className="text-white">Copy</span> and paste (Ctrl+V) into your chat.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

function cn(...classes: string[]) {
  return classes.filter(Boolean).join(' ');
}
