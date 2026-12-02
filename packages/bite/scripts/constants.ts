export const endByte = 0;
export const endByteLength = 1;

export const bufferByteLength = 65_536;

// ne peut pas être en dessous de cette valeur car les nombres ont besoin
// de ce minimum pour être écrits à l'intérieur du buffer.
export const minimumRemainingByteLength = 10;
export const bufferFlushOffset = bufferByteLength - minimumRemainingByteLength;
