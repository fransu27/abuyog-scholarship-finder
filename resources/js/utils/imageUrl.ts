// Extensionless URL: PHP's built-in server (used on Wasmer) returns its own 404 for
// non-existent "files" with an extension, before Laravel can serve them.
export const imageUrl = (path: string) => '/source-image/' + (path.split('/').pop() || '').replace(/\.[^.]+$/, '');
