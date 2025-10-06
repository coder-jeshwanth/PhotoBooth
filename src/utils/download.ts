export const downloadPhotoStrip = (photos: string[]) => {
  if (photos.length === 0) return

  const canvas = document.createElement('canvas')
  const ctx = canvas.getContext('2d')
  
  if (!ctx) {
    console.error('Could not get canvas context')
    return
  }

  // Load first image to get dimensions
  const firstImage = new Image()
  firstImage.onload = () => {
    const photoWidth = firstImage.width
    const photoHeight = firstImage.height
    const padding = 20
    const headerHeight = 60
    
    // Set canvas dimensions for photo strip
    canvas.width = photoWidth + (padding * 2)
    canvas.height = (photoHeight * photos.length) + (padding * (photos.length + 1)) + headerHeight
    
    // White background
    ctx.fillStyle = '#ffffff'
    ctx.fillRect(0, 0, canvas.width, canvas.height)
    
    // Add header text
    ctx.fillStyle = '#333333'
    ctx.font = 'bold 24px Arial'
    ctx.textAlign = 'center'
    ctx.fillText('📸 PhotoBooth Memories', canvas.width / 2, 35)
    
    // Add date
    ctx.font = '14px Arial'
    const date = new Date().toLocaleDateString()
    ctx.fillText(date, canvas.width / 2, 55)
    
    let loadedImages = 0
    
    // Load and draw each photo
    photos.forEach((photoDataUrl, index) => {
      const img = new Image()
      img.onload = () => {
        const y = headerHeight + padding + (index * (photoHeight + padding))
        ctx.drawImage(img, padding, y, photoWidth, photoHeight)
        
        // Add photo border
        ctx.strokeStyle = '#ddd'
        ctx.lineWidth = 2
        ctx.strokeRect(padding, y, photoWidth, photoHeight)
        
        loadedImages++
        
        // When all images are loaded, trigger download
        if (loadedImages === photos.length) {
          // Convert canvas to blob and download
          canvas.toBlob((blob) => {
            if (!blob) {
              console.error('Could not create blob from canvas')
              return
            }
            
            const url = URL.createObjectURL(blob)
            const link = document.createElement('a')
            link.href = url
            link.download = `photobooth-strip-${Date.now()}.png`
            document.body.appendChild(link)
            link.click()
            document.body.removeChild(link)
            URL.revokeObjectURL(url)
          }, 'image/png', 0.95)
        }
      }
      img.src = photoDataUrl
    })
  }
  
  firstImage.src = photos[0]
}

export const downloadSinglePhoto = (photoDataUrl: string, filename?: string) => {
  const link = document.createElement('a')
  link.href = photoDataUrl
  link.download = filename || `photo-${Date.now()}.jpg`
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
}