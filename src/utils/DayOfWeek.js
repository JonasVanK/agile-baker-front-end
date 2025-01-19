export const numberToDayOfWeek = (day) => {
  switch (day + '') {
    case '0':
      return 'sunday';
    case '1':
      return 'monday';
    case '2':
      return 'tuesday';
    case '3':
      return 'wednesday';
    case '4':
      return 'thursday';
    case '5':
      return 'friday';
    case '6':
      return 'saturday';
  }
};

export const dayOfWeekToNumber = (day) => {
  switch (day + '') {
    case 'sunday':
      return 0;
    case 'monday':
      return 1;
    case 'tuesday':
      return 2;
    case 'wednesday':
      return 3;
    case 'thursday':
      return 4;
    case 'friday':
      return 5;
    case 'saturday':
      return 6;
  }
};

export const numberToDutchDayOfWeek = (day) => {
  switch (day + '') {
    case '0':
      return 'Zondag';
    case '1':
      return 'Maandag';
    case '2':
      return 'Dinsdag';
    case '3':
      return 'Woensdag';
    case '4':
      return 'Donderdag';
    case '5':
      return 'Vrijdag';
    case '6':
      return 'Zaterdag';
  }
};
