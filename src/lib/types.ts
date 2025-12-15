export interface VideoResource {
    id: string;
    title: string;
    thumbnailUrl: string;
    channelName: string;
    url: string;
    duration?: string;
}

export interface LearningStep {
    id: string;
    title: string;
    description: string;
    duration: string; // e.g. "2 weeks"
    resources: VideoResource[];
    status?: "locked" | "active" | "completed";
}

export interface LearningPath {
    topic: string;
    description: string;
    steps: LearningStep[];
}
