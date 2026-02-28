import { useState, useEffect, useRef, useMemo, Component, type ErrorInfo, type ReactNode } from "react";
/* eslint-disable @typescript-eslint/no-explicit-any, react-hooks/exhaustive-deps */
import {
  VolumeX,
  Users,
  Pencil,
  ClipboardCheck,
  BookOpen,
  Play,
  Pause,
  RotateCcw,
  Maximize2,
  Minimize2,
  ChevronDown,
  ChevronUp,
  Trash2,
  Eraser,
  Book,
  BookMarked,
  Calculator,
  Globe,
  Monitor,
  PenLine,
  NotebookPen,
  Presentation,
  Megaphone,
  Highlighter,
  Library,
  School,
  GraduationCap,
  Timer,
  FileText,
  HelpCircle,
  Clipboard,
  MessageSquare,
  MessagesSquare,
  Brain,
  Lightbulb,
  Mic,
  Music,
  Palette,
  Home,
  Star,
  Heart,
  Check,
  FileCheck2,
  X,
  Bell,
  Clock,
  Camera,
  Image,
  Search,
  ListChecks,
  Target,
  Puzzle,
  Handshake,
  Settings,
  Flag,
  Map,
  Phone,
  Mail,
  Wifi,
  Battery,
  Smile,
  Frown,
  Sun,
  Moon,
  UsersRound,
  ChevronLeft,
  ChevronRight,
  Plus,
  Minus,
  Eye,
  EyeOff,
  Copy,
  Download,
  Upload
  ,
  Menu,
  Link2
} from "lucide-react";
import {
  BatteryHighIcon, BellIcon, BookIcon, BookBookmarkIcon, BookOpenIcon, BooksIcon, BrainIcon, BroomIcon,
  CalculatorIcon, CalendarIcon, CameraIcon, CertificateIcon, ChairIcon, ChalkboardTeacherIcon,
  ChartLineIcon, ChatIcon, ChatCircleIcon, ChatCircleSlashIcon, ChatCircleTextIcon, ChatSlashIcon, ChatTextIcon,
  ChatsIcon, ChatsCircleIcon, CheckIcon, ChecksIcon, ChefHatIcon, CirclesFourIcon, ClipboardIcon, ClipboardTextIcon,
  ClockIcon, ClockCountdownIcon, CoffeeIcon, ConfettiIcon, DetectiveIcon, DeviceMobileIcon, EarIcon, EnvelopeIcon,
  ExamIcon, EyesIcon, FileTextIcon, FlagIcon, ForkKnifeIcon, GameControllerIcon, GearIcon, GlobeIcon,
  GlobeHemisphereWestIcon, GraduationCapIcon, GuitarIcon, HandDepositIcon, HandWavingIcon, HandshakeIcon,
  HeadphonesIcon, HeartIcon, HighlighterIcon, HourglassIcon, HouseIcon, ImageIcon, InfoIcon, LaptopIcon,
  LegoSmileyIcon, LightbulbIcon, LinkIcon, ListChecksIcon, MagnifyingGlassIcon, MapTrifoldIcon, MegaphoneIcon,
  MicrophoneIcon, MonitorIcon, MoonIcon, MusicNoteIcon, MusicNotesIcon, NotePencilIcon, NotebookIcon,
  OpenAiLogoIcon, OvenIcon, PaintBrushIcon, PaletteIcon, PauseIcon, PenIcon, PenNibStraightIcon, PencilSimpleIcon,
  PhoneIcon, PianoKeysIcon, PintGlassIcon, PlayIcon, PresentationIcon, ProjectorScreenChartIcon, PuzzlePieceIcon,
  QuestionIcon, QuotesIcon, RulerIcon, ScissorsIcon, ScrewdriverIcon, SealQuestionIcon, SmileyIcon, SmileyAngryIcon,
  SmileyMehIcon, SmileySadIcon, SmileyXEyesIcon, SneakerMoveIcon, SpeakerSlashIcon, SpeakerXIcon, SprayBottleIcon,
  StackOverflowLogoIcon, StarIcon, StudentIcon, SunIcon, TargetIcon, TestTubeIcon, ThumbsDownIcon, ThumbsUpIcon,
  TimerIcon, ToiletIcon, TrainSimpleIcon, UserSoundIcon, UsersIcon, UsersFourIcon, UsersThreeIcon, VideoIcon,
  VideoCameraIcon, WarningIcon, WifiHighIcon, WifiSlashIcon, WrenchIcon, XIcon, YoutubeLogoIcon
} from "@phosphor-icons/react";

/* ================= ICON LIBRARIES ================= */

const educationIconKeys = [
  "BookOpen", "Book", "BookMarked", "NotebookPen", "Pencil", "ClipboardCheck", "FileText",
  "Calculator", "Library", "GraduationCap", "Presentation", "Clock", "Timer", "Lightbulb",
  "Search", "Target", "ListChecks", "Brain", "Palette", "Monitor", "Globe",
  "Broom", "Calendar", "Certificate", "Chair", "ChalkboardTeacher", "ChartLine",
  "Checks", "ClockCountdown", "Exam", "Highlighter", "Hourglass", "Info", "Laptop",
  "NotePencil", "OpenAiLogo", "PaintBrush", "Pen", "Ruler", "Scissors", "Screwdriver",
  "Student", "TestTube", "Wrench", "GlobeHemisphereWest", "SealQuestion",
];

const communicationIconKeys = [
  "Users", "UsersRound", "MessageSquare", "MessagesSquare", "Mic", "Megaphone", "Phone", "Mail",
  "Bell", "Flag", "Smile", "Frown", "Handshake", "HelpCircle", "VolumeX",
  "Chat", "ChatSlash", "ChatCircle", "ChatCircleText", "ChatCircleSlash", "ChatsCircle",
  "Ear", "Eyes", "Headphones", "Question", "UserSound", "UsersThree", "UsersFour", "HandWaving",
  "Video", "VideoCamera", "Warning", "WifiHigh", "WifiSlash", "YoutubeLogo", "SpeakerSlash",
];

const workformIconKeys = [
  "Check", "X", "Puzzle", "Music", "Image", "Camera", "Map", "Home", "Star",
  "Heart", "Wifi", "Battery", "Sun", "Moon", "Play", "Pause", "RotateCcw", "Clipboard",
  "Coffee", "Confetti", "DeviceMobile", "ForkKnife", "GameController", "Guitar", "HandDeposit",
  "LegoSmiley", "MusicNotes", "Oven", "PianoKeys", "PintGlass", "Smiley", "SmileyAngry",
  "SmileyMeh", "SmileyXEyes", "SmileySad", "SneakerMove", "SprayBottle", "ThumbsUp",
  "ThumbsDown", "Toilet", "Detective", "ChefHat",
];

/* ================= DEFAULT PICTOGRAMS ================= */

const defaultPictograms = [
  { id: "pic_1772019632653", label: "Welkom", iconKey: "HandWaving", bg: "#c8d1c0", starred: false },
  { id: "pic_1771954150298", label: "Lesinhoud", iconKey: "ChalkboardTeacher", bg: "#d6c29a", starred: false },
  { id: "opdrachten", label: "Opdracht(en) maken", iconKey: "NotePencil", bg: "#d8e2dc", starred: false },
  { id: "stil", label: "In stilte werken", iconKey: "ChatCircleSlash", bg: "#e4cfc9", starred: false },
  { id: "overleggen", label: "Overleggen", iconKey: "MessagesSquare", bg: "#e5d8b8", starred: false },
  { id: "lezen", label: "Lezen", iconKey: "BookMarked", bg: "#b7c3b0", starred: false },
  { id: "nakijken", label: "Nakijken", iconKey: "ListChecks", bg: "#e5d8b8", starred: false },
];

const defaultPictogramIndex = 0;
const defaultTimerMinutes = 0;

type PictoSet = {
  id: string;
  name: string;
  pictograms: any[];
  currentIndex: number;
};

const normalizePictoSet = (set: any, index: number): PictoSet => {
  const normalizedPictograms = normalizePictograms(Array.isArray(set?.pictograms) ? set.pictograms : defaultPictograms);
  const fallbackIndex = Math.min(defaultPictogramIndex, Math.max(0, normalizedPictograms.length - 1));
  const safeIndex = fallbackIndex;

  return {
    id: typeof set?.id === "string" && set.id ? set.id : `pictoset_${Date.now()}_${index}`,
    name: typeof set?.name === "string" && set.name.trim() ? set.name : `PictoSet ${index + 1}`,
    pictograms: normalizedPictograms,
    currentIndex: safeIndex,
  };
};

const buildDefaultPictoSets = (): { pictoSets: PictoSet[]; activePictoSetIndex: number } => ({
  pictoSets: [
    {
      id: "pictoset_default_0",
      name: "Mijn PictoSet",
      pictograms: normalizePictograms(defaultPictograms),
      currentIndex: defaultPictogramIndex,
    },
  ],
  activePictoSetIndex: 0,
});

const readStoredPictoSetsState = (): { pictoSets: PictoSet[]; activePictoSetIndex: number } => {
  const fallback = buildDefaultPictoSets();
  const saved = localStorage.getItem("pictoSetsState");
  if (!saved) return fallback;

  try {
    const parsed = JSON.parse(saved);
    const incomingSets = Array.isArray(parsed?.pictoSets) ? parsed.pictoSets : [];
    if (incomingSets.length === 0) return fallback;
    const pictoSets = incomingSets.map((set: any, idx: number) => normalizePictoSet(set, idx));
    const activePictoSetIndex =
      typeof parsed?.activePictoSetIndex === "number"
        ? Math.max(0, Math.min(parsed.activePictoSetIndex, pictoSets.length - 1))
        : 0;
    return { pictoSets, activePictoSetIndex };
  } catch {
    return fallback;
  }
};

const normalizePictograms = (items: any[]) => {
  return items.map((pic) => ({ ...pic }));
};

type LessonTab = {
  id: string;
  name: string;
  color: string;
  iconKey: string;
  pictoSetId: string;
  lessonGoalTitle: string;
  detailsTitle: string;
  spoorboekjeTitle: string;
  lessonGoalEnabled: boolean;
  detailsEnabled: boolean;
  spoorboekjeEnabled: boolean;
  lessonGoal: string;
  showLessonGoal: boolean;
  details: string;
  extraInstructionBlocks: ExtraInstructionBlock[];
  showDetails: boolean;
  spoorboekje: string;
  showSpoorboekje: boolean;
  lessonGoalExpanded: boolean;
  detailsExpanded: boolean;
  spoorboekjeExpanded: boolean;
  detailsPanelWidthOverrideRem: number | null;
  detailsPanelHeightOverrideRem: number | null;
  spoorboekjePanelWidthOverrideRem: number | null;
  spoorboekjePanelHeightOverrideRem: number | null;
  spoorState: Record<number, number>;
  displaySectionPositions: {
    timer: { x: number; y: number };
    lessonGoal: { x: number; y: number };
    details: { x: number; y: number };
    spoorboekje: { x: number; y: number };
  };
};

type ExtraInstructionBlock = {
  id: string;
  title: string;
  text: string;
  show: boolean;
  expanded: boolean;
  panelWidthOverrideRem: number | null;
  panelHeightOverrideRem: number | null;
  displayPosition: { x: number; y: number };
};

type LessonUndoSnapshot = {
  lessonTabs: LessonTab[];
  activeLessonTabIndex: number;
};

type DisplaySectionKey = "timer" | "lessonGoal" | "details" | "spoorboekje";

type LessonFolder = {
  id: string;
  name: string;
  color: string;
  iconKey: string;
  lessonTabs: LessonTab[];
  activeLessonTabIndex: number;
};

type ImportSelectionState = {
  includePictoSets: boolean;
  includeSelectedPictoSetIds: string[];
  includeLessons: boolean;
  includeSelectedLessonFolderIds: string[];
  includeSelectedLessonTabIds: string[];
  includeSettings: boolean;
};

const pickRandomLessonTabColor = (usedColors: string[] = []) => {
  const candidates = palette.filter((c) => !usedColors.includes(c));
  const pool = candidates.length > 0 ? candidates : palette;
  return pool[Math.floor(Math.random() * pool.length)];
};

const lessonTabIconPool = Array.from(
  new Set([...educationIconKeys, ...communicationIconKeys, ...workformIconKeys])
);

const pickRandomLessonTabIconKey = () =>
  lessonTabIconPool[Math.floor(Math.random() * lessonTabIconPool.length)] || "GraduationCap";

const getDefaultLesinhoudTitle = (index: number) => `LESINHOUD ${Math.max(1, Math.min(4, index))}`;
const normalizeLesinhoudTitle = (title: string, fallbackIndex: number) => {
  const trimmed = (title || "").trim();
  if (!trimmed) return getDefaultLesinhoudTitle(fallbackIndex);
  const match = trimmed.match(/^instructie(?:\s+(\d+))?$/i);
  if (!match) return trimmed;
  const parsedIndex = Number(match[1]);
  return getDefaultLesinhoudTitle(Number.isFinite(parsedIndex) && parsedIndex > 0 ? parsedIndex : fallbackIndex);
};
const isAutoLesinhoudTitle = (title: string) => /^(instructie|lesinhoud)(\s+\d+)?$/i.test((title || "").trim());

const createLessonTab = (index: number, usedColors: string[] = []): LessonTab => ({
  id: `lesson_${Date.now()}_${index}`,
  name: `Les ${index + 1}`,
  color: index === 0 && usedColors.length === 0 ? "#c9ada7" : pickRandomLessonTabColor(usedColors),
  iconKey: index === 0 && usedColors.length === 0 ? "Detective" : pickRandomLessonTabIconKey(),
  pictoSetId: "",
  lessonGoalTitle: "LESDOEL",
  detailsTitle: getDefaultLesinhoudTitle(1),
  spoorboekjeTitle: "SPOORBOEKJE",
  lessonGoalEnabled: false,
  detailsEnabled: false,
  spoorboekjeEnabled: false,
  lessonGoal: "",
  showLessonGoal: true,
  details: "",
  extraInstructionBlocks: [],
  showDetails: true,
  spoorboekje: "",
  showSpoorboekje: true,
  lessonGoalExpanded: false,
  detailsExpanded: false,
  spoorboekjeExpanded: false,
  detailsPanelWidthOverrideRem: null,
  detailsPanelHeightOverrideRem: null,
  spoorboekjePanelWidthOverrideRem: null,
  spoorboekjePanelHeightOverrideRem: null,
  spoorState: {},
  displaySectionPositions: {
    timer: { x: 0, y: 0 },
    lessonGoal: { x: 0, y: 0 },
    details: { x: 0, y: 0 },
    spoorboekje: { x: 0, y: 0 },
  },
});

const createExtraInstructionBlock = (instructionNumber: number): ExtraInstructionBlock => ({
  id: `extra_instruction_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
  title: getDefaultLesinhoudTitle(instructionNumber),
  text: "",
  show: true,
  expanded: true,
  panelWidthOverrideRem: null,
  panelHeightOverrideRem: null,
  displayPosition: { x: 0, y: 0 },
});

const createLessonFolder = (index: number): LessonFolder => {
  const firstTab = createLessonTab(0);
  return {
    id: `lesson_folder_${Date.now()}_${index}`,
    name: `Map ${index + 1}`,
    color: index === 0 ? "#d6c29a" : pickRandomLessonTabColor(),
    iconKey: index === 0 ? "ThumbsUp" : pickRandomLessonTabIconKey(),
    lessonTabs: [firstTab],
    activeLessonTabIndex: 0,
  };
};

const normalizeLessonTab = (tab: any, index: number): LessonTab => ({
  id: typeof tab?.id === "string" ? tab.id : `lesson_import_${Date.now()}_${index}`,
  name: typeof tab?.name === "string" && tab.name.trim() ? tab.name : `Les ${index + 1}`,
  color: typeof tab?.color === "string" && palette.includes(tab.color) ? tab.color : pickRandomLessonTabColor(),
  iconKey: typeof tab?.iconKey === "string" && tab.iconKey ? tab.iconKey : pickRandomLessonTabIconKey(),
  pictoSetId: typeof tab?.pictoSetId === "string" ? tab.pictoSetId : "",
  lessonGoalTitle: typeof tab?.lessonGoalTitle === "string" && tab.lessonGoalTitle.trim() ? tab.lessonGoalTitle : "LESDOEL",
  detailsTitle:
    typeof tab?.detailsTitle === "string"
      ? normalizeLesinhoudTitle(tab.detailsTitle, 1)
      : getDefaultLesinhoudTitle(1),
  spoorboekjeTitle:
    typeof tab?.spoorboekjeTitle === "string" && tab.spoorboekjeTitle.trim() ? tab.spoorboekjeTitle : "SPOORBOEKJE",
  lessonGoalEnabled:
    typeof tab?.lessonGoalEnabled === "boolean"
      ? tab.lessonGoalEnabled
      : typeof tab?.lessonGoal === "string" && tab.lessonGoal.trim() !== "",
  detailsEnabled:
    typeof tab?.detailsEnabled === "boolean"
      ? tab.detailsEnabled
      : [
          typeof tab?.details === "string" ? tab.details : "",
          ...(Array.isArray(tab?.extraInstructionBlocks)
            ? tab.extraInstructionBlocks
                .filter((item: any) => item && typeof item === "object" && typeof item.text === "string")
                .map((item: any) => item.text)
            : Array.isArray(tab?.detailsExtra)
              ? tab.detailsExtra.filter((item: any) => typeof item === "string")
              : []),
        ]
          .join("\n")
          .trim() !== "",
  spoorboekjeEnabled:
    typeof tab?.spoorboekjeEnabled === "boolean"
      ? tab.spoorboekjeEnabled
      : typeof tab?.spoorboekje === "string" && tab.spoorboekje.trim() !== "",
  lessonGoal: typeof tab?.lessonGoal === "string" ? tab.lessonGoal : "",
  showLessonGoal: typeof tab?.showLessonGoal === "boolean" ? tab.showLessonGoal : true,
  details: typeof tab?.details === "string" ? tab.details : "",
  extraInstructionBlocks: (() => {
    const normalizedFromBlocks = Array.isArray(tab?.extraInstructionBlocks)
      ? tab.extraInstructionBlocks
          .filter((item: any) => item && typeof item === "object")
          .map((item: any, itemIdx: number) => ({
            id:
              typeof item.id === "string" && item.id
                ? item.id
                : `extra_instruction_import_${Date.now()}_${itemIdx}`,
            title:
              typeof item.title === "string" && item.title.trim()
                ? normalizeLesinhoudTitle(item.title, itemIdx + 2)
                : getDefaultLesinhoudTitle(itemIdx + 2),
            text: typeof item.text === "string" ? item.text : "",
            show: typeof item.show === "boolean" ? item.show : true,
            expanded:
              typeof item.expanded === "boolean"
                ? item.expanded
                : typeof item.text === "string" && item.text.trim() !== "",
            panelWidthOverrideRem:
              Number.isFinite(item?.panelWidthOverrideRem) && Number(item.panelWidthOverrideRem) > 0
                ? Number(item.panelWidthOverrideRem)
                : null,
            panelHeightOverrideRem:
              Number.isFinite(item?.panelHeightOverrideRem) && Number(item.panelHeightOverrideRem) > 0
                ? Number(item.panelHeightOverrideRem)
                : null,
            displayPosition: {
              x: Number.isFinite(item?.displayPosition?.x) ? Number(item.displayPosition.x) : 0,
              y: Number.isFinite(item?.displayPosition?.y) ? Number(item.displayPosition.y) : 0,
            },
          }))
          .slice(0, 3)
      : [];
    if (normalizedFromBlocks.length > 0) return normalizedFromBlocks;
    return Array.isArray(tab?.detailsExtra)
      ? tab.detailsExtra
          .filter((item: any) => typeof item === "string")
          .map((item: string, itemIdx: number) => ({
            id: `extra_instruction_legacy_${Date.now()}_${itemIdx}`,
            title: getDefaultLesinhoudTitle(itemIdx + 2),
            text: item,
            show: true,
            expanded: item.trim() !== "",
            panelWidthOverrideRem: null,
            panelHeightOverrideRem: null,
            displayPosition: { x: 0, y: 0 },
          }))
          .slice(0, 3)
      : [];
  })(),
  showDetails: typeof tab?.showDetails === "boolean" ? tab.showDetails : true,
  spoorboekje: typeof tab?.spoorboekje === "string" ? tab.spoorboekje : "",
  showSpoorboekje: typeof tab?.showSpoorboekje === "boolean" ? tab.showSpoorboekje : true,
  lessonGoalExpanded:
    typeof tab?.lessonGoalExpanded === "boolean"
      ? tab.lessonGoalExpanded
      : typeof tab?.lessonGoal === "string" && tab.lessonGoal.trim() !== "",
  detailsExpanded:
    typeof tab?.detailsExpanded === "boolean"
      ? tab.detailsExpanded
      : [
          typeof tab?.details === "string" ? tab.details : "",
          ...(Array.isArray(tab?.extraInstructionBlocks)
            ? tab.extraInstructionBlocks
                .filter((item: any) => item && typeof item === "object" && typeof item.text === "string")
                .map((item: any) => item.text)
            : Array.isArray(tab?.detailsExtra)
              ? tab.detailsExtra.filter((item: any) => typeof item === "string")
              : []),
        ]
          .join("\n")
          .trim() !== "",
  spoorboekjeExpanded:
    typeof tab?.spoorboekjeExpanded === "boolean"
      ? tab.spoorboekjeExpanded
      : typeof tab?.spoorboekje === "string" && tab.spoorboekje.trim() !== "",
  detailsPanelWidthOverrideRem:
    Number.isFinite(tab?.detailsPanelWidthOverrideRem) && Number(tab.detailsPanelWidthOverrideRem) > 0
      ? Number(tab.detailsPanelWidthOverrideRem)
      : null,
  detailsPanelHeightOverrideRem:
    Number.isFinite(tab?.detailsPanelHeightOverrideRem) && Number(tab.detailsPanelHeightOverrideRem) > 0
      ? Number(tab.detailsPanelHeightOverrideRem)
      : null,
  spoorboekjePanelWidthOverrideRem:
    Number.isFinite(tab?.spoorboekjePanelWidthOverrideRem) && Number(tab.spoorboekjePanelWidthOverrideRem) > 0
      ? Number(tab.spoorboekjePanelWidthOverrideRem)
      : null,
  spoorboekjePanelHeightOverrideRem:
    Number.isFinite(tab?.spoorboekjePanelHeightOverrideRem) && Number(tab.spoorboekjePanelHeightOverrideRem) > 0
      ? Number(tab.spoorboekjePanelHeightOverrideRem)
      : null,
  spoorState: tab?.spoorState && typeof tab.spoorState === "object" ? tab.spoorState : {},
  displaySectionPositions: {
    timer: {
      x: Number.isFinite(tab?.displaySectionPositions?.timer?.x) ? Number(tab.displaySectionPositions.timer.x) : 0,
      y: Number.isFinite(tab?.displaySectionPositions?.timer?.y) ? Number(tab.displaySectionPositions.timer.y) : 0,
    },
    lessonGoal: {
      x: Number.isFinite(tab?.displaySectionPositions?.lessonGoal?.x) ? Number(tab.displaySectionPositions.lessonGoal.x) : 0,
      y: Number.isFinite(tab?.displaySectionPositions?.lessonGoal?.y) ? Number(tab.displaySectionPositions.lessonGoal.y) : 0,
    },
    details: {
      x: Number.isFinite(tab?.displaySectionPositions?.details?.x) ? Number(tab.displaySectionPositions.details.x) : 0,
      y: Number.isFinite(tab?.displaySectionPositions?.details?.y) ? Number(tab.displaySectionPositions.details.y) : 0,
    },
    spoorboekje: {
      x: Number.isFinite(tab?.displaySectionPositions?.spoorboekje?.x) ? Number(tab.displaySectionPositions.spoorboekje.x) : 0,
      y: Number.isFinite(tab?.displaySectionPositions?.spoorboekje?.y) ? Number(tab.displaySectionPositions.spoorboekje.y) : 0,
    },
  },
});

const normalizeLessonFolder = (folder: any, index: number): LessonFolder => {
  const incomingTabs = Array.isArray(folder?.lessonTabs) ? folder.lessonTabs : [];
  const lessonTabs =
    incomingTabs.length > 0
      ? incomingTabs.map((tab: any, idx: number) => normalizeLessonTab(tab, idx))
      : [createLessonTab(0)];
  const activeLessonTabIndex =
    typeof folder?.activeLessonTabIndex === "number"
      ? Math.max(0, Math.min(folder.activeLessonTabIndex, lessonTabs.length - 1))
      : 0;
  return {
    id: typeof folder?.id === "string" && folder.id ? folder.id : `lesson_folder_${Date.now()}_${index}`,
    name: typeof folder?.name === "string" && folder.name.trim() ? folder.name : `Map ${index + 1}`,
    color: typeof folder?.color === "string" && palette.includes(folder.color) ? folder.color : pickRandomLessonTabColor(),
    iconKey: typeof folder?.iconKey === "string" && folder.iconKey ? folder.iconKey : pickRandomLessonTabIconKey(),
    lessonTabs,
    activeLessonTabIndex,
  };
};

const readStoredLessonMenuState = (): { lessonFolders: LessonFolder[]; activeLessonFolderIndex: number } => {
  const fallbackFolders = [createLessonFolder(0)];
  const saved = localStorage.getItem("lessonMenuState");
  if (!saved) {
    return { lessonFolders: fallbackFolders, activeLessonFolderIndex: 0 };
  }

  try {
    const parsed = JSON.parse(saved);

    // Nieuwe structuur: lesmappen met eigen lessen.
    if (Array.isArray(parsed?.lessonFolders) && parsed.lessonFolders.length > 0) {
      const lessonFolders = parsed.lessonFolders.map((folder: any, idx: number) =>
        normalizeLessonFolder(folder, idx)
      );
      const activeLessonFolderIndex =
        typeof parsed?.activeLessonFolderIndex === "number"
          ? Math.max(0, Math.min(parsed.activeLessonFolderIndex, lessonFolders.length - 1))
          : 0;
      return { lessonFolders, activeLessonFolderIndex };
    }

    // Legacy migratie: platte lesslijst => 1 map.
    const incomingTabs = Array.isArray(parsed?.lessonTabs) ? parsed.lessonTabs : [];
    const lessonTabs =
      incomingTabs.length > 0
        ? incomingTabs.map((tab: any, idx: number) => normalizeLessonTab(tab, idx))
        : [createLessonTab(0)];
    const activeLessonTabIndex =
      typeof parsed?.activeLessonTabIndex === "number"
        ? Math.max(0, Math.min(parsed.activeLessonTabIndex, lessonTabs.length - 1))
        : 0;
    return {
      lessonFolders: [
        {
          id: "lesson_folder_default_0",
          name: "Map 1",
          color: "#e5d8b8",
          iconKey: pickRandomLessonTabIconKey(),
          lessonTabs,
          activeLessonTabIndex,
        },
      ],
      activeLessonFolderIndex: 0,
    };
  } catch {
    return { lessonFolders: fallbackFolders, activeLessonFolderIndex: 0 };
  }
};

const palette = [
  "#b7c3b0",
  "#c8d1c0",
  "#cfd9c8",
  "#d8e2dc",
  "#c6d3d8",
  "#dce6d1",
  "#d4dcb0",
  "#dde5b6",
  "#e5d8b8",
  "#d6c29a",
  "#f2e9e4",
  "#e8dfd6",
  "#e7d8cc",
  "#e4cfc9",
  "#d9b8af",
  "#c9ada7",
];

const defaultAppBg = "#f2ece4";
const backgroundPalette = [
  "#f5f3ed",
  "#eef2e8",
  "#f2ece4",
  "#eaf0f2",
  "#f9eaea",
  "#f7f7f7",
];
const displayScaleSteps = [-2, -1, 0, 1, 2];
const getDisplayScaleFactor = (step: number) => 1 + step * 0.08;

const getContrastText = (hex: string) => {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance > 0.6 ? "#1f2937" : "#ffffff";
};

const darkenColor = (hex: string, amount = 0.18) => {
  const r = Math.max(0, Math.floor(parseInt(hex.slice(1, 3), 16) * (1 - amount)));
  const g = Math.max(0, Math.floor(parseInt(hex.slice(3, 5), 16) * (1 - amount)));
  const b = Math.max(0, Math.floor(parseInt(hex.slice(5, 7), 16) * (1 - amount)));
  const toHex = (val: number) => val.toString(16).padStart(2, "0");
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
};

const getAdaptivePanelWidth = (text: string, minRem: number, maxRem: number) => {
  const longestLine = text
    .split("\n")
    .reduce((max, line) => Math.max(max, line.trim().length), 0);
  const estimatedRem = 8 + longestLine * 0.36;
  return Math.max(minRem, Math.min(maxRem, estimatedRem));
};

const getAutoSizedTextPanelRem = (
  text: string,
  minWidthRem: number,
  maxWidthRem: number,
  minHeightRem: number,
  maxHeightRem: number
) => {
  const lines = (text || "").split("\n");
  const longestLine = lines.reduce((max, line) => Math.max(max, line.length), 0);
  const widthRem = Math.max(minWidthRem, Math.min(maxWidthRem, 3.2 + longestLine * 0.4));
  const heightRem = Math.max(minHeightRem, Math.min(maxHeightRem, 1.8 + Math.max(1, lines.length) * 1.45));
  return { widthRem, heightRem };
};

const getYouTubeVideoIdFromText = (input: string): string | null => {
  if (!input) return null;
  const candidates: string[] = [];
  const iframeSrcMatches = input.matchAll(/<iframe[^>]*\ssrc=["']([^"']+)["'][^>]*>/gi);
  for (const match of iframeSrcMatches) {
    if (match[1]) candidates.push(match[1]);
  }
  const urlMatches = input.match(/https?:\/\/[^\s"'<>]+/gi) || [];
  candidates.push(...urlMatches);

  for (const rawUrl of candidates) {
    try {
      const parsed = new URL(rawUrl);
      const host = parsed.hostname.toLowerCase().replace(/^www\./, "");
      let videoId = "";
      if (host === "youtu.be") {
        videoId = parsed.pathname.split("/").filter(Boolean)[0] || "";
      } else if (
        host === "youtube.com" ||
        host.endsWith(".youtube.com") ||
        host === "youtube-nocookie.com"
      ) {
        if (parsed.pathname === "/watch") {
          videoId = parsed.searchParams.get("v") || "";
        } else if (parsed.pathname.startsWith("/embed/")) {
          videoId = parsed.pathname.split("/embed/")[1]?.split(/[/?#&]/)[0] || "";
        } else if (parsed.pathname.startsWith("/shorts/")) {
          videoId = parsed.pathname.split("/shorts/")[1]?.split(/[/?#&]/)[0] || "";
        }
      }
      if (/^[A-Za-z0-9_-]{11}$/.test(videoId)) {
        return videoId;
      }
    } catch {
      // Ignore invalid URLs
    }
  }
  return null;
};

const getYouTubeEmbedSrcFromText = (input: string): string | null => {
  const videoId = getYouTubeVideoIdFromText(input);
  return videoId ? `https://www.youtube-nocookie.com/embed/${videoId}` : null;
};

const hasInstructionImageContent = (input: string) =>
  /\[\[img:data:image\/[A-Za-z0-9.+-]+;base64,[A-Za-z0-9+/=]+\]\]/.test(input || "") ||
  /<img[\s\S]*?>/i.test(input || "");

const hasInstructionOnlyLinksContent = (input: string) => {
  const text = input || "";
  const urls = text.match(/https?:\/\/[^\s"'<>]+/gi) || [];
  if (urls.length === 0) return false;
  const stripped = text.replace(/https?:\/\/[^\s"'<>]+/gi, "").trim();
  return stripped === "";
};

const getInstructionContentType = (input: string): "youtube" | "image" | "website" | "text" => {
  if (getYouTubeEmbedSrcFromText(input)) return "youtube";
  if (hasInstructionImageContent(input)) return "image";
  if (hasInstructionOnlyLinksContent(input)) return "website";
  return "text";
};

const getFirstInstructionImageSrc = (input: string): string | null => {
  const match = (input || "").match(/\[\[img:(data:image\/[A-Za-z0-9.+-]+;base64,[A-Za-z0-9+/=]+)\]\]/);
  return match?.[1] ?? null;
};

const formatImageSizeLabel = (bytes: number): string => {
  if (!Number.isFinite(bytes) || bytes <= 0) return "-";
  if (bytes >= 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  return `${Math.max(1, Math.round(bytes / 1024))} KB`;
};

const getImageMetaFromDataUrl = (dataUrl: string): { mimeType: string; typeLabel: string; sizeBytes: number } => {
  const mimeMatch = dataUrl.match(/^data:([^;]+);base64,/i);
  const mimeType = (mimeMatch?.[1] || "image/*").toLowerCase();
  const base64 = dataUrl.split(",")[1] || "";
  const padding = base64.endsWith("==") ? 2 : base64.endsWith("=") ? 1 : 0;
  const sizeBytes = Math.max(0, Math.floor((base64.length * 3) / 4) - padding);
  const subtype = mimeType.split("/")[1] || "";
  const typeLabel = subtype ? subtype.toUpperCase().replace("JPEG", "JPG") : mimeType.toUpperCase();
  return { mimeType, typeLabel, sizeBytes };
};

const ICON_MAP: Record<string, any> = {
  VolumeX, Users, UsersRound, Pencil, ClipboardCheck, BookOpen, Book, BookMarked, NotebookPen, Calculator,
  Globe, Monitor, PenLine, Highlighter, Library, School,
  GraduationCap, Timer, FileText, FileCheck2, HelpCircle, Clipboard,
  MessageSquare, MessagesSquare, Brain, Lightbulb, Music, Palette, Clock, Presentation, Megaphone,
  Search, ListChecks, Target, Puzzle, Handshake,
  HandWaving: Handshake,
  Broom: Eraser, Calendar: Clock, Certificate: FileCheck2, Chair: Users,
  ChalkboardTeacher: GraduationCap, ChartLine: Target, Chat: MessageSquare, ChatSlash: MessagesSquare,
  ChatCircle: MessageSquare, ChatCircleText: MessageSquare, ChatCircleSlash: MessagesSquare, ChatsCircle: MessagesSquare,
  StackOverflowLogo: Pencil,
  Checks: Check, ClockCountdown: Clock, Coffee: Bell, Confetti: Star, DeviceMobile: Phone, Ear: HelpCircle,
  Exam: FileCheck2, Eyes: Eye, ForkKnife: Home, GameController: Puzzle, Guitar: Music, HandDeposit: Handshake,
  GlobeHemisphereWest: Globe, SealQuestion: HelpCircle, SpeakerSlash: VolumeX, Detective: Users, ChefHat: Home,
  Home, Star, Heart, Check, X, Bell, Camera, Image, Settings,
  Flag, Map, Phone, Mail, Wifi, Battery, Smile, Frown,
  Sun, Moon, Maximize2, Minimize2, RotateCcw, Play, Pause,
  Mic, ChevronLeft, ChevronRight, Plus, Link: Link2
};

const phosphorIconNameMap: Record<string, string> = {
  VolumeX: "SpeakerX",
  UsersRound: "UsersThree",
  Users: "Users",
  Pencil: "PencilSimple",
  ClipboardCheck: "ClipboardText",
  BookOpen: "BookOpen",
  Book: "Book",
  BookMarked: "BookBookmark",
  TrainSimple: "TrainSimple",
  ProjectorScreenChart: "ProjectorScreenChart",
  Bullseye: "Bullseye",
  Target: "Target",
  StackOverflowLogo: "StackOverflowLogo",
  NotebookPen: "Notebook",
  Calculator: "Calculator",
  Globe: "Globe",
  GlobeHemisphereWest: "GlobeHemisphereWest",
  SealQuestion: "SealQuestion",
  Monitor: "Monitor",
  PenLine: "PenNibStraight",
  Highlighter: "Highlighter",
  Library: "Books",
  School: "GraduationCap",
  GraduationCap: "GraduationCap",
  Timer: "Timer",
  FileText: "FileText",
  FileCheck2: "FileText",
  HelpCircle: "Question",
  Clipboard: "Clipboard",
  MessageSquare: "ChatText",
  MessagesSquare: "Chats",
  Brain: "Brain",
  Lightbulb: "Lightbulb",
  Mic: "Microphone",
  Music: "MusicNote",
  Palette: "Palette",
  Home: "House",
  Star: "Star",
  Heart: "Heart",
  Check: "Check",
  X: "X",
  Bell: "Bell",
  Clock: "Clock",
  Presentation: "Presentation",
  Megaphone: "Megaphone",
  Search: "MagnifyingGlass",
  ListChecks: "ListChecks",
  Puzzle: "PuzzlePiece",
  Handshake: "Handshake",
  HandWaving: "HandWaving",
  Broom: "Broom",
  Calendar: "Calendar",
  Certificate: "Certificate",
  Chair: "Chair",
  ChalkboardTeacher: "ChalkboardTeacher",
  ChartLine: "ChartLine",
  Checks: "Checks",
  ClockCountdown: "ClockCountdown",
  Coffee: "Coffee",
  Confetti: "Confetti",
  DeviceMobile: "DeviceMobile",
  Ear: "Ear",
  Exam: "Exam",
  Eyes: "Eyes",
  ForkKnife: "ForkKnife",
  GameController: "GameController",
  Guitar: "Guitar",
  HandDeposit: "HandDeposit",
  Headphones: "Headphones",
  Hourglass: "Hourglass",
  Info: "Info",
  Laptop: "Laptop",
  LegoSmiley: "LegoSmiley",
  MusicNotes: "MusicNotes",
  NotePencil: "NotePencil",
  OpenAiLogo: "OpenAiLogo",
  Oven: "Oven",
  PaintBrush: "PaintBrush",
  Pen: "Pen",
  PianoKeys: "PianoKeys",
  PintGlass: "PintGlass",
  Question: "Question",
  Ruler: "Ruler",
  Scissors: "Scissors",
  Screwdriver: "Screwdriver",
  Smiley: "Smiley",
  SmileyAngry: "SmileyAngry",
  SmileyMeh: "SmileyMeh",
  SmileyXEyes: "SmileyXEyes",
  SmileySad: "SmileySad",
  SneakerMove: "SneakerMove",
  SprayBottle: "SprayBottle",
  Student: "Student",
  TestTube: "TestTube",
  ThumbsUp: "ThumbsUp",
  ThumbsDown: "ThumbsDown",
  Toilet: "Toilet",
  UserSound: "UserSound",
  SpeakerSlash: "SpeakerSlash",
  UsersThree: "UsersThree",
  UsersFour: "UsersFour",
  Detective: "Detective",
  ChefHat: "ChefHat",
  Video: "Video",
  VideoCamera: "VideoCamera",
  Warning: "Warning",
  WifiHigh: "WifiHigh",
  WifiSlash: "WifiSlash",
  Wrench: "Wrench",
  YoutubeLogo: "YoutubeLogo",
  Link: "Link",
  Chat: "Chat",
  ChatSlash: "ChatSlash",
  ChatCircle: "ChatCircle",
  ChatCircleText: "ChatCircleText",
  ChatCircleSlash: "ChatCircleSlash",
  ChatsCircle: "ChatsCircle",
  Camera: "Camera",
  Image: "Image",
  Settings: "Gear",
  Flag: "Flag",
  Map: "MapTrifold",
  Phone: "Phone",
  Mail: "Envelope",
  Wifi: "WifiHigh",
  Battery: "BatteryHigh",
  Smile: "Smiley",
  Frown: "SmileySad",
  Sun: "Sun",
  Moon: "Moon",
  Play: "Play",
  Pause: "Pause",
};
const PHOSPHOR_ICON_MAP: Record<string, any> = {
  BatteryHigh: BatteryHighIcon,
  Bell: BellIcon,
  Book: BookIcon,
  BookBookmark: BookBookmarkIcon,
  BookOpen: BookOpenIcon,
  Books: BooksIcon,
  Brain: BrainIcon,
  Broom: BroomIcon,
  Bullseye: TargetIcon,
  Calculator: CalculatorIcon,
  Calendar: CalendarIcon,
  Camera: CameraIcon,
  Certificate: CertificateIcon,
  Chair: ChairIcon,
  ChalkboardTeacher: ChalkboardTeacherIcon,
  ChartLine: ChartLineIcon,
  Chat: ChatIcon,
  ChatCircle: ChatCircleIcon,
  ChatCircleSlash: ChatCircleSlashIcon,
  ChatCircleText: ChatCircleTextIcon,
  ChatSlash: ChatSlashIcon,
  ChatText: ChatTextIcon,
  Chats: ChatsIcon,
  ChatsCircle: ChatsCircleIcon,
  Check: CheckIcon,
  Checks: ChecksIcon,
  ChefHat: ChefHatIcon,
  CirclesFour: CirclesFourIcon,
  Clipboard: ClipboardIcon,
  ClipboardText: ClipboardTextIcon,
  Clock: ClockIcon,
  ClockCountdown: ClockCountdownIcon,
  Coffee: CoffeeIcon,
  Confetti: ConfettiIcon,
  Detective: DetectiveIcon,
  DeviceMobile: DeviceMobileIcon,
  Ear: EarIcon,
  Envelope: EnvelopeIcon,
  Exam: ExamIcon,
  Eyes: EyesIcon,
  FileText: FileTextIcon,
  Flag: FlagIcon,
  ForkKnife: ForkKnifeIcon,
  GameController: GameControllerIcon,
  Gear: GearIcon,
  Globe: GlobeIcon,
  GlobeHemisphereWest: GlobeHemisphereWestIcon,
  GraduationCap: GraduationCapIcon,
  Guitar: GuitarIcon,
  HandDeposit: HandDepositIcon,
  HandWaving: HandWavingIcon,
  Handshake: HandshakeIcon,
  Headphones: HeadphonesIcon,
  Heart: HeartIcon,
  Highlighter: HighlighterIcon,
  Hourglass: HourglassIcon,
  House: HouseIcon,
  Image: ImageIcon,
  Info: InfoIcon,
  Laptop: LaptopIcon,
  LegoSmiley: LegoSmileyIcon,
  Lightbulb: LightbulbIcon,
  Link: LinkIcon,
  ListChecks: ListChecksIcon,
  MagnifyingGlass: MagnifyingGlassIcon,
  MapTrifold: MapTrifoldIcon,
  Megaphone: MegaphoneIcon,
  Microphone: MicrophoneIcon,
  Monitor: MonitorIcon,
  Moon: MoonIcon,
  MusicNote: MusicNoteIcon,
  MusicNotes: MusicNotesIcon,
  NotePencil: NotePencilIcon,
  Notebook: NotebookIcon,
  OpenAiLogo: OpenAiLogoIcon,
  Oven: OvenIcon,
  PaintBrush: PaintBrushIcon,
  Palette: PaletteIcon,
  Pause: PauseIcon,
  Pen: PenIcon,
  PenNibStraight: PenNibStraightIcon,
  PencilSimple: PencilSimpleIcon,
  Phone: PhoneIcon,
  PianoKeys: PianoKeysIcon,
  PintGlass: PintGlassIcon,
  Play: PlayIcon,
  Presentation: PresentationIcon,
  ProjectorScreenChart: ProjectorScreenChartIcon,
  PuzzlePiece: PuzzlePieceIcon,
  Question: QuestionIcon,
  Quotes: QuotesIcon,
  Ruler: RulerIcon,
  Scissors: ScissorsIcon,
  Screwdriver: ScrewdriverIcon,
  SealQuestion: SealQuestionIcon,
  Smiley: SmileyIcon,
  SmileyAngry: SmileyAngryIcon,
  SmileyMeh: SmileyMehIcon,
  SmileySad: SmileySadIcon,
  SmileyXEyes: SmileyXEyesIcon,
  SneakerMove: SneakerMoveIcon,
  SpeakerSlash: SpeakerSlashIcon,
  SpeakerX: SpeakerXIcon,
  SprayBottle: SprayBottleIcon,
  StackOverflowLogo: StackOverflowLogoIcon,
  Star: StarIcon,
  Student: StudentIcon,
  Sun: SunIcon,
  Target: TargetIcon,
  TestTube: TestTubeIcon,
  ThumbsDown: ThumbsDownIcon,
  ThumbsUp: ThumbsUpIcon,
  Timer: TimerIcon,
  Toilet: ToiletIcon,
  TrainSimple: TrainSimpleIcon,
  UserSound: UserSoundIcon,
  Users: UsersIcon,
  UsersFour: UsersFourIcon,
  UsersThree: UsersThreeIcon,
  Video: VideoIcon,
  VideoCamera: VideoCameraIcon,
  Warning: WarningIcon,
  WifiHigh: WifiHighIcon,
  WifiSlash: WifiSlashIcon,
  Wrench: WrenchIcon,
  X: XIcon,
  YoutubeLogo: YoutubeLogoIcon,
};
const getPhosphorIconComponent = (
  iconKey: string
) => {
  const lucideIcon = ICON_MAP[iconKey] || VolumeX;
  const name = phosphorIconNameMap[iconKey];
  return (name ? PHOSPHOR_ICON_MAP[name] : null) || lucideIcon;
};

type ErrorBoundaryState = {
  errorMessage: string | null;
};

class AppErrorBoundary extends Component<{ children: ReactNode }, ErrorBoundaryState> {
  state: ErrorBoundaryState = { errorMessage: null };

  static getDerivedStateFromError(error: unknown): ErrorBoundaryState {
    const message = error instanceof Error ? error.message : String(error);
    return { errorMessage: message };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error("AppErrorBoundary", error, errorInfo);
  }

  render() {
    if (!this.state.errorMessage) return this.props.children;
    return (
      <div className="min-h-screen bg-slate-100 p-6 flex items-center justify-center">
        <div className="max-w-2xl w-full bg-white border border-red-200 rounded-xl p-5 shadow">
          <div className="text-sm font-semibold text-red-700">Er is een fout opgetreden.</div>
          <div className="mt-2 text-xs text-slate-600 break-words">{this.state.errorMessage}</div>
          <div className="mt-3 text-xs text-slate-500">
            Vernieuw de pagina. Als dit blijft gebeuren, deel deze melding zodat ik het direct kan fixen.
          </div>
        </div>
      </div>
    );
  }
}

export default function PictogramKeuzeDocentApp() {
  return (
    <AppErrorBoundary>
      <PictogramKeuzeDocentAppInner />
    </AppErrorBoundary>
  );
}

function PictogramKeuzeDocentAppInner() {
  const [initialPictoSetsState] = useState(() => readStoredPictoSetsState());
  const [pictoSets, setPictoSets] = useState<PictoSet[]>(initialPictoSetsState.pictoSets);
  const [activePictoSetIndex, setActivePictoSetIndex] = useState(initialPictoSetsState.activePictoSetIndex);
  const initialActivePictoSet =
    initialPictoSetsState.pictoSets[initialPictoSetsState.activePictoSetIndex] ??
    initialPictoSetsState.pictoSets[0];

  const [appBg, setAppBg] = useState<string>(() => {
    const saved = localStorage.getItem("appBg");
    return saved && backgroundPalette.includes(saved) ? saved : defaultAppBg;
  });
  const [pictograms, setPictograms] = useState<any[]>(initialActivePictoSet.pictograms);
  const [currentIndex, setCurrentIndex] = useState(initialActivePictoSet.currentIndex);
  const [fullscreen, setFullscreen] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [showTopLeftSettings, setShowTopLeftSettings] = useState(false);
  const [showLessonManagementDisableConfirm, setShowLessonManagementDisableConfirm] = useState(false);
  const [showEditor, setShowEditor] = useState(false);
  const [showInfo, setShowInfo] = useState(false);
  const [showQuickMenu, setShowQuickMenu] = useState(false);
  const [showResetConfirm, setShowResetConfirm] = useState(false);
  const [editorPage, setEditorPage] = useState(0);
  const [isDisplayEditingDetails, setIsDisplayEditingDetails] = useState(false);
  const [isDisplayEditingSpoorboekje, setIsDisplayEditingSpoorboekje] = useState(false);
  const [isDisplayEditingLessonGoal, setIsDisplayEditingLessonGoal] = useState(false);
  const [showLessonGoalEditorContent, setShowLessonGoalEditorContent] = useState(false);
  const [showDetailsEditorContent, setShowDetailsEditorContent] = useState(false);
  const [showSpoorboekjeEditorContent, setShowSpoorboekjeEditorContent] = useState(false);
  const [editingLessonTabIndex, setEditingLessonTabIndex] = useState<number | null>(null);
  const [editingLessonTabName, setEditingLessonTabName] = useState("");
  const [editingLessonFolderIndex, setEditingLessonFolderIndex] = useState<number | null>(null);
  const [editingLessonFolderName, setEditingLessonFolderName] = useState("");
  const [editingLessonSectionTitleKey, setEditingLessonSectionTitleKey] = useState<"lessonGoal" | "details" | "spoorboekje" | null>(null);
  const [editingLessonSectionTitleValue, setEditingLessonSectionTitleValue] = useState("");
  const [editingExtraInstructionTitleId, setEditingExtraInstructionTitleId] = useState<string | null>(null);
  const [editingExtraInstructionTitleValue, setEditingExtraInstructionTitleValue] = useState("");
  const [displayEditingExtraInstructionId, setDisplayEditingExtraInstructionId] = useState<string | null>(null);
  const [showLessonDetailsSourceEditor, setShowLessonDetailsSourceEditor] = useState(false);
  const [showExtraInstructionSourceEditors, setShowExtraInstructionSourceEditors] = useState<Record<string, boolean>>({});
  const [lessonDetailsImageDimensions, setLessonDetailsImageDimensions] = useState<{ width: number; height: number } | null>(null);
  const [extraInstructionImageDimensions, setExtraInstructionImageDimensions] = useState<Record<string, { width: number; height: number }>>({});
  const [showAddSectionPopover, setShowAddSectionPopover] = useState(false);
  const [lessonMenuWidth, setLessonMenuWidth] = useState(420);
  const [lastLessonUndo, setLastLessonUndo] = useState<LessonUndoSnapshot | null>(null);

  const [initialLessonMenuState] = useState(() => readStoredLessonMenuState());
  const [lessonFolders, setLessonFolders] = useState<LessonFolder[]>(initialLessonMenuState.lessonFolders);
  const [activeLessonFolderIndex, setActiveLessonFolderIndex] = useState(initialLessonMenuState.activeLessonFolderIndex);
  const initialActiveLessonFolder =
    initialLessonMenuState.lessonFolders[initialLessonMenuState.activeLessonFolderIndex] ??
    initialLessonMenuState.lessonFolders[0];
  const [lessonTabs, setLessonTabs] = useState<LessonTab[]>(initialActiveLessonFolder.lessonTabs);
  const [activeLessonTabIndex, setActiveLessonTabIndex] = useState(initialActiveLessonFolder.activeLessonTabIndex);
  const initialActiveLessonTab =
    initialActiveLessonFolder.lessonTabs[initialActiveLessonFolder.activeLessonTabIndex] ??
    initialActiveLessonFolder.lessonTabs[0];

  const [details, setDetails] = useState(initialActiveLessonTab.details);
  const [extraInstructionBlocks, setExtraInstructionBlocks] = useState<ExtraInstructionBlock[]>(
    initialActiveLessonTab.extraInstructionBlocks ?? []
  );
  const [spoorboekje, setSpoorboekje] = useState(initialActiveLessonTab.spoorboekje);
  const [showSpoorboekje, setShowSpoorboekje] = useState(initialActiveLessonTab.showSpoorboekje);
  const [displayShowSpoorboekje, setDisplayShowSpoorboekje] = useState(initialActiveLessonTab.showSpoorboekje);
  const [displaySpoorboekjeExiting, setDisplaySpoorboekjeExiting] = useState(false);
  const [spoorState, setSpoorState] = useState<Record<number, number>>(initialActiveLessonTab.spoorState);
  const [lessonGoal, setLessonGoal] = useState(initialActiveLessonTab.lessonGoal);
  const [lessonGoalTitle, setLessonGoalTitle] = useState(initialActiveLessonTab.lessonGoalTitle);
  const [detailsTitle, setDetailsTitle] = useState(initialActiveLessonTab.detailsTitle);
  const [spoorboekjeTitle, setSpoorboekjeTitle] = useState(initialActiveLessonTab.spoorboekjeTitle);
  const [lessonGoalEnabled, setLessonGoalEnabled] = useState(
    typeof initialActiveLessonTab.lessonGoalEnabled === "boolean"
      ? initialActiveLessonTab.lessonGoalEnabled
      : initialActiveLessonTab.lessonGoal.trim() !== ""
  );
  const [detailsEnabled, setDetailsEnabled] = useState(
    typeof initialActiveLessonTab.detailsEnabled === "boolean"
      ? initialActiveLessonTab.detailsEnabled
      : [initialActiveLessonTab.details || "", ...((initialActiveLessonTab.extraInstructionBlocks || []).map((block) => block.text))]
          .join("\n")
          .trim() !== ""
  );
  const [spoorboekjeEnabled, setSpoorboekjeEnabled] = useState(
    typeof initialActiveLessonTab.spoorboekjeEnabled === "boolean"
      ? initialActiveLessonTab.spoorboekjeEnabled
      : initialActiveLessonTab.spoorboekje.trim() !== ""
  );
  const [showLessonGoal, setShowLessonGoal] = useState(initialActiveLessonTab.showLessonGoal);
  const [showDetails, setShowDetails] = useState(initialActiveLessonTab.showDetails);
  const [displayShowLessonGoal, setDisplayShowLessonGoal] = useState(initialActiveLessonTab.showLessonGoal);
  const [displayLessonGoalExiting, setDisplayLessonGoalExiting] = useState(false);
  const [displayShowDetails, setDisplayShowDetails] = useState(initialActiveLessonTab.showDetails);
  const [displayDetailsExiting, setDisplayDetailsExiting] = useState(false);
  const [displayShowLessonTabTitle, setDisplayShowLessonTabTitle] = useState(false);
  const [displayLessonTabTitleExiting, setDisplayLessonTabTitleExiting] = useState(false);
  const [displayShowBottomLessonButtons, setDisplayShowBottomLessonButtons] = useState(false);
  const [displayBottomLessonButtonsExiting, setDisplayBottomLessonButtonsExiting] = useState(false);
  const [displayExtraInstructionRenderIds, setDisplayExtraInstructionRenderIds] = useState<string[]>([]);
  const [displayExtraInstructionExitingIds, setDisplayExtraInstructionExitingIds] = useState<Record<string, boolean>>({});
  const [displayImageZoomSrc, setDisplayImageZoomSrc] = useState<string | null>(null);
  const [displaySectionPositions, setDisplaySectionPositions] = useState(initialActiveLessonTab.displaySectionPositions);
  const [displayDetailsPanelWidthOverrideRem, setDisplayDetailsPanelWidthOverrideRem] = useState<number | null>(
    initialActiveLessonTab.detailsPanelWidthOverrideRem ?? null
  );
  const [displayDetailsPanelHeightOverrideRem, setDisplayDetailsPanelHeightOverrideRem] = useState<number | null>(
    initialActiveLessonTab.detailsPanelHeightOverrideRem ?? null
  );
  const [displaySpoorPanelWidthOverrideRem, setDisplaySpoorPanelWidthOverrideRem] = useState<number | null>(
    initialActiveLessonTab.spoorboekjePanelWidthOverrideRem ?? null
  );
  const [displaySpoorPanelHeightOverrideRem, setDisplaySpoorPanelHeightOverrideRem] = useState<number | null>(
    initialActiveLessonTab.spoorboekjePanelHeightOverrideRem ?? null
  );
  const showLessonMenuButtons = true;
  const [showPlaceholders, setShowPlaceholders] = useState<boolean>(() => {
    const saved = localStorage.getItem("showPlaceholders");
    return saved !== "false";
  });
  const [showLessonManagementEnabled, setShowLessonManagementEnabled] = useState<boolean>(() => {
    const saved = localStorage.getItem("showLessonManagementEnabled");
    return saved !== "false";
  });
  const [rememberDisplayPositionsPerLesson, setRememberDisplayPositionsPerLesson] = useState<boolean>(() => {
    const saved = localStorage.getItem("rememberDisplayPositionsPerLesson");
    return saved !== "false";
  });
  const [showLessonManagementIcons, setShowLessonManagementIcons] = useState<boolean>(() => {
    const saved = localStorage.getItem("showLessonManagementIcons");
    return saved !== "false";
  });
  const [showLessonTabSectionIcons, setShowLessonTabSectionIcons] = useState<boolean>(() => {
    const saved = localStorage.getItem("showLessonTabSectionIcons");
    return saved !== "false";
  });
  const [showTimerLast30Red, setShowTimerLast30Red] = useState<boolean>(() => {
    const saved = localStorage.getItem("showTimerLast30Red");
    return saved !== "false";
  });
  const [showChoicePictoSetSwitcher, setShowChoicePictoSetSwitcher] = useState<boolean>(() => {
    const saved = localStorage.getItem("showChoicePictoSetSwitcher");
    return saved !== "false";
  });
  const [showChoiceLessonSwitcher, setShowChoiceLessonSwitcher] = useState<boolean>(() => {
    const saved = localStorage.getItem("showChoiceLessonSwitcher");
    return saved !== "false";
  });
  const [showChoiceLessonFolderSwitcher, setShowChoiceLessonFolderSwitcher] = useState<boolean>(() => {
    const saved = localStorage.getItem("showChoiceLessonFolderSwitcher");
    return saved !== "false";
  });
  const [showChoiceLogo, setShowChoiceLogo] = useState<boolean>(() => {
    const saved = localStorage.getItem("showChoiceLogo");
    return saved !== "false";
  });

  const safeLocalStorageSetItem = (key: string, value: string) => {
    try {
      localStorage.setItem(key, value);
      return true;
    } catch (error) {
      console.warn(`localStorage write failed for ${key}`, error);
      return false;
    }
  };
  const [showLessonFoldersPanel, setShowLessonFoldersPanel] = useState<boolean>(() => {
    const saved = localStorage.getItem("showLessonFolders");
    return saved !== "false";
  });
  const [displayScaleStep, setDisplayScaleStep] = useState<number>(() => {
    const saved = Number(localStorage.getItem("displayScaleStep"));
    return displayScaleSteps.includes(saved) ? saved : 0;
  });
  const [timerMinutes, setTimerMinutes] = useState(defaultTimerMinutes);
  const [secondsLeft, setSecondsLeft] = useState<number | null>(null);
  const [isRunning, setIsRunning] = useState(false);
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [copiedPictoForSetPaste, setCopiedPictoForSetPaste] = useState<any | null>(null);
  const [copiedLessonForFolderPaste, setCopiedLessonForFolderPaste] = useState<{
    sourceFolderId: string;
    sourceLessonId: string;
    lesson: LessonTab;
  } | null>(null);
  const [showEditorDeleteButtons, setShowEditorDeleteButtons] = useState(false);
  const [showLessonDeleteButtons, setShowLessonDeleteButtons] = useState<boolean>(() => {
    const saved = localStorage.getItem("showLessonDeleteButtons");
    return saved === "true";
  });
  const [showEditorPictoSetsPanel, setShowEditorPictoSetsPanel] = useState<boolean>(() => {
    const saved = localStorage.getItem("showEditorPictoSetsPanel");
    return saved !== "false";
  });
  const [editingEditorPictoSetNameIndex, setEditingEditorPictoSetNameIndex] = useState<number | null>(null);
  const [editingEditorPictoSetNameValue, setEditingEditorPictoSetNameValue] = useState("");
  const [editingEditorPictogramNameIndex, setEditingEditorPictogramNameIndex] = useState<number | null>(null);
  const [importExportMessage, setImportExportMessage] = useState<string | null>(null);
  const [showImportSummaryModal, setShowImportSummaryModal] = useState(false);
  const [lastImportSummaryLines, setLastImportSummaryLines] = useState<string[]>([]);
  const [importSummaryStatus, setImportSummaryStatus] = useState<"success" | "error">("success");
  const [importSummaryActiveHighlightIndex, setImportSummaryActiveHighlightIndex] = useState<number | null>(null);
  const [pendingImportSettings, setPendingImportSettings] = useState<any | null>(null);
  const [pendingImportFileName, setPendingImportFileName] = useState("");
  const [showImportSelectionModal, setShowImportSelectionModal] = useState(false);
  const [importSelection, setImportSelection] = useState<ImportSelectionState>({
    includePictoSets: true,
    includeSelectedPictoSetIds: [],
    includeLessons: true,
    includeSelectedLessonFolderIds: [],
    includeSelectedLessonTabIds: [],
    includeSettings: true,
  });
  const [fullscreenPictoSetNotice, setFullscreenPictoSetNotice] = useState<string | null>(null);
  const [showFullscreenPictoSetNotice, setShowFullscreenPictoSetNotice] = useState(false);
  const [fullscreenNoticeType, setFullscreenNoticeType] = useState<"pictoSet" | "lesson" | "lessonFolder" | null>(null);
  const [isEditorPictogramListDragging, setIsEditorPictogramListDragging] = useState(false);
  const [isIconPickerDragging, setIsIconPickerDragging] = useState(false);

  const timerRef = useRef<number | null>(null);
  const copyFeedbackTimeoutRef = useRef<number | null>(null);
  const importExportTimeoutRef = useRef<number | null>(null);
  const fullscreenPictoSetFadeTimeoutRef = useRef<number | null>(null);
  const fullscreenPictoSetClearTimeoutRef = useRef<number | null>(null);
  const importInputRef = useRef<HTMLInputElement | null>(null);
  const detailsRef = useRef<HTMLTextAreaElement | null>(null);
  const spoorRef = useRef<HTMLTextAreaElement | null>(null);
  const lessonExtraInstructionRefs = useRef<Record<string, HTMLTextAreaElement | null>>({});
  const displayDetailsEditRef = useRef<HTMLTextAreaElement | null>(null);
  const displaySpoorEditRef = useRef<HTMLTextAreaElement | null>(null);
  const displayLessonGoalEditRef = useRef<HTMLInputElement | null>(null);
  const lessonSectionTitleClickTimeoutRef = useRef<number | null>(null);
  const extraInstructionTitleClickTimeoutRef = useRef<Record<string, number>>({});
  const displayDetailsEditPrevWidthRef = useRef<number | null>(null);
  const displaySpoorEditPrevWidthRef = useRef<number | null>(null);
  const displayExtraInstructionEditPrevWidthRef = useRef<Record<string, number>>({});
  const displayTimerPanelRef = useRef<HTMLDivElement | null>(null);
  const activeDisplayRootRef = useRef<HTMLDivElement | null>(null);
  const displayLessonGoalPanelRef = useRef<HTMLDivElement | null>(null);
  const displayDetailsPanelRef = useRef<HTMLDivElement | null>(null);
  const displaySpoorboekjePanelRef = useRef<HTMLDivElement | null>(null);
  const displayTopLeftTitleRef = useRef<HTMLDivElement | null>(null);
  const displayPictoLabelRef = useRef<HTMLDivElement | null>(null);
  const displayExtraInstructionPanelRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const displayExtraInstructionEditRefs = useRef<Record<string, HTMLTextAreaElement | null>>({});
  const displayExtraInstructionExitTimeoutsRef = useRef<Record<string, number>>({});
  const previousVisibleDisplayElementIdsRef = useRef<string[]>([]);
  const displayBoundsRecoveryDoneRef = useRef(false);
  const addSectionPopoverRef = useRef<HTMLDivElement | null>(null);
  const displayDragStateRef = useRef<{
    section: DisplaySectionKey;
    startPointerX: number;
    startPointerY: number;
    originX: number;
    originY: number;
    scale: number;
    startRect: DOMRect;
    containerRect: DOMRect;
    activated: boolean;
  } | null>(null);
  const displayExtraDragStateRef = useRef<{
    id: string;
    startPointerX: number;
    startPointerY: number;
    originX: number;
    originY: number;
    scale: number;
    startRect: DOMRect;
    containerRect: DOMRect;
    activated: boolean;
  } | null>(null);
  const lessonTabsScrollerRef = useRef<HTMLDivElement | null>(null);
  const lessonTabsTrackRef = useRef<HTMLDivElement | null>(null);
  const editorPictogramListScrollerRef = useRef<HTMLDivElement | null>(null);
  const editorPictogramListDragCleanupRef = useRef<(() => void) | null>(null);
  const editorPictogramListSuppressClickRef = useRef(false);
  const iconPickerDragCleanupRef = useRef<(() => void) | null>(null);
  const iconPickerSuppressClickRef = useRef(false);
  const pausePictoSetSyncRef = useRef(false);
  const previousActivePictoSetIndexRef = useRef(activePictoSetIndex);
  const previousActiveLessonTabIndexRef = useRef(activeLessonTabIndex);
  const previousActiveLessonFolderIndexRef = useRef(activeLessonFolderIndex);
  const previousFullscreenRef = useRef(fullscreen);
  const selected = pictograms[currentIndex];
  const pendingImportPictoSetsPreview = useMemo<Array<{ id: string; name: string; count: number }>>(() => {
    if (!pendingImportSettings) return [];
    if (Array.isArray(pendingImportSettings.pictoSets) && pendingImportSettings.pictoSets.length > 0) {
      return pendingImportSettings.pictoSets.map((set: any, idx: number) => ({
        id: typeof set?.id === "string" && set.id ? set.id : `import_set_${idx}`,
        name: typeof set?.name === "string" && set.name.trim() ? set.name : `PictoSet ${idx + 1}`,
        count: Array.isArray(set?.pictograms) ? set.pictograms.length : 0,
      }));
    }
    if (Array.isArray(pendingImportSettings.pictograms)) {
      return [
        {
          id: "import_legacy_pictograms",
          name: "PictoSet 1",
          count: pendingImportSettings.pictograms.length,
        },
      ];
    }
    return [];
  }, [pendingImportSettings]);
  const pendingImportLessonFoldersPreview = useMemo<
    Array<{
      id: string;
      name: string;
      lessons: Array<{ id: string; name: string }>;
    }>
  >(() => {
    if (!pendingImportSettings) return [];

    if (Array.isArray(pendingImportSettings.lessonFolders) && pendingImportSettings.lessonFolders.length > 0) {
      return pendingImportSettings.lessonFolders.map((folder: any, folderIdx: number) => {
        const folderId =
          typeof folder?.id === "string" && folder.id ? folder.id : `import_folder_${folderIdx}`;
        const rawTabs = Array.isArray(folder?.lessonTabs) ? folder.lessonTabs : [];
        return {
          id: folderId,
          name: typeof folder?.name === "string" && folder.name.trim() ? folder.name : `Map ${folderIdx + 1}`,
          lessons: rawTabs.map((tab: any, tabIdx: number) => ({
            id:
              typeof tab?.id === "string" && tab.id
                ? `${folderId}::${tab.id}`
                : `${folderId}::import_lesson_${tabIdx}`,
            name: typeof tab?.name === "string" && tab.name.trim() ? tab.name : `Les ${tabIdx + 1}`,
          })),
        };
      });
    }

    if (Array.isArray(pendingImportSettings.lessonTabs) && pendingImportSettings.lessonTabs.length > 0) {
      return [
        {
          id: "import_folder_legacy_0",
          name: "Map 1",
          lessons: pendingImportSettings.lessonTabs.map((tab: any, tabIdx: number) => ({
            id:
              typeof tab?.id === "string" && tab.id
                ? `import_folder_legacy_0::${tab.id}`
                : `import_folder_legacy_0::import_lesson_${tabIdx}`,
            name: typeof tab?.name === "string" && tab.name.trim() ? tab.name : `Les ${tabIdx + 1}`,
          })),
        },
      ];
    }

    return [
      {
        id: "import_folder_legacy_0",
        name: "Map 1",
        lessons: [{ id: "import_folder_legacy_0::lesson_legacy", name: "Les 1" }],
      },
    ];
  }, [pendingImportSettings]);
  const hasSelectedPictoSetsForImport =
    !importSelection.includePictoSets ||
    pendingImportPictoSetsPreview.length <= 1 ||
    importSelection.includeSelectedPictoSetIds.length > 0;
  const hasSelectedLessonsForImport =
    !importSelection.includeLessons ||
    pendingImportLessonFoldersPreview.some((folder) =>
      importSelection.includeSelectedLessonFolderIds.includes(folder.id) &&
      folder.lessons.some((lesson) => importSelection.includeSelectedLessonTabIds.includes(lesson.id))
    );
  const missingImportSelections = [
    importSelection.includePictoSets && !hasSelectedPictoSetsForImport ? "PictoSets" : null,
    importSelection.includeLessons && !hasSelectedLessonsForImport ? "Lesbeheer" : null,
  ].filter((item): item is string => Boolean(item));
  const effectiveIncludePictoSets = importSelection.includePictoSets && hasSelectedPictoSetsForImport;
  const effectiveIncludeLessons = importSelection.includeLessons && hasSelectedLessonsForImport;
  const canConfirmImportSelection =
    effectiveIncludePictoSets ||
    effectiveIncludeLessons ||
    importSelection.includeSettings;
  const SpoorboekjeUiIcon = getPhosphorIconComponent("ListChecks");
  const LesinhoudUiIcon = getPhosphorIconComponent("ProjectorScreenChart");
  const YouTubeUiIcon = getPhosphorIconComponent("YoutubeLogo");
  const ImageUiIcon = getPhosphorIconComponent("Image");
  const LinkUiIcon = getPhosphorIconComponent("Link");
  const LesdoelUiIcon = getPhosphorIconComponent("Quotes");
  const PictosetBeheerMenuIcon = getPhosphorIconComponent("StackOverflowLogo");
  const showLessonGoalCard = lessonGoalEnabled;
  const showDetailsCard = detailsEnabled;
  const showSpoorboekjeCard = spoorboekjeEnabled;
  const lessonSectionVisibilityStates: boolean[] = [];
  if (showLessonGoalCard) lessonSectionVisibilityStates.push(showLessonGoal);
  if (showDetailsCard) lessonSectionVisibilityStates.push(showDetails);
  if (showSpoorboekjeCard) lessonSectionVisibilityStates.push(showSpoorboekje);
  extraInstructionBlocks.forEach((block) => {
    lessonSectionVisibilityStates.push(block.show);
  });
  const allLessonSectionsVisible =
    lessonSectionVisibilityStates.length === 0 || lessonSectionVisibilityStates.every(Boolean);
  // Houd actuele velden synchroon met de actieve lestab.
  useEffect(() => {
    setLessonTabs((prev) =>
      {
        const nextTabs = prev.map((tab, idx) =>
        idx === activeLessonTabIndex
          ? {
              ...tab,
              lessonGoalTitle,
              detailsTitle,
              spoorboekjeTitle,
              lessonGoalEnabled,
              detailsEnabled,
              spoorboekjeEnabled,
              lessonGoal,
              showLessonGoal,
              details,
              extraInstructionBlocks,
              showDetails,
              spoorboekje,
              showSpoorboekje,
              lessonGoalExpanded: showLessonGoalEditorContent,
              detailsExpanded: showDetailsEditorContent,
              spoorboekjeExpanded: showSpoorboekjeEditorContent,
              detailsPanelWidthOverrideRem: displayDetailsPanelWidthOverrideRem,
              detailsPanelHeightOverrideRem: displayDetailsPanelHeightOverrideRem,
              spoorboekjePanelWidthOverrideRem: displaySpoorPanelWidthOverrideRem,
              spoorboekjePanelHeightOverrideRem: displaySpoorPanelHeightOverrideRem,
              spoorState,
              displaySectionPositions,
            }
          : tab
        );
        // Sla direct op bij veldwijzigingen zodat herladen zonder tabwissel ook bewaart.
        safeLocalStorageSetItem(
          "lessonMenuState",
          JSON.stringify({
            lessonFolders: lessonFolders.map((folder, idx) =>
              idx === activeLessonFolderIndex
                ? {
                    ...folder,
                    lessonTabs: nextTabs,
                    activeLessonTabIndex,
                  }
                : folder
            ),
            activeLessonFolderIndex,
          })
        );
        return nextTabs;
      }
    );
  }, [
    lessonGoal,
    lessonGoalTitle,
    lessonGoalEnabled,
    showLessonGoal,
    details,
    extraInstructionBlocks,
    detailsTitle,
    detailsEnabled,
    showDetails,
    spoorboekje,
    spoorboekjeTitle,
    spoorboekjeEnabled,
    showSpoorboekje,
    showLessonGoalEditorContent,
    showDetailsEditorContent,
    showSpoorboekjeEditorContent,
    displayDetailsPanelWidthOverrideRem,
    displayDetailsPanelHeightOverrideRem,
    displaySpoorPanelWidthOverrideRem,
    displaySpoorPanelHeightOverrideRem,
    spoorState,
    displaySectionPositions,
  ]);

  useEffect(() => {
    if (!showDetailsEditorContent || !detailsRef.current) return;
    const el = detailsRef.current;
    el.style.height = "auto";
    el.style.height = el.scrollHeight + "px";
  }, [showDetailsEditorContent, details]);

  useEffect(() => {
    if (!showSpoorboekjeEditorContent || !spoorRef.current) return;
    const el = spoorRef.current;
    el.style.height = "auto";
    el.style.height = el.scrollHeight + "px";
  }, [showSpoorboekjeEditorContent, spoorboekje]);

  useEffect(() => {
    extraInstructionBlocks.forEach((block) => {
      if (!block.expanded) return;
      const el = lessonExtraInstructionRefs.current[block.id];
      if (!el) return;
      el.style.height = "auto";
      el.style.height = el.scrollHeight + "px";
    });
  }, [extraInstructionBlocks]);

  useEffect(() => {
    if (getInstructionContentType(details) !== "image") {
      if (showLessonDetailsSourceEditor) setShowLessonDetailsSourceEditor(false);
      if (lessonDetailsImageDimensions !== null) setLessonDetailsImageDimensions(null);
    }
  }, [details, showLessonDetailsSourceEditor, lessonDetailsImageDimensions]);

  useEffect(() => {
    setShowExtraInstructionSourceEditors((prev) => {
      const validIds = new Set(extraInstructionBlocks.map((block) => block.id));
      const next: Record<string, boolean> = {};
      let changed = false;
      Object.entries(prev).forEach(([id, value]) => {
        if (validIds.has(id)) next[id] = value;
        else changed = true;
      });
      return changed ? next : prev;
    });
    setExtraInstructionImageDimensions((prev) => {
      const validIds = new Set(extraInstructionBlocks.map((block) => block.id));
      const next: Record<string, { width: number; height: number }> = {};
      let changed = false;
      Object.entries(prev).forEach(([id, value]) => {
        if (validIds.has(id)) next[id] = value;
        else changed = true;
      });
      return changed ? next : prev;
    });
  }, [extraInstructionBlocks]);

  // Bewust alleen wisselen bij index/instelling; extra updates op lessonTabs zelf geven onrustige herpositionering.
  useEffect(() => {
    if (!showSettings || fullscreen || isDisplayEditingDetails || isDisplayEditingSpoorboekje) return;

    if (details.trim() === "") {
      setDisplayDetailsPanelWidthOverrideRem(null);
      setDisplayDetailsPanelHeightOverrideRem(null);
    } else {
      const detailsType = getInstructionContentType(details);
      if (detailsType !== "youtube" && detailsType !== "image") {
        const detailsSize = getAutoSizedTextPanelRem(details, 14, 34, 3, 20);
        setDisplayDetailsPanelWidthOverrideRem(detailsSize.widthRem);
        setDisplayDetailsPanelHeightOverrideRem(detailsSize.heightRem);
      }
    }

    if (spoorboekje.trim() === "") {
      setDisplaySpoorPanelWidthOverrideRem(null);
      setDisplaySpoorPanelHeightOverrideRem(null);
    } else {
      const spoorSize = getAutoSizedTextPanelRem(spoorboekje, 14, 28, 3, 22);
      setDisplaySpoorPanelWidthOverrideRem(spoorSize.widthRem);
      setDisplaySpoorPanelHeightOverrideRem(spoorSize.heightRem);
    }

    setExtraInstructionBlocks((prev) => {
      let changed = false;
      const next = prev.map((block) => {
        if (block.text.trim() === "") {
          if (block.panelWidthOverrideRem === null && block.panelHeightOverrideRem === null) return block;
          changed = true;
          return { ...block, panelWidthOverrideRem: null, panelHeightOverrideRem: null };
        }
        const blockType = getInstructionContentType(block.text);
        if (blockType === "youtube" || blockType === "image") return block;
        const size = getAutoSizedTextPanelRem(block.text, 14, 34, 3, 20);
        if (block.panelWidthOverrideRem === size.widthRem && block.panelHeightOverrideRem === size.heightRem) return block;
        changed = true;
        return {
          ...block,
          panelWidthOverrideRem: size.widthRem,
          panelHeightOverrideRem: size.heightRem,
        };
      });
      return changed ? next : prev;
    });
  }, [
    showSettings,
    fullscreen,
    isDisplayEditingDetails,
    isDisplayEditingSpoorboekje,
    details,
    spoorboekje,
    extraInstructionBlocks,
  ]);

  // Automatische titelherkenning voor Lesinhoud op basis van inhoudstype.
  useEffect(() => {
    if (!isAutoLesinhoudTitle(detailsTitle)) return;
    const type = getInstructionContentType(details);
    if (type === "youtube") {
      setDetailsTitle("filmpje");
      return;
    }
    if (type === "image") {
      setDetailsTitle("afbeelding");
      return;
    }
    if (type === "website") {
      setDetailsTitle("website");
    }
  }, [details, detailsTitle]);

  useEffect(() => {
    setExtraInstructionBlocks((prev) => {
      let changed = false;
      const next = prev.map((block) => {
        if (!isAutoLesinhoudTitle(block.title)) return block;
        const type = getInstructionContentType(block.text);
        if (type === "text") return block;
        changed = true;
        return {
          ...block,
          title: type === "youtube" ? "filmpje" : type === "image" ? "afbeelding" : "website",
        };
      });
      return changed ? next : prev;
    });
  }, [extraInstructionBlocks]);

  // Afvinkstatus wordt gereset via het wis-knopje of wanneer het spoorboekje volledig leeg is
  useEffect(() => {
    setShowLessonGoalEditorContent(
      typeof initialActiveLessonTab.lessonGoalExpanded === "boolean"
        ? initialActiveLessonTab.lessonGoalExpanded
        : initialActiveLessonTab.lessonGoal.trim() !== ""
    );
    setShowDetailsEditorContent(
      typeof initialActiveLessonTab.detailsExpanded === "boolean"
        ? initialActiveLessonTab.detailsExpanded
        : [
            initialActiveLessonTab.details || "",
            ...((initialActiveLessonTab.extraInstructionBlocks || []).map((block) => block.text)),
          ]
            .join("\n")
            .trim() !== ""
    );
    setShowSpoorboekjeEditorContent(
      typeof initialActiveLessonTab.spoorboekjeExpanded === "boolean"
        ? initialActiveLessonTab.spoorboekjeExpanded
        : initialActiveLessonTab.spoorboekje.trim() !== ""
    );
  }, [initialActiveLessonTab]);

  useEffect(() => {
    if (spoorboekje.trim() === "") {
      setSpoorState({});
    }
  }, [spoorboekje]);

  useEffect(() => {
    safeLocalStorageSetItem("pictograms", JSON.stringify(pictograms));
  }, [pictograms]);

  useEffect(() => {
    const pictoSetIndexChanged = previousActivePictoSetIndexRef.current !== activePictoSetIndex;
    const lessonIndexChanged = previousActiveLessonTabIndexRef.current !== activeLessonTabIndex;
    const lessonFolderIndexChanged = previousActiveLessonFolderIndexRef.current !== activeLessonFolderIndex;
    const stayedInFullscreen = fullscreen && previousFullscreenRef.current;

    const shouldShowChoicePictoSetNotice = !fullscreen && !showChoicePictoSetSwitcher;
    const shouldShowChoiceLessonNotice = showLessonManagementEnabled && !fullscreen && !showChoiceLessonSwitcher;
    const shouldShowChoiceLessonFolderNotice = showLessonManagementEnabled && !fullscreen && !showChoiceLessonFolderSwitcher;

    const showTopNotice = (label: string, type: "pictoSet" | "lesson" | "lessonFolder") => {
      if (fullscreenPictoSetFadeTimeoutRef.current) {
        window.clearTimeout(fullscreenPictoSetFadeTimeoutRef.current);
      }
      if (fullscreenPictoSetClearTimeoutRef.current) {
        window.clearTimeout(fullscreenPictoSetClearTimeoutRef.current);
      }
      setFullscreenNoticeType(type);
      setFullscreenPictoSetNotice(label);
      setShowFullscreenPictoSetNotice(true);
      fullscreenPictoSetFadeTimeoutRef.current = window.setTimeout(() => {
        setShowFullscreenPictoSetNotice(false);
      }, 1400);
      fullscreenPictoSetClearTimeoutRef.current = window.setTimeout(() => {
        setFullscreenPictoSetNotice(null);
        setFullscreenNoticeType(null);
      }, 2000);
    };

    if ((stayedInFullscreen || shouldShowChoiceLessonFolderNotice) && lessonFolderIndexChanged && lessonFolders.length > 0) {
      const activeFolder = lessonFolders[activeLessonFolderIndex] ?? lessonFolders[0];
      if (activeFolder) {
        showTopNotice(activeFolder.name || `Map ${activeLessonFolderIndex + 1}`, "lessonFolder");
      }
    } else if ((stayedInFullscreen || shouldShowChoiceLessonNotice) && lessonIndexChanged && lessonTabs.length > 0) {
      const activeLesson = lessonTabs[activeLessonTabIndex] ?? lessonTabs[0];
      if (activeLesson) {
        showTopNotice(activeLesson.name || `Les ${activeLessonTabIndex + 1}`, "lesson");
      }
    } else if ((stayedInFullscreen || shouldShowChoicePictoSetNotice) && pictoSetIndexChanged && pictoSets.length > 0) {
      const activeSet = pictoSets[activePictoSetIndex] ?? pictoSets[0];
      if (activeSet) {
        showTopNotice(activeSet.name || `PictoSet ${activePictoSetIndex + 1}`, "pictoSet");
      }
    }

    previousActivePictoSetIndexRef.current = activePictoSetIndex;
    previousActiveLessonTabIndexRef.current = activeLessonTabIndex;
    previousActiveLessonFolderIndexRef.current = activeLessonFolderIndex;
    previousFullscreenRef.current = fullscreen;
  }, [
    activePictoSetIndex,
    activeLessonTabIndex,
    activeLessonFolderIndex,
    fullscreen,
    pictoSets,
    lessonTabs,
    lessonFolders,
    showChoicePictoSetSwitcher,
    showChoiceLessonSwitcher,
    showChoiceLessonFolderSwitcher,
    showLessonManagementEnabled,
  ]);

  useEffect(() => {
    setEditingEditorPictoSetNameIndex(null);
    setEditingEditorPictoSetNameValue("");
    setEditingEditorPictogramNameIndex(null);
  }, [activePictoSetIndex, currentIndex, showEditor]);

  useEffect(() => {
    return () => {
      if (fullscreenPictoSetFadeTimeoutRef.current) {
        window.clearTimeout(fullscreenPictoSetFadeTimeoutRef.current);
      }
      if (fullscreenPictoSetClearTimeoutRef.current) {
        window.clearTimeout(fullscreenPictoSetClearTimeoutRef.current);
      }
      setFullscreenNoticeType(null);
    };
  }, []);

  useEffect(() => {
    if (!showAddSectionPopover) return;
    const onPointerDown = (event: MouseEvent) => {
      const target = event.target as Node | null;
      if (!target) return;
      if (addSectionPopoverRef.current?.contains(target)) return;
      setShowAddSectionPopover(false);
    };
    window.addEventListener("mousedown", onPointerDown);
    return () => window.removeEventListener("mousedown", onPointerDown);
  }, [showAddSectionPopover]);

  useEffect(() => {
    if (pausePictoSetSyncRef.current) {
      pausePictoSetSyncRef.current = false;
      return;
    }
    setPictoSets((prev) =>
      prev.map((set, idx) =>
        idx === activePictoSetIndex
          ? {
              ...set,
              pictograms,
              currentIndex: Math.max(0, Math.min(currentIndex, Math.max(0, pictograms.length - 1))),
            }
          : set
      )
    );
  }, [pictograms, currentIndex, activePictoSetIndex]);

  useEffect(() => {
    safeLocalStorageSetItem(
      "pictoSetsState",
      JSON.stringify({
        pictoSets: pictoSets.map((set) => ({ ...set, currentIndex: 0 })),
        activePictoSetIndex,
      })
    );
  }, [pictoSets, activePictoSetIndex]);

  useEffect(() => {
    safeLocalStorageSetItem("appBg", appBg);
  }, [appBg]);

  useEffect(() => {
    setLessonFolders((prev) =>
      prev.map((folder, idx) =>
        idx === activeLessonFolderIndex
          ? {
              ...folder,
              lessonTabs,
              activeLessonTabIndex: Math.max(0, Math.min(activeLessonTabIndex, Math.max(0, lessonTabs.length - 1))),
            }
          : folder
      )
    );
  }, [lessonTabs, activeLessonTabIndex, activeLessonFolderIndex]);

  useEffect(() => {
    safeLocalStorageSetItem(
      "lessonMenuState",
      JSON.stringify({
        lessonFolders: buildSyncedLessonFolders(),
        activeLessonFolderIndex,
      })
    );
  }, [
    lessonFolders,
    lessonTabs,
    activeLessonTabIndex,
    activeLessonFolderIndex,
  ]);

  useEffect(() => {
    safeLocalStorageSetItem("showPlaceholders", String(showPlaceholders));
  }, [showPlaceholders]);

  useEffect(() => {
    safeLocalStorageSetItem("showLessonManagementEnabled", String(showLessonManagementEnabled));
  }, [showLessonManagementEnabled]);

  useEffect(() => {
    safeLocalStorageSetItem("rememberDisplayPositionsPerLesson", String(rememberDisplayPositionsPerLesson));
  }, [rememberDisplayPositionsPerLesson]);

  useEffect(() => {
    safeLocalStorageSetItem("showLessonManagementIcons", String(showLessonManagementIcons));
  }, [showLessonManagementIcons]);

  useEffect(() => {
    safeLocalStorageSetItem("showLessonTabSectionIcons", String(showLessonTabSectionIcons));
  }, [showLessonTabSectionIcons]);

  useEffect(() => {
    if (!showLessonManagementEnabled && showSettings) {
      setShowSettings(false);
    }
  }, [showLessonManagementEnabled, showSettings]);

  useEffect(() => {
    if (!showTopLeftSettings) {
      setShowLessonManagementDisableConfirm(false);
    }
  }, [showTopLeftSettings]);

  useEffect(() => {
    if (!rememberDisplayPositionsPerLesson) return;
    const activeTab = lessonTabs[activeLessonTabIndex];
    if (!activeTab) return;
    setDisplaySectionPositions(activeTab.displaySectionPositions);
  }, [rememberDisplayPositionsPerLesson, activeLessonTabIndex]);

  useEffect(() => {
    safeLocalStorageSetItem("showTimerLast30Red", String(showTimerLast30Red));
  }, [showTimerLast30Red]);

  useEffect(() => {
    safeLocalStorageSetItem("showChoicePictoSetSwitcher", String(showChoicePictoSetSwitcher));
  }, [showChoicePictoSetSwitcher]);

  useEffect(() => {
    safeLocalStorageSetItem("showChoiceLessonSwitcher", String(showChoiceLessonSwitcher));
  }, [showChoiceLessonSwitcher]);

  useEffect(() => {
    safeLocalStorageSetItem("showChoiceLessonFolderSwitcher", String(showChoiceLessonFolderSwitcher));
  }, [showChoiceLessonFolderSwitcher]);

  useEffect(() => {
    safeLocalStorageSetItem("showChoiceLogo", String(showChoiceLogo));
  }, [showChoiceLogo]);

  useEffect(() => {
    safeLocalStorageSetItem("showLessonFolders", String(showLessonFoldersPanel));
  }, [showLessonFoldersPanel]);

  useEffect(() => {
    safeLocalStorageSetItem("showLessonDeleteButtons", String(showLessonDeleteButtons));
  }, [showLessonDeleteButtons]);

  useEffect(() => {
    safeLocalStorageSetItem("showEditorPictoSetsPanel", String(showEditorPictoSetsPanel));
  }, [showEditorPictoSetsPanel]);

  useEffect(() => {
    safeLocalStorageSetItem("displayScaleStep", String(displayScaleStep));
  }, [displayScaleStep]);

  useEffect(() => {
    const updateLessonMenuWidth = () => {
      const scroller = lessonTabsScrollerRef.current;
      const track = lessonTabsTrackRef.current;
      if (!scroller || !track) {
        setLessonMenuWidth(420);
        return;
      }

      // Meet de werkelijke tab-inhoud, zodat het menu ook weer kan krimpen.
      const chromeOffset = Math.max(0, lessonMenuWidth - scroller.clientWidth);
      const contentWidth = Math.ceil(track.getBoundingClientRect().width);
      // Kleine veiligheidsmarge zodat het +tabje niet net tegen de rand afsnijdt.
      const neededWidth = Math.ceil(contentWidth + chromeOffset + 10);
      const desired = neededWidth > 420 ? Math.min(860, neededWidth) : 420;
      setLessonMenuWidth((prev) => (prev === desired ? prev : desired));
    };

    updateLessonMenuWidth();
    window.addEventListener("resize", updateLessonMenuWidth);
    return () => window.removeEventListener("resize", updateLessonMenuWidth);
  }, [lessonTabs, editingLessonTabIndex, editingLessonTabName, showSettings, lessonMenuWidth]);

  useEffect(() => {
    if (isDisplayEditingDetails) {
      const el = displayDetailsEditRef.current;
      if (!el) return;
      el.focus();
      if (displayDetailsPanelHeightOverrideRem !== null) {
        el.style.height = `${displayDetailsPanelHeightOverrideRem}rem`;
      } else {
        el.style.height = "auto";
        el.style.height = el.scrollHeight + "px";
      }
    }
  }, [isDisplayEditingDetails, displayDetailsPanelHeightOverrideRem]);

  useEffect(() => {
    if (!isDisplayEditingDetails) {
      displayDetailsEditPrevWidthRef.current = null;
      return;
    }
    const el = displayDetailsEditRef.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    displayDetailsEditPrevWidthRef.current = el.offsetWidth;
    const observer = new ResizeObserver(() => {
      const prev = displayDetailsEditPrevWidthRef.current;
      const next = el.offsetWidth;
      if (prev === null || next === prev) return;
      const deltaPx = next - prev;
      displayDetailsEditPrevWidthRef.current = next;
      setDisplaySectionPositions((pos) => ({
        ...pos,
        details: {
          ...pos.details,
          x: pos.details.x + deltaPx / (2 * getDisplayScaleFactor(displayScaleStep)),
        },
      }));
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, [isDisplayEditingDetails, displayScaleStep]);

  useEffect(() => {
    if (isDisplayEditingSpoorboekje) {
      const el = displaySpoorEditRef.current;
      if (!el) return;
      el.focus();
      if (displaySpoorPanelHeightOverrideRem !== null) {
        el.style.height = `${displaySpoorPanelHeightOverrideRem}rem`;
      } else {
        el.style.height = "auto";
        el.style.height = el.scrollHeight + "px";
      }
    }
  }, [isDisplayEditingSpoorboekje, displaySpoorPanelHeightOverrideRem]);

  useEffect(() => {
    if (!isDisplayEditingSpoorboekje) {
      displaySpoorEditPrevWidthRef.current = null;
      return;
    }
    const el = displaySpoorEditRef.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    displaySpoorEditPrevWidthRef.current = el.offsetWidth;
    const observer = new ResizeObserver(() => {
      const prev = displaySpoorEditPrevWidthRef.current;
      const next = el.offsetWidth;
      if (prev === null || next === prev) return;
      const deltaPx = next - prev;
      displaySpoorEditPrevWidthRef.current = next;
      setDisplaySectionPositions((pos) => ({
        ...pos,
        spoorboekje: {
          ...pos.spoorboekje,
          x: pos.spoorboekje.x + deltaPx / (2 * getDisplayScaleFactor(displayScaleStep)),
        },
      }));
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, [isDisplayEditingSpoorboekje, displayScaleStep]);

  useEffect(() => {
    const editId = displayEditingExtraInstructionId;
    if (!editId) return;
    const el = displayExtraInstructionEditRefs.current[editId];
    if (!el || typeof ResizeObserver === "undefined") return;
    displayExtraInstructionEditPrevWidthRef.current[editId] = el.offsetWidth;
    const observer = new ResizeObserver(() => {
      const prev = displayExtraInstructionEditPrevWidthRef.current[editId];
      const next = el.offsetWidth;
      if (!prev || next === prev) return;
      const deltaPx = next - prev;
      displayExtraInstructionEditPrevWidthRef.current[editId] = next;
      updateExtraInstructionBlock(editId, (block) => ({
        ...block,
        displayPosition: {
          ...block.displayPosition,
          x: block.displayPosition.x + deltaPx / getDisplayScaleFactor(displayScaleStep),
        },
      }));
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, [displayEditingExtraInstructionId, displayScaleStep]);

  useEffect(() => {
    if (isDisplayEditingLessonGoal) {
      const el = displayLessonGoalEditRef.current;
      if (!el) return;
      el.focus();
    }
  }, [isDisplayEditingLessonGoal]);

  useEffect(() => {
    if (showSpoorboekje) {
      setDisplayShowSpoorboekje(true);
      setDisplaySpoorboekjeExiting(false);
      return;
    }
    if (!displayShowSpoorboekje) return;
    setDisplaySpoorboekjeExiting(true);
    const t = window.setTimeout(() => {
      setDisplayShowSpoorboekje(false);
      setDisplaySpoorboekjeExiting(false);
    }, 220);
    return () => window.clearTimeout(t);
  }, [showSpoorboekje, displayShowSpoorboekje]);

  useEffect(() => {
    if (showDetails) {
      setDisplayShowDetails(true);
      setDisplayDetailsExiting(false);
      return;
    }
    if (!displayShowDetails) return;
    setDisplayDetailsExiting(true);
    const t = window.setTimeout(() => {
      setDisplayShowDetails(false);
      setDisplayDetailsExiting(false);
    }, 220);
    return () => window.clearTimeout(t);
  }, [showDetails, displayShowDetails]);

  useEffect(() => {
    if (showLessonGoal) {
      setDisplayShowLessonGoal(true);
      setDisplayLessonGoalExiting(false);
      return;
    }
    setIsDisplayEditingLessonGoal(false);
    if (!displayShowLessonGoal) return;
    setDisplayLessonGoalExiting(true);
    const t = window.setTimeout(() => {
      setDisplayShowLessonGoal(false);
      setDisplayLessonGoalExiting(false);
    }, 220);
    return () => window.clearTimeout(t);
  }, [showLessonGoal, displayShowLessonGoal]);

  useEffect(() => {
    const shouldShow = showLessonManagementEnabled && (lessonTabs[activeLessonTabIndex]?.name?.trim() || "") !== "" &&
      (lessonTabs[activeLessonTabIndex]?.name?.trim() || "") !== `Les ${activeLessonTabIndex + 1}`;
    if (shouldShow) {
      setDisplayShowLessonTabTitle(true);
      setDisplayLessonTabTitleExiting(false);
      return;
    }
    if (!displayShowLessonTabTitle) return;
    setDisplayLessonTabTitleExiting(true);
    const t = window.setTimeout(() => {
      setDisplayShowLessonTabTitle(false);
      setDisplayLessonTabTitleExiting(false);
    }, 220);
    return () => window.clearTimeout(t);
  }, [showLessonManagementEnabled, lessonTabs, activeLessonTabIndex, displayShowLessonTabTitle]);

  useEffect(() => {
    const hasAnyInstructionText =
      details.trim() !== "" || extraInstructionBlocks.some((block) => block.text.trim() !== "");
    const shouldShow =
      showLessonManagementEnabled &&
      (lessonGoal.trim() !== "" || hasAnyInstructionText || spoorboekje.trim() !== "");
    if (shouldShow) {
      setDisplayShowBottomLessonButtons(true);
      setDisplayBottomLessonButtonsExiting(false);
      return;
    }
    if (!displayShowBottomLessonButtons) return;
    setDisplayBottomLessonButtonsExiting(true);
    const t = window.setTimeout(() => {
      setDisplayShowBottomLessonButtons(false);
      setDisplayBottomLessonButtonsExiting(false);
    }, 220);
    return () => window.clearTimeout(t);
  }, [showLessonManagementEnabled, lessonGoal, details, extraInstructionBlocks, spoorboekje, displayShowBottomLessonButtons]);

  useEffect(() => {
    const desiredIds = extraInstructionBlocks
      .filter((block) => block.show && block.text.trim() !== "")
      .map((block) => block.id);

    setDisplayExtraInstructionRenderIds((prev) => {
      const next = [...prev];
      desiredIds.forEach((id) => {
        if (!next.includes(id)) next.push(id);
      });
      return next;
    });

    setDisplayExtraInstructionExitingIds((prev) => {
      const next = { ...prev };

      desiredIds.forEach((id) => {
        if (next[id]) {
          window.clearTimeout(displayExtraInstructionExitTimeoutsRef.current[id]);
          delete displayExtraInstructionExitTimeoutsRef.current[id];
          delete next[id];
        }
      });

      displayExtraInstructionRenderIds.forEach((id) => {
        if (desiredIds.includes(id) || next[id]) return;
        next[id] = true;
        displayExtraInstructionExitTimeoutsRef.current[id] = window.setTimeout(() => {
          setDisplayExtraInstructionRenderIds((prevIds) => prevIds.filter((v) => v !== id));
          setDisplayExtraInstructionExitingIds((prevExit) => {
            const cloned = { ...prevExit };
            delete cloned[id];
            return cloned;
          });
          delete displayExtraInstructionExitTimeoutsRef.current[id];
        }, 220);
      });

      return next;
    });
  }, [extraInstructionBlocks, displayExtraInstructionRenderIds]);

  useEffect(() => {
    return () => {
      Object.values(displayExtraInstructionExitTimeoutsRef.current).forEach((timeoutId) =>
        window.clearTimeout(timeoutId)
      );
      displayExtraInstructionExitTimeoutsRef.current = {};
    };
  }, []);

  const curatedIconKeys = useMemo(() => {
    const uniqueByVisual: string[] = [];
    const seenKeys = new Set<string>();
    const seenVisuals = new Set<string>();
    const allIconKeys = [
      ...educationIconKeys,
      ...communicationIconKeys,
      ...workformIconKeys,
    ];

    for (const iconKey of allIconKeys) {
      if (seenKeys.has(iconKey)) continue;
      seenKeys.add(iconKey);

      const visualKey = phosphorIconNameMap[iconKey] || iconKey;
      if (seenVisuals.has(visualKey)) continue;
      seenVisuals.add(visualKey);

      uniqueByVisual.push(iconKey);
    }

    return uniqueByVisual;
  }, []);

  const iconsPerPage = 15;
  const totalPages = Math.ceil(curatedIconKeys.length / iconsPerPage);

  const pages = useMemo(() => {
    const chunks: string[][] = [];
    for (let i = 0; i < curatedIconKeys.length; i += iconsPerPage) {
      chunks.push(curatedIconKeys.slice(i, i + iconsPerPage));
    }
    return chunks;
  }, [curatedIconKeys]);

  useEffect(() => {
    if (!showEditor || !selected) return;
    const iconIndex = curatedIconKeys.findIndex((iconKey) => iconKey === selected.iconKey);
    if (iconIndex >= 0) {
      const page = Math.floor(iconIndex / iconsPerPage);
      setEditorPage(page);
    }
  }, [showEditor, selected?.iconKey, curatedIconKeys]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && displayImageZoomSrc) {
        e.preventDefault();
        setDisplayImageZoomSrc(null);
        return;
      }
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;

      if (e.shiftKey && e.key === "ArrowRight" && pictoSets.length > 1) {
        e.preventDefault();
        selectPictoSet((activePictoSetIndex + 1) % pictoSets.length);
        return;
      }
      if (e.shiftKey && e.key === "ArrowLeft" && pictoSets.length > 1) {
        e.preventDefault();
        selectPictoSet((activePictoSetIndex - 1 + pictoSets.length) % pictoSets.length);
        return;
      }

      if (e.key === "ArrowRight") {
        setCurrentIndex((prev) => (prev + 1) % pictograms.length);
      }
      if (e.key === "ArrowLeft") {
        setCurrentIndex((prev) => (prev - 1 + pictograms.length) % pictograms.length);
      }
      if (e.key === "ArrowUp") adjustMinutes(e.shiftKey ? 5 : 1);
      if (e.key === "ArrowDown") adjustMinutes(e.shiftKey ? -5 : -1);

      if (!fullscreen && e.key === "Enter") setFullscreen(true);

      // 'a' om alles uit het lesmenu te tonen/verbergen
      if (showLessonManagementEnabled && e.key.toLowerCase() === "a") {
        const nextVisibility = !(showLessonGoal && showDetails && showSpoorboekje);
        setShowLessonGoal(nextVisibility);
        setShowDetails(nextVisibility);
        setShowSpoorboekje(nextVisibility);
      }

      // Shift + 1 t/m 9 om direct naar lesmap 1..9 te schakelen
      if (showLessonManagementEnabled && e.shiftKey && /^Digit[1-9]$/.test(e.code)) {
        const folderIndex = Number(e.code.replace("Digit", "")) - 1;
        if (folderIndex < lessonFolders.length) {
          e.preventDefault();
          selectLessonFolder(folderIndex);
          return;
        }
      }

      // 1 t/m 9 om direct naar les-tab 1..9 te schakelen
      if (showLessonManagementEnabled && /^[1-9]$/.test(e.key)) {
        const tabIndex = Number(e.key) - 1;
        if (tabIndex < lessonTabs.length) {
          e.preventDefault();
          selectLessonTab(tabIndex);
        }
      }

      if (fullscreen) {
        if (e.key === "Escape") setFullscreen(false);
        if (e.code === "Space" || e.key === " ") {
          e.preventDefault();
          toggleTimer();
        }
        if (e.key.toLowerCase() === "r") resetTimer();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [
    displayImageZoomSrc,
    fullscreen,
    pictograms.length,
    timerMinutes,
    isRunning,
    secondsLeft,
    lessonGoal,
    showLessonGoal,
    details,
    showDetails,
    spoorboekje,
    showSpoorboekje,
    spoorState,
    lessonTabs,
    lessonFolders,
    activeLessonTabIndex,
    pictoSets,
    activePictoSetIndex,
    showLessonManagementEnabled,
  ]);

  useEffect(() => {
    if (isRunning && secondsLeft !== null && secondsLeft > 0) {
      timerRef.current = window.setTimeout(() => {
        setSecondsLeft((prev) => (prev !== null ? prev - 1 : prev));
      }, 1000);
    }
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [isRunning, secondsLeft]);

  useEffect(() => {
    if (!fullscreen && displayImageZoomSrc) {
      setDisplayImageZoomSrc(null);
    }
  }, [fullscreen, displayImageZoomSrc]);

  useEffect(() => {
    return () => {
      if (copyFeedbackTimeoutRef.current) {
        clearTimeout(copyFeedbackTimeoutRef.current);
      }
      if (importExportTimeoutRef.current) {
        clearTimeout(importExportTimeoutRef.current);
      }
    };
  }, []);

  // Auto resize textareas on mount / open
  useEffect(() => {
    const resize = (el: HTMLTextAreaElement | null) => {
      if (!el) return;
      el.style.height = "auto";
      el.style.height = el.scrollHeight + "px";
    };
    resize(detailsRef.current);
    resize(spoorRef.current);
  }, [showSettings, details, spoorboekje]);

  const toggleTimer = () => {
    if (timerMinutes <= 0) {
      return;
    }
    if (!isRunning && secondsLeft === null) {
      setSecondsLeft(timerMinutes * 60);
    }
    setIsRunning((prev) => !prev);
  };

  const resetTimer = () => {
    if (timerMinutes <= 0) return;
    setSecondsLeft(timerMinutes * 60);
    setIsRunning(false);
  };

  const adjustMinutes = (delta: number) => {
    setTimerMinutes((prev) => Math.max(0, prev + delta));
    setSecondsLeft((current) => {
      if (current === null) return null;
      return Math.max(0, current + delta * 60);
    });
  };

  const showCopyFeedback = (fieldKey: string) => {
    setCopiedField(fieldKey);
    if (copyFeedbackTimeoutRef.current) {
      clearTimeout(copyFeedbackTimeoutRef.current);
    }
    copyFeedbackTimeoutRef.current = window.setTimeout(() => {
      setCopiedField((current) => (current === fieldKey ? null : current));
    }, 1500);
  };

  const copyTextToClipboard = async (text: string, fieldKey: string) => {
    if (!text) return;

    let copied = false;
    try {
      await navigator.clipboard.writeText(text);
      copied = true;
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "absolute";
      textarea.style.left = "-9999px";
      document.body.appendChild(textarea);
      textarea.select();
      copied = document.execCommand("copy");
      document.body.removeChild(textarea);
    }

    if (copied) {
      showCopyFeedback(fieldKey);
    }
  };

  const showImportExportFeedback = (message: string) => {
    setImportExportMessage(message);
    if (importExportTimeoutRef.current) {
      clearTimeout(importExportTimeoutRef.current);
    }
    importExportTimeoutRef.current = window.setTimeout(() => {
      setImportExportMessage(null);
    }, 2500);
  };

  const handleInstructionImagePaste = (
    e: React.ClipboardEvent<HTMLTextAreaElement>,
    currentValue: string,
    setValue: (next: string) => void
  ) => {
    const items = Array.from(e.clipboardData?.items || []);
    const imageItem = items.find((item) => item.type.startsWith("image/"));
    if (!imageItem) return;
    const file = imageItem.getAsFile();
    if (!file) return;

    e.preventDefault();
    const textarea = e.currentTarget;
    const start = textarea.selectionStart ?? currentValue.length;
    const end = textarea.selectionEnd ?? start;
    const insertImageToken = (dataUrl: string) => {
      const token = `[[img:${dataUrl}]]`;
      const prefix = currentValue.slice(0, start);
      const suffix = currentValue.slice(end);
      const needsLeadingNewline = prefix.length > 0 && !prefix.endsWith("\n");
      const needsTrailingNewline = suffix.length > 0 && !suffix.startsWith("\n");
      const inserted = `${needsLeadingNewline ? "\n" : ""}${token}${needsTrailingNewline ? "\n" : ""}`;
      setValue(`${prefix}${inserted}${suffix}`);
    };

    const readAsDataUrl = (blob: Blob) =>
      new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(typeof reader.result === "string" ? reader.result : "");
        reader.onerror = () => reject(reader.error);
        reader.readAsDataURL(blob);
      });

    const compressClipboardImage = async (imgFile: File): Promise<string> => {
      const originalDataUrl = await readAsDataUrl(imgFile);
      if (!originalDataUrl.startsWith("data:image/")) return originalDataUrl;

      const image = await new Promise<HTMLImageElement>((resolve, reject) => {
        const img = new window.Image();
        img.onload = () => resolve(img);
        img.onerror = () => reject(new Error("Image load failed"));
        img.src = originalDataUrl;
      });

      const estimateBytesFromDataUrl = (dataUrl: string) => {
        const payload = dataUrl.split(",")[1] || "";
        const padding = payload.endsWith("==") ? 2 : payload.endsWith("=") ? 1 : 0;
        return Math.max(0, Math.floor((payload.length * 3) / 4) - padding);
      };

      const maxDim = 1280;
      const preferredMaxBytes = 250 * 1024;
      const absoluteMaxBytes = 300 * 1024;
      const qualitySteps = [0.72, 0.66, 0.6, 0.54, 0.48];

      const initialScale = Math.min(1, maxDim / Math.max(image.width, image.height));
      let targetW = Math.max(1, Math.round(image.width * initialScale));
      let targetH = Math.max(1, Math.round(image.height * initialScale));

      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d");
      if (!ctx) return originalDataUrl;

      let bestCandidate = originalDataUrl;
      let bestCandidateBytes = estimateBytesFromDataUrl(originalDataUrl);

      for (let pass = 0; pass < 4; pass++) {
        canvas.width = targetW;
        canvas.height = targetH;
        ctx.clearRect(0, 0, targetW, targetH);
        ctx.drawImage(image, 0, 0, targetW, targetH);

        for (const quality of qualitySteps) {
          let candidate = canvas.toDataURL("image/webp", quality);
          if (!candidate.startsWith("data:image/webp")) {
            candidate = canvas.toDataURL("image/jpeg", quality);
          }
          const candidateBytes = estimateBytesFromDataUrl(candidate);
          if (candidateBytes < bestCandidateBytes) {
            bestCandidate = candidate;
            bestCandidateBytes = candidateBytes;
          }
          if (candidateBytes <= preferredMaxBytes) {
            return candidate;
          }
        }

        if (bestCandidateBytes <= absoluteMaxBytes) {
          return bestCandidate;
        }

        targetW = Math.max(1, Math.round(targetW * 0.85));
        targetH = Math.max(1, Math.round(targetH * 0.85));
      }

      // Keep original only when it is already smaller than the best compressed result.
      return bestCandidateBytes < estimateBytesFromDataUrl(originalDataUrl) ? bestCandidate : originalDataUrl;
    };

    void compressClipboardImage(file)
      .then(insertImageToken)
      .catch(async () => {
        const fallback = await readAsDataUrl(file);
        if (fallback.startsWith("data:image/")) insertImageToken(fallback);
      });
  };

  const runWithPausedPictoSetSync = (fn: () => void) => {
    pausePictoSetSyncRef.current = true;
    fn();
  };

  const buildSyncedLessonTabs = () => {
    return lessonTabs.map((tab, idx) =>
      idx === activeLessonTabIndex
        ? {
            ...tab,
            lessonGoalTitle,
            detailsTitle,
            spoorboekjeTitle,
            lessonGoalEnabled,
            detailsEnabled,
            spoorboekjeEnabled,
            lessonGoal,
            showLessonGoal,
            details,
            extraInstructionBlocks,
            showDetails,
            spoorboekje,
            showSpoorboekje,
            lessonGoalExpanded: showLessonGoalEditorContent,
            detailsExpanded: showDetailsEditorContent,
            spoorboekjeExpanded: showSpoorboekjeEditorContent,
            detailsPanelWidthOverrideRem: displayDetailsPanelWidthOverrideRem,
            detailsPanelHeightOverrideRem: displayDetailsPanelHeightOverrideRem,
            spoorboekjePanelWidthOverrideRem: displaySpoorPanelWidthOverrideRem,
            spoorboekjePanelHeightOverrideRem: displaySpoorPanelHeightOverrideRem,
            spoorState,
            displaySectionPositions: rememberDisplayPositionsPerLesson
              ? displaySectionPositions
              : tab.displaySectionPositions,
          }
        : tab
    );
  };

  const buildSyncedLessonFolders = () => {
    const syncedTabs = buildSyncedLessonTabs();
    return lessonFolders.map((folder, idx) =>
      idx === activeLessonFolderIndex
        ? {
            ...folder,
            lessonTabs: syncedTabs,
            activeLessonTabIndex: Math.max(0, Math.min(activeLessonTabIndex, Math.max(0, syncedTabs.length - 1))),
          }
        : folder
    );
  };

  const loadLessonTab = (tab: LessonTab, sourcePictoSets?: PictoSet[]) => {
    setDisplayEditingExtraInstructionId(null);
    setEditingExtraInstructionTitleId(null);
    setEditingExtraInstructionTitleValue("");
    setDisplayDetailsPanelWidthOverrideRem(tab.detailsPanelWidthOverrideRem ?? null);
    setDisplayDetailsPanelHeightOverrideRem(tab.detailsPanelHeightOverrideRem ?? null);
    setDisplaySpoorPanelWidthOverrideRem(tab.spoorboekjePanelWidthOverrideRem ?? null);
    setDisplaySpoorPanelHeightOverrideRem(tab.spoorboekjePanelHeightOverrideRem ?? null);
    setLessonGoalTitle(tab.lessonGoalTitle);
    setDetailsTitle(tab.detailsTitle);
    setSpoorboekjeTitle(tab.spoorboekjeTitle);
    setLessonGoalEnabled(
      typeof tab.lessonGoalEnabled === "boolean" ? tab.lessonGoalEnabled : tab.lessonGoal.trim() !== ""
    );
    setDetailsEnabled(
      typeof tab.detailsEnabled === "boolean"
        ? tab.detailsEnabled
        : [tab.details || "", ...((tab.extraInstructionBlocks || []).map((block) => block.text))].join("\n").trim() !== ""
    );
    setSpoorboekjeEnabled(
      typeof tab.spoorboekjeEnabled === "boolean" ? tab.spoorboekjeEnabled : tab.spoorboekje.trim() !== ""
    );
    setLessonGoal(tab.lessonGoal);
    setShowLessonGoalEditorContent(typeof tab.lessonGoalExpanded === "boolean" ? tab.lessonGoalExpanded : tab.lessonGoal.trim() !== "");
    setShowLessonGoal(tab.showLessonGoal);
    setDetails(tab.details);
    setExtraInstructionBlocks(tab.extraInstructionBlocks ?? []);
    setShowDetailsEditorContent(
      typeof tab.detailsExpanded === "boolean"
        ? tab.detailsExpanded
        : [tab.details || "", ...((tab.extraInstructionBlocks || []).map((block) => block.text))].join("\n").trim() !== ""
    );
    setShowDetails(tab.showDetails);
    setSpoorboekje(tab.spoorboekje);
    setShowSpoorboekjeEditorContent(typeof tab.spoorboekjeExpanded === "boolean" ? tab.spoorboekjeExpanded : tab.spoorboekje.trim() !== "");
    setShowSpoorboekje(tab.showSpoorboekje);
    setSpoorState(tab.spoorState);
    if (rememberDisplayPositionsPerLesson) {
      setDisplaySectionPositions(tab.displaySectionPositions);
    }
    const availableSets = sourcePictoSets ?? pictoSets;
    applyPictoSetForLesson(tab.pictoSetId || availableSets[0]?.id || "", availableSets);
  };

  const selectLessonTab = (index: number) => {
    const syncedTabs = buildSyncedLessonTabs();
    const nextTab = syncedTabs[index];
    if (!nextTab) return;
    setLessonTabs(syncedTabs);
    setActiveLessonTabIndex(index);
    loadLessonTab(nextTab);
  };

  const selectLessonFolder = (index: number) => {
    const syncedTabs = buildSyncedLessonTabs();
    const syncedFolders = lessonFolders.map((folder, idx) =>
      idx === activeLessonFolderIndex
        ? { ...folder, lessonTabs: syncedTabs, activeLessonTabIndex }
        : folder
    );
    const nextFolder = syncedFolders[index];
    if (!nextFolder) return;
    const nextTab =
      nextFolder.lessonTabs[nextFolder.activeLessonTabIndex] ?? nextFolder.lessonTabs[0];
    if (!nextTab) return;
    setLessonFolders(syncedFolders);
    setActiveLessonFolderIndex(index);
    setLessonTabs(nextFolder.lessonTabs);
    setActiveLessonTabIndex(nextFolder.activeLessonTabIndex);
    loadLessonTab(nextTab);
  };

  const saveLessonUndoSnapshot = () => {
    const syncedTabs = buildSyncedLessonTabs();
    setLastLessonUndo({
      lessonTabs: syncedTabs,
      activeLessonTabIndex,
    });
    return syncedTabs;
  };

  const addLessonTab = () => {
    saveLessonUndoSnapshot();
    const syncedTabs = buildSyncedLessonTabs();
    const nextIndex = syncedTabs.length;
    const newTab = createLessonTab(nextIndex, syncedTabs.map((tab) => tab.color));
    const updatedTabs = [...syncedTabs, newTab];
    setLessonTabs(updatedTabs);
    setActiveLessonTabIndex(nextIndex);
    loadLessonTab(newTab);
  };

  const moveLessonTab = (direction: -1 | 1) => {
    const syncedTabs = buildSyncedLessonTabs();
    if (syncedTabs.length <= 1) return;
    const from = activeLessonTabIndex;
    const to = from + direction;
    if (to < 0 || to >= syncedTabs.length) return;
    saveLessonUndoSnapshot();
    const updatedTabs = [...syncedTabs];
    const [item] = updatedTabs.splice(from, 1);
    updatedTabs.splice(to, 0, item);
    setLessonTabs(updatedTabs);
    setActiveLessonTabIndex(to);
    loadLessonTab(updatedTabs[to]);
  };

  const addLessonFolder = () => {
    saveLessonUndoSnapshot();
    const syncedTabs = buildSyncedLessonTabs();
    const syncedFolders = lessonFolders.map((folder, idx) =>
      idx === activeLessonFolderIndex
        ? { ...folder, lessonTabs: syncedTabs, activeLessonTabIndex }
        : folder
    );
    const nextIndex = syncedFolders.length;
    const newFolder = createLessonFolder(nextIndex);
    const updatedFolders = [...syncedFolders, newFolder];
    setLessonFolders(updatedFolders);
    setActiveLessonFolderIndex(nextIndex);
    setLessonTabs(newFolder.lessonTabs);
    setActiveLessonTabIndex(newFolder.activeLessonTabIndex);
    loadLessonTab(newFolder.lessonTabs[0]);
  };

  const moveLessonFolder = (direction: -1 | 1) => {
    const syncedTabs = buildSyncedLessonTabs();
    const syncedFolders = lessonFolders.map((folder, idx) =>
      idx === activeLessonFolderIndex
        ? { ...folder, lessonTabs: syncedTabs, activeLessonTabIndex }
        : folder
    );
    if (syncedFolders.length <= 1) return;
    const from = activeLessonFolderIndex;
    const to = from + direction;
    if (to < 0 || to >= syncedFolders.length) return;
    saveLessonUndoSnapshot();
    const updatedFolders = [...syncedFolders];
    const [item] = updatedFolders.splice(from, 1);
    updatedFolders.splice(to, 0, item);
    setLessonFolders(updatedFolders);
    setActiveLessonFolderIndex(to);
  };

  const deleteLessonFolder = (index: number) => {
    saveLessonUndoSnapshot();
    const syncedTabs = buildSyncedLessonTabs();
    const syncedFolders = lessonFolders.map((folder, idx) =>
      idx === activeLessonFolderIndex
        ? { ...folder, lessonTabs: syncedTabs, activeLessonTabIndex }
        : folder
    );

    if (syncedFolders.length <= 1) {
      const resetFolder = createLessonFolder(0);
      resetFolder.name = "Map 1";
      setLessonFolders([resetFolder]);
      setActiveLessonFolderIndex(0);
      setLessonTabs(resetFolder.lessonTabs);
      setActiveLessonTabIndex(0);
      loadLessonTab(resetFolder.lessonTabs[0]);
      return;
    }

    const updatedFolders = syncedFolders.filter((_, i) => i !== index);
    const shiftedIndex =
      activeLessonFolderIndex > index
        ? activeLessonFolderIndex - 1
        : activeLessonFolderIndex === index
          ? index - 1
          : activeLessonFolderIndex;
    const nextFolderIndex = Math.max(0, Math.min(shiftedIndex, updatedFolders.length - 1));
    const nextFolder = updatedFolders[nextFolderIndex];
    const nextTab = nextFolder.lessonTabs[nextFolder.activeLessonTabIndex] ?? nextFolder.lessonTabs[0];
    if (!nextTab) return;

    setLessonFolders(updatedFolders);
    setActiveLessonFolderIndex(nextFolderIndex);
    setLessonTabs(nextFolder.lessonTabs);
    setActiveLessonTabIndex(nextFolder.activeLessonTabIndex);
    loadLessonTab(nextTab);
  };

  const renameLessonFolder = (index: number, name: string) => {
    const fallbackName = `Map ${index + 1}`;
    const nextName = name.trim() || fallbackName;
    if ((lessonFolders[index]?.name || fallbackName) === nextName) return;
    saveLessonUndoSnapshot();
    setLessonFolders((prev) =>
      prev.map((folder, i) => (i === index ? { ...folder, name: nextName } : folder))
    );
  };

  const startEditingLessonFolder = (index: number) => {
    const folder = lessonFolders[index];
    if (!folder) return;
    setEditingLessonFolderIndex(index);
    setEditingLessonFolderName(folder.name);
  };

  const commitLessonFolderEdit = () => {
    if (editingLessonFolderIndex === null) return;
    renameLessonFolder(editingLessonFolderIndex, editingLessonFolderName);
    setEditingLessonFolderIndex(null);
    setEditingLessonFolderName("");
  };

  const cancelLessonFolderEdit = () => {
    setEditingLessonFolderIndex(null);
    setEditingLessonFolderName("");
  };

  const deleteLessonTab = (index: number) => {
    const syncedTabs = saveLessonUndoSnapshot();
    if (syncedTabs.length <= 1) {
      const resetTab = {
        ...syncedTabs[0],
        name: "Les 1",
        iconKey: pickRandomLessonTabIconKey(),
        lessonGoalTitle: "LESDOEL",
        detailsTitle: getDefaultLesinhoudTitle(1),
        spoorboekjeTitle: "SPOORBOEKJE",
        lessonGoalEnabled: false,
        detailsEnabled: false,
        spoorboekjeEnabled: false,
        lessonGoal: "",
        showLessonGoal: true,
        details: "",
        extraInstructionBlocks: [],
        showDetails: true,
        spoorboekje: "",
        showSpoorboekje: true,
        lessonGoalExpanded: false,
        detailsExpanded: false,
        spoorboekjeExpanded: false,
        spoorState: {},
        displaySectionPositions: {
          timer: { x: 0, y: 0 },
          lessonGoal: { x: 0, y: 0 },
          details: { x: 0, y: 0 },
          spoorboekje: { x: 0, y: 0 },
        },
      };
      setLessonTabs([resetTab]);
      setActiveLessonTabIndex(0);
      loadLessonTab(resetTab);
      return;
    }

    const updatedTabs = syncedTabs.filter((_, i) => i !== index);
    const shiftedIndex =
      activeLessonTabIndex > index
        ? activeLessonTabIndex - 1
        : activeLessonTabIndex === index
          ? index - 1
          : activeLessonTabIndex;
    const nextIndex = Math.max(0, Math.min(shiftedIndex, updatedTabs.length - 1));
    setLessonTabs(updatedTabs);
    setActiveLessonTabIndex(nextIndex);
    loadLessonTab(updatedTabs[nextIndex]);
  };

  const renameLessonTab = (index: number, name: string) => {
    const fallbackName = `Les ${index + 1}`;
    const nextName = name.trim() || fallbackName;
    if ((lessonTabs[index]?.name || fallbackName) === nextName) return;
    saveLessonUndoSnapshot();
    setLessonTabs((prev) =>
      prev.map((tab, i) => (i === index ? { ...tab, name: nextName } : tab))
    );
  };

  const startEditingLessonTab = (index: number) => {
    const tab = lessonTabs[index];
    if (!tab) return;
    setEditingLessonTabIndex(index);
    setEditingLessonTabName(tab.name);
  };

  const commitLessonTabEdit = () => {
    if (editingLessonTabIndex === null) return;
    renameLessonTab(editingLessonTabIndex, editingLessonTabName);
    setEditingLessonTabIndex(null);
    setEditingLessonTabName("");
  };

  const cancelLessonTabEdit = () => {
    setEditingLessonTabIndex(null);
    setEditingLessonTabName("");
  };

  const startEditingLessonSectionTitle = (key: "lessonGoal" | "details" | "spoorboekje") => {
    setEditingLessonSectionTitleKey(key);
    setEditingLessonSectionTitleValue(
      key === "lessonGoal" ? lessonGoalTitle : key === "details" ? detailsTitle : spoorboekjeTitle
    );
  };

  const commitLessonSectionTitleEdit = () => {
    if (!editingLessonSectionTitleKey) return;
    const fallback =
      editingLessonSectionTitleKey === "lessonGoal"
        ? "LESDOEL"
        : editingLessonSectionTitleKey === "details"
          ? getDefaultLesinhoudTitle(1)
          : "SPOORBOEKJE";
    const nextValue =
      editingLessonSectionTitleKey === "details"
        ? normalizeLesinhoudTitle(editingLessonSectionTitleValue, 1)
        : editingLessonSectionTitleValue.trim() || fallback;
    const currentValue =
      editingLessonSectionTitleKey === "lessonGoal"
        ? lessonGoalTitle
        : editingLessonSectionTitleKey === "details"
          ? detailsTitle
          : spoorboekjeTitle;
    if (nextValue !== currentValue) {
      saveLessonUndoSnapshot();
    }
    if (editingLessonSectionTitleKey === "lessonGoal") setLessonGoalTitle(nextValue);
    if (editingLessonSectionTitleKey === "details") setDetailsTitle(nextValue);
    if (editingLessonSectionTitleKey === "spoorboekje") setSpoorboekjeTitle(nextValue);
    setEditingLessonSectionTitleKey(null);
    setEditingLessonSectionTitleValue("");
  };

  const cancelLessonSectionTitleEdit = () => {
    setEditingLessonSectionTitleKey(null);
    setEditingLessonSectionTitleValue("");
  };

  const startEditingExtraInstructionTitle = (id: string, title: string) => {
    setEditingExtraInstructionTitleId(id);
    setEditingExtraInstructionTitleValue(title);
  };

  const commitExtraInstructionTitleEdit = () => {
    if (!editingExtraInstructionTitleId) return;
    const editingIndex = extraInstructionBlocks.findIndex((block) => block.id === editingExtraInstructionTitleId);
    const fallbackIndex = Math.max(2, editingIndex + 2);
    const nextTitle =
      normalizeLesinhoudTitle(editingExtraInstructionTitleValue, fallbackIndex) ||
      extraInstructionBlocks.find((block) => block.id === editingExtraInstructionTitleId)?.title ||
      getDefaultLesinhoudTitle(fallbackIndex);
    const currentTitle =
      extraInstructionBlocks.find((block) => block.id === editingExtraInstructionTitleId)?.title ||
      getDefaultLesinhoudTitle(1);
    if (nextTitle !== currentTitle) {
      saveLessonUndoSnapshot();
    }
    setExtraInstructionBlocks((prev) =>
      prev.map((block) =>
        block.id === editingExtraInstructionTitleId ? { ...block, title: nextTitle } : block
      )
    );
    setEditingExtraInstructionTitleId(null);
    setEditingExtraInstructionTitleValue("");
  };

  const cancelExtraInstructionTitleEdit = () => {
    setEditingExtraInstructionTitleId(null);
    setEditingExtraInstructionTitleValue("");
  };

  const updateExtraInstructionBlock = (id: string, updater: (block: ExtraInstructionBlock) => ExtraInstructionBlock) => {
    setExtraInstructionBlocks((prev) => prev.map((block) => (block.id === id ? updater(block) : block)));
  };

  const addExtraInstructionBlock = () => {
    saveLessonUndoSnapshot();
    setExtraInstructionBlocks((prev) => {
      if (prev.length >= 3) return prev;
      const nextInstructionNumber = prev.length + 2;
      const nextBlock = createExtraInstructionBlock(nextInstructionNumber);
      return [...prev.map((block) => ({ ...block, expanded: false })), { ...nextBlock, expanded: true }];
    });
    setShowLessonGoalEditorContent(false);
    setShowDetailsEditorContent(false);
    setShowSpoorboekjeEditorContent(false);
  };

  const removeExtraInstructionBlock = (id: string) => {
    saveLessonUndoSnapshot();
    setExtraInstructionBlocks((prev) => prev.filter((block) => block.id !== id));
    setShowExtraInstructionSourceEditors((prev) => {
      if (!(id in prev)) return prev;
      const next = { ...prev };
      delete next[id];
      return next;
    });
    setExtraInstructionImageDimensions((prev) => {
      if (!(id in prev)) return prev;
      const next = { ...prev };
      delete next[id];
      return next;
    });
    if (editingExtraInstructionTitleId === id) {
      setEditingExtraInstructionTitleId(null);
      setEditingExtraInstructionTitleValue("");
    }
    if (displayEditingExtraInstructionId === id) {
      setDisplayEditingExtraInstructionId(null);
    }
  };

  const collapseAllSectionEditors = () => {
    setShowLessonGoalEditorContent(false);
    setShowDetailsEditorContent(false);
    setShowSpoorboekjeEditorContent(false);
    setExtraInstructionBlocks((prev) => prev.map((block) => ({ ...block, expanded: false })));
  };

  const togglePrimarySectionEditor = (section: "lessonGoal" | "details" | "spoorboekje") => {
    const isOpen =
      section === "lessonGoal"
        ? showLessonGoalEditorContent
        : section === "details"
          ? showDetailsEditorContent
          : showSpoorboekjeEditorContent;
    if (isOpen) {
      collapseAllSectionEditors();
      return;
    }
    setShowLessonGoalEditorContent(section === "lessonGoal");
    setShowDetailsEditorContent(section === "details");
    setShowSpoorboekjeEditorContent(section === "spoorboekje");
    setExtraInstructionBlocks((prev) => prev.map((block) => ({ ...block, expanded: false })));
  };

  const toggleExtraInstructionEditor = (id: string) => {
    const isOpen = extraInstructionBlocks.find((block) => block.id === id)?.expanded ?? false;
    if (isOpen) {
      collapseAllSectionEditors();
      return;
    }
    setShowLessonGoalEditorContent(false);
    setShowDetailsEditorContent(false);
    setShowSpoorboekjeEditorContent(false);
    setExtraInstructionBlocks((prev) =>
      prev.map((block) => ({ ...block, expanded: block.id === id }))
    );
  };

  const handleAddSectionChoice = (choice: "lessonGoal" | "spoorboekje" | "details") => {
    if (choice === "lessonGoal") {
      saveLessonUndoSnapshot();
      setLessonGoalEnabled(true);
      setShowLessonGoal(true);
      setShowLessonGoalEditorContent(true);
      setShowDetailsEditorContent(false);
      setShowSpoorboekjeEditorContent(false);
      setExtraInstructionBlocks((prev) => prev.map((block) => ({ ...block, expanded: false })));
      setShowAddSectionPopover(false);
      return;
    }
    if (choice === "spoorboekje") {
      saveLessonUndoSnapshot();
      setSpoorboekjeEnabled(true);
      setShowSpoorboekje(true);
      setShowLessonGoalEditorContent(false);
      setShowDetailsEditorContent(false);
      setShowSpoorboekjeEditorContent(true);
      setExtraInstructionBlocks((prev) => prev.map((block) => ({ ...block, expanded: false })));
      setShowAddSectionPopover(false);
      return;
    }
    if (choice === "details") {
      if (!detailsEnabled) {
        saveLessonUndoSnapshot();
        setDetailsEnabled(true);
        setShowDetails(true);
        setShowLessonGoalEditorContent(false);
        setShowDetailsEditorContent(true);
        setShowSpoorboekjeEditorContent(false);
        setExtraInstructionBlocks((prev) => prev.map((block) => ({ ...block, expanded: false })));
      } else if (extraInstructionBlocks.length < 3) {
        addExtraInstructionBlock();
      }
    }
    setShowAddSectionPopover(false);
  };

  const removePrimarySection = (section: "lessonGoal" | "details" | "spoorboekje") => {
    saveLessonUndoSnapshot();
    if (editingLessonSectionTitleKey === section) {
      setEditingLessonSectionTitleKey(null);
      setEditingLessonSectionTitleValue("");
    }
    if (section === "lessonGoal") {
      setLessonGoal("");
      setShowLessonGoal(false);
      setLessonGoalEnabled(false);
      setShowLessonGoalEditorContent(false);
      return;
    }
    if (section === "details") {
      setDetails("");
      setShowDetails(false);
      setDetailsEnabled(false);
      setShowDetailsEditorContent(false);
      return;
    }
    setSpoorboekje("");
    setSpoorState({});
    setShowSpoorboekje(false);
    setSpoorboekjeEnabled(false);
    setShowSpoorboekjeEditorContent(false);
  };

  const toggleLessonTabSectionVisibilityFromList = (
    index: number,
    section: "lessonGoal" | "details" | "spoorboekje"
  ) => {
    setLessonTabs((prev) =>
      prev.map((tab, i) => {
        if (i !== index) return tab;
        if (section === "lessonGoal") return { ...tab, showLessonGoal: !tab.showLessonGoal };
        if (section === "details") return { ...tab, showDetails: !tab.showDetails };
        return { ...tab, showSpoorboekje: !tab.showSpoorboekje };
      })
    );

    if (index === activeLessonTabIndex) {
      if (section === "lessonGoal") setShowLessonGoal((prev) => !prev);
      if (section === "details") setShowDetails((prev) => !prev);
      if (section === "spoorboekje") setShowSpoorboekje((prev) => !prev);
    }
  };

  const toggleLessonTabExtraInstructionVisibilityFromList = (index: number, blockId: string) => {
    setLessonTabs((prev) =>
      prev.map((tab, i) =>
        i === index
          ? {
              ...tab,
              extraInstructionBlocks: (tab.extraInstructionBlocks || []).map((block) =>
                block.id === blockId ? { ...block, show: !block.show } : block
              ),
            }
          : tab
      )
    );

    if (index === activeLessonTabIndex) {
      setExtraInstructionBlocks((prev) =>
        prev.map((block) => (block.id === blockId ? { ...block, show: !block.show } : block))
      );
    }
  };

  const undoLessonChange = () => {
    if (!lastLessonUndo) return;
    const restoredTabs = lastLessonUndo.lessonTabs;
    const restoredIndex = Math.max(0, Math.min(lastLessonUndo.activeLessonTabIndex, restoredTabs.length - 1));
    setLessonTabs(restoredTabs);
    setActiveLessonTabIndex(restoredIndex);
    loadLessonTab(restoredTabs[restoredIndex]);
    setLastLessonUndo(null);
  };

  const copySelectedLessonForFolderPaste = () => {
    const syncedTabs = buildSyncedLessonTabs();
    const sourceTab = syncedTabs[activeLessonTabIndex];
    const sourceFolder = lessonFolders[activeLessonFolderIndex];
    if (!sourceTab || !sourceFolder) return;

    if (
      copiedLessonForFolderPaste &&
      copiedLessonForFolderPaste.sourceFolderId === sourceFolder.id &&
      copiedLessonForFolderPaste.sourceLessonId === sourceTab.id
    ) {
      setCopiedLessonForFolderPaste(null);
      return;
    }

    if (!showLessonFoldersPanel) {
      setShowLessonFoldersPanel(true);
    }

    setCopiedLessonForFolderPaste({
      sourceFolderId: sourceFolder.id,
      sourceLessonId: sourceTab.id,
      lesson: {
        ...sourceTab,
        extraInstructionBlocks: sourceTab.extraInstructionBlocks.map((block) => ({
          ...block,
          displayPosition: { ...block.displayPosition },
        })),
        spoorState: { ...sourceTab.spoorState },
        displaySectionPositions: {
          timer: { ...sourceTab.displaySectionPositions.timer },
          lessonGoal: { ...sourceTab.displaySectionPositions.lessonGoal },
          details: { ...sourceTab.displaySectionPositions.details },
          spoorboekje: { ...sourceTab.displaySectionPositions.spoorboekje },
        },
      },
    });
  };

  const pasteLessonIntoFolder = (targetFolderIndex: number) => {
    if (!copiedLessonForFolderPaste) return;
    if (targetFolderIndex < 0 || targetFolderIndex >= lessonFolders.length) return;
    saveLessonUndoSnapshot();

    const syncedFolders = buildSyncedLessonFolders();
    const targetFolder = syncedFolders[targetFolderIndex];
    if (!targetFolder) return;

    const pastedLesson: LessonTab = {
      ...copiedLessonForFolderPaste.lesson,
      id: `lesson_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
      extraInstructionBlocks: copiedLessonForFolderPaste.lesson.extraInstructionBlocks.map((block) => ({
        ...block,
        displayPosition: { ...block.displayPosition },
      })),
      spoorState: { ...copiedLessonForFolderPaste.lesson.spoorState },
      displaySectionPositions: {
        timer: { ...copiedLessonForFolderPaste.lesson.displaySectionPositions.timer },
        lessonGoal: { ...copiedLessonForFolderPaste.lesson.displaySectionPositions.lessonGoal },
        details: { ...copiedLessonForFolderPaste.lesson.displaySectionPositions.details },
        spoorboekje: { ...copiedLessonForFolderPaste.lesson.displaySectionPositions.spoorboekje },
      },
    };

    const nextFolders = syncedFolders.map((folder, idx) => {
      if (idx !== targetFolderIndex) return folder;
      return {
        ...folder,
        lessonTabs: [...folder.lessonTabs, pastedLesson],
        activeLessonTabIndex:
          idx === activeLessonFolderIndex ? folder.lessonTabs.length : folder.activeLessonTabIndex,
      };
    });

    setLessonFolders(nextFolders);

    if (targetFolderIndex === activeLessonFolderIndex) {
      const nextActiveFolder = nextFolders[targetFolderIndex];
      if (nextActiveFolder) {
        const nextTabIndex = nextActiveFolder.lessonTabs.length - 1;
        const nextTab = nextActiveFolder.lessonTabs[nextTabIndex];
        if (nextTab) {
          setLessonTabs(nextActiveFolder.lessonTabs);
          setActiveLessonTabIndex(nextTabIndex);
          loadLessonTab(nextTab);
        }
      }
    }

    setCopiedLessonForFolderPaste(null);
  };

  const exportSettings = async () => {
    const syncedTabs = buildSyncedLessonTabs();
    const syncedLessonFolders = lessonFolders.map((folder, idx) =>
      idx === activeLessonFolderIndex
        ? { ...folder, lessonTabs: syncedTabs, activeLessonTabIndex }
        : folder
    );
    const syncedPictoSets = pictoSets.map((set, idx) =>
      idx === activePictoSetIndex
        ? {
            ...set,
            pictograms,
            currentIndex: 0,
          }
        : { ...set, currentIndex: 0 }
    );
    const payload = {
      version: 1,
      exportedAt: new Date().toISOString(),
      settings: {
        appBg,
        pictoSets: syncedPictoSets,
        activePictoSetIndex,
        pictograms,
        currentIndex: 0,
        lessonFolders: syncedLessonFolders,
        activeLessonFolderIndex,
        lessonTabs: syncedTabs,
        activeLessonTabIndex,
        lessonGoal,
        showLessonGoal,
        details,
        extraInstructionBlocks,
        showDetails,
        showLessonMenuButtons,
        showLessonFoldersPanel,
        showPlaceholders,
        showLessonManagementEnabled,
        rememberDisplayPositionsPerLesson,
        showLessonManagementIcons,
        showLessonTabSectionIcons,
        showTimerLast30Red,
        showChoicePictoSetSwitcher,
        showChoiceLessonSwitcher,
        showChoiceLessonFolderSwitcher,
        showChoiceLogo,
        displayScaleStep,
        spoorboekje,
        showSpoorboekje,
        spoorState,
        timerMinutes,
      },
    };

    const datePart = new Date().toISOString().slice(0, 10);
    const fileName = `pictotimer-export-${datePart}.picto`;
    const json = JSON.stringify(payload, null, 2);

    try {
      const showSaveFilePicker = (
        window as Window & {
          showSaveFilePicker?: (options: unknown) => Promise<{
            createWritable: () => Promise<{ write: (contents: string) => Promise<void>; close: () => Promise<void> }>;
          }>;
        }
      ).showSaveFilePicker;
      if (typeof showSaveFilePicker === "function") {
        const handle = await showSaveFilePicker({
          suggestedName: fileName,
          types: [
            {
              description: "PictoTimer bestand",
              accept: { "application/x-pictotimer": [".picto"] },
            },
          ],
        });
        const writable = await handle.createWritable();
        await writable.write(json);
        await writable.close();
        showImportExportFeedback("Export opgeslagen");
        return;
      }
    } catch (error: unknown) {
      // Bij annuleren niet alsnog downloaden.
      if (error instanceof DOMException && error.name === "AbortError") {
        showImportExportFeedback("Export geannuleerd");
        return;
      }
      // Alleen bij echte fout fallback naar reguliere browser-download.
    }

    const blob = new Blob([json], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    showImportExportFeedback("Export gedownload");
  };

  const closeImportSelectionModal = () => {
    setShowImportSelectionModal(false);
    setPendingImportSettings(null);
    setPendingImportFileName("");
    setImportSelection({
      includePictoSets: true,
      includeSelectedPictoSetIds: [],
      includeLessons: true,
      includeSelectedLessonFolderIds: [],
      includeSelectedLessonTabIds: [],
      includeSettings: true,
    });
  };

  const closeImportSummaryModal = () => {
    setShowImportSummaryModal(false);
    setLastImportSummaryLines([]);
    setImportSummaryStatus("success");
    setImportSummaryActiveHighlightIndex(null);
  };

  const openImportSummaryModal = (lines: string[], status: "success" | "error") => {
    setImportSummaryStatus(status);
    setLastImportSummaryLines(lines);
    setShowImportSummaryModal(true);
  };

  useEffect(() => {
    if (!showImportSummaryModal || lastImportSummaryLines.length === 0) {
      setImportSummaryActiveHighlightIndex(null);
      return;
    }
    let index = 0;
    const timeouts: number[] = [];
    const runStep = () => {
      if (index >= lastImportSummaryLines.length) {
        setImportSummaryActiveHighlightIndex(null);
        return;
      }
      setImportSummaryActiveHighlightIndex(index);
      timeouts.push(
        window.setTimeout(() => {
          setImportSummaryActiveHighlightIndex((prev) => (prev === index ? null : prev));
          index += 1;
          runStep();
        }, 420)
      );
    };
    runStep();
    return () => {
      timeouts.forEach((id) => window.clearTimeout(id));
    };
  }, [showImportSummaryModal, lastImportSummaryLines]);

  const importSettings = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      const incoming = parsed?.settings;

      if (!incoming || (!Array.isArray(incoming.pictograms) && !Array.isArray(incoming.pictoSets))) {
        throw new Error("Ongeldig importbestand");
      }
      const importedSetIds =
        Array.isArray(incoming.pictoSets) && incoming.pictoSets.length > 0
          ? incoming.pictoSets.map((set: any, idx: number) =>
              typeof set?.id === "string" && set.id ? set.id : `import_set_${idx}`
            )
          : [];
      const importedLessonFoldersPreview =
        Array.isArray(incoming.lessonFolders) && incoming.lessonFolders.length > 0
          ? incoming.lessonFolders.map((folder: any, folderIdx: number) => {
              const folderId =
                typeof folder?.id === "string" && folder.id ? folder.id : `import_folder_${folderIdx}`;
              const rawTabs = Array.isArray(folder?.lessonTabs) ? folder.lessonTabs : [];
              return {
                id: folderId,
                lessons: rawTabs.map((tab: any, tabIdx: number) =>
                  typeof tab?.id === "string" && tab.id
                    ? `${folderId}::${tab.id}`
                    : `${folderId}::import_lesson_${tabIdx}`
                ),
              };
            })
          : Array.isArray(incoming.lessonTabs) && incoming.lessonTabs.length > 0
            ? [
                {
                  id: "import_folder_legacy_0",
                  lessons: incoming.lessonTabs.map((tab: any, tabIdx: number) =>
                    typeof tab?.id === "string" && tab.id
                      ? `import_folder_legacy_0::${tab.id}`
                      : `import_folder_legacy_0::import_lesson_${tabIdx}`
                  ),
                },
              ]
            : [{ id: "import_folder_legacy_0", lessons: ["import_folder_legacy_0::lesson_legacy"] }];
      setPendingImportSettings(incoming);
      setPendingImportFileName(file.name || "import.picto");
      setImportSelection({
        includePictoSets: true,
        includeSelectedPictoSetIds: importedSetIds,
        includeLessons: true,
        includeSelectedLessonFolderIds: importedLessonFoldersPreview.map((folder: { id: string; lessons: string[] }) => folder.id),
        includeSelectedLessonTabIds: importedLessonFoldersPreview.flatMap((folder: { id: string; lessons: string[] }) => folder.lessons),
        includeSettings: true,
      });
      setShowImportSelectionModal(true);
    } catch (error: unknown) {
      const message =
        error instanceof Error && error.message.trim() !== ""
          ? error.message
          : "Onbekende fout tijdens importeren.";
      openImportSummaryModal(["Import mislukt", `Oorzaak: ${message}`], "error");
    } finally {
      event.target.value = "";
    }
  };

  const applySelectedImport = () => {
    const incoming = pendingImportSettings;
    if (!incoming) return;
    const shouldImportPictoSets =
      importSelection.includePictoSets &&
      (pendingImportPictoSetsPreview.length <= 1 || importSelection.includeSelectedPictoSetIds.length > 0);
    const shouldImportLessons =
      importSelection.includeLessons &&
      pendingImportLessonFoldersPreview.some((folder) =>
        importSelection.includeSelectedLessonFolderIds.includes(folder.id) &&
        folder.lessons.some((lesson) => importSelection.includeSelectedLessonTabIds.includes(lesson.id))
      );
    let importedPictoSetCount = 0;
    let importedLessonFolderCount = 0;
    let importedLessonCount = 0;
    let importedSettings = false;
    let importedPictoSetsForApply: PictoSet[] | null = null;

    try {
      if (shouldImportPictoSets) {
        if (Array.isArray(incoming.pictoSets) && incoming.pictoSets.length > 0) {
          const sourcePictoSets = incoming.pictoSets.map((set: any, idx: number) => ({
            raw: set,
            id: typeof set?.id === "string" && set.id ? set.id : `import_set_${idx}`,
            index: idx,
          }));
          const filteredSourceSets = sourcePictoSets.filter((set: { raw: any; id: string; index: number }) =>
            importSelection.includeSelectedPictoSetIds.includes(set.id)
          );
          const resolvedSourceSets =
            sourcePictoSets.length <= 1 && filteredSourceSets.length === 0 ? sourcePictoSets : filteredSourceSets;
          if (resolvedSourceSets.length === 0) {
            // Niets geselecteerd voor dit onderdeel: dit onderdeel wordt overgeslagen.
          } else {
          const importedPictoSets = resolvedSourceSets.map(
            (set: { raw: any; id: string; index: number }, idx: number) => normalizePictoSet(set.raw, idx)
          );
          const importedActiveSourceIndex =
            typeof incoming.activePictoSetIndex === "number"
              ? Math.max(0, Math.min(incoming.activePictoSetIndex, sourcePictoSets.length - 1))
              : 0;
          const activeMatchIndex = resolvedSourceSets.findIndex(
            (set: { raw: any; id: string; index: number }) => set.index === importedActiveSourceIndex
          );
          const importedActivePictoSetIndex = activeMatchIndex >= 0 ? activeMatchIndex : 0;
          const activeSet = importedPictoSets[importedActivePictoSetIndex] ?? importedPictoSets[0];
          runWithPausedPictoSetSync(() => {
            setPictoSets(importedPictoSets);
            setActivePictoSetIndex(importedActivePictoSetIndex);
            setPictograms(activeSet.pictograms);
            setCurrentIndex(activeSet.currentIndex);
          });
          importedPictoSetsForApply = importedPictoSets;
          importedPictoSetCount = importedPictoSets.length;
          }
        } else {
          const importedPictograms = normalizePictograms(incoming.pictograms);
          if (importedPictograms.length === 0) {
            throw new Error("Ongeldig importbestand");
          }
          const importedIndex = Math.min(defaultPictogramIndex, Math.max(0, importedPictograms.length - 1));
          const importedPictoSets: PictoSet[] = [
            {
              id: `pictoset_${Date.now()}_0`,
              name: "PictoSet 1",
              pictograms: importedPictograms,
              currentIndex: importedIndex,
            },
          ];
          runWithPausedPictoSetSync(() => {
            setCurrentIndex(importedIndex);
            setPictoSets(importedPictoSets);
            setActivePictoSetIndex(0);
            setPictograms(importedPictograms);
          });
          importedPictoSetsForApply = importedPictoSets;
          importedPictoSetCount = 1;
        }
      }

      if (shouldImportLessons) {
        if (Array.isArray(incoming.lessonFolders) && incoming.lessonFolders.length > 0) {
          const importedFolders = incoming.lessonFolders
            .map((folder: any, idx: number) => {
              const folderId =
                typeof folder?.id === "string" && folder.id ? folder.id : `import_folder_${idx}`;
              if (!importSelection.includeSelectedLessonFolderIds.includes(folderId)) return null;
              const rawTabs = Array.isArray(folder?.lessonTabs) ? folder.lessonTabs : [];
              const filteredRawTabs = rawTabs.filter((tab: any, tabIdx: number) => {
                const tabKey =
                  typeof tab?.id === "string" && tab.id
                    ? `${folderId}::${tab.id}`
                    : `${folderId}::import_lesson_${tabIdx}`;
                return importSelection.includeSelectedLessonTabIds.includes(tabKey);
              });
              if (filteredRawTabs.length === 0) return null;
              return normalizeLessonFolder({ ...folder, lessonTabs: filteredRawTabs }, idx);
            })
            .filter(Boolean) as LessonFolder[];
          if (importedFolders.length > 0) {
            const importedFolderIndex =
              typeof incoming.activeLessonFolderIndex === "number"
                ? Math.max(0, Math.min(incoming.activeLessonFolderIndex, importedFolders.length - 1))
                : 0;
            const activeFolder = importedFolders[importedFolderIndex] ?? importedFolders[0];
            const importedTabIndex = Math.max(
              0,
              Math.min(activeFolder.activeLessonTabIndex, activeFolder.lessonTabs.length - 1)
            );
            setLessonFolders(importedFolders);
            setActiveLessonFolderIndex(importedFolderIndex);
            setLessonTabs(activeFolder.lessonTabs);
            setActiveLessonTabIndex(importedTabIndex);
            loadLessonTab(activeFolder.lessonTabs[importedTabIndex] ?? activeFolder.lessonTabs[0], importedPictoSetsForApply ?? undefined);
            setLastLessonUndo(null);
            importedLessonFolderCount = importedFolders.length;
            importedLessonCount = importedFolders.reduce((sum, folder) => sum + folder.lessonTabs.length, 0);
          }
        } else if (Array.isArray(incoming.lessonTabs) && incoming.lessonTabs.length > 0) {
          const importedTabs = incoming.lessonTabs
            .filter((tab: any, idx: number) => {
              const tabKey =
                typeof tab?.id === "string" && tab.id
                  ? `import_folder_legacy_0::${tab.id}`
                  : `import_folder_legacy_0::import_lesson_${idx}`;
              return (
                importSelection.includeSelectedLessonFolderIds.includes("import_folder_legacy_0") &&
                importSelection.includeSelectedLessonTabIds.includes(tabKey)
              );
            })
            .map((tab: any, idx: number) => normalizeLessonTab(tab, idx));
          if (importedTabs.length > 0) {
            const importedIndex =
              typeof incoming.activeLessonTabIndex === "number"
                ? Math.max(0, Math.min(incoming.activeLessonTabIndex, importedTabs.length - 1))
                : 0;
            const migratedFolder: LessonFolder = {
              id: `lesson_folder_${Date.now()}_0`,
              name: "Map 1",
              color: "#e5d8b8",
              iconKey: pickRandomLessonTabIconKey(),
              lessonTabs: importedTabs,
              activeLessonTabIndex: importedIndex,
            };
            setLessonFolders([migratedFolder]);
            setActiveLessonFolderIndex(0);
            setLessonTabs(importedTabs);
            setActiveLessonTabIndex(importedIndex);
            loadLessonTab(importedTabs[importedIndex], importedPictoSetsForApply ?? undefined);
            setLastLessonUndo(null);
            importedLessonFolderCount = 1;
            importedLessonCount = importedTabs.length;
          }
        } else {
          const includeLegacyLesson =
            importSelection.includeSelectedLessonFolderIds.includes("import_folder_legacy_0") &&
            importSelection.includeSelectedLessonTabIds.includes("import_folder_legacy_0::lesson_legacy");
          if (includeLegacyLesson) {
            const legacyTab = normalizeLessonTab(
              {
                id: "lesson_legacy",
                name: "Les 1",
                lessonGoal: incoming.lessonGoal,
                showLessonGoal: incoming.showLessonGoal,
                details: incoming.details,
                extraInstructionBlocks: incoming.extraInstructionBlocks,
                detailsExtra: incoming.detailsExtra,
                showDetails: incoming.showDetails,
                spoorboekje: incoming.spoorboekje,
                showSpoorboekje: incoming.showSpoorboekje,
                spoorState: incoming.spoorState,
              },
              0
            );
            const migratedFolder: LessonFolder = {
              id: `lesson_folder_${Date.now()}_0`,
              name: "Map 1",
              color: "#e5d8b8",
              iconKey: pickRandomLessonTabIconKey(),
              lessonTabs: [legacyTab],
              activeLessonTabIndex: 0,
            };
            setLessonFolders([migratedFolder]);
            setActiveLessonFolderIndex(0);
            setLessonTabs([legacyTab]);
            setActiveLessonTabIndex(0);
            loadLessonTab(legacyTab, importedPictoSetsForApply ?? undefined);
            setLastLessonUndo(null);
            importedLessonFolderCount = 1;
            importedLessonCount = 1;
          }
        }
      }

      if (importSelection.includeSettings) {
        setAppBg(
          typeof incoming.appBg === "string" && backgroundPalette.includes(incoming.appBg)
            ? incoming.appBg
            : defaultAppBg
        );
        setShowLessonFoldersPanel(
          typeof incoming.showLessonFoldersPanel === "boolean" ? incoming.showLessonFoldersPanel : true
        );
        setShowPlaceholders(typeof incoming.showPlaceholders === "boolean" ? incoming.showPlaceholders : true);
        setShowLessonManagementEnabled(
          typeof incoming.showLessonManagementEnabled === "boolean" ? incoming.showLessonManagementEnabled : true
        );
        setRememberDisplayPositionsPerLesson(
          typeof incoming.rememberDisplayPositionsPerLesson === "boolean"
            ? incoming.rememberDisplayPositionsPerLesson
            : true
        );
        setShowLessonManagementIcons(
          typeof incoming.showLessonManagementIcons === "boolean" ? incoming.showLessonManagementIcons : true
        );
        setShowLessonTabSectionIcons(
          typeof incoming.showLessonTabSectionIcons === "boolean" ? incoming.showLessonTabSectionIcons : true
        );
        setShowTimerLast30Red(typeof incoming.showTimerLast30Red === "boolean" ? incoming.showTimerLast30Red : true);
        setShowChoicePictoSetSwitcher(
          typeof incoming.showChoicePictoSetSwitcher === "boolean" ? incoming.showChoicePictoSetSwitcher : true
        );
        setShowChoiceLessonSwitcher(
          typeof incoming.showChoiceLessonSwitcher === "boolean" ? incoming.showChoiceLessonSwitcher : true
        );
        setShowChoiceLessonFolderSwitcher(
          typeof incoming.showChoiceLessonFolderSwitcher === "boolean" ? incoming.showChoiceLessonFolderSwitcher : true
        );
        setShowChoiceLogo(typeof incoming.showChoiceLogo === "boolean" ? incoming.showChoiceLogo : true);
        setDisplayScaleStep(
          typeof incoming.displayScaleStep === "number" && displayScaleSteps.includes(incoming.displayScaleStep)
            ? incoming.displayScaleStep
            : 0
        );
        setTimerMinutes(typeof incoming.timerMinutes === "number" ? Math.max(0, incoming.timerMinutes) : 0);
        setSecondsLeft(null);
        setIsRunning(false);
        importedSettings = true;
      }

      const summaryLines: string[] = [];
      if (importedPictoSetCount > 0) {
        summaryLines.push(
          `PictoSets: ${importedPictoSetCount} ${importedPictoSetCount === 1 ? "set" : "sets"}`
        );
      }
      if (importedLessonFolderCount > 0 || importedLessonCount > 0) {
        summaryLines.push(
          `Lesbeheer: ${importedLessonFolderCount} ${importedLessonFolderCount === 1 ? "map" : "mappen"}, ${importedLessonCount} ${importedLessonCount === 1 ? "les" : "lessen"}`
        );
      }
      if (importedSettings) {
        summaryLines.push("Instellingen: geïmporteerd");
      }

      closeImportSelectionModal();
      openImportSummaryModal(summaryLines.length > 0 ? summaryLines : ["Geen onderdelen geïmporteerd"], "success");
      // Importoverzicht toont de bevestiging; geen extra toast nodig.
    } catch (error: unknown) {
      const message =
        error instanceof Error && error.message.trim() !== ""
          ? error.message
          : "Onbekende fout tijdens importeren.";
      closeImportSelectionModal();
      openImportSummaryModal(["Import mislukt", `Oorzaak: ${message}`], "error");
    }
  };

  const updateSelectedLabel = (newLabel: string) => {
    setPictograms((prev) =>
      prev.map((pic, i) => (i === currentIndex ? { ...pic, label: newLabel } : pic))
    );
  };

  const applyPictoSetForLesson = (pictoSetId: string, sourcePictoSets: PictoSet[] = pictoSets) => {
    if (!sourcePictoSets.length) return;
    const targetIndex = sourcePictoSets.findIndex((set) => set.id === pictoSetId);
    const resolvedIndex = targetIndex >= 0 ? targetIndex : 0;
    const nextSet = sourcePictoSets[resolvedIndex];
    if (!nextSet) return;
    setActivePictoSetIndex(resolvedIndex);
    setPictograms(nextSet.pictograms);
    setCurrentIndex(Math.max(0, Math.min(nextSet.currentIndex, Math.max(0, nextSet.pictograms.length - 1))));
  };

  const updateActiveLessonTabPictoSetId = (pictoSetId: string) => {
    setLessonTabs((prev) =>
      prev.map((tab, i) => (i === activeLessonTabIndex ? { ...tab, pictoSetId } : tab))
    );
    applyPictoSetForLesson(pictoSetId);
  };

  const selectPictoSet = (index: number) => {
    const nextSet = pictoSets[index];
    if (!nextSet) return;
    setActivePictoSetIndex(index);
    setPictograms(nextSet.pictograms);
    setCurrentIndex(Math.max(0, Math.min(nextSet.currentIndex, Math.max(0, nextSet.pictograms.length - 1))));
    setShowQuickMenu(false);
  };

  const selectPictoSetInEditor = (index: number) => {
    if (index === activePictoSetIndex) return;
    const nextSet = pictoSets[index];
    if (!nextSet) return;
    setActivePictoSetIndex(index);
    setPictograms(nextSet.pictograms);
    setCurrentIndex(Math.max(0, Math.min(nextSet.currentIndex, Math.max(0, nextSet.pictograms.length - 1))));
  };

  const movePictoSet = (direction: -1 | 1) => {
    if (pictoSets.length <= 1) return;
    const from = activePictoSetIndex;
    const to = from + direction;
    if (to < 0 || to >= pictoSets.length) return;
    const updatedSets = [...pictoSets];
    const [movedSet] = updatedSets.splice(from, 1);
    updatedSets.splice(to, 0, movedSet);
    const nextActiveSet = updatedSets[to];
    if (!nextActiveSet) return;
    setPictoSets(updatedSets);
    setActivePictoSetIndex(to);
    setPictograms(nextActiveSet.pictograms);
    setCurrentIndex(Math.max(0, Math.min(nextActiveSet.currentIndex, Math.max(0, nextActiveSet.pictograms.length - 1))));
  };

  const createRandomPictoForNewSet = () => {
    const randomKey = curatedIconKeys[Math.floor(Math.random() * curatedIconKeys.length)];
    const randomColor = palette[Math.floor(Math.random() * palette.length)];
    return {
      id: `pic_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
      label: "Nieuw pictogram",
      iconKey: randomKey,
      bg: randomColor,
    };
  };

  const addPictoSetInEditor = () => {
    const nextIndex = pictoSets.length;
    const firstPicto = createRandomPictoForNewSet();
    const newSet: PictoSet = {
      id: `pictoset_${Date.now()}_${nextIndex}`,
      name: `PictoSet ${nextIndex + 1}`,
      pictograms: [firstPicto],
      currentIndex: 0,
    };
    setPictoSets((prev) => [...prev, newSet]);
    setActivePictoSetIndex(nextIndex);
    setPictograms(newSet.pictograms);
    setCurrentIndex(newSet.currentIndex);
  };

  const deletePictoSetInEditor = (indexToDelete: number) => {
    if (pictoSets.length <= 1) return;
    if (indexToDelete < 0 || indexToDelete >= pictoSets.length) return;

    const nextSets = pictoSets.filter((_, idx) => idx !== indexToDelete);
    const nextActiveIndex =
      indexToDelete < activePictoSetIndex
        ? activePictoSetIndex - 1
        : indexToDelete === activePictoSetIndex
          ? Math.max(0, activePictoSetIndex - 1)
          : activePictoSetIndex;

    const nextActiveSet = nextSets[nextActiveIndex] ?? nextSets[0];
    if (!nextActiveSet) return;

    setPictoSets(nextSets);
    setActivePictoSetIndex(nextActiveIndex);
    setPictograms(nextActiveSet.pictograms);
    setCurrentIndex(
      Math.max(0, Math.min(nextActiveSet.currentIndex, Math.max(0, nextActiveSet.pictograms.length - 1)))
    );
  };

  const copySelectedPictogramForSetPaste = () => {
    const pic = pictograms[currentIndex];
    if (!pic) return;
    const nextCopyPayload = {
      label: pic.label,
      iconKey: pic.iconKey,
      bg: pic.bg,
    };
    if (
      copiedPictoForSetPaste &&
      copiedPictoForSetPaste.label === nextCopyPayload.label &&
      copiedPictoForSetPaste.iconKey === nextCopyPayload.iconKey &&
      copiedPictoForSetPaste.bg === nextCopyPayload.bg
    ) {
      setCopiedPictoForSetPaste(null);
      return;
    }
    if (!showEditorPictoSetsPanel) {
      setShowEditorPictoSetsPanel(true);
    }
    setCopiedPictoForSetPaste({
      ...nextCopyPayload,
    });
  };

  const pastePictogramIntoSet = (targetSetIndex: number) => {
    if (!copiedPictoForSetPaste) return;
    if (targetSetIndex < 0 || targetSetIndex >= pictoSets.length) return;

    const pastedPic = {
      ...copiedPictoForSetPaste,
      id: `pic_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    };

    const nextSets = pictoSets.map((set, idx) => {
      if (idx !== targetSetIndex) return set;
      const nextPictograms = [...set.pictograms, pastedPic];
      return {
        ...set,
        pictograms: nextPictograms,
        currentIndex:
          idx === activePictoSetIndex
            ? nextPictograms.length - 1
            : Math.max(0, Math.min(set.currentIndex, nextPictograms.length - 1)),
      };
    });

    setPictoSets(nextSets);

    if (targetSetIndex === activePictoSetIndex) {
      const activeSet = nextSets[targetSetIndex];
      if (activeSet) {
        setPictograms(activeSet.pictograms);
        setCurrentIndex(activeSet.pictograms.length - 1);
      }
    }

    setCopiedPictoForSetPaste(null);
  };

  const cancelPictoSetEdit = () => {
    // placeholder: submenu bewerking is verwijderd, maar deze helper sluit nog open UI-states elders centraal af
  };

  const startEditingEditorPictoSetName = (setIndex: number) => {
    const set = pictoSets[setIndex];
    if (!set) return;
    setEditingEditorPictoSetNameIndex(setIndex);
    setEditingEditorPictoSetNameValue(set.name || `PictoSet ${setIndex + 1}`);
  };

  const commitEditingEditorPictoSetName = () => {
    if (editingEditorPictoSetNameIndex === null) return;
    const index = editingEditorPictoSetNameIndex;
    const fallbackName = `PictoSet ${index + 1}`;
    const nextName = editingEditorPictoSetNameValue.trim() || fallbackName;
    setPictoSets((prev) =>
      prev.map((set, idx) => (idx === index ? { ...set, name: nextName } : set))
    );
    setEditingEditorPictoSetNameIndex(null);
    setEditingEditorPictoSetNameValue("");
  };

  const cancelEditingEditorPictoSetName = () => {
    setEditingEditorPictoSetNameIndex(null);
    setEditingEditorPictoSetNameValue("");
  };

  const updateSelectedColor = (newColor: string) => {
    setPictograms((prev) =>
      prev.map((pic, i) => (i === currentIndex ? { ...pic, bg: newColor } : pic))
    );
  };

  const updateSelectedIcon = (iconKey: string) => {
    setPictograms((prev) =>
      prev.map((pic, i) => (i === currentIndex ? { ...pic, iconKey } : pic))
    );
  };

  const deleteSelectedPictogram = () => {
    if (pictograms.length <= 1) return;
    setPictograms((prev) => prev.filter((_, i) => i !== currentIndex));
    setCurrentIndex((prev) => (prev === 0 ? 0 : prev - 1));
  };

  const moveSelectedPictogram = (direction: -1 | 1) => {
    setPictograms((prev) => {
      if (prev.length <= 1) return prev;
      const from = currentIndex;
      const to = from + direction;
      if (to < 0 || to >= prev.length) return prev;
      const updated = [...prev];
      const [item] = updated.splice(from, 1);
      updated.splice(to, 0, item);
      setCurrentIndex(to);
      return updated;
    });
  };

  const startEditorPictogramListDrag = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    const target = e.target as HTMLElement;
    if (target.closest("input, textarea, select")) return;
    const scroller = editorPictogramListScrollerRef.current;
    if (!scroller) return;

    const startY = e.clientY;
    const startScrollTop = scroller.scrollTop;
    let moved = false;
    setIsEditorPictogramListDragging(true);
    editorPictogramListSuppressClickRef.current = false;

    const cleanup = () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", onMouseUp);
      editorPictogramListDragCleanupRef.current = null;
      setIsEditorPictogramListDragging(false);
    };

    const onMouseMove = (event: MouseEvent) => {
      const deltaY = event.clientY - startY;
      if (Math.abs(deltaY) > 3) {
        moved = true;
        editorPictogramListSuppressClickRef.current = true;
      }
      scroller.scrollTop = startScrollTop - deltaY;
      event.preventDefault();
    };

    const onMouseUp = () => {
      cleanup();
      if (moved) {
        window.setTimeout(() => {
          editorPictogramListSuppressClickRef.current = false;
        }, 0);
      }
    };

    if (editorPictogramListDragCleanupRef.current) {
      editorPictogramListDragCleanupRef.current();
    }
    editorPictogramListDragCleanupRef.current = cleanup;
    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", onMouseUp);
    e.preventDefault();
  };

  const startIconPickerDrag = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.button !== 0 || totalPages <= 1) return;
    const startX = e.clientX;
    let moved = false;
    let switchedPage = false;
    setIsIconPickerDragging(true);
    iconPickerSuppressClickRef.current = false;

    const cleanup = () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", onMouseUp);
      iconPickerDragCleanupRef.current = null;
      setIsIconPickerDragging(false);
    };

    const onMouseMove = (event: MouseEvent) => {
      const deltaX = event.clientX - startX;
      if (Math.abs(deltaX) > 4) {
        moved = true;
        iconPickerSuppressClickRef.current = true;
      }
      event.preventDefault();
    };

    const onMouseUp = (event: MouseEvent) => {
      const deltaX = event.clientX - startX;
      if (Math.abs(deltaX) >= 36) {
        switchedPage = true;
        if (deltaX < 0) {
          setEditorPage((p) => Math.min(totalPages - 1, p + 1));
        } else {
          setEditorPage((p) => Math.max(0, p - 1));
        }
      }
      cleanup();
      if (moved || switchedPage) {
        window.setTimeout(() => {
          iconPickerSuppressClickRef.current = false;
        }, 0);
      }
    };

    if (iconPickerDragCleanupRef.current) {
      iconPickerDragCleanupRef.current();
    }
    iconPickerDragCleanupRef.current = cleanup;
    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", onMouseUp);
    e.preventDefault();
  };

  const addNewPictogram = () => {
    const randomKey = curatedIconKeys[Math.floor(Math.random() * curatedIconKeys.length)];
    const randomColor = palette[Math.floor(Math.random() * palette.length)];

    const newPic = {
      id: `pic_${Date.now()}`,
      label: "Nieuw pictogram",
      iconKey: randomKey,
      bg: randomColor,
    };

    setPictograms((prev) => {
      const updated = [...prev, newPic];
      setCurrentIndex(updated.length - 1);
      return updated;
    });
  };

  const resetAllSettings = () => {
    const defaultPictoSetsState = buildDefaultPictoSets();
    const defaultActiveSet =
      defaultPictoSetsState.pictoSets[defaultPictoSetsState.activePictoSetIndex] ?? defaultPictoSetsState.pictoSets[0];
    const resetTab: LessonTab = {
      id: `lesson_${Date.now()}_0`,
      name: "Les 1",
      color: "#c9ada7",
      iconKey: "Detective",
      pictoSetId: defaultActiveSet?.id || "",
      lessonGoalTitle: "LESDOEL",
      detailsTitle: getDefaultLesinhoudTitle(1),
      spoorboekjeTitle: "SPOORBOEKJE",
      lessonGoalEnabled: false,
      detailsEnabled: false,
      spoorboekjeEnabled: false,
      lessonGoal: "",
      showLessonGoal: true,
      details: "",
      extraInstructionBlocks: [],
      showDetails: true,
      spoorboekje: "",
      showSpoorboekje: true,
      lessonGoalExpanded: false,
      detailsExpanded: false,
      spoorboekjeExpanded: false,
      detailsPanelWidthOverrideRem: null,
      detailsPanelHeightOverrideRem: null,
      spoorboekjePanelWidthOverrideRem: null,
      spoorboekjePanelHeightOverrideRem: null,
      spoorState: {},
      displaySectionPositions: {
        timer: { x: 0, y: 0 },
        lessonGoal: { x: 0, y: 0 },
        details: { x: 0, y: 0 },
        spoorboekje: { x: 0, y: 0 },
      },
    };
    setAppBg(defaultAppBg);
    runWithPausedPictoSetSync(() => {
      setPictoSets(defaultPictoSetsState.pictoSets);
      setActivePictoSetIndex(defaultPictoSetsState.activePictoSetIndex);
      setPictograms(defaultActiveSet?.pictograms || []);
      setCurrentIndex(defaultActiveSet?.currentIndex || 0);
    });
    const resetFolder: LessonFolder = {
      id: `lesson_folder_${Date.now()}_0`,
      name: "Map 1",
      color: "#d6c29a",
      iconKey: "ThumbsUp",
      lessonTabs: [resetTab],
      activeLessonTabIndex: 0,
    };
    setLessonFolders([resetFolder]);
    setActiveLessonFolderIndex(0);
    setLessonTabs([resetTab]);
    setActiveLessonTabIndex(0);
    setDisplayDetailsPanelWidthOverrideRem(resetTab.detailsPanelWidthOverrideRem ?? null);
    setDisplayDetailsPanelHeightOverrideRem(resetTab.detailsPanelHeightOverrideRem ?? null);
    setDisplaySpoorPanelWidthOverrideRem(resetTab.spoorboekjePanelWidthOverrideRem ?? null);
    setDisplaySpoorPanelHeightOverrideRem(resetTab.spoorboekjePanelHeightOverrideRem ?? null);
    setLessonGoalTitle(resetTab.lessonGoalTitle);
    setDetailsTitle(resetTab.detailsTitle);
    setSpoorboekjeTitle(resetTab.spoorboekjeTitle);
    setLessonGoalEnabled(resetTab.lessonGoalEnabled);
    setDetailsEnabled(resetTab.detailsEnabled);
    setSpoorboekjeEnabled(resetTab.spoorboekjeEnabled);
    setLessonGoal(resetTab.lessonGoal);
    setShowLessonGoalEditorContent(false);
    setShowLessonGoal(resetTab.showLessonGoal);
    setDetails(resetTab.details);
    setExtraInstructionBlocks(resetTab.extraInstructionBlocks ?? []);
    setShowDetailsEditorContent(false);
    setShowDetails(resetTab.showDetails);
    setSpoorboekje(resetTab.spoorboekje);
    setShowSpoorboekjeEditorContent(false);
    setShowSpoorboekje(resetTab.showSpoorboekje);
    setSpoorState(resetTab.spoorState);
    setDisplaySectionPositions(resetTab.displaySectionPositions);
    setLastLessonUndo(null);
    setShowLessonFoldersPanel(true);
    setShowPlaceholders(true);
    setShowLessonManagementEnabled(true);
    setRememberDisplayPositionsPerLesson(true);
    setShowLessonManagementIcons(true);
    setShowLessonTabSectionIcons(true);
    setShowTimerLast30Red(true);
    setShowChoicePictoSetSwitcher(true);
    setShowChoiceLessonSwitcher(true);
    setShowChoiceLessonFolderSwitcher(true);
    setShowChoiceLogo(true);
    setDisplayScaleStep(0);
    setTimerMinutes(defaultTimerMinutes);
    setSecondsLeft(null);
    setIsRunning(false);
    localStorage.removeItem("appBg");
    localStorage.removeItem("showLessonMenuButtons");
    localStorage.removeItem("showLessonFolders");
    localStorage.removeItem("lessonMenuState");
    localStorage.removeItem("showPlaceholders");
    localStorage.removeItem("showLessonManagementEnabled");
    localStorage.removeItem("rememberDisplayPositionsPerLesson");
    localStorage.removeItem("showLessonManagementIcons");
    localStorage.removeItem("showLessonTabSectionIcons");
    localStorage.removeItem("showTimerLast30Red");
    localStorage.removeItem("showChoicePictoSetSwitcher");
    localStorage.removeItem("showChoiceLessonSwitcher");
    localStorage.removeItem("showChoiceLessonFolderSwitcher");
    localStorage.removeItem("showChoiceLogo");
    localStorage.removeItem("displayScaleStep");
    localStorage.removeItem("pictograms");
    localStorage.removeItem("pictoSetsState");
  };

  const toggleAllLessonSections = () => {
    const nextVisibility = !allLessonSectionsVisible;
    if (showLessonGoalCard) setShowLessonGoal(nextVisibility);
    if (showDetailsCard) setShowDetails(nextVisibility);
    if (showSpoorboekjeCard) setShowSpoorboekje(nextVisibility);
    setExtraInstructionBlocks((prev) => prev.map((block) => ({ ...block, show: nextVisibility })));
  };

  const clearAllLessonSections = () => {
    saveLessonUndoSnapshot();
    setLessonGoal("");
    setDetails("");
    setExtraInstructionBlocks([]);
    setSpoorboekje("");
    setSpoorState({});
    setShowLessonGoalEditorContent(false);
    setShowDetailsEditorContent(false);
    setShowSpoorboekjeEditorContent(false);
  };

  const handleToggleLessonManagementEnabled = () => {
    if (showLessonManagementEnabled) {
      setShowLessonManagementDisableConfirm(true);
      return;
    }
    setShowLessonManagementEnabled(true);
  };

  const confirmDisableLessonManagement = () => {
    setShowLessonManagementEnabled(false);
    setShowLessonManagementDisableConfirm(false);
  };

  const startDisplaySectionDrag = (
    section: DisplaySectionKey,
    e: React.MouseEvent,
    element: HTMLDivElement | null
  ) => {
    if (fullscreen === false || !element || !activeDisplayRootRef.current) return;
    if (e.button !== 0) return;
    const containerRect = activeDisplayRootRef.current.getBoundingClientRect();
    const startRect = element.getBoundingClientRect();
    const origin = displaySectionPositions[section];
    displayDragStateRef.current = {
      section,
      startPointerX: e.clientX,
      startPointerY: e.clientY,
      originX: origin.x,
      originY: origin.y,
      scale: getDisplayScaleFactor(displayScaleStep),
      startRect,
      containerRect,
      activated: false,
    };
  };

  const startDisplayExtraInstructionDrag = (
    id: string,
    e: React.MouseEvent,
    element: HTMLDivElement | null
  ) => {
    if (fullscreen === false || !element || !activeDisplayRootRef.current) return;
    if (e.button !== 0) return;
    const containerRect = activeDisplayRootRef.current.getBoundingClientRect();
    const startRect = element.getBoundingClientRect();
    const origin = extraInstructionBlocks.find((block) => block.id === id)?.displayPosition ?? { x: 0, y: 0 };
    displayExtraDragStateRef.current = {
      id,
      startPointerX: e.clientX,
      startPointerY: e.clientY,
      originX: origin.x,
      originY: origin.y,
      scale: getDisplayScaleFactor(displayScaleStep),
      startRect,
      containerRect,
      activated: false,
    };
  };

  const getDisplayBoundsCorrection = (rect: DOMRect, containerRect: DOMRect) => {
    const edgePaddingX = 10;
    const edgePaddingY = 8;
    let dx = 0;
    let dy = 0;

    if (rect.left < containerRect.left + edgePaddingX) {
      dx = containerRect.left + edgePaddingX - rect.left;
    } else if (rect.right > containerRect.right - edgePaddingX) {
      dx = containerRect.right - edgePaddingX - rect.right;
    }

    if (rect.top < containerRect.top + edgePaddingY) {
      dy = containerRect.top + edgePaddingY - rect.top;
    } else if (rect.bottom > containerRect.bottom - edgePaddingY) {
      dy = containerRect.bottom - edgePaddingY - rect.bottom;
    }

    return { dx, dy };
  };

  useEffect(() => {
    if (!fullscreen) {
      displayBoundsRecoveryDoneRef.current = false;
    }
  }, [fullscreen]);

  useEffect(() => {
    if (!fullscreen || !activeDisplayRootRef.current) return;
    if (displayBoundsRecoveryDoneRef.current) return;
    displayBoundsRecoveryDoneRef.current = true;

    const raf = window.requestAnimationFrame(() => {
      const containerRect = activeDisplayRootRef.current?.getBoundingClientRect();
      if (!containerRect) return;
      const scale = getDisplayScaleFactor(displayScaleStep);
      if (!Number.isFinite(scale) || scale <= 0) return;

      const sectionRefs: Array<{ key: DisplaySectionKey; el: HTMLDivElement | null }> = [
        { key: "timer", el: displayTimerPanelRef.current },
        { key: "lessonGoal", el: displayLessonGoalPanelRef.current },
        { key: "details", el: displayDetailsPanelRef.current },
        { key: "spoorboekje", el: displaySpoorboekjePanelRef.current },
      ];

      setDisplaySectionPositions((prev) => {
        let changed = false;
        const next = { ...prev };
        sectionRefs.forEach(({ key, el }) => {
          if (!el) return;
          const rect = el.getBoundingClientRect();
          const { dx, dy } = getDisplayBoundsCorrection(rect, containerRect);
          if (Math.abs(dx) < 1 && Math.abs(dy) < 1) return;
          const offsetX = Math.round(dx / scale);
          const offsetY = Math.round(dy / scale);
          if (offsetX === 0 && offsetY === 0) return;
          next[key] = {
            x: next[key].x + offsetX,
            y: next[key].y + offsetY,
          };
          changed = true;
        });
        return changed ? next : prev;
      });

      setExtraInstructionBlocks((prev) => {
        let changed = false;
        const next = prev.map((block) => {
          const el = displayExtraInstructionPanelRefs.current[block.id];
          if (!el) return block;
          const rect = el.getBoundingClientRect();
          const { dx, dy } = getDisplayBoundsCorrection(rect, containerRect);
          if (Math.abs(dx) < 1 && Math.abs(dy) < 1) return block;
          const offsetX = Math.round(dx / scale);
          const offsetY = Math.round(dy / scale);
          if (offsetX === 0 && offsetY === 0) return block;
          changed = true;
          return {
            ...block,
            displayPosition: {
              x: block.displayPosition.x + offsetX,
              y: block.displayPosition.y + offsetY,
            },
          };
        });
        return changed ? next : prev;
      });
    });

    return () => window.cancelAnimationFrame(raf);
  }, [
    fullscreen,
    displayScaleStep,
    activeLessonTabIndex,
    showLessonGoal,
    showDetails,
    showSpoorboekje,
  ]);

  useEffect(() => {
    if (!fullscreen || !activeDisplayRootRef.current || !showLessonManagementEnabled) {
      previousVisibleDisplayElementIdsRef.current = [];
      return;
    }

    const visibleIds: string[] = [];
    if (showLessonGoal && lessonGoal.trim() !== "") visibleIds.push("lessonGoal");
    if (showDetails && details.trim() !== "") visibleIds.push("details");
    if (showSpoorboekje && spoorboekje.trim() !== "") visibleIds.push("spoorboekje");
    extraInstructionBlocks.forEach((block) => {
      if (block.show && block.text.trim() !== "") visibleIds.push(`extra:${block.id}`);
    });

    const prevIds = previousVisibleDisplayElementIdsRef.current;
    if (prevIds.length === 0) {
      // Eerste meting van een fullscreen-sessie: niets automatisch verschuiven.
      previousVisibleDisplayElementIdsRef.current = visibleIds;
      return;
    }
    const newIds = visibleIds.filter((id) => !prevIds.includes(id));
    if (newIds.length === 0) {
      previousVisibleDisplayElementIdsRef.current = visibleIds;
      return;
    }

    const raf = window.requestAnimationFrame(() => {
      const containerRect = activeDisplayRootRef.current?.getBoundingClientRect();
      if (!containerRect) {
        previousVisibleDisplayElementIdsRef.current = visibleIds;
        return;
      }
      const scale = getDisplayScaleFactor(displayScaleStep);
      if (!Number.isFinite(scale) || scale <= 0) {
        previousVisibleDisplayElementIdsRef.current = visibleIds;
        return;
      }

      const getRectById = (id: string): DOMRect | null => {
        if (id === "lessonGoal") return displayLessonGoalPanelRef.current?.getBoundingClientRect() ?? null;
        if (id === "details") return displayDetailsPanelRef.current?.getBoundingClientRect() ?? null;
        if (id === "spoorboekje") return displaySpoorboekjePanelRef.current?.getBoundingClientRect() ?? null;
        if (id.startsWith("extra:")) {
          const blockId = id.slice("extra:".length);
          return displayExtraInstructionPanelRefs.current[blockId]?.getBoundingClientRect() ?? null;
        }
        return null;
      };

      const intersects = (a: DOMRect, b: DOMRect, gap = 6) =>
        a.left < b.right + gap &&
        a.right > b.left - gap &&
        a.top < b.bottom + gap &&
        a.bottom > b.top - gap;

      const moveElementByPixels = (id: string, dxPx: number, dyPx: number) => {
        if (Math.abs(dxPx) < 1 && Math.abs(dyPx) < 1) return;
        const offsetX = Math.round(dxPx / scale);
        const offsetY = Math.round(dyPx / scale);
        if (offsetX === 0 && offsetY === 0) return;
        if (id === "lessonGoal" || id === "details" || id === "spoorboekje") {
          const key = id as DisplaySectionKey;
          setDisplaySectionPositions((prev) => ({
            ...prev,
            [key]: {
              x: prev[key].x + offsetX,
              y: prev[key].y + offsetY,
            },
          }));
          return;
        }
        if (id.startsWith("extra:")) {
          const blockId = id.slice("extra:".length);
          setExtraInstructionBlocks((prev) =>
            prev.map((block) =>
              block.id === blockId
                ? {
                    ...block,
                    displayPosition: {
                      x: block.displayPosition.x + offsetX,
                      y: block.displayPosition.y + offsetY,
                    },
                  }
                : block
            )
          );
        }
      };

      const occupiedRects: DOMRect[] = visibleIds
        .filter((id) => !newIds.includes(id))
        .map((id) => getRectById(id))
        .filter((rect): rect is DOMRect => rect !== null);

      const topLeftTitleRect = displayTopLeftTitleRef.current?.getBoundingClientRect();
      if (topLeftTitleRect) occupiedRects.push(topLeftTitleRect);
      const pictoLabelRect = displayPictoLabelRef.current?.getBoundingClientRect();
      if (pictoLabelRect) occupiedRects.push(pictoLabelRect);

      newIds.forEach((id) => {
        const rect = getRectById(id);
        if (!rect) return;
        const overlaps = occupiedRects.some((other) => intersects(rect, other));
        if (!overlaps) {
          occupiedRects.push(rect);
          return;
        }

        let chosenDx = 0;
        let chosenDy = 0;
        const step = 44;
        let found = false;
        for (let radius = 1; radius <= 8 && !found; radius++) {
          for (let ix = -radius; ix <= radius && !found; ix++) {
            for (let iy = -radius; iy <= radius && !found; iy++) {
              if (Math.max(Math.abs(ix), Math.abs(iy)) !== radius) continue;
              const dx = ix * step;
              const dy = iy * step;
              const candidate: DOMRect = new DOMRect(
                rect.left + dx,
                rect.top + dy,
                rect.width,
                rect.height
              );
              const inside =
                candidate.left >= containerRect.left + 8 &&
                candidate.right <= containerRect.right - 8 &&
                candidate.top >= containerRect.top + 8 &&
                candidate.bottom <= containerRect.bottom - 8;
              if (!inside) continue;
              const collides = occupiedRects.some((other) => intersects(candidate, other));
              if (!collides) {
                chosenDx = dx;
                chosenDy = dy;
                found = true;
              }
            }
          }
        }

        if (found) {
          moveElementByPixels(id, chosenDx, chosenDy);
          occupiedRects.push(
            new DOMRect(rect.left + chosenDx, rect.top + chosenDy, rect.width, rect.height)
          );
        } else {
          occupiedRects.push(rect);
        }
      });

      previousVisibleDisplayElementIdsRef.current = visibleIds;
    });

    return () => window.cancelAnimationFrame(raf);
  }, [
    fullscreen,
    showLessonManagementEnabled,
    showLessonGoal,
    showDetails,
    showSpoorboekje,
    lessonGoal,
    details,
    spoorboekje,
    extraInstructionBlocks,
    displayScaleStep,
  ]);

  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      const drag = displayDragStateRef.current;
      if (drag) {
        const rawDx = e.clientX - drag.startPointerX;
        const rawDy = e.clientY - drag.startPointerY;

        if (!drag.activated && Math.hypot(rawDx, rawDy) < 4) return;
        drag.activated = true;

        const minDx = drag.containerRect.left - drag.startRect.left;
        const maxDx = drag.containerRect.right - drag.startRect.right;
        const minDy = drag.containerRect.top - drag.startRect.top;
        const maxDy = drag.containerRect.bottom - drag.startRect.bottom;

        const dx = Math.max(minDx, Math.min(maxDx, rawDx));
        const dy = Math.max(minDy, Math.min(maxDy, rawDy));

        const nextX = Math.round(drag.originX + dx / drag.scale);
        const nextY = Math.round(drag.originY + dy / drag.scale);
        setDisplaySectionPositions((prev) => {
          const currentPos = prev[drag.section];
          if (currentPos.x === nextX && currentPos.y === nextY) {
            return prev;
          }
          return {
            ...prev,
            [drag.section]: {
              x: nextX,
              y: nextY,
            },
          };
        });
        return;
      }

      const extraDrag = displayExtraDragStateRef.current;
      if (!extraDrag) return;

      const rawDx = e.clientX - extraDrag.startPointerX;
      const rawDy = e.clientY - extraDrag.startPointerY;
      if (!extraDrag.activated && Math.hypot(rawDx, rawDy) < 4) return;
      extraDrag.activated = true;

      const minDx = extraDrag.containerRect.left - extraDrag.startRect.left;
      const maxDx = extraDrag.containerRect.right - extraDrag.startRect.right;
      const minDy = extraDrag.containerRect.top - extraDrag.startRect.top;
      const maxDy = extraDrag.containerRect.bottom - extraDrag.startRect.bottom;

      const dx = Math.max(minDx, Math.min(maxDx, rawDx));
      const dy = Math.max(minDy, Math.min(maxDy, rawDy));
      const nextX = Math.round(extraDrag.originX + dx / extraDrag.scale);
      const nextY = Math.round(extraDrag.originY + dy / extraDrag.scale);

      setExtraInstructionBlocks((prev) =>
        prev.map((block) =>
          block.id === extraDrag.id &&
          (block.displayPosition.x !== nextX || block.displayPosition.y !== nextY)
            ? { ...block, displayPosition: { x: nextX, y: nextY } }
            : block
        )
      );
    };

    const onMouseUp = () => {
      if (displayDragStateRef.current) {
        displayDragStateRef.current = null;
      }
      if (displayExtraDragStateRef.current) {
        displayExtraDragStateRef.current = null;
      }
    };

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", onMouseUp);
    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", onMouseUp);
    };
  }, [fullscreen, displayScaleStep]);

  useEffect(() => {
    return () => {
      if (editorPictogramListDragCleanupRef.current) {
        editorPictogramListDragCleanupRef.current();
      }
      if (iconPickerDragCleanupRef.current) {
        iconPickerDragCleanupRef.current();
      }
      if (lessonSectionTitleClickTimeoutRef.current) {
        window.clearTimeout(lessonSectionTitleClickTimeoutRef.current);
        lessonSectionTitleClickTimeoutRef.current = null;
      }
      Object.values(extraInstructionTitleClickTimeoutRef.current).forEach((id) => {
        window.clearTimeout(id);
      });
      extraInstructionTitleClickTimeoutRef.current = {};
    };
  }, []);

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m}:${s.toString().padStart(2, "0")}`;
  };

  const ActiveDisplay = () => {
    if (!selected) return null;

    const getSafeYouTubeEmbedSrc = getYouTubeEmbedSrcFromText;

    const renderTextWithLinks = (text: string, options?: { enableImageZoom?: boolean }) => {
      const enableImageZoom = options?.enableImageZoom === true;
      const urlRegex = /https?:\/\/[^\s"'<>]+/gi;
      const lines = text.split("\n");
      return lines.map((line, lineIdx) => {
        const imageMatch = line.match(/^\[\[img:(data:image\/[A-Za-z0-9.+-]+;base64,[A-Za-z0-9+/=]+)\]\]$/);
        if (imageMatch) {
          const imageSrc = imageMatch[1];
          return (
            <span key={`line-${lineIdx}`} className="block my-2">
              {enableImageZoom ? (
                <button
                  type="button"
                  onClick={() => setDisplayImageZoomSrc(imageSrc)}
                  className="group relative block cursor-zoom-in"
                  title="Vergroot afbeelding"
                >
                  <img
                    src={imageSrc}
                    alt={`Lesinhoud afbeelding ${lineIdx + 1}`}
                    className="max-w-full max-h-[20rem] object-contain rounded-md border border-slate-200 group-hover:border-slate-300"
                  />
                </button>
              ) : (
                <img
                  src={imageSrc}
                  alt={`Lesinhoud afbeelding ${lineIdx + 1}`}
                  className="max-w-full max-h-[20rem] object-contain rounded-md border border-slate-200"
                />
              )}
            </span>
          );
        }

        const parts: Array<string | ReactNode> = [];
        let lastIndex = 0;
        let match: RegExpExecArray | null;
        const regex = new RegExp(urlRegex);
        while ((match = regex.exec(line)) !== null) {
          const url = match[0];
          const start = match.index;
          if (start > lastIndex) parts.push(line.slice(lastIndex, start));
          parts.push(
            <a
              key={`url-${lineIdx}-${start}`}
              href={url}
              target="_blank"
              rel="noreferrer noopener"
              className="underline underline-offset-2 hover:opacity-80"
            >
              {url}
            </a>
          );
          lastIndex = start + url.length;
        }
        if (lastIndex < line.length) parts.push(line.slice(lastIndex));
        return (
          <span key={`line-${lineIdx}`}>
            {parts.length > 0 ? parts : line}
            {lineIdx < lines.length - 1 && <br />}
          </span>
        );
      });
    };

    const hasInstructionMedia = (text: string) =>
      /\[\[img:data:image\/[A-Za-z0-9.+-]+;base64,[A-Za-z0-9+/=]+\]\]/.test(text) ||
      /<iframe[\s\S]*?<\/iframe>/i.test(text) ||
      Boolean(getSafeYouTubeEmbedSrc(text));

    const autoFitPlainTextRem = (el: HTMLTextAreaElement, text: string) => {
      const styles = window.getComputedStyle(el);
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d");
      const fontStyle = styles.fontStyle || "normal";
      const fontVariant = styles.fontVariant || "normal";
      const fontWeight = styles.fontWeight || "400";
      const fontSize = styles.fontSize || "24px";
      const fontFamily = styles.fontFamily || "sans-serif";
      if (ctx) {
        ctx.font = `${fontStyle} ${fontVariant} ${fontWeight} ${fontSize} ${fontFamily}`;
      }
      const lines = (text || "").split("\n");
      const longestLinePx = (ctx
        ? lines.reduce((max, line) => Math.max(max, ctx.measureText(line || " ").width), 0)
        : Math.max(...lines.map((line) => line.length), 1) * 12);
      const paddingX =
        parseFloat(styles.paddingLeft || "0") +
        parseFloat(styles.paddingRight || "0") +
        parseFloat(styles.borderLeftWidth || "0") +
        parseFloat(styles.borderRightWidth || "0");
      const widthPx = Math.ceil(longestLinePx + paddingX + 2);

      const lineHeightPxRaw = parseFloat(styles.lineHeight || "");
      const lineHeightPx = Number.isFinite(lineHeightPxRaw)
        ? lineHeightPxRaw
        : parseFloat(fontSize) * 1.35;
      const paddingY =
        parseFloat(styles.paddingTop || "0") +
        parseFloat(styles.paddingBottom || "0") +
        parseFloat(styles.borderTopWidth || "0") +
        parseFloat(styles.borderBottomWidth || "0");
      const heightPx = Math.ceil(lineHeightPx * Math.max(1, lines.length) + paddingY + 2);

      const widthRem = widthPx / 16;
      const heightRem = heightPx / 16;
      const safeWidthRem = Number.isFinite(widthRem) && widthRem > 0 ? widthRem : Math.max(1, el.offsetWidth / 16);
      const safeHeightRem = Number.isFinite(heightRem) && heightRem > 0 ? heightRem : Math.max(1, el.offsetHeight / 16);
      return { widthRem: safeWidthRem, heightRem: safeHeightRem };
    };

    const hasTimer = timerMinutes > 0;
    const total = timerMinutes * 60;
    const current = secondsLeft !== null ? secondsLeft : total;
    const progress = total > 0 ? current / total : 0;
    const radius = 140;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference * (1 - progress);

    const progressColor = showTimerLast30Red && hasTimer && current <= 30 && current > 0
      ? "#b91c1c"
      : darkenColor(selected.bg);
    const shouldBlinkProgress = showTimerLast30Red && isRunning && hasTimer && current > 0 && current <= 10;
    const displayScaleFactor = getDisplayScaleFactor(displayScaleStep);
    const showDisplayLessonSections = showLessonManagementEnabled;
    const hasLessonGoalText = lessonGoal.trim() !== "";
    const hasAnyInstructionText =
      details.trim() !== "" || extraInstructionBlocks.some((block) => block.text.trim() !== "");
    const hasDetailsText = hasAnyInstructionText;
    const hasSpoorboekjeText = spoorboekje.trim() !== "";
    const activeTabName = lessonTabs[activeLessonTabIndex]?.name?.trim() || "";
    const spoorPanelWidthRem = displaySpoorPanelWidthOverrideRem ?? getAdaptivePanelWidth(spoorboekje, 14, 24);
    const spoorPanelHeightRem = displaySpoorPanelHeightOverrideRem ?? 7.5;
    const spoorEditPanelWidthRem = displaySpoorPanelWidthOverrideRem ?? Math.min(26, spoorPanelWidthRem + 2);
    const detailsPanelWidthRem = displayDetailsPanelWidthOverrideRem ?? Math.min(28, spoorPanelWidthRem + 2);
    const detailsPanelHeightRem = displayDetailsPanelHeightOverrideRem ?? 7.5;
    const detailsEditPanelWidthRem = displayDetailsPanelWidthOverrideRem ?? Math.min(34, spoorEditPanelWidthRem + 4);
    const lessonGoalPanelWidthRem = getAdaptivePanelWidth(lessonGoal, 18, 32);
    const lessonGoalEditPanelWidthRem = Math.max(14, Math.min(40, 10 + lessonGoal.length * 0.62));
    const spoorHasText = spoorboekje.trim() !== "";
    const detailsHasText = details.trim() !== "";
    const lessonGoalHasText = lessonGoal.trim() !== "";
    const detailsHiddenWithText = showDisplayLessonSections && !showDetails && detailsHasText;
    const lessonGoalHiddenWithText = showDisplayLessonSections && !showLessonGoal && lessonGoalHasText;
    const spoorCanOpenFromArea = showDisplayLessonSections && showSpoorboekje && !spoorHasText;
    const detailsCanOpenFromArea = showDisplayLessonSections && !detailsHasText;
    const lessonGoalCanOpenFromArea = showDisplayLessonSections && showLessonGoal && !lessonGoalHasText;
    const detailsYouTubeEmbedSrc = getSafeYouTubeEmbedSrc(details);
    const detailsTextWithoutEmbed = details
      .replace(/<iframe[\s\S]*?<\/iframe>/gi, "")
      .replace(/https?:\/\/[^\s"'<>]+/gi, "")
      .trim();
    const extraInstructionBlocksWithText = extraInstructionBlocks.filter(
      (block) => block.text.trim() !== ""
    );
    const visibleExtraInstructionBlocks = extraInstructionBlocks.filter(
      (block) => displayExtraInstructionRenderIds.includes(block.id) && block.text.trim() !== ""
    );
    const IconComponent = getPhosphorIconComponent(selected.iconKey);

    return (
      <div ref={activeDisplayRootRef} className="relative w-full h-full select-none [animation:displayRootFadeIn_220ms_ease-out]">
        <style>{`
          @keyframes timerProgressBlink {
            0%, 49.9% { opacity: 1; }
            50%, 100% { opacity: 0.28; }
          }
          @keyframes displayRootFadeIn {
            0% { opacity: 0; }
            100% { opacity: 1; }
          }
          @keyframes displayPrimaryFadeIn {
            0% { opacity: 0; transform: scale(0.86); filter: blur(1.5px); }
            55% { opacity: 1; transform: scale(1.035); filter: blur(0); }
            100% { opacity: 1; transform: scale(1); filter: blur(0); }
          }
          @keyframes displayFadeIn {
            0% { opacity: 0; }
            100% { opacity: 1; }
          }
          @keyframes displayFadeOut {
            0% { opacity: 1; }
            100% { opacity: 0; }
          }
        `}</style>
        <div ref={displayTopLeftTitleRef} className="absolute top-6 left-6 z-50 flex flex-col items-start gap-2 pointer-events-none">
          {displayShowLessonTabTitle && (
            <div className={`pointer-events-none min-h-[2.25rem] ${displayLessonTabTitleExiting ? "[animation:displayFadeOut_220ms_ease-in_both]" : "[animation:displayFadeIn_240ms_ease-out_120ms_both]"}`}>
              <div className="uppercase text-2xl tracking-[0.18em] opacity-60 text-slate-500">
                {activeTabName}
              </div>
            </div>
          )}
          <div
            ref={displayTimerPanelRef}
            className="group opacity-40 hover:opacity-100 pointer-events-auto"
            style={{
              transform: `translate(${displaySectionPositions.timer.x}px, ${displaySectionPositions.timer.y}px)`,
            }}
          >
            <div className="flex items-start">
              {hasTimer ? (
                <div className="relative w-[90px]">
                  <span
                    className="block text-2xl font-medium text-black w-[90px] text-center tabular-nums cursor-grab active:cursor-grabbing select-none"
                    onMouseDown={(e) => startDisplaySectionDrag("timer", e, displayTimerPanelRef.current)}
                  >
                    {current > 0 ? formatTime(current) : "Klaar!"}
                  </span>

                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-150 pointer-events-none">
                    <button
                      onClick={() => adjustMinutes(1)}
                      className="pointer-events-auto absolute left-1/2 -top-6 -translate-x-1/2 w-6 h-6 rounded-full flex items-center justify-center cursor-pointer text-slate-500 hover:text-slate-800 transition-colors"
                      title="1 minuut meer"
                    >
                      <Plus className="w-3 h-3" />
                    </button>

                    <button
                      onClick={resetTimer}
                      className="pointer-events-auto absolute top-1/2 -left-4 -translate-y-1/2 w-6 h-6 rounded-full flex items-center justify-center cursor-pointer text-slate-500 hover:text-slate-800 transition-colors"
                      title="Reset timer"
                    >
                      <RotateCcw className="w-3 h-3" />
                    </button>

                    <button
                      onClick={() => adjustMinutes(-1)}
                      className="pointer-events-auto absolute left-1/2 -bottom-6 -translate-x-1/2 w-6 h-6 rounded-full flex items-center justify-center cursor-pointer text-slate-500 hover:text-slate-800 transition-colors"
                      title="1 minuut minder"
                    >
                      <Minus className="w-3 h-3" />
                    </button>

                    <button
                      onClick={toggleTimer}
                      className="pointer-events-auto absolute top-1/2 -right-4 -translate-y-1/2 w-6 h-6 rounded-full flex items-center justify-center cursor-pointer transition-colors"
                      style={{
                        color: isRunning ? "#64748b" : darkenColor(selected.bg, 0.35),
                      }}
                      title={isRunning ? "Pauzeren" : "Starten"}
                    >
                      {isRunning ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3 ml-0.5" />}
                    </button>
                  </div>
                </div>
              ) : (
                <span
                  className="w-[90px] cursor-grab active:cursor-grabbing select-none"
                  aria-hidden="true"
                  onMouseDown={(e) => startDisplaySectionDrag("timer", e, displayTimerPanelRef.current)}
                />
              )}

            </div>
          </div>
        </div>

        <div
          className="relative z-40 w-full h-full flex flex-col items-center justify-center gap-10"
          style={{ transform: `scale(${displayScaleFactor})`, transformOrigin: "center center" }}
        >
        <div ref={displayPictoLabelRef} className="relative w-full h-[4.75rem]">
          <div className="absolute inset-0 flex items-end justify-center">
            <h2 className="text-6xl font-medium">{selected.label}</h2>
          </div>
        </div>
        <div className="relative w-full px-6 box-border grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] grid-rows-[340px] items-start">
          {/* Spoorboekje links */}
          <div
            ref={displaySpoorboekjePanelRef}
            className={`col-start-1 self-start justify-self-center min-h-[7.5rem] text-left relative z-40 ${spoorCanOpenFromArea ? "cursor-pointer" : ""}`}
            style={{
              width: isDisplayEditingSpoorboekje ? "auto" : `${spoorPanelWidthRem}rem`,
              maxWidth: "30vw",
              minHeight: isDisplayEditingSpoorboekje ? "7.5rem" : `${spoorPanelHeightRem}rem`,
              transform: `translate(${displaySectionPositions.spoorboekje.x}px, ${displaySectionPositions.spoorboekje.y}px)`,
            }}
            onDoubleClick={
              spoorCanOpenFromArea
                ? () => {
                    if (!showSpoorboekje) {
                      setShowSpoorboekje(true);
                    }
                    setIsDisplayEditingSpoorboekje(true);
                  }
                : undefined
            }
          >
          {showDisplayLessonSections && displayShowSpoorboekje && spoorHasText ? (
            <div className={displaySpoorboekjeExiting ? "[animation:displayFadeOut_220ms_ease-in_both]" : "[animation:displayFadeIn_240ms_ease-out_150ms_both]"}>
              {isDisplayEditingSpoorboekje ? (
                <>
                  <div className="uppercase text-xs tracking-[0.25em] opacity-60 mb-2 text-slate-500">
                    {spoorboekjeTitle}
                  </div>
                  <textarea
                    ref={displaySpoorEditRef}
                    value={spoorboekje}
                    rows={4}
                    wrap="off"
                    onChange={(e) => setSpoorboekje(e.target.value)}
                    onInput={(e) => {
                      const el = e.currentTarget;
                      if (displaySpoorPanelHeightOverrideRem !== null) {
                        const minPx = displaySpoorPanelHeightOverrideRem * 16;
                        el.style.height = Math.max(minPx, el.scrollHeight) + "px";
                      } else {
                        el.style.height = "auto";
                        el.style.height = el.scrollHeight + "px";
                      }
                    }}
                    onBlur={(e) => {
                      try {
                        const next = autoFitPlainTextRem(e.currentTarget, spoorboekje);
                        setDisplaySpoorPanelWidthOverrideRem(next.widthRem);
                        setDisplaySpoorPanelHeightOverrideRem(next.heightRem);
                      } catch {
                        const widthPx = e.currentTarget.offsetWidth;
                        const heightPx = e.currentTarget.offsetHeight;
                        if (widthPx > 0) setDisplaySpoorPanelWidthOverrideRem(widthPx / 16);
                        if (heightPx > 0) setDisplaySpoorPanelHeightOverrideRem(heightPx / 16);
                      }
                      setIsDisplayEditingSpoorboekje(false);
                    }}
                    onMouseUp={(e) => {
                      const widthPx = e.currentTarget.offsetWidth;
                      const heightPx = e.currentTarget.offsetHeight;
                      if (widthPx > 0) {
                        setDisplaySpoorPanelWidthOverrideRem(widthPx / 16);
                      }
                      if (heightPx > 0) {
                        setDisplaySpoorPanelHeightOverrideRem(heightPx / 16);
                      }
                    }}
                    onKeyDown={(e) => {
                      if (e.key === "Escape") {
                        e.preventDefault();
                        setIsDisplayEditingSpoorboekje(false);
                      }
                    }}
                    style={{
                      minHeight: 0,
                      height: `${spoorPanelHeightRem}rem`,
                      width: `${spoorEditPanelWidthRem}rem`,
                      maxWidth: "none",
                    }}
                    className="bg-white/70 border border-slate-200 rounded-xl px-3 py-2 text-2xl text-slate-600 tracking-tight resize overflow-auto whitespace-pre focus:outline-none select-text"
                  />
                </>
              ) : (
                <>
                  <div
                    className="uppercase text-xs tracking-[0.25em] opacity-60 mb-2 text-slate-500 cursor-pointer cursor-grab active:cursor-grabbing select-none"
                    onMouseDown={(e) => startDisplaySectionDrag("spoorboekje", e, displaySpoorboekjePanelRef.current)}
                    onDoubleClick={() => setIsDisplayEditingSpoorboekje(true)}
                  >
                    {spoorboekjeTitle}
                  </div>
                  <ul className="space-y-0.5">
                    {spoorboekje.split(/\n/).filter(line => line.trim() !== "").map((line, idx) => {
                      const state = spoorState[idx] || 0;
                      const isIndented = state === 1 || state === 3;
                      const isChecked = state === 2 || state === 3;
                      return (
                        <li
                          key={idx}
                          className={`flex items-start gap-2 transition-transform duration-150 ease-out ${isChecked ? "opacity-60" : ""} ${isIndented ? "translate-x-4" : ""}`}
                        >
                          <button
                            type="button"
                            onClick={() => {
                              setSpoorState(prev => {
                                const current = prev[idx] || 0;
                                const currentIndented = current === 1 || current === 3;
                                const currentChecked = current === 2 || current === 3;
                                const next = currentChecked
                                  ? (currentIndented ? 1 : 0)
                                  : (currentIndented ? 3 : 2);
                                return { ...prev, [idx]: next };
                              });
                            }}
                            className="mt-1.5 w-4 h-4 flex items-center justify-center cursor-pointer"
                            title="Direct afvinken"
                          >
                            {isIndented ? (
                              <ChevronRight className="w-4 h-4 text-slate-400" />
                            ) : (
                              <span className={`w-4 h-4 rounded-sm border border-slate-400 flex items-center justify-center ${isChecked ? "bg-slate-500 border-slate-500" : ""}`}>
                                {isChecked && <Check className="w-3 h-3 text-white" />}
                              </span>
                            )}
                          </button>

                          <span
                            onClick={() => {
                              setSpoorState(prev => {
                                const current = prev[idx] || 0;
                                const currentIndented = current === 1 || current === 3;
                                const currentChecked = current === 2 || current === 3;
                                const next = currentIndented
                                  ? (currentChecked ? 2 : 0)
                                  : (currentChecked ? 3 : 1);
                                return { ...prev, [idx]: next };
                              });
                            }}
                            className="text-slate-600 text-2xl tracking-tight cursor-pointer"
                          >
                            {line}
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                </>
              )}
            </div>
          ) : null}
          </div>

          {/* Pictogram exact gecentreerd */}
          <div className="col-start-2 self-center relative flex items-center justify-center [animation:displayPrimaryFadeIn_520ms_cubic-bezier(0.22,1,0.36,1)_40ms_both]">
            <div
              onClick={toggleTimer}
              onDoubleClick={() => {
                if (timerMinutes <= 0) {
                  setTimerMinutes(1);
                  setSecondsLeft(null);
                  setIsRunning(false);
                }
              }}
              className="relative z-10 w-[340px] h-[340px] cursor-pointer"
            >
              <div className="absolute inset-0 z-20 flex items-center justify-center pointer-events-none">
                {hasTimer && (
                  <svg className="absolute inset-0 z-20 pointer-events-none" width={340} height={340}>
                    <circle cx={170} cy={170} r={radius} stroke="#e2e8f0" strokeWidth={18} fill="transparent" />
                    <circle
                      cx={170}
                      cy={170}
                      r={radius}
                      className={shouldBlinkProgress ? "[animation:timerProgressBlink_0.5s_steps(1,end)_infinite]" : ""}
                      stroke={progressColor}
                      strokeWidth={18}
                      fill="transparent"
                      strokeDasharray={circumference}
                      strokeDashoffset={offset}
                      strokeLinecap="round"
                      transform="rotate(-90 170 170)"
                    />
                  </svg>
                )}
                <div
                  className="w-72 h-72 rounded-full flex items-center justify-center shadow-xl"
                  style={{ backgroundColor: selected.bg, color: getContrastText(selected.bg) }}
                >
                  <IconComponent className="w-28 h-28" strokeWidth={1.5} />
                </div>
              </div>
            </div>
          </div>

          {/* Lesinhoud rechts (zonder pictogram te verplaatsen) */}
          {showDisplayLessonSections && displayShowDetails && detailsHasText ? (
            <div
              ref={displayDetailsPanelRef}
              className={`col-start-3 self-start justify-self-center text-left relative z-40 ${displayDetailsExiting ? "[animation:displayFadeOut_220ms_ease-in_both]" : "[animation:displayFadeIn_240ms_ease-out_190ms_both]"} ${detailsCanOpenFromArea ? "cursor-pointer" : ""}`}
              style={{
                width: isDisplayEditingDetails ? "auto" : `${detailsPanelWidthRem}rem`,
                maxWidth: "30vw",
                minHeight: isDisplayEditingDetails ? "7.5rem" : `${detailsPanelHeightRem}rem`,
                transform: `translate(${displaySectionPositions.details.x}px, ${displaySectionPositions.details.y}px)`,
              }}
              onDoubleClick={detailsCanOpenFromArea ? () => setIsDisplayEditingDetails(true) : undefined}
            >
              {isDisplayEditingDetails ? (
                <>
                  <div className="uppercase text-xs tracking-[0.25em] opacity-60 mb-2 text-slate-500">
                    {detailsTitle}
                  </div>
                  <textarea
                    ref={displayDetailsEditRef}
                    value={details}
                    rows={4}
                    wrap="off"
                    onChange={(e) => setDetails(e.target.value)}
                    onPaste={(e) => handleInstructionImagePaste(e, details, setDetails)}
                    onInput={(e) => {
                      const el = e.currentTarget;
                      if (displayDetailsPanelHeightOverrideRem !== null) {
                        const minPx = displayDetailsPanelHeightOverrideRem * 16;
                        el.style.height = Math.max(minPx, el.scrollHeight) + "px";
                      } else {
                        el.style.height = "auto";
                        el.style.height = el.scrollHeight + "px";
                      }
                    }}
                    onBlur={(e) => {
                      try {
                        if (hasInstructionMedia(details)) {
                          const widthPx = e.currentTarget.offsetWidth;
                          const heightPx = e.currentTarget.offsetHeight;
                          if (widthPx > 0) {
                            setDisplayDetailsPanelWidthOverrideRem(widthPx / 16);
                          }
                          if (heightPx > 0) {
                            setDisplayDetailsPanelHeightOverrideRem(heightPx / 16);
                          }
                        } else {
                          const next = autoFitPlainTextRem(e.currentTarget, details);
                          setDisplayDetailsPanelWidthOverrideRem(next.widthRem);
                          setDisplayDetailsPanelHeightOverrideRem(next.heightRem);
                        }
                      } catch {
                        const widthPx = e.currentTarget.offsetWidth;
                        const heightPx = e.currentTarget.offsetHeight;
                        if (widthPx > 0) setDisplayDetailsPanelWidthOverrideRem(widthPx / 16);
                        if (heightPx > 0) setDisplayDetailsPanelHeightOverrideRem(heightPx / 16);
                      }
                      setIsDisplayEditingDetails(false);
                    }}
                    onMouseUp={(e) => {
                      const widthPx = e.currentTarget.offsetWidth;
                      const heightPx = e.currentTarget.offsetHeight;
                      if (widthPx > 0) {
                        setDisplayDetailsPanelWidthOverrideRem(widthPx / 16);
                      }
                      if (heightPx > 0) {
                        setDisplayDetailsPanelHeightOverrideRem(heightPx / 16);
                      }
                    }}
                    onKeyDown={(e) => {
                      if (e.key === "Escape") {
                        e.preventDefault();
                        setIsDisplayEditingDetails(false);
                      }
                    }}
                    style={{
                      minHeight: 0,
                      height: `${detailsPanelHeightRem}rem`,
                      width: `${detailsEditPanelWidthRem}rem`,
                      maxWidth: "none",
                    }}
                    className="bg-white/70 border border-slate-200 rounded-xl px-3 py-2 text-2xl text-slate-600 tracking-tight resize overflow-auto whitespace-pre focus:outline-none select-text"
                  />
                </>
              ) : (
                <>
                  <div
                    className="uppercase text-xs tracking-[0.25em] opacity-60 mb-2 text-slate-500 cursor-pointer cursor-grab active:cursor-grabbing select-none"
                    onMouseDown={(e) => startDisplaySectionDrag("details", e, displayDetailsPanelRef.current)}
                    onDoubleClick={() => setIsDisplayEditingDetails(true)}
                  >
                    {detailsTitle}
                  </div>
                  {detailsYouTubeEmbedSrc ? (
                    <div style={{ minHeight: `${detailsPanelHeightRem}rem` }} className="space-y-2">
                      <div className="w-full max-w-[36rem] aspect-video rounded-lg overflow-hidden border border-slate-200 bg-slate-100">
                        <iframe
                          src={detailsYouTubeEmbedSrc}
                          title="Lesinhoud video"
                          className="w-full h-full"
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                          referrerPolicy="strict-origin-when-cross-origin"
                          allowFullScreen
                        />
                      </div>
                      {detailsTextWithoutEmbed !== "" && (
                        <div className="text-2xl text-slate-600 whitespace-pre-line tracking-tight">
                          {renderTextWithLinks(detailsTextWithoutEmbed, { enableImageZoom: true })}
                        </div>
                      )}
                    </div>
                  ) : (
                    <div style={{ minHeight: `${detailsPanelHeightRem}rem` }} className="text-2xl text-slate-600 whitespace-pre-line tracking-tight">
                      {renderTextWithLinks(details, { enableImageZoom: true })}
                    </div>
                  )}
                </>
              )}
            </div>
          ) : detailsHiddenWithText ? (
            <div
              className="col-start-3 self-start justify-self-center text-left min-h-[7.5rem]"
              style={{ width: `${detailsPanelWidthRem}rem`, maxWidth: "30vw" }}
            />
          ) : null}

          {showDisplayLessonSections &&
            visibleExtraInstructionBlocks.map((block) => {
              const stableOrderIndex = Math.max(
                0,
                extraInstructionBlocks.findIndex((item) => item.id === block.id)
              );
              const panelWidthRem = block.panelWidthOverrideRem ?? detailsPanelWidthRem;
              const panelHeightRem = block.panelHeightOverrideRem ?? detailsPanelHeightRem;
              const isEditingThisBlock = displayEditingExtraInstructionId === block.id;
              const extraEmbedSrc = getSafeYouTubeEmbedSrc(block.text);
              const extraTextWithoutEmbed = block.text
                .replace(/<iframe[\s\S]*?<\/iframe>/gi, "")
                .replace(/https?:\/\/[^\s"'<>]+/gi, "")
                .trim();
              return (
                <div
                  key={block.id}
                  ref={(node) => {
                    displayExtraInstructionPanelRefs.current[block.id] = node;
                  }}
                  className={`absolute top-0 right-0 text-left z-40 ${displayExtraInstructionExitingIds[block.id] ? "[animation:displayFadeOut_220ms_ease-in_both]" : "[animation:displayFadeIn_240ms_ease-out_190ms_both]"}`}
                  style={{
                    width: isEditingThisBlock ? "auto" : `${panelWidthRem}rem`,
                    maxWidth: "30vw",
                    minHeight: isEditingThisBlock ? "7.5rem" : `${panelHeightRem}rem`,
                    marginTop: 0,
                    top: `${stableOrderIndex * 8.5}rem`,
                    transform: `translate(${block.displayPosition.x}px, ${block.displayPosition.y}px)`,
                  }}
                >
                  {isEditingThisBlock ? (
                    <>
                      <div className="uppercase text-xs tracking-[0.25em] opacity-60 mb-2 text-slate-500">
                        {block.title}
                      </div>
                      <textarea
                        autoFocus
                        ref={(node) => {
                          displayExtraInstructionEditRefs.current[block.id] = node;
                        }}
                        value={block.text}
                        rows={4}
                        wrap="off"
                        onChange={(e) =>
                          updateExtraInstructionBlock(block.id, (prev) => ({ ...prev, text: e.target.value }))
                        }
                        onPaste={(e) =>
                          handleInstructionImagePaste(e, block.text, (next) =>
                            updateExtraInstructionBlock(block.id, (prev) => ({ ...prev, text: next }))
                          )
                        }
                        onBlur={(e) => {
                          const target = e.currentTarget;
                          try {
                            updateExtraInstructionBlock(block.id, (prev) => {
                              const widthPx = target?.offsetWidth ?? 0;
                              const heightPx = target?.offsetHeight ?? 0;
                              return {
                                ...prev,
                                panelWidthOverrideRem:
                                  widthPx > 0 ? widthPx / 16 : prev.panelWidthOverrideRem,
                                panelHeightOverrideRem:
                                  heightPx > 0 ? heightPx / 16 : prev.panelHeightOverrideRem,
                              };
                            });
                          } catch {
                            const widthPx = target?.offsetWidth ?? 0;
                            const heightPx = target?.offsetHeight ?? 0;
                            updateExtraInstructionBlock(block.id, (prev) => ({
                              ...prev,
                              panelWidthOverrideRem:
                                widthPx > 0 ? widthPx / 16 : prev.panelWidthOverrideRem,
                              panelHeightOverrideRem:
                                heightPx > 0 ? heightPx / 16 : prev.panelHeightOverrideRem,
                            }));
                          }
                          setDisplayEditingExtraInstructionId(null);
                        }}
                        onMouseUp={(e) => {
                          const target = e.currentTarget;
                          const widthPx = target?.offsetWidth ?? 0;
                          const heightPx = target?.offsetHeight ?? 0;
                          updateExtraInstructionBlock(block.id, (prev) => ({
                            ...prev,
                            panelWidthOverrideRem:
                              widthPx > 0 ? widthPx / 16 : prev.panelWidthOverrideRem,
                            panelHeightOverrideRem:
                              heightPx > 0 ? heightPx / 16 : prev.panelHeightOverrideRem,
                          }));
                        }}
                        onKeyDown={(e) => {
                          if (e.key === "Escape") {
                            e.preventDefault();
                            setDisplayEditingExtraInstructionId(null);
                          }
                        }}
                        style={{
                          minHeight: 0,
                          height: `${panelHeightRem}rem`,
                          width: `${panelWidthRem}rem`,
                          maxWidth: "none",
                        }}
                        className="bg-white/70 border border-slate-200 rounded-xl px-3 py-2 text-2xl text-slate-600 tracking-tight resize overflow-auto whitespace-pre focus:outline-none select-text"
                      />
                    </>
                  ) : (
                    <>
                      <div
                        className="uppercase text-xs tracking-[0.25em] opacity-60 mb-2 text-slate-500 cursor-pointer cursor-grab active:cursor-grabbing select-none"
                        onMouseDown={(e) =>
                          startDisplayExtraInstructionDrag(
                            block.id,
                            e,
                            displayExtraInstructionPanelRefs.current[block.id]
                          )
                        }
                        onDoubleClick={() => setDisplayEditingExtraInstructionId(block.id)}
                      >
                        {block.title}
                      </div>
                      {extraEmbedSrc ? (
                        <div style={{ minHeight: `${panelHeightRem}rem` }} className="space-y-2">
                          <div className="w-full max-w-[36rem] aspect-video rounded-lg overflow-hidden border border-slate-200 bg-slate-100">
                            <iframe
                              src={extraEmbedSrc}
                              title={`${block.title} video`}
                              className="w-full h-full"
                              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                              referrerPolicy="strict-origin-when-cross-origin"
                              allowFullScreen
                            />
                          </div>
                          {extraTextWithoutEmbed !== "" && (
                            <div className="text-2xl text-slate-600 whitespace-pre-line tracking-tight">
                              {renderTextWithLinks(extraTextWithoutEmbed, { enableImageZoom: true })}
                            </div>
                          )}
                        </div>
                      ) : (
                        <div style={{ minHeight: `${panelHeightRem}rem` }} className="text-2xl text-slate-600 whitespace-pre-line tracking-tight">
                          {renderTextWithLinks(block.text, { enableImageZoom: true })}
                        </div>
                      )}
                    </>
                  )}
                </div>
              );
            })}
        </div>

        <div className="h-[120px] flex flex-col items-center justify-start mt-8">
          {showDisplayLessonSections && displayShowLessonGoal && lessonGoalHasText ? (
            <div
              ref={displayLessonGoalPanelRef}
              className={`text-center relative z-40 ${displayLessonGoalExiting ? "[animation:displayFadeOut_220ms_ease-in_both]" : "[animation:displayFadeIn_240ms_ease-out_230ms_both]"} ${lessonGoalCanOpenFromArea ? "cursor-pointer" : ""} ${showLessonGoal ? "" : "pointer-events-none"}`}
              style={{
                width: `${isDisplayEditingLessonGoal ? lessonGoalEditPanelWidthRem : lessonGoalPanelWidthRem}rem`,
                maxWidth: "72vw",
                transform: `translate(${displaySectionPositions.lessonGoal.x}px, ${displaySectionPositions.lessonGoal.y}px)`,
              }}
              onDoubleClick={lessonGoalCanOpenFromArea ? () => setIsDisplayEditingLessonGoal(true) : undefined}
            >
              {isDisplayEditingLessonGoal ? (
                <>
                  <div className="uppercase text-xs tracking-[0.25em] opacity-60 mb-2 text-slate-500">
                    {lessonGoalTitle}
                  </div>
                  <input
                    ref={displayLessonGoalEditRef}
                    type="text"
                    value={lessonGoal}
                    onChange={(e) => setLessonGoal(e.target.value)}
                    onBlur={() => setIsDisplayEditingLessonGoal(false)}
                    onKeyDown={(e) => {
                      if (e.key === "Escape") {
                        e.preventDefault();
                        setIsDisplayEditingLessonGoal(false);
                      }
                      if (e.key === "Enter") {
                        e.preventDefault();
                        setIsDisplayEditingLessonGoal(false);
                      }
                    }}
                    className="w-full h-[3.25rem] bg-white/70 border border-slate-200 rounded-xl px-3 py-2 text-2xl text-slate-500 tracking-tight italic focus:outline-none select-text"
                  />
                </>
              ) : (
                <>
                  <div
                    className="uppercase text-xs tracking-[0.25em] opacity-60 mb-2 text-slate-500 cursor-pointer cursor-grab active:cursor-grabbing select-none"
                    onMouseDown={(e) => startDisplaySectionDrag("lessonGoal", e, displayLessonGoalPanelRef.current)}
                    onDoubleClick={() => {
                      if (showLessonGoal) setIsDisplayEditingLessonGoal(true);
                    }}
                  >
                    {lessonGoalTitle}
                  </div>
                  <div className="text-2xl text-center text-slate-500 tracking-tight italic whitespace-pre-line">
                    “{lessonGoal}”
                  </div>
                </>
              )}
            </div>
          ) : lessonGoalHiddenWithText ? (
            <div
              className="h-[120px]"
              style={{ width: `${lessonGoalPanelWidthRem}rem`, maxWidth: "72vw" }}
            />
          ) : null}
        </div>
        </div>

        {displayShowBottomLessonButtons && (
          <div className={`absolute bottom-6 left-6 z-50 flex items-center gap-1.5 ${displayBottomLessonButtonsExiting ? "[animation:displayFadeOut_220ms_ease-in_both]" : "[animation:displayFadeIn_240ms_ease-out_120ms_both]"}`}>
            {hasSpoorboekjeText && (
              <button
                type="button"
                onClick={() => setShowSpoorboekje((prev) => !prev)}
                className="group w-7 h-7 cursor-pointer transition-colors flex items-center justify-center"
                title="Spoorboekje tonen/verbergen"
              >
                <SpoorboekjeUiIcon className={`w-[1.05rem] h-[1.05rem] transition-all duration-200 ${showSpoorboekje ? "text-slate-700 group-hover:text-slate-800 drop-shadow-[0_0_4px_rgba(51,65,85,0.22)]" : "text-slate-400/70 group-hover:text-slate-500"}`} />
              </button>
            )}
            {hasLessonGoalText && (
              <button
                type="button"
                onClick={() => setShowLessonGoal((prev) => !prev)}
                className="group w-7 h-7 cursor-pointer transition-colors flex items-center justify-center"
                title="Lesdoel tonen/verbergen"
              >
                <LesdoelUiIcon className={`w-[1.05rem] h-[1.05rem] transition-all duration-200 ${showLessonGoal ? "text-slate-700 group-hover:text-slate-800 drop-shadow-[0_0_4px_rgba(51,65,85,0.22)]" : "text-slate-400/70 group-hover:text-slate-500"}`} />
              </button>
            )}
            {hasDetailsText && (
              <button
                type="button"
                onClick={() => setShowDetails((prev) => !prev)}
                className="group relative w-7 h-7 cursor-pointer transition-colors flex items-center justify-center"
                title="Lesinhoud 1 tonen/verbergen"
              >
                {(() => {
                  const detailsType = getInstructionContentType(details);
                  const DetailsToggleIcon =
                    detailsType === "youtube"
                      ? YouTubeUiIcon
                      : detailsType === "image"
                        ? ImageUiIcon
                        : detailsType === "website"
                          ? LinkUiIcon
                        : LesinhoudUiIcon;
                  return (
                    <DetailsToggleIcon className={`w-[1.05rem] h-[1.05rem] transition-all duration-200 ${showDetails ? "text-slate-700 group-hover:text-slate-800 drop-shadow-[0_0_4px_rgba(51,65,85,0.22)]" : "text-slate-400/70 group-hover:text-slate-500"}`} />
                  );
                })()}
                {extraInstructionBlocksWithText.length > 0 && (
                  <span
                    className={`absolute -bottom-1 -right-1 text-[10px] leading-none ${
                      showDetails ? "text-slate-600" : "text-slate-400/75"
                    }`}
                  >
                    1
                  </span>
                )}
              </button>
            )}
            {extraInstructionBlocksWithText.map((block, idx) => (
              <button
                key={`extra-instruction-toggle-${block.id}`}
                type="button"
                onClick={() =>
                  updateExtraInstructionBlock(block.id, (prev) => ({ ...prev, show: !prev.show }))
                }
                className="group relative w-7 h-7 cursor-pointer transition-colors flex items-center justify-center"
                title={`${block.title || getDefaultLesinhoudTitle(idx + 2)} tonen/verbergen`}
              >
                {(() => {
                  const extraType = getInstructionContentType(block.text);
                  const ExtraToggleIcon =
                    extraType === "youtube"
                      ? YouTubeUiIcon
                      : extraType === "image"
                        ? ImageUiIcon
                        : extraType === "website"
                          ? LinkUiIcon
                        : LesinhoudUiIcon;
                  return (
                    <ExtraToggleIcon
                      className={`w-[1.05rem] h-[1.05rem] transition-all duration-200 ${
                        block.show
                          ? "text-slate-700 group-hover:text-slate-800 drop-shadow-[0_0_4px_rgba(51,65,85,0.22)]"
                          : "text-slate-400/70 group-hover:text-slate-500"
                      }`}
                    />
                  );
                })()}
                <span
                  className={`absolute -bottom-1 -right-1 text-[10px] leading-none ${
                    block.show ? "text-slate-600" : "text-slate-400/75"
                  }`}
                >
                  {idx + 2}
                </span>
              </button>
            ))}
          </div>
        )}
        {displayImageZoomSrc && (
          <div
            className="absolute inset-0 z-[120] bg-slate-900/70 flex items-center justify-center p-6"
            onClick={() => setDisplayImageZoomSrc(null)}
          >
            <button
              type="button"
              onClick={() => setDisplayImageZoomSrc(null)}
              className="absolute top-5 right-5 w-9 h-9 rounded-full bg-white/90 text-slate-700 hover:bg-white flex items-center justify-center cursor-pointer"
              title="Sluiten"
            >
              <X className="w-4 h-4" />
            </button>
            <img
              src={displayImageZoomSrc}
              alt="Vergrote lesinhoud-afbeelding"
              className="max-w-[92vw] max-h-[88vh] object-contain rounded-xl border border-white/40 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            />
          </div>
        )}
      </div>
    );
  };

  return (
    <div
      className="min-h-screen p-8 flex flex-col items-center font-sans antialiased [&_button:focus]:outline-none [&_button:focus-visible]:outline-none"
      style={{ backgroundColor: appBg }}
    >
      <div className="w-full max-w-6xl min-h-[calc(100vh-4rem)] flex flex-col items-center justify-center gap-6">

        {!fullscreen && (
          <>
            {fullscreenPictoSetNotice &&
              ((fullscreenNoticeType === "pictoSet" && !showChoicePictoSetSwitcher) ||
                (fullscreenNoticeType === "lesson" && showLessonManagementEnabled && !showChoiceLessonSwitcher) ||
                (fullscreenNoticeType === "lessonFolder" && showLessonManagementEnabled && !showChoiceLessonFolderSwitcher)) && (
              <div
                className={`fixed top-6 left-1/2 -translate-x-1/2 z-[70] pointer-events-none transition-opacity duration-500 ${
                  showFullscreenPictoSetNotice ? "opacity-100" : "opacity-0"
                }`}
              >
                <div className="px-2 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-slate-600">
                  {fullscreenPictoSetNotice}
                </div>
              </div>
            )}
            {((showChoicePictoSetSwitcher && pictoSets.length > 1) || (showLessonManagementEnabled && showChoiceLessonSwitcher && lessonTabs.length > 0) || (showLessonManagementEnabled && showChoiceLessonFolderSwitcher && lessonFolders.length > 1)) && (
              <div className="fixed top-6 left-1/2 -translate-x-1/2 z-[70] flex flex-col items-center gap-1 px-1 py-1">
                {showChoicePictoSetSwitcher && pictoSets.length > 1 && (
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => selectPictoSet((activePictoSetIndex - 1 + pictoSets.length) % pictoSets.length)}
                      className="w-7 h-7 rounded-full hover:bg-slate-100 flex items-center justify-center cursor-pointer"
                      title="Vorige PictoSet"
                    >
                      <ChevronLeft className="w-4 h-4 text-slate-600" />
                    </button>
                    <div className="min-w-[10rem] max-w-[18rem] px-2 text-center">
                      <div className="truncate text-xs uppercase tracking-[0.2em] text-slate-500">
                        {pictoSets[activePictoSetIndex]?.name || `PictoSet ${activePictoSetIndex + 1}`}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => selectPictoSet((activePictoSetIndex + 1) % pictoSets.length)}
                      className="w-7 h-7 rounded-full hover:bg-slate-100 flex items-center justify-center cursor-pointer"
                      title="Volgende PictoSet"
                    >
                      <ChevronRight className="w-4 h-4 text-slate-600" />
                    </button>
                  </div>
                )}
                {!showChoicePictoSetSwitcher && showLessonManagementEnabled && (showChoiceLessonFolderSwitcher || showChoiceLessonSwitcher) && (
                  <div className="h-7" aria-hidden="true" />
                )}

                {showLessonManagementEnabled && showChoiceLessonFolderSwitcher && lessonFolders.length > 1 && (
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => selectLessonFolder((activeLessonFolderIndex - 1 + lessonFolders.length) % lessonFolders.length)}
                      className="w-7 h-7 rounded-full hover:bg-slate-100 flex items-center justify-center cursor-pointer"
                      title="Vorige lesmap"
                    >
                      <ChevronLeft className="w-4 h-4 text-slate-600" />
                    </button>
                    <div className="min-w-[8.5rem] max-w-[14rem] px-1 text-center">
                      <div className="truncate text-[10px] uppercase tracking-[0.16em] text-slate-400">
                        {lessonFolders[activeLessonFolderIndex]?.name || `Map ${activeLessonFolderIndex + 1}`}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => selectLessonFolder((activeLessonFolderIndex + 1) % lessonFolders.length)}
                      className="w-7 h-7 rounded-full hover:bg-slate-100 flex items-center justify-center cursor-pointer"
                      title="Volgende lesmap"
                    >
                      <ChevronRight className="w-4 h-4 text-slate-600" />
                    </button>
                  </div>
                )}

                {showLessonManagementEnabled && showChoiceLessonSwitcher && lessonTabs.length > 0 && !(lessonTabs.length === 1 && lessonFolders.length === 1) && (
                  <div className="flex items-center gap-1">
                    {lessonTabs.length > 1 ? (
                      <button
                        type="button"
                        onClick={() => selectLessonTab((activeLessonTabIndex - 1 + lessonTabs.length) % lessonTabs.length)}
                        className="w-7 h-7 rounded-full hover:bg-slate-100 flex items-center justify-center cursor-pointer"
                        title="Vorige les"
                      >
                        <ChevronLeft className="w-4 h-4 text-slate-600" />
                      </button>
                    ) : (
                      <span className="w-7 h-7" aria-hidden="true" />
                    )}
                    <div className="min-w-[6.25rem] max-w-[10.5rem] px-0.5 text-center">
                      <div className="truncate text-[11px] uppercase tracking-[0.18em] text-slate-400">
                        {lessonTabs[activeLessonTabIndex]?.name || `Les ${activeLessonTabIndex + 1}`}
                      </div>
                    </div>
                    {lessonTabs.length > 1 ? (
                      <button
                        type="button"
                        onClick={() => selectLessonTab((activeLessonTabIndex + 1) % lessonTabs.length)}
                        className="w-7 h-7 rounded-full hover:bg-slate-100 flex items-center justify-center cursor-pointer"
                        title="Volgende les"
                      >
                        <ChevronRight className="w-4 h-4 text-slate-600" />
                      </button>
                    ) : (
                      <span className="w-7 h-7" aria-hidden="true" />
                    )}
                  </div>
                )}
              </div>
            )}
            <button
              onClick={() => {
                setShowQuickMenu((prev) => {
                  const next = !prev;
                  if (!next) {
                    cancelPictoSetEdit();
                  }
                  return next;
                });
              }}
              className="fixed top-6 left-6 z-[70] px-2 py-2 flex items-center justify-center cursor-pointer text-slate-700 hover:text-slate-900"
              title="Menu"
            >
              <Menu className="w-5 h-5" />
            </button>
            {showQuickMenu && (
              <div className="fixed inset-0 z-[75]">
                <div
                  className="absolute inset-0"
                  onClick={() => {
                    cancelPictoSetEdit();
                    setShowQuickMenu(false);
                  }}
                />
                <div className="absolute top-20 left-6 w-[230px] max-w-[85vw] rounded-2xl border border-slate-200 bg-white shadow-xl p-2">
                  <div className="px-3 pt-2 pb-3 border-b border-slate-200">
                    <div className="text-[12px] font-semibold uppercase tracking-[0.18em] text-slate-600">
                      PictoTimer
                    </div>
                  </div>
                  <div className="space-y-1 mt-2">
                    <button
                      type="button"
                      onClick={() => {
                        cancelPictoSetEdit();
                        setShowEditor(true);
                        setShowQuickMenu(false);
                      }}
                      className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-slate-700 hover:bg-slate-100 cursor-pointer"
                    >
                      <PictosetBeheerMenuIcon className="w-4.5 h-4.5 text-slate-500" />
                      <span className="text-[11px] uppercase tracking-[0.16em]">PictoBeheer</span>
                    </button>
                    {showLessonManagementEnabled && (
                      <button
                        type="button"
                        onClick={() => {
                          cancelPictoSetEdit();
                          setShowSettings(true);
                          setShowQuickMenu(false);
                        }}
                        className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-slate-700 hover:bg-slate-100 cursor-pointer"
                      >
                        <GraduationCap className="w-4.5 h-4.5 text-slate-500" />
                        <span className="text-[11px] uppercase tracking-[0.16em]">Lesbeheer</span>
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => {
                        exportSettings();
                        cancelPictoSetEdit();
                        setShowQuickMenu(false);
                      }}
                      className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-slate-700 hover:bg-slate-100 cursor-pointer"
                    >
                      <Download className="w-4.5 h-4.5 text-slate-500" />
                      <span className="text-[11px] uppercase tracking-[0.16em]">Export</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => importInputRef.current?.click()}
                      className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-slate-700 hover:bg-slate-100 cursor-pointer"
                    >
                      <Upload className="w-4.5 h-4.5 text-slate-500" />
                      <span className="text-[11px] uppercase tracking-[0.16em]">Import</span>
                    </button>
                    <input
                      ref={importInputRef}
                      type="file"
                      accept=".picto,.json,application/json"
                      onChange={importSettings}
                      className="hidden"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        setShowTopLeftSettings(true);
                        cancelPictoSetEdit();
                        setShowQuickMenu(false);
                      }}
                      className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-slate-700 hover:bg-slate-100 cursor-pointer"
                    >
                      <Settings className="w-4.5 h-4.5 text-slate-500" />
                      <span className="text-[11px] uppercase tracking-[0.16em]">Instellingen</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setShowInfo(true);
                        cancelPictoSetEdit();
                        setShowQuickMenu(false);
                      }}
                      className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-slate-700 hover:bg-slate-100 cursor-pointer"
                    >
                      <HelpCircle className="w-4.5 h-4.5 text-slate-500" />
                      <span className="text-[11px] uppercase tracking-[0.16em]">Info</span>
                    </button>
                  </div>
                  {importExportMessage && (
                    <div className="px-3 pt-2 text-[10px] text-slate-500">
                      {importExportMessage}
                    </div>
                  )}
                </div>
              </div>
            )}
          </>
        )}

        {!fullscreen && showChoiceLogo && (
          <div className="w-full flex justify-center mb-1 pointer-events-none select-none">
            <img
              src="/lennamare.png"
              alt="Lenna Mare logo"
              className="w-[170px] md:w-[220px] h-auto object-contain"
              draggable={false}
            />
          </div>
        )}

        <div className="flex items-center justify-center gap-2">
          {pictograms.map((pic, index) => (
            <button
              key={pic.id}
              onClick={() => setCurrentIndex(index)}
              style={{ backgroundColor: pic.bg }}
              className={`h-2 rounded-full border border-black ${index === currentIndex ? "w-6 opacity-100" : "w-2 opacity-60"}`}
            />
          ))}
        </div>

        <div className="relative w-[720px] h-[240px] flex items-center justify-center">
          {pictograms.map((pic, index) => {
            const offset = index - currentIndex;
            const total = pictograms.length;
            let realOffset = offset;
            if (offset > total / 2) realOffset -= total;
            if (offset < -total / 2) realOffset += total;

            let scale = "scale-75 opacity-0";
            let translate = "translate-x-0";

            if (realOffset === 0) scale = "scale-110 opacity-100 z-30";
            else if (realOffset === 1) { scale = "scale-95 opacity-80 z-20"; translate = "translate-x-56"; }
            else if (realOffset === -1) { scale = "scale-95 opacity-80 z-20"; translate = "-translate-x-56"; }
            else if (realOffset === 2) { scale = "scale-85 opacity-50 z-10"; translate = "translate-x-96"; }
            else if (realOffset === -2) { scale = "scale-85 opacity-50 z-10"; translate = "-translate-x-96"; }

            const IconComponent = getPhosphorIconComponent(pic.iconKey);

            return (
              <div
                key={pic.id}
                onClick={() => setCurrentIndex(index)}
                className={`absolute transition-all duration-500 ease-in-out cursor-pointer ${scale} ${translate}`}
              >
                <div className={`relative w-52 h-52 rounded-3xl bg-white shadow-xl flex flex-col items-center justify-center gap-4 p-6 ${realOffset === 0 ? "ring-2 ring-black" : ""}`}>
                  <div
                    className={`relative group/picto w-20 h-20 ${realOffset === 0 && !fullscreen ? "cursor-pointer" : ""}`}
                    onClick={
                      realOffset === 0 && !fullscreen
                        ? (e) => {
                            e.stopPropagation();
                            setFullscreen(true);
                          }
                        : undefined
                    }
                  >
                    {realOffset === 0 && (
                      <span
                        className="absolute inset-[-4px] rounded-full opacity-0 group-hover/picto:opacity-100 group-hover/picto:animate-spin transition-opacity duration-200 pointer-events-none"
                        style={{
                          background: `conic-gradient(
                            from 0deg,
                            transparent 0deg,
                            transparent 32deg,
                            ${darkenColor(pic.bg, 0.12)} 32deg,
                            ${darkenColor(pic.bg, 0.12)} 60deg,
                            transparent 60deg,
                            transparent 212deg,
                            ${darkenColor(pic.bg, 0.12)} 212deg,
                            ${darkenColor(pic.bg, 0.12)} 240deg,
                            transparent 240deg,
                            transparent 360deg
                          )`,
                          WebkitMask: "radial-gradient(farthest-side, transparent calc(100% - 3px), #000 calc(100% - 3px))",
                          mask: "radial-gradient(farthest-side, transparent calc(100% - 3px), #000 calc(100% - 3px))",
                        }}
                      />
                    )}
                    <div
                      className="relative w-20 h-20 rounded-full flex items-center justify-center"
                      style={{ backgroundColor: pic.bg, color: getContrastText(pic.bg) }}
                    >
                      {realOffset === 0 ? (
                        <>
                          <IconComponent className="w-10 h-10 transition-opacity duration-150 group-hover/picto:opacity-0" strokeWidth={1.5} />
                          <Maximize2 className="absolute w-8 h-8 opacity-0 transition-opacity duration-150 group-hover/picto:opacity-100" />
                        </>
                      ) : (
                        <IconComponent className="w-10 h-10" strokeWidth={1.5} />
                      )}
                    </div>
                  </div>
                  <span className="text-sm font-medium text-center tracking-tight">{pic.label}</span>
                </div>
              </div>
            );
          })}
        </div>

        <div className="flex flex-col items-center mt-6 gap-2">
          <label className="text-xs uppercase tracking-[0.2em] text-slate-500">TIMER (MINUTEN)</label>
          <div className="flex items-center gap-3">
            <button onClick={() => adjustMinutes(-1)} className="w-8 h-8 rounded-full cursor-pointer hover:bg-[#e5efe8]">−</button>
            <input
              type="text"
              inputMode="numeric"
              value={timerMinutes === 0 ? "" : timerMinutes}
              placeholder="0"
              onChange={(e) => {
                const val = e.target.value.replace(/[^0-9]/g, "");
                setTimerMinutes(val === "" ? 0 : Number(val));
              }}
              className="w-16 text-center text-lg font-semibold bg-transparent focus:outline-none placeholder:text-slate-300"
            />
            <button onClick={() => adjustMinutes(1)} className="w-8 h-8 rounded-full cursor-pointer hover:bg-[#e5efe8]">+</button>
          </div>
        </div>

        {fullscreen && showLessonManagementEnabled && (
          <button
            onClick={() => setShowSettings((prev) => !prev)}
            className="fixed bottom-6 right-6 z-[70] w-12 h-12 rounded-full bg-white shadow-lg flex items-center justify-center cursor-pointer hover:bg-[#e5efe8]"
            title="Lesbeheer"
          >
            <GraduationCap className="w-5 h-5 text-slate-700" />
          </button>
        )}

        {showSettings && (
          <div className="fixed inset-0 z-[80]">
            <div className="absolute inset-0 bg-black/40" onClick={() => setShowSettings(false)} />
            <div
              className="absolute inset-0 flex items-center justify-center p-4"
              onClick={() => setShowSettings(false)}
            >
              <div
                className="relative rounded-3xl bg-white shadow-2xl border border-slate-200 overflow-visible"
                style={{
                  width: `min(96vw, ${Math.max(860, lessonMenuWidth + 220)}px)`,
                  height: "min(88vh, 860px)",
                }}
                onClick={(e) => e.stopPropagation()}
              >
                <div className="rounded-3xl overflow-hidden bg-white h-full flex flex-col">
                <div className="border-b border-slate-200 px-6 py-4 bg-white">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.18em] text-slate-600">
                        <GraduationCap className="w-4 h-4 text-slate-500" />
                        <span>Lesbeheer</span>
                      </h3>
                      <p className="text-[11px] text-slate-400 mt-0.5">
                        Beheer hier lessen en pas lesdoel, lesinhoud en spoorboekje per les aan
                      </p>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => setShowLessonDeleteButtons((prev) => !prev)}
                        className="inline-flex items-center gap-2 text-[11px] font-medium text-slate-600 cursor-pointer shrink-0 mr-1"
                        title="Toon of verberg verwijderknoppen"
                      >
                        <span>{showLessonDeleteButtons ? "Verwijder beveiliging uit" : "Verwijder beveiliging aan"}</span>
                        <span
                          className={`relative w-9 h-5 rounded-full transition-colors ${
                            showLessonDeleteButtons ? "bg-red-300" : "bg-slate-300"
                          }`}
                        >
                          <span
                            className={`absolute top-0.5 w-4 h-4 rounded-full bg-white shadow-sm transition-all ${
                              showLessonDeleteButtons ? "left-4.5" : "left-0.5"
                            }`}
                          />
                        </span>
                      </button>
                      <button
                        type="button"
                        onClick={undoLessonChange}
                        disabled={!lastLessonUndo}
                        className="w-8 h-8 inline-flex items-center justify-center rounded-md border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                        title="Ongedaan maken"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
                <div className={`grid grid-cols-1 ${showLessonFoldersPanel ? "xl:grid-cols-[250px_280px_minmax(0,1fr)]" : "xl:grid-cols-[280px_minmax(0,1fr)]"} flex-1 min-h-0`}>
                  {showLessonFoldersPanel && (
                  <div className="border-b xl:border-b-0 xl:border-r border-slate-200 bg-slate-100/70 p-4 min-h-0 flex flex-col">
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <h4 className="text-sm font-semibold text-slate-700">Lesmappen</h4>
                      </div>
                      <div className="flex items-center gap-1">
                        <div className="flex items-center rounded-lg border border-slate-200 bg-white overflow-hidden">
                          <button
                            type="button"
                            onClick={() => moveLessonFolder(-1)}
                            disabled={activeLessonFolderIndex === 0}
                            className="w-8 h-8 text-slate-700 disabled:opacity-40 hover:bg-slate-100 cursor-pointer flex items-center justify-center border-r border-slate-200"
                            title="Verplaats geselecteerde map omhoog"
                          >
                            <ChevronUp className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => moveLessonFolder(1)}
                            disabled={activeLessonFolderIndex === lessonFolders.length - 1}
                            className="w-8 h-8 text-slate-700 disabled:opacity-40 hover:bg-slate-100 cursor-pointer flex items-center justify-center"
                            title="Verplaats geselecteerde map omlaag"
                          >
                            <ChevronDown className="w-4 h-4" />
                          </button>
                        </div>
                        <button
                          type="button"
                          onClick={addLessonFolder}
                          className="w-8 h-8 rounded-lg bg-white border border-slate-200 text-slate-700 hover:bg-slate-100 cursor-pointer flex items-center justify-center"
                          title="Map toevoegen"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                    <div className="space-y-2 overflow-y-auto pr-1 min-h-0 max-h-[52vh]">
                      {lessonFolders.map((folder, index) => {
                        const isActiveFolder = index === activeLessonFolderIndex;
                        const FolderIconComponent = getPhosphorIconComponent(folder.iconKey);
                        return (
                          <div
                            key={folder.id}
                            className={`rounded-xl border px-2.5 py-1.5 transition-colors ${
                              isActiveFolder
                                ? "bg-white border-slate-300 shadow-sm"
                                : "bg-white/70 border-transparent hover:border-slate-200"
                            }`}
                          >
                            <div className="flex items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() => selectLessonFolder(index)}
                                className="flex items-center gap-2 min-w-0 flex-1 text-left cursor-pointer"
                                title={folder.name}
                              >
                                {showLessonManagementIcons && (
                                  <div
                                    className="w-7 h-7 rounded-md flex items-center justify-center shrink-0"
                                    style={{ backgroundColor: folder.color, color: getContrastText(folder.color) }}
                                  >
                                    <FolderIconComponent className="w-4 h-4" />
                                  </div>
                                )}
                                <div className="min-w-0 flex-1">
                                  {editingLessonFolderIndex === index ? (
                                    <input
                                      autoFocus
                                      value={editingLessonFolderName}
                                      onChange={(e) => setEditingLessonFolderName(e.target.value)}
                                      onBlur={commitLessonFolderEdit}
                                      onClick={(e) => e.stopPropagation()}
                                      onKeyDown={(e) => {
                                        if (e.key === "Enter") commitLessonFolderEdit();
                                        if (e.key === "Escape") cancelLessonFolderEdit();
                                      }}
                                      className="w-full bg-transparent text-[13px] font-medium text-slate-800 focus:outline-none"
                                    />
                                  ) : (
                                    <div
                                      onDoubleClick={(e) => {
                                        e.stopPropagation();
                                        startEditingLessonFolder(index);
                                      }}
                                      title="Dubbelklik om naam te wijzigen"
                                      className="truncate text-[13px] font-medium text-slate-800"
                                    >
                                      {folder.name}
                                    </div>
                                  )}
                                  <div className="text-[10px] text-slate-400">
                                    {folder.lessonTabs.length} lessen
                                  </div>
                                </div>
                              </button>
                              {copiedLessonForFolderPaste && (
                                <button
                                  type="button"
                                  onClick={() => pasteLessonIntoFolder(index)}
                                  className="px-2 py-1 rounded-md border border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 text-[10px] font-semibold uppercase tracking-[0.08em] cursor-pointer shrink-0 animate-pulse"
                                  title={`Plak les in ${folder.name}`}
                                >
                                  Plak
                                </button>
                              )}
                              {showLessonDeleteButtons && (
                                <button
                                  type="button"
                                  onClick={() => deleteLessonFolder(index)}
                                  className="w-6 h-6 rounded-md border border-white/70 bg-white/80 text-red-700 hover:bg-red-50 cursor-pointer flex items-center justify-center shrink-0"
                                  title={`${folder.name} verwijderen`}
                                >
                                  <Trash2 className="w-3 h-3" />
                                </button>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                  )}

                  <div className="relative border-b xl:border-b-0 xl:border-r border-slate-200 bg-slate-50/70 p-4 min-h-0 flex flex-col">
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <h4 className="text-sm font-semibold text-slate-700">Lessen</h4>
                        {lessonFolders.length > 1 && lessonFolders[activeLessonFolderIndex] && (
                          <div className="mt-0.5 text-[10px] text-slate-400 truncate max-w-[12rem]">
                            Map: {lessonFolders[activeLessonFolderIndex].name || `Map ${activeLessonFolderIndex + 1}`}
                          </div>
                        )}
                      </div>
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => setShowLessonTabSectionIcons((prev) => !prev)}
                          className="w-8 h-8 rounded-lg bg-white border border-slate-200 text-slate-700 hover:bg-slate-100 cursor-pointer flex items-center justify-center"
                          title={showLessonTabSectionIcons ? "Icoontjes in lessen verbergen" : "Icoontjes in lessen tonen"}
                        >
                          {showLessonTabSectionIcons ? (
                            <Eye className="w-4 h-4 text-slate-500" />
                          ) : (
                            <EyeOff className="w-4 h-4 text-slate-400" />
                          )}
                        </button>
                        <div className="flex items-center rounded-lg border border-slate-200 bg-white overflow-hidden">
                          <button
                            type="button"
                            onClick={() => moveLessonTab(-1)}
                            disabled={activeLessonTabIndex === 0}
                            className="w-8 h-8 text-slate-700 disabled:opacity-40 hover:bg-slate-100 cursor-pointer flex items-center justify-center border-r border-slate-200"
                            title="Verplaats geselecteerde les omhoog"
                          >
                            <ChevronUp className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => moveLessonTab(1)}
                            disabled={activeLessonTabIndex === lessonTabs.length - 1}
                            className="w-8 h-8 text-slate-700 disabled:opacity-40 hover:bg-slate-100 cursor-pointer flex items-center justify-center"
                            title="Verplaats geselecteerde les omlaag"
                          >
                            <ChevronDown className="w-4 h-4" />
                          </button>
                        </div>
                        <button
                          type="button"
                          onClick={addLessonTab}
                          className="w-8 h-8 rounded-lg bg-white border border-slate-200 text-slate-700 hover:bg-slate-100 cursor-pointer flex items-center justify-center"
                          title="Les toevoegen"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                    <div ref={lessonTabsScrollerRef} className="space-y-2 overflow-y-auto pr-1 min-h-0 max-h-[52vh]">
                      <div ref={lessonTabsTrackRef} className="space-y-2">
                        {lessonTabs.map((tab, index) => (
                          (() => {
                            const LessonIconComponent = getPhosphorIconComponent(tab.iconKey);
                            return (
                          <div
                            key={tab.id}
                            className={`rounded-xl border px-2.5 py-1.5 transition-colors ${
                              index === activeLessonTabIndex
                                ? "bg-white border-slate-300 shadow-sm"
                                : "bg-white/70 border-transparent hover:border-slate-200"
                            }`}
                          >
                            <div className="flex items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() => selectLessonTab(index)}
                                className="flex items-center gap-2 min-w-0 flex-1 text-left cursor-pointer"
                                title={tab.name}
                              >
                                {showLessonManagementIcons && (
                                  <div
                                    className="w-6 h-6 rounded-md flex items-center justify-center shrink-0"
                                    style={{ backgroundColor: tab.color, color: getContrastText(tab.color) }}
                                  >
                                    <LessonIconComponent className="w-3.5 h-3.5" />
                                  </div>
                                )}
                                <div className="min-w-0 flex-1">
                                  {editingLessonTabIndex === index ? (
                                    <input
                                      autoFocus
                                      value={editingLessonTabName}
                                      onChange={(e) => setEditingLessonTabName(e.target.value)}
                                      onBlur={commitLessonTabEdit}
                                      onClick={(e) => e.stopPropagation()}
                                      onKeyDown={(e) => {
                                        if (e.key === "Enter") commitLessonTabEdit();
                                        if (e.key === "Escape") cancelLessonTabEdit();
                                      }}
                                      className="w-full bg-transparent text-[13px] font-medium text-slate-800 focus:outline-none"
                                    />
                                  ) : (
                                    <div
                                      onDoubleClick={(e) => {
                                        e.stopPropagation();
                                        startEditingLessonTab(index);
                                      }}
                                      title="Dubbelklik om naam te wijzigen"
                                      className="truncate text-[13px] font-medium text-slate-800"
                                    >
                                      {tab.name}
                                    </div>
                                  )}
                                </div>
                              </button>
                              {showLessonTabSectionIcons && (() => {
                                const hasLessonGoal = Boolean((tab.lessonGoal || "").trim());
                                const hasDetails = Boolean((tab.details || "").trim());
                                const detailsType = getInstructionContentType(tab.details || "");
                                const hasSpoorboekje = Boolean((tab.spoorboekje || "").trim());
                                const extraInstructionSlots = [0, 1, 2].map((slotIdx) => {
                                  const block = (tab.extraInstructionBlocks || [])[slotIdx] || null;
                                  const hasText = Boolean((block?.text || "").trim());
                                  const type = getInstructionContentType(block?.text || "");
                                  return { block, hasText, type, number: slotIdx + 2 };
                                });
                                const hasAnyExtraInstruction = extraInstructionSlots.some((slot) => slot.hasText);
                                if (!(hasLessonGoal || hasDetails || hasSpoorboekje || hasAnyExtraInstruction)) return null;
                                return (
                                  <div className="flex items-center gap-1 text-slate-400 shrink-0 w-[6rem] justify-end">
                                    <button
                                      type="button"
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        toggleLessonTabSectionVisibilityFromList(index, "lessonGoal");
                                      }}
                                      className="w-3 h-3 inline-flex items-center justify-center cursor-pointer"
                                      title={hasLessonGoal ? (tab.showLessonGoal ? "Lesdoel verbergen" : "Lesdoel tonen") : "Lesdoel leeg"}
                                      disabled={!hasLessonGoal}
                                    >
                                      <LesdoelUiIcon
                                        className={`w-3 h-3 ${hasLessonGoal ? (tab.showLessonGoal ? "opacity-100 text-slate-400" : "opacity-100 text-red-500") : "opacity-0"}`}
                                        title={hasLessonGoal ? "Lesdoel ingevuld" : undefined}
                                      />
                                    </button>
                                    <button
                                      type="button"
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        toggleLessonTabSectionVisibilityFromList(index, "spoorboekje");
                                      }}
                                      className="w-3 h-3 inline-flex items-center justify-center cursor-pointer"
                                      title={hasSpoorboekje ? (tab.showSpoorboekje ? "Spoorboekje verbergen" : "Spoorboekje tonen") : "Spoorboekje leeg"}
                                      disabled={!hasSpoorboekje}
                                    >
                                      <SpoorboekjeUiIcon
                                        className={`w-3 h-3 ${hasSpoorboekje ? (tab.showSpoorboekje ? "opacity-100 text-slate-400" : "opacity-100 text-red-500") : "opacity-0"}`}
                                        title={hasSpoorboekje ? "Spoorboekje ingevuld" : undefined}
                                      />
                                    </button>
                                    <button
                                      type="button"
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        toggleLessonTabSectionVisibilityFromList(index, "details");
                                      }}
                                      className="w-3 h-3 inline-flex items-center justify-center cursor-pointer"
                                      title={hasDetails ? (tab.showDetails ? "Lesinhoud 1 verbergen" : "Lesinhoud 1 tonen") : "Lesinhoud 1 leeg"}
                                      disabled={!hasDetails}
                                    >
                                      {(() => {
                                        const DetailsListIcon =
                                          detailsType === "youtube"
                                            ? YouTubeUiIcon
                                            : detailsType === "image"
                                              ? ImageUiIcon
                                              : detailsType === "website"
                                                ? LinkUiIcon
                                              : LesinhoudUiIcon;
                                        return (
                                          <DetailsListIcon
                                        className={`w-3 h-3 ${hasDetails ? (tab.showDetails ? "opacity-100 text-slate-400" : "opacity-100 text-red-500") : "opacity-0"}`}
                                        title={hasDetails ? "Lesinhoud 1 ingevuld" : undefined}
                                          />
                                        );
                                      })()}
                                    </button>
                                    {extraInstructionSlots.map((slot) => (
                                      <button
                                        key={slot.number}
                                        type="button"
                                        onClick={(e) => {
                                          e.stopPropagation();
                                          if (!slot.block || !slot.hasText) return;
                                          toggleLessonTabExtraInstructionVisibilityFromList(index, slot.block.id);
                                        }}
                                        className="w-3 h-3 inline-flex items-center justify-center cursor-pointer"
                                        title={
                                          slot.hasText
                                            ? slot.block?.show
                                              ? `Lesinhoud ${slot.number} verbergen`
                                              : `Lesinhoud ${slot.number} tonen`
                                            : `Lesinhoud ${slot.number} leeg`
                                        }
                                        disabled={!slot.block || !slot.hasText}
                                      >
                                        {(() => {
                                          const ExtraListIcon =
                                            slot.type === "youtube"
                                              ? YouTubeUiIcon
                                              : slot.type === "image"
                                                ? ImageUiIcon
                                                : slot.type === "website"
                                                  ? LinkUiIcon
                                                : LesinhoudUiIcon;
                                          return (
                                            <ExtraListIcon
                                          className={`w-3 h-3 ${
                                            slot.hasText
                                              ? slot.block?.show
                                                ? "opacity-100 text-slate-400"
                                                : "opacity-100 text-red-500"
                                              : "opacity-0"
                                          }`}
                                            />
                                          );
                                        })()}
                                      </button>
                                    ))}
                                  </div>
                                );
                              })()}
                              {showLessonDeleteButtons && (
                                <button
                                  type="button"
                                  onClick={() => deleteLessonTab(index)}
                                  className="w-6 h-6 rounded-md border border-white/70 bg-white/80 text-red-700 hover:bg-red-50 cursor-pointer flex items-center justify-center shrink-0"
                                  title={`${tab.name} verwijderen`}
                                >
                                  <Trash2 className="w-3 h-3" />
                                </button>
                              )}
                            </div>
                          </div>
                            );
                          })()
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="p-4 sm:p-6 min-h-0 overflow-y-auto">
                <div className="space-y-3">
                {(() => {
                  const activeLessonTab = lessonTabs[activeLessonTabIndex];
                  if (!activeLessonTab) return null;
                  const ActiveLessonIcon = getPhosphorIconComponent(activeLessonTab.iconKey);
                  const selectedLessonPictoSetId =
                    pictoSets.some((set) => set.id === activeLessonTab.pictoSetId)
                      ? activeLessonTab.pictoSetId
                      : (pictoSets[0]?.id || "");
                  const lessonCopyActive =
                    copiedLessonForFolderPaste &&
                    copiedLessonForFolderPaste.sourceFolderId === (lessonFolders[activeLessonFolderIndex]?.id || "") &&
                    copiedLessonForFolderPaste.sourceLessonId === activeLessonTab.id;
                  return (
                    <div className="rounded-xl border border-slate-200 bg-slate-100/80 p-3">
                      <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-2.5 min-w-0">
                        {showLessonManagementIcons && (
                          <div
                            className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0 shadow-sm"
                            style={{
                              backgroundColor: activeLessonTab.color,
                              color: getContrastText(activeLessonTab.color),
                            }}
                          >
                            <ActiveLessonIcon className="w-5 h-5" />
                          </div>
                        )}
                        <div className="min-w-0">
                          <div className="text-[10px] uppercase tracking-[0.16em] text-slate-500">
                            Geselecteerde les
                          </div>
                          <div className="truncate text-sm font-semibold text-slate-800">
                            {activeLessonTab.name}
                          </div>
                          <div className="text-[11px] text-slate-400">
                            Les {activeLessonTabIndex + 1}
                          </div>
                        </div>
                      </div>
                      {pictoSets.length > 0 && (
                        <div className="shrink-0 min-w-[8rem]">
                          <div className="relative">
                            <select
                              value={selectedLessonPictoSetId}
                              onChange={(e) => updateActiveLessonTabPictoSetId(e.target.value)}
                              className="w-full appearance-none bg-transparent p-0 text-[10px] font-medium uppercase tracking-[0.08em] text-slate-500 text-right truncate cursor-pointer focus:outline-none"
                              title="Kies PictoSet voor deze les"
                            >
                              {pictoSets.map((set, index) => (
                                <option key={set.id} value={set.id}>
                                  {set.name || `PictoSet ${index + 1}`}
                                </option>
                              ))}
                            </select>
                          </div>
                          <div className="mt-1 flex justify-end items-center gap-1">
                            <button
                              type="button"
                              onClick={copySelectedLessonForFolderPaste}
                              className={`p-1.5 rounded-full cursor-pointer transition-colors ${
                                lessonCopyActive
                                  ? "bg-emerald-100 text-emerald-700 animate-pulse"
                                  : "text-slate-400 hover:text-slate-600 hover:bg-slate-100"
                              }`}
                              title="Kopieer deze les om in een andere map te plakken"
                            >
                              <Copy className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={toggleAllLessonSections}
                              className="p-1.5 rounded-full hover:bg-slate-200/80 cursor-pointer"
                              title="Alles tonen/verbergen"
                            >
                              {allLessonSectionsVisible ? (
                                <Eye className="w-3.5 h-3.5 text-slate-400" />
                              ) : (
                                <EyeOff className="w-3.5 h-3.5 text-red-500" />
                              )}
                            </button>
                            <button
                              type="button"
                              onClick={clearAllLessonSections}
                              className="p-1.5 rounded-full hover:bg-red-50 cursor-pointer"
                              title="Alles leegmaken"
                            >
                              <Eraser className="w-3.5 h-3.5 text-slate-400 hover:text-red-500 transition-colors" />
                            </button>
                          </div>
                        </div>
                      )}
                      </div>
                    </div>
                  );
                })()}
                <div className="ml-5 flex flex-col gap-3">
                {/* LESDOEL */}
                {showLessonGoalCard && (
                <div className={`order-1 rounded-[10px] border border-slate-200 bg-slate-50/70 px-3 ${showLessonGoalEditorContent ? "py-2.5" : "py-1.5"}`}>
                  <div className="flex items-stretch justify-between">
                    <button
                      type="button"
                      onClick={() => togglePrimarySectionEditor("lessonGoal")}
                      className={`flex items-center gap-1.5 flex-1 min-w-0 text-left self-stretch cursor-pointer ${showLessonGoalEditorContent ? "pt-1 pb-2" : "py-1"}`}
                      title={showLessonGoalEditorContent ? "Inklappen" : "Uitklappen"}
                    >
                      <LesdoelUiIcon className={`w-4 h-4 ${(lessonGoal || "").trim() ? "text-slate-700" : "text-slate-300/75"}`} />
                      {editingLessonSectionTitleKey === "lessonGoal" ? (
                        <input
                          autoFocus
                          value={editingLessonSectionTitleValue}
                          onChange={(e) => setEditingLessonSectionTitleValue(e.target.value)}
                          onBlur={commitLessonSectionTitleEdit}
                          onClick={(e) => e.stopPropagation()}
                          onDoubleClick={(e) => e.stopPropagation()}
                          onKeyDown={(e) => {
                            if (e.key === "Enter") commitLessonSectionTitleEdit();
                            if (e.key === "Escape") cancelLessonSectionTitleEdit();
                          }}
                          className="bg-transparent text-xs tracking-[0.2em] text-slate-500 focus:outline-none min-w-0"
                        />
                      ) : (
                        <span
                          onClick={(e) => {
                            e.stopPropagation();
                            if (lessonSectionTitleClickTimeoutRef.current) {
                              window.clearTimeout(lessonSectionTitleClickTimeoutRef.current);
                            }
                            lessonSectionTitleClickTimeoutRef.current = window.setTimeout(() => {
                              togglePrimarySectionEditor("lessonGoal");
                              lessonSectionTitleClickTimeoutRef.current = null;
                            }, 220);
                          }}
                          onDoubleClick={(e) => {
                            e.stopPropagation();
                            if (lessonSectionTitleClickTimeoutRef.current) {
                              window.clearTimeout(lessonSectionTitleClickTimeoutRef.current);
                              lessonSectionTitleClickTimeoutRef.current = null;
                            }
                            startEditingLessonSectionTitle("lessonGoal");
                          }}
                          title="Dubbelklik om naam te wijzigen"
                          className="text-xs uppercase tracking-[0.2em] text-slate-500"
                        >
                          {lessonGoalTitle}
                        </span>
                      )}
                    </button>
                    <div className={`flex items-center gap-1 self-stretch ${showLessonGoalEditorContent ? "pt-1 pb-1.5" : "py-0.5"}`}>
                      <button
                        type="button"
                        onClick={() => togglePrimarySectionEditor("lessonGoal")}
                        className="p-1.5 rounded-full hover:bg-slate-100 cursor-pointer"
                        title={showLessonGoalEditorContent ? "Inklappen" : "Uitklappen"}
                      >
                        {showLessonGoalEditorContent ? (
                          <ChevronUp className="w-3.5 h-3.5 text-slate-400" />
                        ) : (
                          <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={() => copyTextToClipboard(lessonGoal, "lessonGoal")}
                        className={`p-1.5 rounded-full cursor-pointer transition-colors ${copiedField === "lessonGoal" ? "bg-emerald-200 hover:bg-emerald-200" : "hover:bg-slate-100"}`}
                        title="Kopiëren"
                      >
                        <Copy className={`w-3.5 h-3.5 transition-colors ${copiedField === "lessonGoal" ? "text-emerald-800" : "text-slate-400"}`} />
                      </button>
                      
                      <button
                        type="button"
                        onClick={() => setShowLessonGoal(prev => !prev)}
                        className="p-1.5 rounded-full hover:bg-slate-100 cursor-pointer"
                        title="Zichtbaarheid"
                      >
                        {showLessonGoal ? (
                          <Eye className="w-3.5 h-3.5 text-slate-400" />
                        ) : (
                          <EyeOff className="w-3.5 h-3.5 text-red-500" />
                        )}
                      </button>
                      <button
                        onClick={() => {
                          saveLessonUndoSnapshot();
                          setLessonGoal("");
                        }}
                        className="p-1.5 rounded-full hover:bg-red-50 cursor-pointer"
                        title="Lesdoel leegmaken"
                      >
                        <Eraser className="w-3.5 h-3.5 text-slate-400 hover:text-red-500 transition-colors" />
                      </button>
                      <button
                        type="button"
                        onClick={() => removePrimarySection("lessonGoal")}
                        className="p-1.5 rounded-full hover:bg-red-50 cursor-pointer"
                        title="Lesdoel verwijderen"
                      >
                        <Trash2 className="w-3.5 h-3.5 text-slate-400 hover:text-red-500 transition-colors" />
                      </button>
                    </div>
                  </div>
                  {showLessonGoalEditorContent && (
                    <input
                      value={lessonGoal}
                      onChange={(e) => setLessonGoal(e.target.value)}
                      placeholder={showPlaceholders ? "Bijv. Ik kan breuken optellen en vereenvoudigen." : ""}
                      className="w-full bg-transparent px-2 py-2 text-left text-sm focus:outline-none placeholder:text-slate-400/90 placeholder:italic"
                    />
                  )}
                </div>
                )}

                {/* LESINHOUD 1 */}
                {showDetailsCard && (
                <div className={`order-3 rounded-[10px] border border-slate-200 bg-slate-50/70 px-3 ${showDetailsEditorContent ? "py-2.5" : "py-1.5"}`}>
                  {(() => {
                    const detailsType = getInstructionContentType(details);
                    const DetailsHeaderIcon =
                      detailsType === "youtube"
                        ? YouTubeUiIcon
                        : detailsType === "image"
                          ? ImageUiIcon
                          : detailsType === "website"
                            ? LinkUiIcon
                          : LesinhoudUiIcon;
                    return (
                  <div className="flex items-stretch justify-between">
                    <button
                      type="button"
                      onClick={() => togglePrimarySectionEditor("details")}
                      className={`flex items-center gap-1.5 flex-1 min-w-0 text-left self-stretch cursor-pointer ${showDetailsEditorContent ? "pt-1 pb-2" : "py-1"}`}
                      title={showDetailsEditorContent ? "Inklappen" : "Uitklappen"}
                    >
                      <DetailsHeaderIcon className={`w-4 h-4 ${details.trim() ? "text-slate-700" : "text-slate-300/75"}`} />
                      {editingLessonSectionTitleKey === "details" ? (
                        <input
                          autoFocus
                          value={editingLessonSectionTitleValue}
                          onChange={(e) => setEditingLessonSectionTitleValue(e.target.value)}
                          onBlur={commitLessonSectionTitleEdit}
                          onClick={(e) => e.stopPropagation()}
                          onDoubleClick={(e) => e.stopPropagation()}
                          onKeyDown={(e) => {
                            if (e.key === "Enter") commitLessonSectionTitleEdit();
                            if (e.key === "Escape") cancelLessonSectionTitleEdit();
                          }}
                          className="bg-transparent text-xs tracking-[0.2em] text-slate-500 focus:outline-none min-w-0"
                        />
                      ) : (
                        <span
                          onClick={(e) => {
                            e.stopPropagation();
                            if (lessonSectionTitleClickTimeoutRef.current) {
                              window.clearTimeout(lessonSectionTitleClickTimeoutRef.current);
                            }
                            lessonSectionTitleClickTimeoutRef.current = window.setTimeout(() => {
                              togglePrimarySectionEditor("details");
                              lessonSectionTitleClickTimeoutRef.current = null;
                            }, 220);
                          }}
                          onDoubleClick={(e) => {
                            e.stopPropagation();
                            if (lessonSectionTitleClickTimeoutRef.current) {
                              window.clearTimeout(lessonSectionTitleClickTimeoutRef.current);
                              lessonSectionTitleClickTimeoutRef.current = null;
                            }
                            startEditingLessonSectionTitle("details");
                          }}
                          title="Dubbelklik om naam te wijzigen"
                          className="text-xs uppercase tracking-[0.2em] text-slate-500"
                        >
                          {detailsTitle}
                        </span>
                      )}
                    </button>
                    <div className={`flex items-center gap-1 self-stretch ${showDetailsEditorContent ? "pt-1 pb-1.5" : "py-0.5"}`}>
                      <button
                        type="button"
                        onClick={() => togglePrimarySectionEditor("details")}
                        className="p-1.5 rounded-full hover:bg-slate-100 cursor-pointer"
                        title={showDetailsEditorContent ? "Inklappen" : "Uitklappen"}
                      >
                        {showDetailsEditorContent ? (
                          <ChevronUp className="w-3.5 h-3.5 text-slate-400" />
                        ) : (
                          <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={() => copyTextToClipboard(details, "details")}
                        className={`p-1.5 rounded-full cursor-pointer transition-colors ${copiedField === "details" ? "bg-emerald-200 hover:bg-emerald-200" : "hover:bg-slate-100"}`}
                        title="Kopiëren"
                      >
                        <Copy className={`w-3.5 h-3.5 transition-colors ${copiedField === "details" ? "text-emerald-800" : "text-slate-400"}`} />
                      </button>                                        
                      <button
                        type="button"
                        onClick={() => setShowDetails(prev => !prev)}
                        className="p-1.5 rounded-full hover:bg-slate-100 cursor-pointer"
                        title="Zichtbaarheid"
                      >
                        {showDetails ? (
                          <Eye className="w-3.5 h-3.5 text-slate-400" />
                        ) : (
                          <EyeOff className="w-3.5 h-3.5 text-red-500" />
                        )}
                      </button>
                      <button
                        onClick={() => {
                          saveLessonUndoSnapshot();
                          setDetails("");
                        }}
                        className="p-1.5 rounded-full hover:bg-red-50 cursor-pointer"
                        title="Lesinhoud leegmaken"
                      >
                        <Eraser className="w-3.5 h-3.5 text-slate-400 hover:text-red-500 transition-colors" />
                      </button>
                      <button
                        type="button"
                        onClick={() => removePrimarySection("details")}
                        className="p-1.5 rounded-full hover:bg-red-50 cursor-pointer"
                        title="Lesinhoud verwijderen"
                      >
                        <Trash2 className="w-3.5 h-3.5 text-slate-400 hover:text-red-500 transition-colors" />
                      </button>
                    </div>
                  </div>
                    );
                  })()}
                  {showDetailsEditorContent && (() => {
                    const detailsImageSrc =
                      getInstructionContentType(details) === "image" ? getFirstInstructionImageSrc(details) : null;
                    const detailsYouTubeEmbedSrc =
                      getInstructionContentType(details) === "youtube" ? getYouTubeEmbedSrcFromText(details) : null;
                    if (detailsImageSrc) {
                      const detailsImageMeta = getImageMetaFromDataUrl(detailsImageSrc);
                      const detailsDimensionsLabel = lessonDetailsImageDimensions
                        ? `${lessonDetailsImageDimensions.width}x${lessonDetailsImageDimensions.height}px`
                        : "-";
                      return (
                        <div className="px-2 pb-2 space-y-2">
                          <img
                            src={detailsImageSrc}
                            alt="Lesinhoud afbeelding"
                            onLoad={(e) => {
                              const img = e.target as HTMLImageElement | null;
                              if (!img) return;
                              setLessonDetailsImageDimensions({
                                width: img.naturalWidth || 0,
                                height: img.naturalHeight || 0,
                              });
                            }}
                            className="max-w-full max-h-28 object-contain rounded-md border border-slate-200 bg-white"
                          />
                          <div className="text-[11px] text-slate-500">
                            Formaat: {detailsDimensionsLabel} · Type: {detailsImageMeta.typeLabel} · Grootte: {formatImageSizeLabel(detailsImageMeta.sizeBytes)}
                          </div>
                          <div>
                            <button
                              type="button"
                              onClick={() => setShowLessonDetailsSourceEditor((prev) => !prev)}
                              className="text-[11px] text-slate-500 hover:text-slate-700 cursor-pointer"
                            >
                              {showLessonDetailsSourceEditor ? "Brontekst verbergen" : "Brontekst tonen"}
                            </button>
                          </div>
                          {showLessonDetailsSourceEditor && (
                            <textarea
                              ref={detailsRef}
                              value={details}
                              rows={1}
                              placeholder={showPlaceholders ? "Bijv. Maak opdracht 2 en 3 op bladzijde 48 en bespreek daarna je antwoorden." : ""}
                              onChange={(e) => {
                                const nextValue = e.target.value;
                                setDetails(nextValue);
                                if (nextValue.trim() === "") {
                                  setDisplayDetailsPanelWidthOverrideRem(null);
                                  setDisplayDetailsPanelHeightOverrideRem(null);
                                  return;
                                }
                                const contentType = getInstructionContentType(nextValue);
                                if (contentType === "youtube" || contentType === "image") {
                                  return;
                                }
                                const size = getAutoSizedTextPanelRem(nextValue, 14, 34, 3, 20);
                                setDisplayDetailsPanelWidthOverrideRem(size.widthRem);
                                setDisplayDetailsPanelHeightOverrideRem(size.heightRem);
                              }}
                              onPaste={(e) => handleInstructionImagePaste(e, details, setDetails)}
                              onInput={(e) => {
                                const el = e.currentTarget;
                                el.style.height = "auto";
                                el.style.height = el.scrollHeight + "px";
                              }}
                              className="w-full bg-transparent px-2 py-2 text-left text-sm resize-none overflow-hidden focus:outline-none placeholder:text-slate-400/90 placeholder:italic"
                            />
                          )}
                        </div>
                      );
                    }
                    return (
                      <div className="px-2 pb-2 space-y-2">
                        <textarea
                          ref={detailsRef}
                          value={details}
                          rows={1}
                          placeholder={showPlaceholders ? "Bijv. Maak opdracht 2 en 3 op bladzijde 48 en bespreek daarna je antwoorden." : ""}
                          onChange={(e) => {
                            const nextValue = e.target.value;
                            setDetails(nextValue);
                            if (nextValue.trim() === "") {
                              setDisplayDetailsPanelWidthOverrideRem(null);
                              setDisplayDetailsPanelHeightOverrideRem(null);
                              return;
                            }
                            const contentType = getInstructionContentType(nextValue);
                            if (contentType === "youtube" || contentType === "image") {
                              return;
                            }
                            const size = getAutoSizedTextPanelRem(nextValue, 14, 34, 3, 20);
                            setDisplayDetailsPanelWidthOverrideRem(size.widthRem);
                            setDisplayDetailsPanelHeightOverrideRem(size.heightRem);
                          }}
                          onPaste={(e) => handleInstructionImagePaste(e, details, setDetails)}
                          onInput={(e) => {
                            const el = e.currentTarget;
                            el.style.height = "auto";
                            el.style.height = el.scrollHeight + "px";
                          }}
                          className="w-full bg-transparent px-2 py-2 text-left text-sm resize-none overflow-hidden focus:outline-none placeholder:text-slate-400/90 placeholder:italic"
                        />
                        {detailsYouTubeEmbedSrc && (
                          <div className="w-full max-w-[16rem] aspect-video rounded-md overflow-hidden border border-slate-200 bg-slate-100">
                            <iframe
                              src={detailsYouTubeEmbedSrc}
                              title="Lesinhoud video"
                              className="w-full h-full"
                              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                              referrerPolicy="strict-origin-when-cross-origin"
                              allowFullScreen
                            />
                          </div>
                        )}
                      </div>
                    );
                  })()}
                </div>
                )}

                {/* SPOORBOEKJE */}
                {showSpoorboekjeCard && (
                <div className={`order-2 rounded-[10px] border border-slate-200 bg-slate-50/70 px-3 ${showSpoorboekjeEditorContent ? "py-2.5" : "py-1.5"}`}>
                  <div className="flex items-stretch justify-between">
                    <button
                      type="button"
                      onClick={() => togglePrimarySectionEditor("spoorboekje")}
                      className={`flex items-center gap-2 flex-1 min-w-0 text-left self-stretch cursor-pointer ${showSpoorboekjeEditorContent ? "pt-1 pb-2" : "py-1"}`}
                      title={showSpoorboekjeEditorContent ? "Inklappen" : "Uitklappen"}
                    >
                      <SpoorboekjeUiIcon className={`w-4 h-4 ${(spoorboekje || "").trim() ? "text-slate-700" : "text-slate-300/75"}`} />
                      {editingLessonSectionTitleKey === "spoorboekje" ? (
                        <input
                          autoFocus
                          value={editingLessonSectionTitleValue}
                          onChange={(e) => setEditingLessonSectionTitleValue(e.target.value)}
                          onBlur={commitLessonSectionTitleEdit}
                          onClick={(e) => e.stopPropagation()}
                          onDoubleClick={(e) => e.stopPropagation()}
                          onKeyDown={(e) => {
                            if (e.key === "Enter") commitLessonSectionTitleEdit();
                            if (e.key === "Escape") cancelLessonSectionTitleEdit();
                          }}
                          className="bg-transparent text-xs tracking-[0.2em] text-slate-500 focus:outline-none min-w-0"
                        />
                      ) : (
                        <span
                          onClick={(e) => {
                            e.stopPropagation();
                            if (lessonSectionTitleClickTimeoutRef.current) {
                              window.clearTimeout(lessonSectionTitleClickTimeoutRef.current);
                            }
                            lessonSectionTitleClickTimeoutRef.current = window.setTimeout(() => {
                              togglePrimarySectionEditor("spoorboekje");
                              lessonSectionTitleClickTimeoutRef.current = null;
                            }, 220);
                          }}
                          onDoubleClick={(e) => {
                            e.stopPropagation();
                            if (lessonSectionTitleClickTimeoutRef.current) {
                              window.clearTimeout(lessonSectionTitleClickTimeoutRef.current);
                              lessonSectionTitleClickTimeoutRef.current = null;
                            }
                            startEditingLessonSectionTitle("spoorboekje");
                          }}
                          title="Dubbelklik om naam te wijzigen"
                          className="text-xs uppercase tracking-[0.2em] text-slate-500"
                        >
                          {spoorboekjeTitle}
                        </span>
                      )}
                      
                    </button>
                    <div className={`flex items-center gap-1 self-stretch ${showSpoorboekjeEditorContent ? "pt-1 pb-1.5" : "py-0.5"}`}>
                      <button
                        type="button"
                        onClick={() => togglePrimarySectionEditor("spoorboekje")}
                        className="p-1.5 rounded-full hover:bg-slate-100 cursor-pointer"
                        title={showSpoorboekjeEditorContent ? "Inklappen" : "Uitklappen"}
                      >
                        {showSpoorboekjeEditorContent ? (
                          <ChevronUp className="w-3.5 h-3.5 text-slate-400" />
                        ) : (
                          <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={() => copyTextToClipboard(spoorboekje, "spoorboekje")}
                        className={`p-1.5 rounded-full cursor-pointer transition-colors ${copiedField === "spoorboekje" ? "bg-emerald-200 hover:bg-emerald-200" : "hover:bg-slate-100"}`}
                        title="Kopiëren"
                      >
                        <Copy className={`w-3.5 h-3.5 transition-colors ${copiedField === "spoorboekje" ? "text-emerald-800" : "text-slate-400"}`} />
                      </button>
                      <button
                        type="button"
                        onClick={() => setShowSpoorboekje(prev => !prev)}
                        className="p-1.5 rounded-full hover:bg-slate-100 cursor-pointer"
                        title="Zichtbaarheid"
                      >
                        {showSpoorboekje ? (
                          <Eye className="w-3.5 h-3.5 text-slate-400" />
                        ) : (
                          <EyeOff className="w-3.5 h-3.5 text-red-500" />
                        )}
                      </button>
                      <button
                        onClick={() => {
                          saveLessonUndoSnapshot();
                          setSpoorboekje("");
                          setSpoorState({});
                        }}
                        className="p-1.5 rounded-full hover:bg-red-50 cursor-pointer"
                        title="Spoorboekje leegmaken"
                      >
                        <Eraser className="w-3.5 h-3.5 text-slate-400 hover:text-red-500 transition-colors" />
                      </button>
                      <button
                        type="button"
                        onClick={() => removePrimarySection("spoorboekje")}
                        className="p-1.5 rounded-full hover:bg-red-50 cursor-pointer"
                        title="Spoorboekje verwijderen"
                      >
                        <Trash2 className="w-3.5 h-3.5 text-slate-400 hover:text-red-500 transition-colors" />
                      </button>
                    </div>
                  </div>
                  {showSpoorboekjeEditorContent && (
                    <textarea
                      ref={spoorRef}
                      value={spoorboekje}
                      rows={1}
                      placeholder={showPlaceholders ? "Maak hier een overzicht. Elke Enter voegt een nieuw onderdeel toe.\nAantekeningen maken\nOpdrachten uitvoeren\nNakijken en afronden" : ""}
                      onChange={(e) => {
                        const nextValue = e.target.value;
                        setSpoorboekje(nextValue);
                        if (nextValue.trim() === "") {
                          setDisplaySpoorPanelWidthOverrideRem(null);
                          setDisplaySpoorPanelHeightOverrideRem(null);
                          return;
                        }
                        const size = getAutoSizedTextPanelRem(nextValue, 14, 28, 3, 22);
                        setDisplaySpoorPanelWidthOverrideRem(size.widthRem);
                        setDisplaySpoorPanelHeightOverrideRem(size.heightRem);
                      }}
                      onInput={(e) => {
                        const el = e.currentTarget;
                        el.style.height = "auto";
                        el.style.height = el.scrollHeight + "px";
                      }}
                      className="w-full bg-transparent px-2 py-2 text-left text-sm resize-none overflow-hidden focus:outline-none placeholder:text-slate-400/90 placeholder:italic"
                    />
                  )}
                </div>
                )}

                {extraInstructionBlocks.map((block, idx) => (
                  <div key={block.id} className={`order-4 rounded-[10px] border border-slate-200 bg-slate-50/70 px-3 ${block.expanded ? "py-2.5" : "py-1.5"}`}>
                    {(() => {
                      const extraType = getInstructionContentType(block.text);
                      const ExtraHeaderIcon =
                        extraType === "youtube"
                          ? YouTubeUiIcon
                          : extraType === "image"
                            ? ImageUiIcon
                            : extraType === "website"
                              ? LinkUiIcon
                            : LesinhoudUiIcon;
                      return (
                    <div className="flex items-stretch justify-between">
                      <button
                        type="button"
                        onClick={() => toggleExtraInstructionEditor(block.id)}
                        className={`flex items-center gap-1.5 flex-1 min-w-0 text-left self-stretch cursor-pointer ${block.expanded ? "pt-1 pb-2" : "py-1"}`}
                        title={block.expanded ? "Inklappen" : "Uitklappen"}
                      >
                        <ExtraHeaderIcon className={`w-4 h-4 ${block.text.trim() ? "text-slate-700" : "text-slate-300/75"}`} />
                        {editingExtraInstructionTitleId === block.id ? (
                          <input
                            autoFocus
                            value={editingExtraInstructionTitleValue}
                            onChange={(e) => setEditingExtraInstructionTitleValue(e.target.value)}
                            onBlur={commitExtraInstructionTitleEdit}
                            onClick={(e) => e.stopPropagation()}
                            onDoubleClick={(e) => e.stopPropagation()}
                            onKeyDown={(e) => {
                              if (e.key === "Enter") commitExtraInstructionTitleEdit();
                              if (e.key === "Escape") cancelExtraInstructionTitleEdit();
                            }}
                            className="bg-transparent text-xs tracking-[0.2em] text-slate-500 focus:outline-none min-w-0"
                          />
                        ) : (
                          <span
                            onClick={(e) => {
                              e.stopPropagation();
                              const currentTimeout = extraInstructionTitleClickTimeoutRef.current[block.id];
                              if (currentTimeout) {
                                window.clearTimeout(currentTimeout);
                              }
                              extraInstructionTitleClickTimeoutRef.current[block.id] = window.setTimeout(() => {
                                toggleExtraInstructionEditor(block.id);
                                delete extraInstructionTitleClickTimeoutRef.current[block.id];
                              }, 220);
                            }}
                            onDoubleClick={(e) => {
                              e.stopPropagation();
                              const currentTimeout = extraInstructionTitleClickTimeoutRef.current[block.id];
                              if (currentTimeout) {
                                window.clearTimeout(currentTimeout);
                                delete extraInstructionTitleClickTimeoutRef.current[block.id];
                              }
                              startEditingExtraInstructionTitle(block.id, block.title);
                            }}
                            title="Dubbelklik om naam te wijzigen"
                            className="text-xs uppercase tracking-[0.2em] text-slate-500"
                          >
                            {block.title || getDefaultLesinhoudTitle(idx + 2)}
                          </span>
                        )}
                      </button>
                      <div className={`flex items-center gap-1 self-stretch ${block.expanded ? "pt-1 pb-1.5" : "py-0.5"}`}>
                        <button
                          type="button"
                          onClick={() => toggleExtraInstructionEditor(block.id)}
                          className="p-1.5 rounded-full hover:bg-slate-100 cursor-pointer"
                          title={block.expanded ? "Inklappen" : "Uitklappen"}
                        >
                          {block.expanded ? (
                            <ChevronUp className="w-3.5 h-3.5 text-slate-400" />
                          ) : (
                            <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
                          )}
                        </button>
                        <button
                          type="button"
                          onClick={() => copyTextToClipboard(block.text, `details-${block.id}`)}
                          className={`p-1.5 rounded-full cursor-pointer transition-colors ${copiedField === `details-${block.id}` ? "bg-emerald-200 hover:bg-emerald-200" : "hover:bg-slate-100"}`}
                          title="Kopiëren"
                        >
                          <Copy className={`w-3.5 h-3.5 transition-colors ${copiedField === `details-${block.id}` ? "text-emerald-800" : "text-slate-400"}`} />
                        </button>
                        <button
                          type="button"
                          onClick={() => updateExtraInstructionBlock(block.id, (prev) => ({ ...prev, show: !prev.show }))}
                          className="p-1.5 rounded-full hover:bg-slate-100 cursor-pointer"
                          title="Zichtbaarheid"
                        >
                          {block.show ? (
                            <Eye className="w-3.5 h-3.5 text-slate-400" />
                          ) : (
                            <EyeOff className="w-3.5 h-3.5 text-red-500" />
                          )}
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            saveLessonUndoSnapshot();
                            updateExtraInstructionBlock(block.id, (prev) => ({ ...prev, text: "" }));
                          }}
                          className="p-1.5 rounded-full hover:bg-red-50 cursor-pointer"
                          title="Inhoud leegmaken"
                        >
                          <Eraser className="w-3.5 h-3.5 text-slate-400 hover:text-red-500 transition-colors" />
                        </button>
                        <button
                          type="button"
                          onClick={() => removeExtraInstructionBlock(block.id)}
                          className="p-1.5 rounded-full hover:bg-red-50 cursor-pointer"
                          title="Lesinhoud verwijderen"
                        >
                          <Trash2 className="w-3.5 h-3.5 text-slate-400 hover:text-red-500 transition-colors" />
                        </button>
                      </div>
                    </div>
                      );
                    })()}
                    {block.expanded && (() => {
                      const blockImageSrc =
                        getInstructionContentType(block.text) === "image"
                          ? getFirstInstructionImageSrc(block.text)
                          : null;
                      const blockYouTubeEmbedSrc =
                        getInstructionContentType(block.text) === "youtube"
                          ? getYouTubeEmbedSrcFromText(block.text)
                          : null;
                      const showSourceEditor = showExtraInstructionSourceEditors[block.id] === true;
                      if (blockImageSrc) {
                        const blockImageMeta = getImageMetaFromDataUrl(blockImageSrc);
                        const blockDimensions = extraInstructionImageDimensions[block.id];
                        const blockDimensionsLabel = blockDimensions
                          ? `${blockDimensions.width}x${blockDimensions.height}px`
                          : "-";
                        return (
                          <div className="px-2 pb-2 space-y-2">
                            <img
                              src={blockImageSrc}
                              alt={`Lesinhoud afbeelding ${idx + 1}`}
                              onLoad={(e) => {
                                const img = e.target as HTMLImageElement | null;
                                if (!img) return;
                                setExtraInstructionImageDimensions((prev) => ({
                                  ...prev,
                                  [block.id]: {
                                    width: img.naturalWidth || 0,
                                    height: img.naturalHeight || 0,
                                  },
                                }));
                              }}
                              className="max-w-full max-h-28 object-contain rounded-md border border-slate-200 bg-white"
                            />
                            <div className="text-[11px] text-slate-500">
                              Formaat: {blockDimensionsLabel} · Type: {blockImageMeta.typeLabel} · Grootte: {formatImageSizeLabel(blockImageMeta.sizeBytes)}
                            </div>
                            <div>
                              <button
                                type="button"
                                onClick={() =>
                                  setShowExtraInstructionSourceEditors((prev) => ({ ...prev, [block.id]: !showSourceEditor }))
                                }
                                className="text-[11px] text-slate-500 hover:text-slate-700 cursor-pointer"
                              >
                                {showSourceEditor ? "Brontekst verbergen" : "Brontekst tonen"}
                              </button>
                            </div>
                            {showSourceEditor && (
                              <textarea
                                ref={(node) => {
                                  lessonExtraInstructionRefs.current[block.id] = node;
                                }}
                                value={block.text}
                                rows={1}
                                placeholder={showPlaceholders ? "Bijv. Extra uitleg of differentiatie." : ""}
                                onChange={(e) =>
                                  updateExtraInstructionBlock(block.id, (prev) => {
                                    const nextValue = e.target.value;
                                    if (nextValue.trim() === "") {
                                      return {
                                        ...prev,
                                        text: nextValue,
                                        panelWidthOverrideRem: null,
                                        panelHeightOverrideRem: null,
                                      };
                                    }
                                    const contentType = getInstructionContentType(nextValue);
                                    if (contentType === "youtube" || contentType === "image") {
                                      return { ...prev, text: nextValue };
                                    }
                                    const size = getAutoSizedTextPanelRem(nextValue, 14, 34, 3, 20);
                                    return {
                                      ...prev,
                                      text: nextValue,
                                      panelWidthOverrideRem: size.widthRem,
                                      panelHeightOverrideRem: size.heightRem,
                                    };
                                  })
                                }
                                onPaste={(e) =>
                                  handleInstructionImagePaste(e, block.text, (next) =>
                                    updateExtraInstructionBlock(block.id, (prev) => ({ ...prev, text: next }))
                                  )
                                }
                                onInput={(e) => {
                                  const el = e.currentTarget;
                                  el.style.height = "auto";
                                  el.style.height = el.scrollHeight + "px";
                                }}
                                className="w-full bg-transparent px-2 py-2 text-left text-sm resize-none overflow-hidden focus:outline-none placeholder:text-slate-400/90 placeholder:italic"
                              />
                            )}
                          </div>
                        );
                      }
                      return (
                        <div className="px-2 pb-2 space-y-2">
                          <textarea
                            ref={(node) => {
                              lessonExtraInstructionRefs.current[block.id] = node;
                            }}
                            value={block.text}
                            rows={1}
                            placeholder={showPlaceholders ? "Bijv. Extra uitleg of differentiatie." : ""}
                            onChange={(e) =>
                              updateExtraInstructionBlock(block.id, (prev) => {
                                const nextValue = e.target.value;
                                if (nextValue.trim() === "") {
                                  return {
                                    ...prev,
                                    text: nextValue,
                                    panelWidthOverrideRem: null,
                                    panelHeightOverrideRem: null,
                                  };
                                }
                                const contentType = getInstructionContentType(nextValue);
                                if (contentType === "youtube" || contentType === "image") {
                                  return { ...prev, text: nextValue };
                                }
                                const size = getAutoSizedTextPanelRem(nextValue, 14, 34, 3, 20);
                                return {
                                  ...prev,
                                  text: nextValue,
                                  panelWidthOverrideRem: size.widthRem,
                                  panelHeightOverrideRem: size.heightRem,
                                };
                              })
                            }
                            onPaste={(e) =>
                              handleInstructionImagePaste(e, block.text, (next) =>
                                updateExtraInstructionBlock(block.id, (prev) => ({ ...prev, text: next }))
                              )
                            }
                            onInput={(e) => {
                              const el = e.currentTarget;
                              el.style.height = "auto";
                              el.style.height = el.scrollHeight + "px";
                            }}
                            className="w-full bg-transparent px-2 py-2 text-left text-sm resize-none overflow-hidden focus:outline-none placeholder:text-slate-400/90 placeholder:italic"
                          />
                          {blockYouTubeEmbedSrc && (
                            <div className="w-full max-w-[16rem] aspect-video rounded-md overflow-hidden border border-slate-200 bg-slate-100">
                              <iframe
                                src={blockYouTubeEmbedSrc}
                                title={`${block.title || "Lesinhoud"} video`}
                                className="w-full h-full"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                referrerPolicy="strict-origin-when-cross-origin"
                                allowFullScreen
                              />
                            </div>
                          )}
                        </div>
                      );
                    })()}
                  </div>
                ))}

                <div ref={addSectionPopoverRef} className="order-5 relative">
                  <button
                    type="button"
                    onClick={() => setShowAddSectionPopover((prev) => !prev)}
                    className="w-full inline-flex items-center justify-center gap-1.5 px-2.5 py-2 rounded-[10px] border border-dashed border-slate-300 text-xs text-slate-600 hover:bg-slate-100 cursor-pointer"
                    title="Onderdeel toevoegen"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    Onderdeel toevoegen
                  </button>
                  {showAddSectionPopover && (
                    <div className="absolute left-0 right-0 bottom-[calc(100%+0.4rem)] z-20 rounded-[10px] border border-slate-200 bg-white shadow-lg p-1.5">
                      <button
                        type="button"
                        onClick={() => handleAddSectionChoice("lessonGoal")}
                        disabled={showLessonGoalCard}
                        className={`w-full text-left px-2.5 py-1.5 rounded-md text-xs ${
                          showLessonGoalCard ? "text-slate-400 cursor-not-allowed" : "text-slate-700 hover:bg-slate-100 cursor-pointer"
                        }`}
                      >
                        {showLessonGoalCard ? "Lesdoel (al aanwezig)" : "Lesdoel"}
                      </button>
                      <button
                        type="button"
                        onClick={() => handleAddSectionChoice("spoorboekje")}
                        disabled={showSpoorboekjeCard}
                        className={`w-full text-left px-2.5 py-1.5 rounded-md text-xs ${
                          showSpoorboekjeCard ? "text-slate-400 cursor-not-allowed" : "text-slate-700 hover:bg-slate-100 cursor-pointer"
                        }`}
                      >
                        {showSpoorboekjeCard ? "Spoorboekje (al aanwezig)" : "Spoorboekje"}
                      </button>
                      <button
                        type="button"
                        onClick={() => handleAddSectionChoice("details")}
                        disabled={(detailsEnabled ? 1 : 0) + extraInstructionBlocks.length >= 4}
                        className={`w-full text-left px-2.5 py-1.5 rounded-md text-xs ${
                          (detailsEnabled ? 1 : 0) + extraInstructionBlocks.length >= 4
                            ? "text-slate-400 cursor-not-allowed"
                            : "text-slate-700 hover:bg-slate-100 cursor-pointer"
                        }`}
                      >
                        {(detailsEnabled ? 1 : 0) + extraInstructionBlocks.length >= 4
                          ? "Lesinhoud (maximaal 4)"
                          : "Lesinhoud"}
                      </button>
                    </div>
                  )}
                </div>
                </div>
                </div>
                </div>
                </div>
                </div>
                <button
                  type="button"
                  onClick={() => setShowLessonFoldersPanel((prev) => !prev)}
                  className="hidden xl:flex absolute top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 w-7 h-12 rounded-full border border-slate-200 bg-white/95 shadow-sm hover:bg-white items-center justify-center cursor-pointer"
                  style={{ left: showLessonFoldersPanel ? 250 : 0 }}
                  title={showLessonFoldersPanel ? "Lesmappen inklappen" : "Lesmappen uitklappen"}
                >
                  {showLessonFoldersPanel ? (
                    <ChevronLeft className="w-4 h-4 text-slate-600" />
                  ) : (
                    <ChevronRight className="w-4 h-4 text-slate-600" />
                  )}
                </button>
              </div>
            </div>
          </div>
          
        )}

        {showTopLeftSettings && (
          <div className="fixed inset-0 z-[95]">
            <div
              className="absolute inset-0 bg-black/40"
              onClick={() => setShowTopLeftSettings(false)}
            />

            <div
              className="absolute inset-0 flex items-center justify-center p-4"
              onClick={() => setShowTopLeftSettings(false)}
            >
              <div
                className="w-[1120px] max-w-[96vw] max-h-[88vh] bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="border-b border-slate-200 px-5 py-4 bg-white">
                  <div className="flex items-start justify-between gap-4">
                    <div className="min-w-0">
                      <div className="px-1 py-0.5 text-sm font-semibold uppercase tracking-[0.18em] text-slate-600 flex items-center gap-2">
                        <Settings className="w-4 h-4 text-slate-500" />
                        <span>Instellingen</span>
                      </div>
                      <div className="text-[11px] text-slate-400 mt-0.5 px-1">
                        Pas weergave, knoppen en opslagopties van PictoTimer aan
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-5 overflow-y-auto overflow-x-hidden max-h-[calc(88vh-76px)] bg-slate-100/70">
                  <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4 items-start">
                  <div className="rounded-xl border border-slate-200 bg-white overflow-hidden min-w-0">
                    <div className="px-4 py-2.5 border-b border-slate-200 bg-slate-50">
                      <div className="text-[11px] uppercase tracking-[0.16em] text-slate-500">Weergave</div>
                    </div>

                    <div className="divide-y divide-slate-200">
                      <div className="px-4 py-3 grid grid-cols-1 sm:grid-cols-[1fr_auto] gap-3 sm:items-center">
                        <div>
                          <div className="text-sm font-medium text-slate-700">Display grootte</div>
                          <div className="text-xs text-slate-400 mt-0.5">Verklein of vergroot de weergave van timer en display.</div>
                        </div>
                        <div className="flex items-center gap-1.5 justify-start sm:justify-end">
                          {displayScaleSteps.map((step) => (
                            <button
                              key={step}
                              type="button"
                              onClick={() => setDisplayScaleStep(step)}
                              className={`w-8 h-8 rounded-md text-[10px] font-semibold border cursor-pointer transition-colors ${displayScaleStep === step ? "bg-slate-800 text-white border-slate-800" : "bg-white text-slate-600 border-slate-300 hover:bg-slate-50"}`}
                              title={`Display schaal ${step > 0 ? `+${step}` : step}`}
                            >
                              {step > 0 ? `+${step}` : step}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="px-4 py-3 grid grid-cols-1 sm:grid-cols-[1fr_auto] gap-3 sm:items-center">
                        <div>
                          <div className="text-sm font-medium text-slate-700">Achtergrondkleur</div>
                          <div className="text-xs text-slate-400 mt-0.5">Kies een rustige basiskleur voor het scherm.</div>
                        </div>
                        <div className="grid grid-cols-8 gap-1.5 justify-start sm:justify-end">
                          {backgroundPalette.map((color) => (
                            <button
                              key={color}
                              onClick={() => setAppBg(color)}
                              style={{ backgroundColor: color }}
                              className={`w-6 h-6 rounded-full border-2 cursor-pointer transition-transform hover:scale-105 ${appBg === color ? "border-slate-700" : "border-slate-300"}`}
                              title="Kies achtergrondkleur"
                              aria-label={`Kies achtergrondkleur ${color}`}
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="rounded-xl border border-slate-200 bg-white overflow-hidden min-w-0">
                    <div className="px-4 py-2.5 border-b border-slate-200 bg-slate-50">
                      <div className="text-[11px] uppercase tracking-[0.16em] text-slate-500">Keuzescherm</div>
                    </div>

                    <div className="divide-y divide-slate-200">
                      <div className="px-4 py-3 flex items-center justify-between gap-4">
                        <div>
                          <p className="text-sm font-medium text-slate-700">Logo tonen</p>
                          <p className="text-xs text-slate-400 mt-0.5">Toon het logo boven de bolletjes in het keuzescherm.</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => setShowChoiceLogo((prev) => !prev)}
                          aria-pressed={showChoiceLogo}
                          className={`relative w-11 h-6 shrink-0 rounded-full border cursor-pointer transition-colors ${showChoiceLogo ? "bg-slate-700 border-slate-700" : "bg-slate-300 border-slate-300"}`}
                        >
                          <span
                            className={`absolute top-1/2 -translate-y-1/2 w-5 h-5 rounded-full bg-white shadow-sm transition-all duration-200 ${showChoiceLogo ? "left-[22px]" : "left-0.5"}`}
                          />
                        </button>
                      </div>

                      <div className="px-4 py-3 flex items-center justify-between gap-4">
                        <div>
                          <p className="text-sm font-medium text-slate-700">PictoSets tonen</p>
                          <p className="text-xs text-slate-400 mt-0.5">Toon de PictoSet-keuze bovenin het keuzescherm.</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => setShowChoicePictoSetSwitcher((prev) => !prev)}
                          aria-pressed={showChoicePictoSetSwitcher}
                          className={`relative w-11 h-6 shrink-0 rounded-full border cursor-pointer transition-colors ${showChoicePictoSetSwitcher ? "bg-slate-700 border-slate-700" : "bg-slate-300 border-slate-300"}`}
                        >
                          <span
                            className={`absolute top-1/2 -translate-y-1/2 w-5 h-5 rounded-full bg-white shadow-sm transition-all duration-200 ${showChoicePictoSetSwitcher ? "left-[22px]" : "left-0.5"}`}
                          />
                        </button>
                      </div>

                      <div className="px-4 py-3 flex items-center justify-between gap-4">
                        <div>
                          <p className="text-sm font-medium text-slate-700">Lessen tonen</p>
                          <p className="text-xs text-slate-400 mt-0.5">Toon de leskeuze bovenin het keuzescherm (binnen de actieve lesmap).</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => setShowChoiceLessonSwitcher((prev) => !prev)}
                          aria-pressed={showChoiceLessonSwitcher}
                          className={`relative w-11 h-6 shrink-0 rounded-full border cursor-pointer transition-colors ${showChoiceLessonSwitcher ? "bg-slate-700 border-slate-700" : "bg-slate-300 border-slate-300"}`}
                        >
                          <span
                            className={`absolute top-1/2 -translate-y-1/2 w-5 h-5 rounded-full bg-white shadow-sm transition-all duration-200 ${showChoiceLessonSwitcher ? "left-[22px]" : "left-0.5"}`}
                          />
                        </button>
                      </div>

                      <div className="px-4 py-3 flex items-center justify-between gap-4">
                        <div>
                          <p className="text-sm font-medium text-slate-700">Lesmappen tonen</p>
                          <p className="text-xs text-slate-400 mt-0.5">Toon de lesmapkeuze bovenin het keuzescherm.</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => setShowChoiceLessonFolderSwitcher((prev) => !prev)}
                          aria-pressed={showChoiceLessonFolderSwitcher}
                          className={`relative w-11 h-6 shrink-0 rounded-full border cursor-pointer transition-colors ${showChoiceLessonFolderSwitcher ? "bg-slate-700 border-slate-700" : "bg-slate-300 border-slate-300"}`}
                        >
                          <span
                            className={`absolute top-1/2 -translate-y-1/2 w-5 h-5 rounded-full bg-white shadow-sm transition-all duration-200 ${showChoiceLessonFolderSwitcher ? "left-[22px]" : "left-0.5"}`}
                          />
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="rounded-xl border border-slate-200 bg-white overflow-hidden min-w-0">
                    <div className="px-4 py-2.5 border-b border-slate-200 bg-slate-50">
                      <div className="text-[11px] uppercase tracking-[0.16em] text-slate-500">Display en Lesvelden</div>
                    </div>

                    <div className="divide-y divide-slate-200">
                      <div className="px-4 py-3 flex items-center justify-between gap-4">
                        <div>
                          <p className="text-sm font-medium text-slate-700">Voorbeeldtekst tonen</p>
                          <p className="text-xs text-slate-400 mt-0.5">Laat voorbeeldteksten in lesvelden zien zolang ze leeg zijn.</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => setShowPlaceholders((prev) => !prev)}
                          aria-pressed={showPlaceholders}
                          className={`relative w-11 h-6 shrink-0 rounded-full border cursor-pointer transition-colors ${showPlaceholders ? "bg-slate-700 border-slate-700" : "bg-slate-300 border-slate-300"}`}
                        >
                          <span
                            className={`absolute top-1/2 -translate-y-1/2 w-5 h-5 rounded-full bg-white shadow-sm transition-all duration-200 ${showPlaceholders ? "left-[22px]" : "left-0.5"}`}
                          />
                        </button>
                      </div>

                      <div className="px-4 py-3 flex items-center justify-between gap-4">
                        <div>
                          <p className="text-sm font-medium text-slate-700">Posities per les onthouden</p>
                          <p className="text-xs text-slate-400 mt-0.5">Aan: iedere les eigen displaypositie. Uit: 1 gedeelde positie voor alle lessen.</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => setRememberDisplayPositionsPerLesson((prev) => !prev)}
                          aria-pressed={rememberDisplayPositionsPerLesson}
                          className={`relative w-11 h-6 shrink-0 rounded-full border cursor-pointer transition-colors ${rememberDisplayPositionsPerLesson ? "bg-slate-700 border-slate-700" : "bg-slate-300 border-slate-300"}`}
                        >
                          <span
                            className={`absolute top-1/2 -translate-y-1/2 w-5 h-5 rounded-full bg-white shadow-sm transition-all duration-200 ${rememberDisplayPositionsPerLesson ? "left-[22px]" : "left-0.5"}`}
                          />
                        </button>
                      </div>

                      <div className="px-4 py-3 flex items-center justify-between gap-4">
                        <div>
                          <p className="text-sm font-medium text-slate-700">Lesbeheer pictogrammen tonen</p>
                          <p className="text-xs text-slate-400 mt-0.5">Toon of verberg de map- en lespictogrammen in Lesbeheer.</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => setShowLessonManagementIcons((prev) => !prev)}
                          aria-pressed={showLessonManagementIcons}
                          className={`relative w-11 h-6 shrink-0 rounded-full border cursor-pointer transition-colors ${showLessonManagementIcons ? "bg-slate-700 border-slate-700" : "bg-slate-300 border-slate-300"}`}
                        >
                          <span
                            className={`absolute top-1/2 -translate-y-1/2 w-5 h-5 rounded-full bg-white shadow-sm transition-all duration-200 ${showLessonManagementIcons ? "left-[22px]" : "left-0.5"}`}
                          />
                        </button>
                      </div>

                      <div className="px-4 py-3 flex items-center justify-between gap-4">
                        <div>
                          <p className="text-sm font-medium text-slate-700">Timer laatste 30 sec rood</p>
                          <p className="text-xs text-slate-400 mt-0.5">Laat de timerwaarschuwing rood kleuren in de laatste 30 seconden.</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => setShowTimerLast30Red((prev) => !prev)}
                          aria-pressed={showTimerLast30Red}
                          className={`relative w-11 h-6 shrink-0 rounded-full border cursor-pointer transition-colors ${showTimerLast30Red ? "bg-slate-700 border-slate-700" : "bg-slate-300 border-slate-300"}`}
                        >
                          <span
                            className={`absolute top-1/2 -translate-y-1/2 w-5 h-5 rounded-full bg-white shadow-sm transition-all duration-200 ${showTimerLast30Red ? "left-[22px]" : "left-0.5"}`}
                          />
                        </button>
                      </div>

                    </div>
                  </div>

                  <div className="hidden xl:block" aria-hidden="true" />

                  <div className="rounded-xl border border-slate-200 bg-white overflow-hidden min-w-0">
                    <div className="px-4 py-2.5 border-b border-slate-200 bg-slate-50 flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.16em] text-slate-700">
                        <GraduationCap className="w-4 h-4 text-slate-600" />
                        <span>Kernfunctie</span>
                      </div>
                      <span className={`text-[10px] font-semibold uppercase tracking-[0.14em] ${showLessonManagementEnabled ? "text-emerald-700" : "text-rose-700"}`}>
                        {showLessonManagementEnabled ? "Actief" : "Basismodus"}
                      </span>
                    </div>
                    <div className="px-4 py-3 flex items-center justify-between gap-4">
                      <div>
                        <p className="text-sm font-semibold text-slate-800">Lesbeheer gebruiken</p>
                        <p className="text-xs text-slate-500 mt-0.5">Belangrijk: zet dit alleen uit als je echt in basismodus wilt werken.</p>
                      </div>
                      <button
                        type="button"
                        onClick={handleToggleLessonManagementEnabled}
                        aria-pressed={showLessonManagementEnabled}
                        className={`relative w-11 h-6 shrink-0 rounded-full border cursor-pointer transition-colors ${showLessonManagementEnabled ? "bg-slate-700 border-slate-700" : "bg-slate-300 border-slate-300"}`}
                      >
                        <span
                          className={`absolute top-1/2 -translate-y-1/2 w-5 h-5 rounded-full bg-white shadow-sm transition-all duration-200 ${showLessonManagementEnabled ? "left-[22px]" : "left-0.5"}`}
                        />
                      </button>
                    </div>
                  </div>

                  <div className="rounded-xl border border-slate-200 bg-white overflow-hidden min-w-0">
                    <div className="px-4 py-2.5 border-b border-slate-200 bg-slate-50">
                      <div className="text-[11px] uppercase tracking-[0.16em] text-slate-500">Beheer</div>
                    </div>

                    <div className="px-4 py-3">
                      {!showResetConfirm && (
                        <div className="min-w-0 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                          <div className="min-w-0">
                            <div className="text-sm font-medium text-slate-700">Reset PictoTimer</div>
                            <div className="text-xs text-slate-400 mt-0.5 break-words">Zet instellingen, lessen en pictosets terug naar de ingestelde basis.</div>
                          </div>
                          <button
                            onClick={() => setShowResetConfirm(true)}
                            className="w-full sm:w-auto sm:shrink-0 px-3 py-2 rounded-md bg-white border border-slate-300 text-slate-700 text-xs font-semibold hover:bg-slate-50 cursor-pointer"
                          >
                            Reset
                          </button>
                        </div>
                      )}

                      {showResetConfirm && (
                        <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 space-y-3">
                          <p className="text-sm text-slate-700">
                            Alles terugzetten naar de basis?
                          </p>
                          <div className="flex flex-wrap gap-2 justify-end">
                            <button
                              onClick={() => setShowResetConfirm(false)}
                              className="px-3 py-1.5 rounded-md bg-white border border-slate-300 text-slate-600 text-xs font-medium hover:bg-slate-100 cursor-pointer"
                            >
                              Annuleren
                            </button>
                            <button
                              onClick={() => {
                                resetAllSettings();
                                setShowResetConfirm(false);
                                setShowTopLeftSettings(false);
                              }}
                              className="px-3 py-1.5 rounded-md bg-slate-800 text-white text-xs font-medium hover:bg-slate-900 cursor-pointer"
                            >
                              Bevestigen
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {showLessonManagementDisableConfirm && (
          <div className="fixed inset-0 z-[99]">
            <div className="absolute inset-0 bg-black/45" onClick={() => setShowLessonManagementDisableConfirm(false)} />
            <div className="absolute inset-0 flex items-center justify-center p-4" onClick={() => setShowLessonManagementDisableConfirm(false)}>
              <div
                className="w-[500px] max-w-[94vw] bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="border-b border-slate-200 px-5 py-4 bg-white">
                  <div className="px-1 py-0.5 text-sm font-semibold uppercase tracking-[0.18em] text-slate-600 flex items-center gap-2">
                    <GraduationCap className="w-4 h-4 text-slate-500" />
                    <span>Lesbeheer uitschakelen</span>
                  </div>
                  <div className="text-[12px] text-slate-500 mt-2 px-1">
                    Weet je het zeker? Dit zet de app in basismodus en verbergt lesdoel, lesinhoud en spoorboekje in de display.
                  </div>
                </div>
                <div className="p-5 bg-slate-100/70">
                  <div className="flex items-center justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => setShowLessonManagementDisableConfirm(false)}
                      className="px-3 py-2 rounded-md bg-white border border-slate-300 text-slate-600 text-xs font-medium hover:bg-slate-50 cursor-pointer"
                    >
                      Annuleren
                    </button>
                    <button
                      type="button"
                      onClick={confirmDisableLessonManagement}
                      className="px-3 py-2 rounded-md bg-slate-800 text-white text-xs font-semibold hover:bg-slate-900 cursor-pointer"
                    >
                      Uitschakelen
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {showImportSelectionModal && pendingImportSettings && (
          <div className="fixed inset-0 z-[96]">
            <div className="absolute inset-0 bg-black/45" onClick={closeImportSelectionModal} />
            <div className="absolute inset-0 flex items-center justify-center p-4" onClick={closeImportSelectionModal}>
              <div
                className="w-[980px] max-w-[97vw] max-h-[88vh] bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="border-b border-slate-200 px-5 py-4 bg-white">
                  <div className="flex items-start justify-between gap-4">
                    <div className="min-w-0">
                      <div className="px-1 py-0.5 text-sm font-semibold uppercase tracking-[0.18em] text-slate-600 flex items-center gap-2">
                        <Upload className="w-4 h-4 text-slate-500" />
                        <span>Import kiezen</span>
                      </div>
                      <div className="text-[11px] text-slate-400 mt-0.5 px-1 truncate">
                        Kies wat je wilt importeren uit {pendingImportFileName}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={closeImportSelectionModal}
                      className="p-1.5 rounded-full hover:bg-slate-100 cursor-pointer"
                      title="Sluiten"
                    >
                      <X className="w-4 h-4 text-slate-500" />
                    </button>
                  </div>
                </div>

                <div className="p-6 bg-slate-100/70 max-h-[calc(88vh-76px)] overflow-y-auto">
                  <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-5 items-start">
                    <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
                      <div className="px-4 py-2.5 border-b border-slate-200 bg-slate-50 flex items-center justify-between gap-3">
                        <div className="text-[11px] uppercase tracking-[0.16em] text-slate-500">Onderdelen</div>
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() =>
                              setImportSelection({
                                includeSettings: true,
                                includeLessons: true,
                                includePictoSets: true,
                                includeSelectedPictoSetIds: pendingImportPictoSetsPreview.map((set) => set.id),
                                includeSelectedLessonFolderIds: pendingImportLessonFoldersPreview.map((folder) => folder.id),
                                includeSelectedLessonTabIds: pendingImportLessonFoldersPreview.flatMap((folder) =>
                                  folder.lessons.map((lesson) => lesson.id)
                                ),
                              })
                            }
                            className="w-7 h-7 rounded-md hover:bg-slate-100 text-slate-600 hover:text-slate-800 flex items-center justify-center cursor-pointer"
                            title="Alles selecteren"
                            aria-label="Alles selecteren"
                          >
                            <Check className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              setImportSelection((prev) => ({
                                ...prev,
                                includeSettings: false,
                                includeLessons: false,
                                includePictoSets: false,
                                includeSelectedPictoSetIds: [],
                                includeSelectedLessonFolderIds: [],
                                includeSelectedLessonTabIds: [],
                              }))
                            }
                            className="w-7 h-7 rounded-md hover:bg-slate-100 text-slate-600 hover:text-slate-800 flex items-center justify-center cursor-pointer"
                            title="Alles uit"
                            aria-label="Alles uit"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                      <div className="divide-y divide-slate-200">
                        {[
                          {
                            key: "includeSettings" as const,
                            title: "Instellingen",
                            desc: "Weergave, toggles en timer-startwaarde.",
                          },
                          {
                            key: "includeLessons" as const,
                            title: "Lesbeheer",
                            desc: "Lesmappen, lessen en inhoud van lesdoel/lesinhoud/spoorboekje.",
                          },
                          {
                            key: "includePictoSets" as const,
                            title: "PictoSets",
                            desc: "Pictogramsets voor de carousel.",
                          },
                        ].map((item) => (
                          <label key={item.key} className="px-4 py-3 flex items-start gap-3 cursor-pointer">
                            <input
                              type="checkbox"
                              checked={importSelection[item.key]}
                              onChange={(e) =>
                                setImportSelection((prev) => ({ ...prev, [item.key]: e.target.checked }))
                              }
                              className="mt-0.5 w-4 h-4 accent-slate-700"
                            />
                            <div>
                              <div className="text-sm font-medium text-slate-700">{item.title}</div>
                              <div className="text-xs text-slate-400 mt-0.5">{item.desc}</div>
                            </div>
                          </label>
                        ))}
                      </div>
                    </div>

                    <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
                      <div className="px-4 py-2.5 border-b border-slate-200 bg-slate-50 flex items-center justify-between gap-3">
                        <div className="flex items-center gap-1.5 text-[11px] uppercase tracking-[0.16em] text-slate-500">
                          <PictosetBeheerMenuIcon className="w-3.5 h-3.5 text-slate-500" />
                          <span>PictoSets selecteren</span>
                        </div>
                        {pendingImportPictoSetsPreview.length > 1 && importSelection.includePictoSets && (
                          <div className="flex items-center gap-1">
                            <button
                              type="button"
                              onClick={() =>
                                setImportSelection((prev) => ({
                                  ...prev,
                                  includeSelectedPictoSetIds: pendingImportPictoSetsPreview.map((set) => set.id),
                                }))
                              }
                              className="w-7 h-7 rounded-md hover:bg-slate-100 text-slate-600 hover:text-slate-800 flex items-center justify-center cursor-pointer"
                              title="Alle PictoSets selecteren"
                              aria-label="Alle PictoSets selecteren"
                            >
                              <Check className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                setImportSelection((prev) => ({
                                  ...prev,
                                  includeSelectedPictoSetIds: [],
                                }))
                              }
                              className="w-7 h-7 rounded-md hover:bg-slate-100 text-slate-600 hover:text-slate-800 flex items-center justify-center cursor-pointer"
                              title="Alle PictoSets uit"
                              aria-label="Alle PictoSets uit"
                            >
                              <X className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        )}
                      </div>
                      <div className="p-3 space-y-2">
                        {pendingImportPictoSetsPreview.length === 0 && (
                          <div className="text-xs text-slate-400 px-1 py-1">Geen PictoSets gevonden in dit bestand.</div>
                        )}
                        {pendingImportPictoSetsPreview.map((set) => (
                          <label
                            key={set.id}
                            className={`flex items-center justify-between gap-3 rounded-lg border px-3 py-2 ${
                              importSelection.includePictoSets ? "border-slate-200 cursor-pointer" : "border-slate-100 opacity-50"
                            }`}
                          >
                            <div className="flex items-center gap-2 min-w-0">
                              <input
                                type="checkbox"
                                disabled={!importSelection.includePictoSets || pendingImportPictoSetsPreview.length <= 1}
                                checked={
                                  pendingImportPictoSetsPreview.length <= 1
                                    ? importSelection.includePictoSets
                                    : importSelection.includeSelectedPictoSetIds.includes(set.id)
                                }
                                onChange={(e) => {
                                  setImportSelection((prev) => ({
                                    ...prev,
                                    includeSelectedPictoSetIds: e.target.checked
                                      ? [...new Set([...prev.includeSelectedPictoSetIds, set.id])]
                                      : prev.includeSelectedPictoSetIds.filter((id) => id !== set.id),
                                  }));
                                }}
                                className="w-4 h-4 accent-slate-700"
                              />
                              <div className="min-w-0">
                                <div className="text-sm text-slate-700 truncate">{set.name}</div>
                                <div className="text-[11px] text-slate-400">{set.count} pictogrammen</div>
                              </div>
                            </div>
                            {pendingImportPictoSetsPreview.length <= 1 && (
                              <span className="text-[10px] text-slate-400 uppercase tracking-[0.14em]">enige set</span>
                            )}
                          </label>
                        ))}
                      </div>
                    </div>

                    <div className="rounded-xl border border-slate-200 bg-white overflow-hidden lg:col-span-2 xl:col-span-1">
                      <div className="px-4 py-2.5 border-b border-slate-200 bg-slate-50 flex items-center justify-between gap-3">
                        <div className="flex items-center gap-1.5 text-[11px] uppercase tracking-[0.16em] text-slate-500">
                          <GraduationCap className="w-3.5 h-3.5 text-slate-500" />
                          <span>Lesbeheer selecteren</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() =>
                              setImportSelection((prev) => ({
                                ...prev,
                                includeSelectedLessonFolderIds: pendingImportLessonFoldersPreview.map((folder) => folder.id),
                                includeSelectedLessonTabIds: pendingImportLessonFoldersPreview.flatMap((folder) =>
                                  folder.lessons.map((lesson) => lesson.id)
                                ),
                              }))
                            }
                            className="w-7 h-7 rounded-md hover:bg-slate-100 text-slate-600 hover:text-slate-800 flex items-center justify-center cursor-pointer"
                            disabled={!importSelection.includeLessons}
                            title="Alle lesmappen en lessen selecteren"
                            aria-label="Alle lesmappen en lessen selecteren"
                          >
                            <Check className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              setImportSelection((prev) => ({
                                ...prev,
                                includeSelectedLessonFolderIds: [],
                                includeSelectedLessonTabIds: [],
                              }))
                            }
                            className="w-7 h-7 rounded-md hover:bg-slate-100 text-slate-600 hover:text-slate-800 flex items-center justify-center cursor-pointer"
                            disabled={!importSelection.includeLessons}
                            title="Alle lesmappen en lessen uit"
                            aria-label="Alle lesmappen en lessen uit"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                      <div className="p-3 space-y-2 max-h-[320px] overflow-y-auto">
                        {pendingImportLessonFoldersPreview.map((folder) => {
                          const folderChecked = importSelection.includeSelectedLessonFolderIds.includes(folder.id);
                          return (
                            <div
                              key={folder.id}
                              className={`rounded-lg border ${
                                importSelection.includeLessons ? "border-slate-200" : "border-slate-100 opacity-50"
                              }`}
                            >
                              <div className="px-3 py-2 border-b border-slate-100 flex items-center gap-2">
                                <input
                                  type="checkbox"
                                  disabled={!importSelection.includeLessons}
                                  checked={folderChecked}
                                  onChange={(e) => {
                                    const checked = e.target.checked;
                                    setImportSelection((prev) => ({
                                      ...prev,
                                      includeSelectedLessonFolderIds: checked
                                        ? [...new Set([...prev.includeSelectedLessonFolderIds, folder.id])]
                                        : prev.includeSelectedLessonFolderIds.filter((id) => id !== folder.id),
                                      includeSelectedLessonTabIds: checked
                                        ? [...new Set([...prev.includeSelectedLessonTabIds, ...folder.lessons.map((lesson) => lesson.id)])]
                                        : prev.includeSelectedLessonTabIds.filter(
                                            (id) => !folder.lessons.some((lesson) => lesson.id === id)
                                          ),
                                    }));
                                  }}
                                  className="w-4 h-4 accent-slate-700"
                                />
                                <div className="min-w-0">
                                  <div className="text-sm text-slate-700 truncate">{folder.name}</div>
                                  <div className="text-[11px] text-slate-400">{folder.lessons.length} lessen</div>
                                </div>
                              </div>
                              <div className="px-3 py-2 space-y-1.5">
                                {folder.lessons.map((lesson) => (
                                  <label key={lesson.id} className="flex items-center gap-2 cursor-pointer">
                                    <input
                                      type="checkbox"
                                      disabled={!importSelection.includeLessons || !folderChecked}
                                      checked={folderChecked && importSelection.includeSelectedLessonTabIds.includes(lesson.id)}
                                      onChange={(e) => {
                                        const checked = e.target.checked;
                                        setImportSelection((prev) => ({
                                          ...prev,
                                          includeSelectedLessonTabIds: checked
                                            ? [...new Set([...prev.includeSelectedLessonTabIds, lesson.id])]
                                            : prev.includeSelectedLessonTabIds.filter((id) => id !== lesson.id),
                                        }));
                                      }}
                                      className="w-3.5 h-3.5 accent-slate-700"
                                    />
                                    <span className="text-xs text-slate-600 truncate">{lesson.name}</span>
                                  </label>
                                ))}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-3">
                    <div className="text-xs text-slate-400 space-y-0.5">
                      <div>Huidige gegevens worden alleen overschreven voor de onderdelen die je aanvinkt.</div>
                      {missingImportSelections.length > 0 ? (
                        <div className="text-amber-600">
                          Let op: in {missingImportSelections.length === 2 ? "PictoSets en Lesbeheer" : missingImportSelections[0]} is nu niets geselecteerd. Dat onderdeel wordt niet geïmporteerd.
                        </div>
                      ) : null}
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={closeImportSelectionModal}
                        className="px-3 py-2 rounded-md bg-white border border-slate-300 text-slate-600 text-xs font-medium hover:bg-slate-50 cursor-pointer"
                      >
                        Annuleren
                      </button>
                      <button
                        type="button"
                        onClick={applySelectedImport}
                        disabled={!canConfirmImportSelection}
                        className={`px-3 py-2 rounded-md text-xs font-semibold cursor-pointer ${
                          !canConfirmImportSelection
                            ? "bg-slate-200 text-slate-400 cursor-not-allowed"
                            : "bg-slate-800 text-white hover:bg-slate-900"
                        }`}
                      >
                        Importeren
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {showImportSummaryModal && (
          <div className="fixed inset-0 z-[97]">
            <div className="absolute inset-0 bg-black/45" onClick={closeImportSummaryModal} />
            <div className="absolute inset-0 flex items-center justify-center p-4" onClick={closeImportSummaryModal}>
              <div
                className="w-[520px] max-w-[94vw] bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="border-b border-slate-200 px-5 py-4 bg-white">
                  <div className="flex items-start justify-between gap-4">
                    <div className="min-w-0">
                      <div className="px-1 py-0.5 text-sm font-semibold uppercase tracking-[0.18em] text-slate-600 flex items-center gap-2">
                        {importSummaryStatus === "error" ? (
                          <X className="w-4 h-4 text-rose-600" />
                        ) : (
                          <Check className="w-4 h-4 text-slate-500" />
                        )}
                        <span>Import overzicht</span>
                      </div>
                      <div className="text-[11px] text-slate-400 mt-0.5 px-1">
                        {importSummaryStatus === "error"
                          ? "Er is een fout opgetreden tijdens importeren."
                          : "Deze onderdelen zijn succesvol geïmporteerd."}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={closeImportSummaryModal}
                      className="p-1.5 rounded-full hover:bg-slate-100 cursor-pointer"
                      title="Sluiten"
                    >
                      <X className="w-4 h-4 text-slate-500" />
                    </button>
                  </div>
                </div>
                <div className="p-5 bg-slate-100/70">
                  <div className={`rounded-xl border bg-white p-4 space-y-2 ${importSummaryStatus === "error" ? "border-rose-200" : "border-slate-200"}`}>
                    {lastImportSummaryLines.map((line, idx) => (
                      <div
                        key={`${line}-${idx}`}
                        className={`text-sm rounded-md px-2 py-1 transition-colors duration-300 ${
                          idx === importSummaryActiveHighlightIndex
                            ? importSummaryStatus === "error"
                              ? "bg-rose-100 text-rose-800"
                              : "bg-emerald-100 text-emerald-800"
                            : "text-slate-700"
                        }`}
                      >
                        {line}
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 flex justify-end">
                    <button
                      type="button"
                      onClick={closeImportSummaryModal}
                      className="px-3 py-2 rounded-md bg-slate-800 text-white text-xs font-medium hover:bg-slate-900 cursor-pointer"
                    >
                      Sluiten
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {showEditor && (
          <div className="fixed inset-0 z-[90]">
            <div className="absolute inset-0 bg-black/40" onClick={() => setShowEditor(false)} />

            <div
              className="absolute inset-0 flex items-center justify-center p-4 overflow-auto"
              onClick={() => setShowEditor(false)}
            >
              <div
                className="relative w-[1160px] max-w-[97vw] h-[90vh] max-h-[90vh] bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-visible [zoom:0.72] sm:[zoom:0.8] md:[zoom:0.9] lg:[zoom:0.96] xl:[zoom:1]"
                onClick={(e) => e.stopPropagation()}
              >
                {(() => {
                  const SelectedIconComponent = selected
                    ? getPhosphorIconComponent(selected.iconKey)
                    : null;

                  return (
                    <div className="flex h-full flex-col rounded-2xl overflow-hidden bg-white">
                      <div className="border-b border-slate-200 px-5 py-4 bg-white">
                        <div className="flex items-start justify-between gap-4">
                          <div className="min-w-0">
                            <div className="px-1 py-0.5 text-sm font-semibold uppercase tracking-[0.18em] text-slate-600 flex items-center gap-2">
                              <PictosetBeheerMenuIcon className="w-4 h-4 text-slate-500" />
                              <span>PictoBeheer</span>
                            </div>
                            <div className="text-[11px] text-slate-400 mt-0.5 px-1">
                              Beheer hier je PictoSets en pas per set pictogrammen, volgorde, naam, kleur en icoon aan
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => setShowEditorDeleteButtons((prev) => !prev)}
                            className="inline-flex items-center gap-2 text-[11px] font-medium text-slate-600 cursor-pointer shrink-0 mt-0.5"
                            title="Toon of verberg verwijderknoppen"
                          >
                            <span>{showEditorDeleteButtons ? "Verwijder beveiliging uit" : "Verwijder beveiliging aan"}</span>
                            <span
                              className={`relative w-9 h-5 rounded-full transition-colors ${
                                showEditorDeleteButtons ? "bg-red-300" : "bg-slate-300"
                              }`}
                            >
                              <span
                                className={`absolute top-0.5 w-4 h-4 rounded-full bg-white shadow-sm transition-all ${
                                  showEditorDeleteButtons ? "left-4.5" : "left-0.5"
                                }`}
                              />
                            </span>
                          </button>
                        </div>
                      </div>

                      <div className={`grid grid-cols-1 ${showEditorPictoSetsPanel ? "xl:grid-cols-[250px_minmax(0,1fr)]" : "xl:grid-cols-[minmax(0,1fr)]"} min-h-0 flex-1`}>
                        {showEditorPictoSetsPanel && (
                        <div className="border-b xl:border-b-0 xl:border-r border-slate-200 bg-slate-50/70 p-4 min-h-0 flex flex-col">
                          <div className="flex items-center justify-between mb-3">
                            <div>
                              <h3 className="text-sm font-semibold text-slate-700">PictoSets</h3>
                              <p className="text-xs text-slate-400">
                                Selecteer een PictoSet
                              </p>
                            </div>
                            <div className="flex items-center gap-1">
                              <div className="flex items-center rounded-lg border border-slate-200 bg-white overflow-hidden">
                                <button
                                  type="button"
                                  onClick={() => movePictoSet(-1)}
                                  disabled={activePictoSetIndex === 0}
                                  className="w-8 h-8 text-slate-700 disabled:opacity-40 hover:bg-slate-100 cursor-pointer flex items-center justify-center border-r border-slate-200"
                                  title="Verplaats geselecteerde PictoSet omhoog"
                                >
                                  <ChevronUp className="w-4 h-4" />
                                </button>
                                <button
                                  type="button"
                                  onClick={() => movePictoSet(1)}
                                  disabled={activePictoSetIndex === pictoSets.length - 1}
                                  className="w-8 h-8 text-slate-700 disabled:opacity-40 hover:bg-slate-100 cursor-pointer flex items-center justify-center"
                                  title="Verplaats geselecteerde PictoSet omlaag"
                                >
                                  <ChevronDown className="w-4 h-4" />
                                </button>
                              </div>
                              <button
                                type="button"
                                onClick={addPictoSetInEditor}
                                className="w-8 h-8 rounded-lg bg-white border border-slate-200 text-slate-700 hover:bg-slate-100 cursor-pointer flex items-center justify-center"
                                title="Nieuwe PictoSet toevoegen"
                              >
                                <Plus className="w-4 h-4" />
                              </button>
                            </div>
                          </div>

                          <div
                            ref={editorPictogramListScrollerRef}
                            className={`space-y-2 overflow-y-auto pr-1 min-h-0 ${isEditorPictogramListDragging ? "cursor-grabbing select-none" : "cursor-grab"}`}
                            onMouseDown={startEditorPictogramListDrag}
                            onClickCapture={(e) => {
                              if (!editorPictogramListSuppressClickRef.current) return;
                              e.preventDefault();
                              e.stopPropagation();
                              editorPictogramListSuppressClickRef.current = false;
                            }}
                          >
                            {pictoSets.map((set, setIndex) => {
                              const previewPic = set.pictograms[0];
                              const PreviewIcon = getPhosphorIconComponent(previewPic?.iconKey || "Smile");
                              const isActiveSet = setIndex === activePictoSetIndex;
                              return (
                                <div
                                  key={set.id}
                                  className={`w-full rounded-xl border px-2.5 py-2.5 transition-colors ${
                                    isActiveSet
                                      ? "bg-white border-slate-300 shadow-sm"
                                      : "bg-white/60 border-transparent hover:border-slate-200"
                                  }`}
                                >
                                  <div className="flex items-center gap-2">
                                    <button
                                      type="button"
                                      onClick={() => selectPictoSetInEditor(setIndex)}
                                      className="flex items-center gap-2.5 min-w-0 flex-1 cursor-pointer text-left"
                                      title={set.name}
                                    >
                                      <div
                                        className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0"
                                        style={{
                                          backgroundColor: previewPic?.bg || "#e2e8f0",
                                          color: getContrastText(previewPic?.bg || "#e2e8f0"),
                                        }}
                                      >
                                        <PreviewIcon className="w-4.5 h-4.5" />
                                      </div>
                                      <div className="min-w-0 flex-1">
                                        {isActiveSet && editingEditorPictoSetNameIndex === setIndex ? (
                                          <input
                                            value={editingEditorPictoSetNameValue}
                                            onChange={(e) => setEditingEditorPictoSetNameValue(e.target.value)}
                                            onBlur={commitEditingEditorPictoSetName}
                                            onKeyDown={(e) => {
                                              if (e.key === "Enter") {
                                                e.preventDefault();
                                                commitEditingEditorPictoSetName();
                                              }
                                              if (e.key === "Escape") {
                                                e.preventDefault();
                                                cancelEditingEditorPictoSetName();
                                              }
                                            }}
                                            onClick={(e) => e.stopPropagation()}
                                            autoFocus
                                            className="w-full bg-transparent border-b border-transparent text-sm font-medium text-slate-700 focus:outline-none focus:border-transparent"
                                            title="Naam van deze PictoSet"
                                          />
                                        ) : (
                                          <div
                                            className={`truncate text-sm font-medium ${
                                              isActiveSet ? "text-slate-700 cursor-text" : "text-slate-700"
                                            }`}
                                            onDoubleClick={(e) => {
                                              if (!isActiveSet) return;
                                              e.stopPropagation();
                                              startEditingEditorPictoSetName(setIndex);
                                            }}
                                            title={isActiveSet ? "Dubbelklik om naam te wijzigen" : undefined}
                                          >
                                            {set.name || `PictoSet ${setIndex + 1}`}
                                          </div>
                                        )}
                                        <div className="text-[11px] text-slate-400">
                                          {set.pictograms.length} picto's
                                        </div>
                                      </div>
                                    </button>
                                    {showEditorDeleteButtons && (
                                      <button
                                        type="button"
                                        onClick={() => deletePictoSetInEditor(setIndex)}
                                        disabled={pictoSets.length <= 1}
                                        className="w-7 h-7 rounded-md border border-slate-200 bg-white text-red-600 disabled:opacity-35 hover:bg-red-50 cursor-pointer flex items-center justify-center shrink-0"
                                        title="Verwijderen"
                                      >
                                        <Trash2 className="w-3.5 h-3.5" />
                                      </button>
                                    )}
                                    {copiedPictoForSetPaste && (
                                      <button
                                        type="button"
                                        onClick={() => pastePictogramIntoSet(setIndex)}
                                        className="px-2 h-7 rounded-md border border-emerald-200 bg-emerald-50 text-emerald-700 text-[11px] hover:bg-emerald-100 cursor-pointer shrink-0 animate-pulse"
                                        title="Gekopieerd pictogram in deze set plakken"
                                      >
                                        Plak
                                      </button>
                                    )}
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                        )}

                        <div className="relative grid grid-cols-1 lg:grid-cols-[330px_minmax(0,1fr)] min-h-0">
                        <div className="border-r border-slate-200 bg-slate-50/80 p-4 min-h-0 flex flex-col">
                          <div className="flex items-center justify-between mb-3">
                            <div>
                              <h3 className="text-sm font-semibold text-slate-700">Overzicht van deze set</h3>
                              <span className="text-xs text-slate-400">Selecteer een picto</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <div className="flex items-center rounded-lg border border-slate-200 bg-white overflow-hidden">
                                <button
                                  type="button"
                                  onClick={() => moveSelectedPictogram(-1)}
                                  disabled={currentIndex === 0}
                                  className="w-8 h-8 text-slate-700 disabled:opacity-40 hover:bg-slate-100 cursor-pointer flex items-center justify-center border-r border-slate-200"
                                  title="Verplaats geselecteerd pictogram omhoog"
                                >
                                  <ChevronUp className="w-4 h-4" />
                                </button>
                                <button
                                  type="button"
                                  onClick={() => moveSelectedPictogram(1)}
                                  disabled={currentIndex === pictograms.length - 1}
                                  className="w-8 h-8 text-slate-700 disabled:opacity-40 hover:bg-slate-100 cursor-pointer flex items-center justify-center"
                                  title="Verplaats geselecteerd pictogram omlaag"
                                >
                                  <ChevronDown className="w-4 h-4" />
                                </button>
                              </div>
                              <button
                                type="button"
                                onClick={addNewPictogram}
                                className="w-8 h-8 rounded-lg bg-white border border-slate-200 text-slate-700 hover:bg-slate-100 cursor-pointer flex items-center justify-center"
                                title="Nieuw pictogram toevoegen"
                              >
                                <Plus className="w-4 h-4" />
                              </button>
                            </div>
                          </div>

                          <div className="space-y-2 overflow-y-auto pr-1 min-h-0">
                            {pictograms.map((pic, index) => {
                              const ItemIcon = getPhosphorIconComponent(pic.iconKey);
                              const isSelected = index === currentIndex;
                              return (
                                <div
                                  key={pic.id}
                                  className={`rounded-xl border transition-colors ${
                                    isSelected
                                      ? "bg-white border-slate-300 shadow-sm"
                                      : "bg-white/70 border-transparent hover:border-slate-200"
                                  }`}
                                >
                                  <div className="flex items-center gap-2 px-2 py-2">
                                    <button
                                      type="button"
                                      onClick={() => setCurrentIndex(index)}
                                      className="flex items-center gap-2 min-w-0 flex-1 cursor-pointer text-left"
                                      title={pic.label}
                                    >
                                      <div className="w-6 text-[11px] text-slate-400 shrink-0 text-center">
                                        {index + 1}
                                      </div>
                                      <div
                                        className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0"
                                        style={{
                                          backgroundColor: pic.bg,
                                          color: getContrastText(pic.bg),
                                        }}
                                      >
                                        <ItemIcon className="w-5 h-5" />
                                      </div>
                                      <div className="min-w-0">
                                        {isSelected && editingEditorPictogramNameIndex === index ? (
                                          <input
                                            value={pic.label ?? ""}
                                            onChange={(e) => {
                                              setCurrentIndex(index);
                                              updateSelectedLabel(e.target.value);
                                            }}
                                            onBlur={() => setEditingEditorPictogramNameIndex(null)}
                                            onKeyDown={(e) => {
                                              if (e.key === "Enter") (e.target as HTMLInputElement).blur();
                                              if (e.key === "Escape") {
                                                e.preventDefault();
                                                (e.target as HTMLInputElement).blur();
                                              }
                                            }}
                                            onClick={(e) => e.stopPropagation()}
                                            autoFocus
                                            className="w-full bg-transparent border-b border-transparent text-sm font-medium text-slate-700 focus:outline-none focus:border-transparent"
                                            placeholder="Naamloos pictogram"
                                            title="Naam van dit pictogram"
                                          />
                                        ) : (
                                          <div
                                            className={`truncate text-sm font-medium ${
                                              isSelected ? "text-slate-700 cursor-text" : "text-slate-700"
                                            }`}
                                            onDoubleClick={(e) => {
                                              if (!isSelected) return;
                                              e.stopPropagation();
                                              setCurrentIndex(index);
                                              setEditingEditorPictogramNameIndex(index);
                                            }}
                                            title={isSelected ? "Dubbelklik om naam te wijzigen" : undefined}
                                          >
                                            {pic.label || "Naamloos pictogram"}
                                          </div>
                                        )}
                                      </div>
                                    </button>
                                    <div className="flex items-center gap-1 shrink-0">
                                      {showEditorDeleteButtons && (
                                        <button
                                          type="button"
                                          onClick={() => {
                                            setCurrentIndex(index);
                                            deleteSelectedPictogram();
                                          }}
                                          disabled={pictograms.length <= 1}
                                          className="w-7 h-7 rounded-md border border-slate-200 bg-white text-red-600 disabled:opacity-35 hover:bg-red-50 cursor-pointer flex items-center justify-center"
                                          title="Verwijderen"
                                        >
                                          <Trash2 className="w-3.5 h-3.5" />
                                        </button>
                                      )}
                                    </div>
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        </div>

                        <div className="p-4 overflow-y-auto">
                          {selected && (
                            <div className="space-y-4">
                              <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3">
                                <div className="flex flex-wrap items-center justify-between gap-3">
                                  <div className="flex items-center gap-2.5 min-w-0">
                                    <div
                                      className="w-12 h-12 rounded-lg flex items-center justify-center shadow-sm"
                                      style={{
                                        backgroundColor: selected.bg,
                                        color: getContrastText(selected.bg),
                                      }}
                                    >
                                      {SelectedIconComponent && (
                                        <SelectedIconComponent className="w-6 h-6" />
                                      )}
                                    </div>
                                    <div className="min-w-0">
                                      <div className="text-[10px] uppercase tracking-[0.16em] text-slate-500">
                                        Geselecteerd pictogram
                                      </div>
                                      <div className="truncate text-sm font-semibold text-slate-800">
                                        {selected.label || "Naamloos pictogram"}
                                      </div>
                                      <div className="text-[11px] text-slate-400">
                                        Positie {currentIndex + 1} van {pictograms.length}
                                      </div>
                                    </div>
                                  </div>

                                  <div className="flex items-center gap-1.5">
                                    <button
                                      type="button"
                                      onClick={copySelectedPictogramForSetPaste}
                                      className={`px-2 py-1.5 rounded-lg border text-[11px] font-medium cursor-pointer ${
                                        copiedPictoForSetPaste &&
                                        copiedPictoForSetPaste.label === selected.label &&
                                        copiedPictoForSetPaste.iconKey === selected.iconKey &&
                                        copiedPictoForSetPaste.bg === selected.bg
                                          ? "border-emerald-200 bg-emerald-50 text-emerald-700 animate-pulse"
                                          : "border-slate-200 bg-white text-slate-700 hover:bg-slate-100"
                                      }`}
                                      title="Kopieer dit pictogram om het in een andere PictoSet te plakken"
                                    >
                                      Kopieer
                                    </button>
                                  </div>
                                </div>
                              </div>

                              <div className="grid grid-cols-1 2xl:grid-cols-[minmax(0,300px)_minmax(0,1fr)] gap-4">
                                <div className="rounded-xl p-3 space-y-3 bg-slate-50/70">
                                  <div className="space-y-2">
                                    <label className="text-[11px] uppercase tracking-[0.14em] text-slate-500">
                                      Kleur
                                    </label>
                                    <div className="flex items-center gap-2 flex-nowrap overflow-x-auto pb-1">
                                      {palette.map((color) => (
                                        <button
                                          key={color}
                                          onClick={() => updateSelectedColor(color)}
                                          style={{ backgroundColor: color }}
                                          className={`w-6 h-6 rounded-full border-2 transition-transform hover:scale-105 cursor-pointer ${
                                            selected.bg === color
                                              ? "border-slate-900 ring-2 ring-slate-200"
                                              : "border-white"
                                          }`}
                                          title={color}
                                        />
                                      ))}
                                    </div>
                                  </div>

                                </div>

                                <div className="rounded-xl border border-slate-200 p-3 bg-white space-y-3">
                                  <div className="flex items-center justify-between gap-3">
                                    <label className="text-[11px] uppercase tracking-[0.14em] text-slate-500">
                                      Kies pictogram
                                    </label>
                                    <div className="flex items-center gap-2">
                                      <button
                                        disabled={editorPage === 0}
                                        onClick={() => setEditorPage((p) => Math.max(0, p - 1))}
                                        className="w-7 h-7 rounded-lg flex items-center justify-center border border-slate-200 bg-white disabled:opacity-40 cursor-pointer hover:bg-slate-100"
                                        title="Vorige pagina"
                                      >
                                        <ChevronLeft className="w-4 h-4" />
                                      </button>
                                      <div className="text-[11px] text-slate-500 min-w-[4rem] text-center">
                                        {editorPage + 1} / {Math.max(totalPages, 1)}
                                      </div>
                                      <button
                                        disabled={editorPage === totalPages - 1}
                                        onClick={() =>
                                          setEditorPage((p) => Math.min(totalPages - 1, p + 1))
                                        }
                                        className="w-7 h-7 rounded-lg flex items-center justify-center border border-slate-200 bg-white disabled:opacity-40 cursor-pointer hover:bg-slate-100"
                                        title="Volgende pagina"
                                      >
                                        <ChevronRight className="w-4 h-4" />
                                      </button>
                                    </div>
                                  </div>

                                  <div
                                    className={`relative overflow-hidden w-full rounded-xl p-1.5 ${isIconPickerDragging ? "cursor-grabbing select-none" : "cursor-grab"}`}
                                    onMouseDown={startIconPickerDrag}
                                    onClickCapture={(e) => {
                                      if (!iconPickerSuppressClickRef.current) return;
                                      e.preventDefault();
                                      e.stopPropagation();
                                      iconPickerSuppressClickRef.current = false;
                                    }}
                                  >
                                    <div
                                      className="flex transition-transform duration-300 ease-in-out"
                                      style={{ transform: `translateX(-${editorPage * 100}%)` }}
                                    >
                                      {pages.map((pageIconKeys: string[], pageIndex: number) => (
                                        <div
                                          key={pageIndex}
                                          className="grid grid-cols-5 gap-2.5 min-w-full p-1.5"
                                        >
                                          {pageIconKeys.map((iconKey: string, idx: number) => {
                                            const IconComponent = getPhosphorIconComponent(iconKey);
                                            const isActive = selected.iconKey === iconKey;
                                            return (
                                              <button
                                                key={idx}
                                                onClick={() => updateSelectedIcon(iconKey)}
                                                className={`w-12 h-12 rounded-xl flex items-center justify-center cursor-pointer transition-[filter,transform] hover:brightness-105 hover:scale-[1.03] ${
                                                  isActive ? "ring-2 ring-slate-900 ring-offset-2 ring-offset-white" : ""
                                                }`}
                                                style={{
                                                  backgroundColor: selected.bg,
                                                  color: getContrastText(selected.bg),
                                                }}
                                                title={iconKey}
                                              >
                                                <IconComponent className="w-6 h-6" />
                                              </button>
                                            );
                                          })}
                                        </div>
                                      ))}
                                    </div>
                                  </div>

                                  <div className="flex items-center justify-center gap-2 pt-0.5">
                                    {Array.from({ length: totalPages }).map((_, i) => (
                                      <button
                                        key={i}
                                        onClick={() => setEditorPage(i)}
                                        className={`h-2.5 rounded-full transition-all ${
                                          i === editorPage ? "w-6 opacity-100" : "w-2.5 opacity-55"
                                        }`}
                                        style={{
                                          backgroundColor:
                                            i === editorPage ? "#334155" : "#cbd5e1",
                                        }}
                                        title={`Pagina ${i + 1}`}
                                      />
                                    ))}
                                  </div>
                                </div>
                              </div>
                            </div>
                          )}
                        </div>
                        </div>
                      </div>
                    </div>
                  );
                })()}
                <button
                  type="button"
                  onClick={() => setShowEditorPictoSetsPanel((prev) => !prev)}
                  className="hidden xl:flex absolute top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 w-7 h-12 rounded-full border border-slate-200 bg-white/95 shadow-sm hover:bg-white items-center justify-center cursor-pointer"
                  style={{ left: showEditorPictoSetsPanel ? 250 : 0 }}
                  title={showEditorPictoSetsPanel ? "PictoSets inklappen" : "PictoSets uitklappen"}
                >
                  {showEditorPictoSetsPanel ? (
                    <ChevronLeft className="w-4 h-4 text-slate-600" />
                  ) : (
                    <ChevronRight className="w-4 h-4 text-slate-600" />
                  )}
                </button>
              </div>
            </div>
          </div>
        )}

        {showInfo && (
          <div className="fixed inset-0 z-[100]">
            <div
              className="absolute inset-0 bg-black/50"
              onClick={() => setShowInfo(false)}
            />
            <div
              className="absolute inset-0 flex items-center justify-center p-4"
              onClick={() => setShowInfo(false)}
            >
            <div
              className="w-[820px] max-w-[96vw] bg-white rounded-2xl shadow-2xl border border-slate-200 p-5"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="space-y-4">
                <div className="space-y-2">
                  <h3 className="text-sm font-semibold uppercase tracking-[0.16em] text-slate-600">Info</h3>
                  <p className="text-[11px] uppercase tracking-[0.16em] text-slate-500">PictoTimer Versie 1.0</p>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    PictoTimer is een browsertool om lessen visueel te ondersteunen met pictogrammen, timer en een fullscreen display voor de klas.
                  </p>
                </div>
                <div className="h-px bg-slate-200" />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-4 space-y-2 md:col-span-2">
                    <h4 className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-700">Opslag</h4>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      Deze app slaat gegevens lokaal op in deze browser op dit apparaat (zoals instellingen, lessen en PictoSets).
                    </p>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      Wis je browsergegevens of gebruik je een ander apparaat/browser, dan zijn deze gegevens daar niet automatisch beschikbaar.
                    </p>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      Gebruik <strong>Export</strong> en <strong>Import</strong> in het menu voor een back-up en om gegevens later terug te zetten.
                    </p>
                  </div>

                  <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-4 space-y-2">
                    <h4 className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-700">Mogelijkheden</h4>
                    <div className="text-xs text-slate-600 space-y-1.5">
                      <div>Meerdere <strong>PictoSets</strong> maken en snel wisselen per les.</div>
                      <div><strong>Lesbeheer</strong> gebruiken met lesmappen, lessen en inhoud (lesdoel, lesinhoud, spoorboekje).</div>
                      <div>Per les een eigen <strong>PictoSet</strong> koppelen.</div>
                      <div><strong>Fullscreen display</strong> tonen met timer, pictogram en lesinformatie.</div>
                      <div><strong>Export / Import</strong> gebruiken via het menu om instellingen en inhoud te bewaren of over te zetten.</div>
                    </div>
                  </div>

                  <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-4 space-y-2">
                    <h4 className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-700">Waarom pictogrammen</h4>
                    <div className="text-xs text-slate-600 space-y-1.5">
                      <div>Pictogrammen maken de lesopbouw snel <strong>visueel duidelijk</strong> voor leerlingen.</div>
                      <div>Ze geven meer <strong>rust en voorspelbaarheid</strong>, omdat leerlingen zien wat er komt.</div>
                      <div>Ze ondersteunen leerlingen die baat hebben bij <strong>kortere taal</strong> of extra visuele houvast.</div>
                      <div>Ze helpen bij <strong>zelfstandiger werken</strong>, omdat lesinhoud en stappen zichtbaar blijven.</div>
                    </div>
                  </div>

                  <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-4 space-y-2 md:col-span-2">
                    <h4 className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-700">Sneltoetsen</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-1 text-xs text-slate-600">
                      <div className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-1">
                        <div className="font-semibold text-slate-700">← / →</div><div>Wissel pictogram</div>
                        <div className="font-semibold text-slate-700">Shift + ← / →</div><div>Wissel PictoSet</div>
                        <div className="font-semibold text-slate-700">↑ / ↓</div><div>Minuten aanpassen</div>
                        <div className="font-semibold text-slate-700">Shift + ↑ / ↓</div><div>Minuten ±5</div>
                        <div className="font-semibold text-slate-700">Enter</div><div>Start weergave</div>
                        <div className="font-semibold text-slate-700">Spatie</div><div>Start/Pauze timer (fullscreen)</div>
                      </div>
                      <div className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-1">
                        <div className="font-semibold text-slate-700">R</div><div>Reset timer (fullscreen)</div>
                        <div className="font-semibold text-slate-700">Esc</div><div>Verlaat fullscreen</div>
                        <div className="font-semibold text-slate-700">A</div><div>Toon/verberg alles (Lesbeheer)</div>
                        <div className="font-semibold text-slate-700">1-9</div><div>Schakel naar les-tab 1 t/m 9</div>
                        <div className="font-semibold text-slate-700">Shift + 1-9</div><div>Schakel naar lesmap 1 t/m 9</div>
                      </div>
                    </div>
                  </div>

                </div>
                <div className="pt-1 text-right text-[10px] text-slate-400">
                  <div>Veel plezier ermee,</div>
                  <div>Marcel Schuijff</div>
                </div>
              </div>
            </div>
            </div>
          </div>
        )}

        {fullscreen && (
          <div className="fixed inset-0 flex items-center justify-center z-50" style={{ backgroundColor: appBg }}>
            {fullscreenPictoSetNotice && (
              <div
                className={`absolute top-6 left-1/2 -translate-x-1/2 z-[65] pointer-events-none transition-opacity duration-500 ${
                  showFullscreenPictoSetNotice ? "opacity-100" : "opacity-0"
                }`}
              >
                <div className="px-2 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-slate-600">
                  {fullscreenPictoSetNotice}
                </div>
              </div>
            )}
            <button
              onClick={() => setFullscreen(false)}
              className="absolute top-6 right-6 z-[60] bg-white/70 rounded-full p-2 shadow-md cursor-pointer hover:bg-[#e5efe8]"
            >
              <Minimize2 />
            </button>
            {ActiveDisplay()}
          </div>
        )}

      </div>
    </div>
  );
}
