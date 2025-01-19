import { BREAD_IMAGES } from './List';

export const validateProduct = (product) => {
  const errors = [];
  const productError = validateProductName(product.product_name);
  const priceError = validatePrice(product.price);
  const imageError = validateImage(product.image);
  const dayOfWeekError = validateDayOfWeek(product.day_of_week);
  if (productError) {
    errors.push(productError);
  }
  if (priceError) {
    errors.push(priceError);
  }
  if (imageError) {
    errors.push(imageError);
  }
  if (dayOfWeekError) {
    errors.push(dayOfWeekError);
  }
  return errors;
};
export const validateProductName = (productName) => {
  if (!productName || productName.trim().length === 0) {
    return 'Geef een geldig product naam';
  }
};
export const validatePrice = (price) => {
  const regex = /^\d*\.?\d{0,2}$/;
  if (!price || !regex.test(price)) {
    return 'Geef een geldige prijs mee';
  }
  if (price > 200) {
    return 'Een product kan maximum 200 euro kosten';
  }
};
export const validateImage = (image) => {
  if (!BREAD_IMAGES.includes(image)) {
    return 'Geef een geldig icoon mee';
  }
};
export const validateDayOfWeek = (DayOfWeek) => {
  if (DayOfWeek > 6 || DayOfWeek < 0) {
    return 'Geef een geldig dag van de week mee';
  }
};
