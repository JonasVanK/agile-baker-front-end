import { BREAD_IMAGES } from './List';

export const getImageByLabel = (label) => {
  const color = label.split(' ').pop();
  const colorMap = {
    zwart: 0,
    blauw: 1,
    bruin: 2,
    groen: 3,
    orange: 4,
    paars: 5,
    rood: 6,
    wit: 7,
    geel: 8,
  };

  const index = colorMap[color];

  if (index === undefined) {
    console.error(`No matching image found for label: ${label}`);
    return null;
  }

  return BREAD_IMAGES[index];
};
