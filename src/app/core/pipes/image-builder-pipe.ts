import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'imageBuilder',
  standalone: true,
})
export class ImageBuilderPipe implements PipeTransform {
  // Aplicando tu regla del prefijo '_' para privates
  private readonly _baseUrl = 'https://www.artic.edu/iiif/2';

  /**
   * Transforms an image ID into a image URL.
   * @param imageId The unique identifier of the image from the API.
   * @returns The complete URL, or a fallback path if the ID is missing.
   */
  transform(imageId: string | null | undefined): string {
    if (!imageId) {
      // default placeholder image path if no image ID is provided
      return '../../../assets/images/default-museum-chicago.jpg';
    }
    return `${this._baseUrl}/${imageId}/full/843,/0/default.jpg`;
  }
}
