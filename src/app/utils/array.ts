export const findNextItem = (arr: any[], currItem, order=1) => {
    const currIndex = arr.findIndex(item => item === currItem);
    const arrLength = arr.length;
    const nextIndex = (currIndex + order + arrLength) % arrLength;
    return arr[nextIndex];
}