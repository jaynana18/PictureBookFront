export interface LocalImage {
  id: string
  path: string
  mimeType: string
}

export interface SpeechOptions {
  language?: 'en-US' | 'zh-CN'
  rate?: number
}

export interface DeviceService {
  pickImages(): Promise<LocalImage[]>
  speak(text: string, options?: SpeechOptions): Promise<void>
  saveFile(file: Blob, name: string): Promise<void>
}
