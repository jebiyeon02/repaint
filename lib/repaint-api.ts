export type Reference = {
  id: string;
  title: string;
  description?: string;
  artist: string;
  handle: string;
  board: string;
  tags: string[];
  image: string;
  crop: string;
  tone: string;
  size: "short" | "medium" | "tall";
  likes: number;
  price: string;
  uploaded?: boolean;
};

export type ArtistProfile = {
  name: string;
  handle: string;
  intro: string;
};

export type RepaintRequest = {
  id: string;
  artist: string;
  service: string;
  figure: string;
  budget: string;
  message: string;
  status: "견적 확인 중" | "작업 일정 조율" | "작업 중" | "완료";
  createdAt: string;
};

type Workspace = {
  uploadedReferences: Reference[];
  savedReferenceIds: string[];
  boards: string[];
  profile: ArtistProfile;
  requests: RepaintRequest[];
};

const STORAGE_KEY = "repaint-mock-server-v1";

const defaultWorkspace: Workspace = {
  uploadedReferences: [],
  savedReferenceIds: [],
  boards: ["얼굴 표현", "원작 재현", "컬러 레퍼런스", "Before & After"],
  profile: {
    name: "라일락 스튜디오",
    handle: "lilac.paint",
    intro: "캐릭터의 원래 인상을 살리는 섬세한 얼굴 리페인트",
  },
  requests: [
    {
      id: "request-demo",
      artist: "라일락 스튜디오",
      service: "얼굴 리페인트",
      figure: "넨도로이드 커스텀 헤드",
      budget: "10만 원 이하",
      message: "보랏빛 눈동자와 부드러운 인상으로 작업을 요청했어요.",
      status: "작업 일정 조율",
      createdAt: "2026-07-28T09:00:00.000Z",
    },
  ],
};

function cloneDefaults(): Workspace {
  return JSON.parse(JSON.stringify(defaultWorkspace)) as Workspace;
}

function readWorkspace(): Workspace {
  if (typeof window === "undefined") return cloneDefaults();

  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (!stored) return cloneDefaults();
    return { ...cloneDefaults(), ...JSON.parse(stored) } as Workspace;
  } catch {
    window.localStorage.removeItem(STORAGE_KEY);
    return cloneDefaults();
  }
}

function writeWorkspace(workspace: Workspace) {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(workspace));
}

function respond<T>(value: T): Promise<T> {
  return new Promise((resolve) => {
    window.setTimeout(() => resolve(value), 180);
  });
}

export const repaintApi = {
  async getWorkspace() {
    return respond(readWorkspace());
  },

  async toggleSavedReference(referenceId: string) {
    const workspace = readWorkspace();
    const saved = workspace.savedReferenceIds.includes(referenceId);
    workspace.savedReferenceIds = saved
      ? workspace.savedReferenceIds.filter((id) => id !== referenceId)
      : [referenceId, ...workspace.savedReferenceIds];
    writeWorkspace(workspace);
    return respond(workspace.savedReferenceIds);
  },

  async createReference(reference: Reference) {
    const workspace = readWorkspace();
    workspace.uploadedReferences = [reference, ...workspace.uploadedReferences];
    writeWorkspace(workspace);
    return respond(reference);
  },

  async createBoard(name: string) {
    const workspace = readWorkspace();
    if (!workspace.boards.includes(name)) workspace.boards.push(name);
    writeWorkspace(workspace);
    return respond(workspace.boards);
  },

  async updateProfile(profile: ArtistProfile) {
    const workspace = readWorkspace();
    workspace.profile = profile;
    writeWorkspace(workspace);
    return respond(profile);
  },

  async createRequest(input: Omit<RepaintRequest, "id" | "status" | "createdAt">) {
    const workspace = readWorkspace();
    const request: RepaintRequest = {
      ...input,
      id: `request-${Date.now()}`,
      status: "견적 확인 중",
      createdAt: new Date().toISOString(),
    };
    workspace.requests = [request, ...workspace.requests];
    writeWorkspace(workspace);
    return respond(request);
  },
};
