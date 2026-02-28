import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export class ExternalBlob {
    getBytes(): Promise<Uint8Array<ArrayBuffer>>;
    getDirectURL(): string;
    static fromURL(url: string): ExternalBlob;
    static fromBytes(blob: Uint8Array<ArrayBuffer>): ExternalBlob;
    withUploadProgress(onProgress: (percentage: number) => void): ExternalBlob;
}
export interface Service {
    id: string;
    name: string;
    location: string;
}
export interface backendInterface {
    bookService(email: string, serviceId: string): Promise<string>;
    getServices(): Promise<Array<Service>>;
    registerUser(name: string, email: string): Promise<string>;
    uploadDocument(documentRef: ExternalBlob, userEmail: string, name: string): Promise<void>;
    verifyOTP(email: string, providedOTP: string): Promise<string>;
}
