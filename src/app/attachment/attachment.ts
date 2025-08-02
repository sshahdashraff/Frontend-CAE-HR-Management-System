import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-attachment',
  standalone: true,
  templateUrl: './attachment.html',
  styleUrl: './attachment.css',
})
export class Attachment {
  // Upload state signals
  ndaUploaded = signal(false);
  accessDocumentsUploaded = signal(false);
  nationalIDUploaded = signal(false);
  accessMetricsUploaded = signal(false);

  onFileSelected(
    event: Event,
    type: 'nda' | 'access' | 'nationalID' | 'accessMetrics'
  ) {
    const input = event.target as HTMLInputElement;

    if (input.files && input.files.length > 0) {
      const file = input.files[0];
      const fileSizeLimit = 10 * 1024 * 1024; // 10MB

      // Allowed MIME types for each file type
      const allowedTypesMap: { [key: string]: string[] } = {
        nda: ['application/pdf'],
        access: ['application/pdf'],
        nationalID: ['image/jpeg', 'image/jpg', 'image/png'],
        accessMetrics: [
          'application/vnd.ms-excel',
          'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
          'application/vnd.ms-excel.sheet.macroEnabled.12',
          'application/vnd.ms-excel.sheet.binary.macroEnabled.12'
        ]
      };

      const allowedTypes = allowedTypesMap[type];

      // Validate file size
      if (file.size > fileSizeLimit) {
        alert('File too large. Max allowed size is 10MB.');
        return;
      }

      // Validate file type
      if (!allowedTypes.includes(file.type)) {
        alert(`Invalid file type for ${type}. Allowed: ${allowedTypes.join(', ')}`);
        return;
      }

      // Mark the file as uploaded
      switch (type) {
        case 'nda':
          this.ndaUploaded.set(true);
          break;
        case 'access':
          this.accessDocumentsUploaded.set(true);
          break;
        case 'nationalID':
          this.nationalIDUploaded.set(true);
          break;
        case 'accessMetrics':
          this.accessMetricsUploaded.set(true);
          break;
      }

      console.log(`File uploaded for ${type}:`, file.name);
    }
  }
}
