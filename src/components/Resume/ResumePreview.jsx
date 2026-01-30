import React, { useState, useEffect } from 'react'
import { PDFViewer } from '@react-pdf/renderer'
import ResumePDF from './ResumePDF'
import { Button } from '@/components/ui/button'
import { Maximize2, Minimize2, RefreshCw } from 'lucide-react'

const ResumePreview = ({ data }) => {
  const [key, setKey] = useState(0)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  // Force re-render when data changes significantly
  useEffect(() => {
    setIsLoading(true)
    const timer = setTimeout(() => {
      setKey((prev) => prev + 1)
      setIsLoading(false)
    }, 300)
    return () => clearTimeout(timer)
  }, [data])

  const handleRefresh = () => {
    setIsLoading(true)
    setTimeout(() => {
      setKey((prev) => prev + 1)
      setIsLoading(false)
    }, 100)
  }

  const toggleFullscreen = () => {
    setIsFullscreen(!isFullscreen)
  }

  return (
    <div
      className={`flex flex-col h-full bg-gray-100 ${
        isFullscreen ? 'fixed inset-0 z-50' : ''
      }`}
    >
      {/* Preview Header */}
      <div className="flex items-center justify-between p-3 bg-white border-b">
        <h3 className="font-semibold text-gray-700">Live Preview</h3>
        <div className="flex gap-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={handleRefresh}
            title="Refresh Preview"
          >
            <RefreshCw className={`h-4 w-4 ${isLoading ? 'animate-spin' : ''}`} />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleFullscreen}
            title={isFullscreen ? 'Exit Fullscreen' : 'Fullscreen'}
          >
            {isFullscreen ? (
              <Minimize2 className="h-4 w-4" />
            ) : (
              <Maximize2 className="h-4 w-4" />
            )}
          </Button>
        </div>
      </div>

      {/* PDF Viewer */}
      <div className="flex-1 p-4 overflow-hidden">
        <div className="h-full bg-white rounded-lg shadow-lg overflow-hidden">
          {isLoading ? (
            <div className="flex items-center justify-center h-full">
              <div className="text-center">
                <RefreshCw className="h-8 w-8 animate-spin mx-auto text-primary" />
                <p className="mt-2 text-muted-foreground">Generating preview...</p>
              </div>
            </div>
          ) : (
            <PDFViewer
              key={key}
              width="100%"
              height="100%"
              showToolbar={true}
              className="rounded-lg"
            >
              <ResumePDF data={data} />
            </PDFViewer>
          )}
        </div>
      </div>

      {/* Preview Footer */}
      <div className="p-2 bg-white border-t text-center">
        <p className="text-xs text-muted-foreground">
          A4 Format • Real-time updates as you type
        </p>
      </div>
    </div>
  )
}

export default ResumePreview
