/** Human-readable file size, e.g. `1.2 MB`. */
export function formatBytes(bytes: number): string {
    if (bytes >= 1_048_576) return `${(bytes / 1_048_576).toFixed(1)} MB`;
    if (bytes >= 1024) return `${Math.round(bytes / 1024)} KB`;
    return `${bytes} B`;
}

/** When a document was uploaded, for row and header subtitles. */
export function uploadedOn(date: string | null): string {
    return date ? `Uploaded ${date}` : 'Not uploaded yet';
}
