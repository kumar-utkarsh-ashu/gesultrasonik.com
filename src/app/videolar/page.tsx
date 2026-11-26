import { videos } from "@/data/videos";
import { SectionHeader } from "@/components/common/SectionHeader";
import { VideoCard } from "@/components/videos/VideoCard";

export default function VideosPage() {
  return (
    <div className="bg-slate-50 py-12 lg:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
        <SectionHeader
          eyebrow="Video & Uygulama Galerisi"
          title="Ultrasonik Makinelerimizin Calisma Performansi"
          subtitle="Uretim hatlarinda ve test laboratuvarimizda cekilen gercek uygulama videolarini inceleyin."
        />

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {videos.map((video) => (
            <VideoCard key={video.id} video={video} />
          ))}
        </div>
      </div>
    </div>
  );
}
