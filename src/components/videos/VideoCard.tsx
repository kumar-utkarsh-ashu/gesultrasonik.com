"use client";

import { Play, Clock } from "lucide-react";
import type { VideoItem } from "@/types";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

interface VideoCardProps {
  video: VideoItem;
}

export function VideoCard({ video }: VideoCardProps) {
  return (
    <Card className="overflow-hidden flex flex-col">
      <Dialog>
        <DialogTrigger asChild>
          <button
            type="button"
            className="group relative h-48 w-full overflow-hidden bg-slate-900 text-left cursor-pointer"
          >
            <img
              src={video.thumbnail}
              alt={video.title}
              className="h-full w-full object-contain p-3 opacity-85 transition-transform duration-300 group-hover:scale-105"
            />
            <div className="absolute inset-0 flex items-center justify-center bg-slate-950/35 group-hover:bg-slate-950/20 transition-colors">
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#DF2026] text-white shadow-lg transition-transform group-hover:scale-110">
                <Play className="h-6 w-6 fill-current ml-0.5" />
              </span>
            </div>
            <div className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 rounded bg-slate-950/80 px-2 py-0.5 text-xs font-medium text-white">
              <Clock className="h-3 w-3" />
              {video.duration}
            </div>
          </button>
        </DialogTrigger>

        <DialogContent>
          <DialogHeader>
            <DialogTitle>{video.title}</DialogTitle>
            <DialogDescription>{video.description}</DialogDescription>
          </DialogHeader>
          <div className="aspect-video w-full rounded-lg bg-slate-950 flex flex-col items-center justify-center p-6 text-center text-white border border-slate-800">
            <img
              src={video.thumbnail}
              alt={video.title}
              className="max-h-40 object-contain mb-4 opacity-90"
            />
            <p className="text-sm text-slate-300 max-w-md">
              Onizleme Alani: Canli WordPress surumunde bu alanda makinenin
              gercek YouTube / MP4 calisma videosu oynatilacaktir.
            </p>
          </div>
          <div className="flex justify-end gap-2">
            <DialogClose asChild>
              <a
                href="#teklif"
                className="inline-flex h-9 items-center justify-center rounded-md bg-[#DF2026] px-4 text-xs font-semibold text-white hover:bg-[#B91C1C]"
              >
                Bu Makine Icin Teklif Al
              </a>
            </DialogClose>
          </div>
        </DialogContent>
      </Dialog>

      <CardHeader className="pb-2">
        <div className="mb-1">
          <Badge>{video.category}</Badge>
        </div>
        <CardTitle className="text-base line-clamp-2">{video.title}</CardTitle>
      </CardHeader>
      <CardContent className="text-sm text-slate-600 flex-1">
        <p className="line-clamp-2">{video.description}</p>
      </CardContent>
    </Card>
  );
}
