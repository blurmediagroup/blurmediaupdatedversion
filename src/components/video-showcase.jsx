"use client"

import { useState } from "react"
import Image from "next/image"
import { Play } from "lucide-react"

const featuredVideos = [
  {
    id: "1",
    thumbnail: "/video1-thumbnail.png",
    videoUrl: "https://drive.google.com/uc?export=download&id=1RBwBxZjEfc7EPuR4y9e21T4WghRIwP1f",
    companyLogo: "/yappy.png",
    companyName: "Yappy",
    duration: "00:46",
  },
  {
    id: "2",
    thumbnail: "/video2-thumbnail.png",
    videoUrl: "https://drive.google.com/uc?export=download&id=1VHw7Nmo9cXooP3BAEkdXXIWd4V2O4GfH",
    companyLogo: "/yappy.png",
    companyName: "Yappy",
    duration: "00:25",
  },
  {
    id: "3",
    thumbnail: "/video3-thumbnail.png",
    videoUrl: "https://drive.google.com/uc?export=download&id=1H3AO9ueIEOg0m9R1kD0lJ7dM5YpujiZF",
    companyLogo: "/sunnyD.png",
    companyName: "sunnyD",
    duration: "00:48",
  },
  {
    id: "4",
    thumbnail: "/video4-thumbnail.png",
    videoUrl: "https://drive.google.com/uc?export=download&id=1icibR7XHBs4GYHwHt2tcGzaqtocILfbR",
    companyLogo: "/feastables.png",
    companyName: "feastables",
    duration: "01:00",
  },
]

export function VideoShowcase() {
  const [activeVideo, setActiveVideo] = useState(null)

  return (
    <section className="py-10 bg-gray-50 bg-gradient-to-t from-blue-500/20 to-blue-200/20 ">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Our Best Performing Content</h2>
          <p className="text-gray-600">We blur the lines between ads & entertainment.</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 sm:grid-cols-2 gap-6 ">
          {featuredVideos.map((video) => (
            <div key={video.id} className="relative group rounded-xl overflow-hidden">
              {/* Company Logo */}
              <div className="absolute top-4 left-4 z-20">
                <Image
                  src={video.companyLogo || "/placeholder.svg"}
                  alt={video.companyName}
                  width={100}
                  height={50}
                  className="h-16 w-auto"
                />
              </div>

              {/* Thumbnail/Video Container */}
              <div className="relative aspect-[3/4] bg-gray-100">
                {activeVideo === video.id ? (
                  <video
                    autoPlay
                    controls
                    className="absolute inset-0 w-full h-full object-cover"
                    onEnded={() => setActiveVideo(null)}
                  >
                    <source src={video.videoUrl} type="video/mp4" />
                  </video>
                ) : (
                  <>
                    <Image
                      src={video.thumbnail || "/placeholder.svg"}
                      alt={`${video.companyName} content`}
                      fill
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors" />
                    <button
                      onClick={() => setActiveVideo(video.id)}
                      className="absolute inset-0 flex items-center justify-center w-full h-full group"
                    >
                      <div className="w-12 h-12 flex items-center justify-center rounded-full bg-white/90 group-hover:bg-white transition-colors">
                        <Play className="w-6 h-6 text-gray-900" />
                      </div>
                    </button>
                  </>
                )}
              </div>

              {/* Duration */}
              {!activeVideo && (
                <div className="absolute bottom-4 right-4 bg-black/70 text-white text-sm px-2 py-1 rounded">
                  {video.duration}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

