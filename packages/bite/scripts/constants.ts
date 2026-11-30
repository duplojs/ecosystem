export const endByte = 0;
export const endByteLength = 1;

export const bufferByteLength = 65_536;
// A string fragment needs its header, one complete UTF-8 character, and an end byte.
export const minimumRemainingByteLength = 8;
export const bufferFlushOffset = bufferByteLength - minimumRemainingByteLength;
